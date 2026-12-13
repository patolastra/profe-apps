// Credenciales de conexión a Supabase
// Project Settings → API

const SUPABASE_URL  = 'https://bfinpxcwcsteintikrtt.supabase.co';   // sin /rest/v1/ al final
const SUPABASE_ANON = 'sb_publishable_nKng6T9w2MA0fLrJ778Jog_2ZV_BrsB';                               // eyJ... (la pública, NO la secret)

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
    const PARA_OTROS = /\/(REEMPLAZO|tabs|REPERTORIO|PIANO|SEPARAR)\//.test(ruta);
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
        if (g.expires_at * 1000 > Date.now() + 60000) return g.access_token;
        if (!navigator.onLine || !cliente()) return null;
        enCurso ||= conTope(cliente().auth.getSession()).then(r => r?.data?.session?.access_token || null).catch(() => null).finally(() => { enCurso = null; });
        return enCurso;
    }
    // El servidor no aceptó la llave: se pide otra (a lo más una vez por minuto)
    async function renovar() {
        if (!cliente() || Date.now() - ultimoRenuevo < 60000) return null;
        ultimoRenuevo = Date.now();
        try { return (await conTope(cliente().auth.refreshSession()))?.data?.session?.access_token || null; } catch (_) { return null; }
    }

    window.fetch = async function (pedido, op) {
        const url = typeof pedido === 'string' ? pedido : pedido?.url || String(pedido);
        if (!url.startsWith(SUPABASE_URL)) return fetchReal(pedido, op);
        const camino = url.slice(SUPABASE_URL.length);
        if (!/^\/(rest|storage)\/v1\//.test(camino) || /^\/storage\/v1\/object\/public\//.test(camino)) return fetchReal(pedido, op);
        const h = new Headers(op?.headers || (typeof pedido === 'object' && pedido.headers) || {});
        const mirar = /^(GET|HEAD)$/i.test(op?.method || pedido?.method || 'GET');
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
