// Credenciales de conexión a Supabase
// Project Settings → API

const SUPABASE_URL  = 'https://bfinpxcwcsteintikrtt.supabase.co';   // sin /rest/v1/ al final
const SUPABASE_ANON = 'sb_publishable_nKng6T9w2MA0fLrJ778Jog_2ZV_BrsB';                               // eyJ... (la pública, NO la secret)

// ── Consultar un año anterior (deuda OK, etapa 4) ─────────────────────────────────────────────
// Una pestaña del navegador abierta con workspace.html?consulta=<año>&hoy=<último día de clases> (menú + del Workspace)
// muestra la app entera como estaba ese año, en blanco y negro y solo para mirar:
//   1. "hoy" es ese último día de clases (Date), así cada pantalla abre en ese año sin saber nada de esto;
//   2. nada se guarda en la base (abajo, en fetch: todo pedido que no sea de lectura se rechaza);
//   3. nada se guarda en el equipo (localStorage), salvo la cuenta: ninguna cola sin señal puede llevarse algo al año actual.
// La marca vive en sessionStorage (solo esa pestaña y las ventanas que abra). Consulta.salir() la quita.
window.Consulta = (() => {
    let c = null;
    try {
        const q = new URLSearchParams(location.search);
        if (window.top === window && q.get('consulta')) {
            c = { anio: Number(q.get('consulta')), hoy: q.get('hoy') };
            sessionStorage.setItem('profe-consulta', JSON.stringify(c));
        } else c = JSON.parse(sessionStorage.getItem('profe-consulta'));
    } catch (_) { c = null; }
    if (!c || !c.anio || !/^\d{4}-\d\d-\d\d$/.test(c.hoy || '')) return { activa: false };
    const DR = Date, desfase = new DR(c.hoy + 'T12:00:00').getTime() - DR.now();
    function D(...a) {
        if (!new.target) return new DR(DR.now() + desfase).toString();
        return a.length ? new DR(...a) : new DR(DR.now() + desfase);
    }
    D.prototype = DR.prototype; D.now = () => DR.now() + desfase; D.parse = DR.parse; D.UTC = DR.UTC;
    window.DateReal = DR; window.Date = D;
    const sp = Storage.prototype, set = sp.setItem, rem = sp.removeItem, clr = sp.clear;
    const deja = (st, k) => st !== window.localStorage || k === 'profe-cuenta';
    sp.setItem = function (k, v) { if (deja(this, k)) return set.call(this, k, v); };
    sp.removeItem = function (k) { if (deja(this, k)) return rem.call(this, k); };
    sp.clear = function () { if (this !== window.localStorage) return clr.call(this); };
    // Las subidas a Storage de la Biblioteca van por XMLHttpRequest, no por fetch: también se rechazan
    const xo = XMLHttpRequest.prototype.open, xs = XMLHttpRequest.prototype.send;
    XMLHttpRequest.prototype.open = function (m, u, ...r) {
        this._consultaNo = !/^(GET|HEAD)$/i.test(m) && String(u).startsWith(SUPABASE_URL);
        return xo.call(this, m, u, ...r);
    };
    XMLHttpRequest.prototype.send = function (...a) {
        if (!this._consultaNo) return xs.apply(this, a);
        setTimeout(() => { this.dispatchEvent(new ProgressEvent('error')); this.dispatchEvent(new ProgressEvent('loadend')); });
    };
    document.documentElement.classList.add('consulta');
    if (window.top === window) {   // blanco y negro una sola vez: la ventana de arriba tiñe también lo que lleva dentro
        const st = document.createElement('style');
        st.textContent = 'html.consulta { filter: grayscale(1); }';
        document.head.appendChild(st);
    }
    return { activa: true, anio: c.anio, hoy: c.hoy, salir: () => sessionStorage.removeItem('profe-consulta') };
})();

// ── La cuenta del profe en todas las apps (deuda NT) ─────────────────────────────────────────
// Toda lectura o escritura de datos va con la sesión de este equipo (la abre comun/cuenta.js; clave `profe-cuenta`).
// Sin sesión, o si el servidor no la acepta, el pedido falla igual que sin internet: así lo anotado sin señal
// espera en su cola y no se descarta. Las páginas para otras personas (reemplazo, Lector, Biblioteca sin cuenta) sí
// preguntan sin sesión: el servidor les entrega solo lo suyo.
//   Sesion.token() → la llave vigente o null · Sesion.cliente() → solo para entrar y salir (comun/cuenta.js)
window.Sesion = (() => {
    const LLAVE = 'profe-cuenta';
    const guardada = () => { try { return JSON.parse(localStorage.getItem(LLAVE)); } catch (_) { return null; } };
    const lib = window.supabase;
    const ruta = decodeURIComponent(location.pathname);
    const PARA_OTROS = /\/(REEMPLAZO|tabs|REPERTORIO|PIANO|SEPARAR|CANTO)\//.test(ruta);
    const PUBLICAS = /^\/rest\/v1\/(repertorio_canciones|repertorio_assets|lecciones|leccion_items)(\?|$)/;
    const sinRed = () => new TypeError('Failed to fetch (sin sesión)');
    const fetchReal = window.fetch.bind(window);
    let cli = null, enCurso = null, ultimoRenuevo = 0;

    function cliente(opciones) {
        if (!cli && lib) cli = lib.createClient(SUPABASE_URL, SUPABASE_ANON, {
            auth: { storageKey: LLAVE, persistSession: true, autoRefreshToken: false, detectSessionInUrl: false, ...opciones } });
        return cli;
    }
    const conTope = p => Promise.race([p, new Promise(r => setTimeout(() => r(null), 12000))]);
    async function token() {
        const g = guardada();
        if (!g?.access_token) return null;
        if (g.expires_at * 1000 > (window.DateReal || Date).now() + 60000) return g.access_token;
        if (!navigator.onLine || !cliente()) return null;
        enCurso ||= conTope(cliente().auth.getSession()).then(r => r?.data?.session?.access_token || null).catch(() => null).finally(() => { enCurso = null; });
        return enCurso;
    }
    // El servidor no aceptó la llave: se pide otra (a lo más una vez por minuto)
    async function renovar() {
        const ahora = (window.DateReal || Date).now();
        if (!cliente() || ahora - ultimoRenuevo < 60000) return null;
        ultimoRenuevo = ahora;
        try { return (await conTope(cliente().auth.refreshSession()))?.data?.session?.access_token || null; } catch (_) { return null; }
    }

    window.fetch = async function (pedido, op) {
        const url = typeof pedido === 'string' ? pedido : pedido?.url || String(pedido);
        if (!url.startsWith(SUPABASE_URL)) return fetchReal(pedido, op);
        const camino = url.slice(SUPABASE_URL.length);
        if (!/^\/(rest|storage)\/v1\//.test(camino) || /^\/storage\/v1\/object\/public\//.test(camino)) return fetchReal(pedido, op);
        const h = new Headers(op?.headers || (typeof pedido === 'object' && pedido.headers) || {});
        const mirar = /^(GET|HEAD)$/i.test(op?.method || pedido?.method || 'GET');
        if (Consulta.activa && !mirar && !/^\/storage\/v1\/object\/(sign|list)\//.test(camino))   // consulta de un año anterior: solo lectura (firmar y listar solo leen)
            return new Response(JSON.stringify({ message: `Consultando ${Consulta.anio}: solo lectura`, code: 'consulta' }),
                { status: 403, headers: { 'Content-Type': 'application/json' } });
        const con = t => { const x = new Headers(h); x.set('apikey', SUPABASE_ANON); x.set('Authorization', 'Bearer ' + t); return fetchReal(pedido, { ...op, headers: x }); };
        const t = await token();
        if (!t) {
            if (guardada()?.refresh_token || !(PARA_OTROS || (mirar && PUBLICAS.test(camino)))) throw sinRed();
            return con(SUPABASE_ANON);
        }
        let r = await con(t);
        if (r.status === 401) {
            const otro = await renovar();
            if (otro) r = await con(otro);
            if (r.status === 401) throw sinRed();
        }
        return r;
    };

    // Las páginas crean su conexión como siempre; aquí se le suma la sesión.
    if (lib) window.supabase = { ...lib, createClient: (u, k, op) =>
        u === SUPABASE_URL && !op?.auth ? lib.createClient(u, k, { ...op, accessToken: token }) : lib.createClient(u, k, op) };
    return { token, cliente, guardada, LLAVE };
})();
