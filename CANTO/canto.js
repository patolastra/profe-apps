// 👏 Canto con palmas (deuda OM) — datos, dibujo de la letra y sonido. La edición está en editor.js.
'use strict';
const $ = id => document.getElementById(id);
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmtT = s => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const Q = new URLSearchParams(location.search);
const SEGUIR = Q.get('seguir') === '1', VER = SEGUIR || Q.get('ver') === '1';
document.body.classList.toggle('ver', VER); document.body.classList.toggle('seguir', SEGUIR); document.body.classList.toggle('claro', Q.get('claro') === '1');
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON);
const PUB = SUPABASE_URL + '/storage/v1/object/public/repertorio-assets/';
const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

let assetId = Q.get('asset') || null, cancionId = Q.get('cancion') || null, cancion = null, existe = false;
let recursos = [];      // los de la canción: letra, audio, tempo, melodia
// melodia (OQ): la del Editor de Melodías que da el ritmo; cada sílaba toma un golpe (i y k, ver basesVersos)
// y su t se calcula de ahí, siempre al día. Lo que se guarda. versos: [{ x: texto del verso, s: [{ x, p: 1 = comienza palabra, t: segundo o null }] }]; verso vacío = { x: '' }
const vacio = () => ({ v: 1, fuente: 'cancion', melodia: null, grab: null, tempo: null, patron: { c: 1, p: ['0:0'] }, dif: {}, auto: true, versos: [], palmas: [] });
let C = vacio();
let paso = 0;           // 0 = ver · 1 audio · 2 sílabas · 3 palmas
let remoto = null;      // copia de la Pizarra: el último aviso { seg, tocando, vel, enviado }
let mapa = null;        // TempoMapa del audio en uso (de la Ficha o de la grabación), o null

let avisoT = null;
function aviso(txt, op = {}) {
    const a = $('aviso'); clearTimeout(avisoT);
    a.textContent = txt || ''; a.hidden = !txt; a.className = (op.breve ? 'breve ' : '') + (op.mal ? 'mal' : '');
    if (txt && op.breve) avisoT = setTimeout(() => { a.hidden = true; }, op.mal ? 5000 : 2800);
}
const breve = (t, mal) => aviso(t, { breve: true, mal });

// ── Sílabas y palmas ──────────────────────────────────────────────────────────
let S = [];             // todas las sílabas en orden: { s (la del verso), v (verso), i (dentro del verso), n (en la lista) }
function indexar() {
    S = [];
    C.versos.forEach((ve, v) => (ve.s || []).forEach((s, i) => S.push({ s, v, i, n: S.length })));
}
const conT = s => typeof s.t === 'number';
const pulsoSeg = seg => { if (!mapa) return 0.6; const p = mapa.pulsoDeSeg(seg); return Math.max(0.05, mapa.segDePulso(p + 0.5) - mapa.segDePulso(p - 0.5)); };
// Una palma es de una sílaba si la sílaba empieza a menos de esto (quien marca o canta nunca cae exacto)
// (en 6/8, 9/8 y 12/8 el mapa va en corcheas: se mide con la negra con punto, que es lo que se siente)
const compuesta = (n, d) => d === 8 && n % 3 === 0 && n > 3;
const tolerancia = seg => Math.min(0.17, pulsoSeg(seg) * 0.35 * (mapa && compuesta(...mapa.cifraTexto(mapa.compasDePulso(Math.round(mapa.pulsoDeSeg(seg))).compas).split('/').map(Number)) ? 3 : 1));
// El compás más largo de la canción (puede partir con uno suelto más corto)
const tiemposMax = () => Math.max(...mapa.cifras.map(c => c.n));
// Dónde va cada palma: { seg, sil: n } en esa sílaba · { seg, antes: n } sola, antes de esa sílaba · { seg, fin: v } sola, al final del verso
function ubicarPalmas() {
    const T = S.filter(o => conT(o.s)), usadas = new Set();
    return C.palmas.map(seg => {
        let prev = null, sig = null, mejor = null;
        for (const o of T) {
            const d = Math.abs(o.s.t - seg);
            if (d <= tolerancia(seg) && !usadas.has(o.n) && (!mejor || d < Math.abs(mejor.s.t - seg))) mejor = o;
            if (o.s.t <= seg) prev = o; else if (!sig) sig = o;
        }
        if (mejor) { usadas.add(mejor.n); return { seg, sil: mejor.n }; }
        if (!prev && !sig) return { seg, nada: true };
        if (prev && sig && prev.v === sig.v) return { seg, antes: sig.n };
        if (!sig || (prev && seg - prev.s.t <= sig.s.t - seg)) return S[prev.n + 1]?.v === prev.v ? { seg, antes: prev.n + 1 } : { seg, fin: prev.v };
        return { seg, antes: S.findIndex(o => o.v === sig.v) };
    });
}
// El ritmo de las palmas (OR): patron { c: compases que dura, p: ['compás:pulso'], fino } se repite sin cortes desde el compás de la
// primera sílaba hasta el de la última, también entre versos. dif: { 'compás de la canción:pulso': 1 | 0 } = puesta o quitada solo ahí
const divPalmas = () => (mapa && /\/8$/.test(mapa.cifraTexto()) ? 1 : 2) * (C.patron.fino ? 2 : 1);      // cuadros por pulso
const enPatron = (c, q) => { const L = C.patron.c; return C.patron.p.includes(`${((c - 1) % L + L) % L}:${q}`); };
const hayPalma = (c, q) => { const x = C.dif[`${c}:${q}`]; return x === undefined ? enPatron(c, q) : !!x; };
const compasEn = p => mapa.compasDePulso(Math.floor(p + 0.05)).compas;
// Los tiempos que se sienten: 2 en 6/8, 4 en 4/4… (cuántos pulsos dura cada uno en ese compás)
const pulsosTiempo = c => compuesta(...mapa.cifraTexto(c).split('/').map(Number)) ? 3 : 1;
function palmasSolas() {
    const T = S.filter(o => conT(o.s)).map(o => o.s.t).sort((a, b) => a - b), out = [];
    if (!mapa || !T.length) { C.palmas = []; return; }
    const D = Object.keys(C.dif).filter(k => C.dif[k]).map(k => +k.split(':')[0]), a = compasEn(mapa.pulsoDeSeg(T[0])), z = compasEn(mapa.pulsoDeSeg(T[T.length - 1]));
    for (let c = Math.min(a, ...D), c1 = Math.max(z, ...D); c <= c1; c++) for (let i = 0, p0 = mapa.pulsoDeCompas(c); i < mapa.cifraEn(c) * 4; i++) {
        if (!hayPalma(c, i / 4)) continue;
        const seg = mapa.segDePulso(p0 + i / 4);
        if (seg < 0 || (grab.duracion && seg > grab.duracion)) continue;
        if (C.dif[`${c}:${i / 4}`] || (c >= a && c <= z)) out.push(+seg.toFixed(3));
    }
    C.palmas = out;
}
// ── La rítmica (OQ): los golpes de una melodía del Editor de Melodías, en segundos de la canción ──
// Sirve también solo el ritmo, sin notas puestas (grado null); el grado 0 es silencio. La melodía cuenta en semicorcheas
function datosMelodia(a) { let d = null; try { d = JSON.parse(a?.contenido || 'null'); } catch (_) {} return d; }
const cantadas = d => (d?.notas || []).filter(x => x[2] !== 0);
const melodiaSirve = d => !!d && d.inicio !== null && d.inicio !== undefined && !d.adaptacion && cantadas(d).length > 0;
// [{ q: semicorchea dentro de la melodía, p: pulso de la canción, dp: cuántos pulsos dura, t: segundo }]
function golpesDe(id = C.melodia) {
    const d = id ? datosMelodia(recursos.find(a => a.tipo === 'melodia' && a.id === id)) : null;
    if (!mapa || !melodiaSirve(d)) return null;
    const [n, den] = (d.cifra || `${d.compas || 4}/4`).split('/').map(Number), T = n * 16 / den;
    const L = cantadas(d).map(x => {
        const k = Math.floor(x[0] / T + 1e-9), c = d.inicio + k, u = mapa.cifraEn(c) / T, p = mapa.pulsoDeCompas(c) + (x[0] - k * T) * u;
        return { q: x[0], p, dp: x[1] * u, t: +mapa.segDePulso(p).toFixed(3) };
    }).sort((a, b) => a.q - b.q);
    L.compas = T; L.inicio = d.inicio;
    return L;
}
const golpesMelodia = id => golpesDe(id)?.map(g => g.t) || null;
// Calzar (OR): cada verso guarda i = el golpe (q) donde empieza, y cada sílaba k = cuántos golpes después; no: 1 = no se canta.
// Si la melodía cambió, el verso toma el golpe más cercano al suyo; mi = compás donde empezaba, por si se corrió entera.
// Devuelve el golpe de cada verso (o null) y hasta cuál llega (donde empieza el siguiente)
function basesVersos(G) {
    const V = C.versos, B = V.map(() => null), en = new Map(G.map((g, h) => [g.q, h])), con = V.map((v, n) => n).filter(n => V[n].s?.length && !V[n].no && typeof V[n].i === 'number');
    const calzan = o => con.filter(n => en.has(V[n].i + o)).length, corrida = typeof C.mi === 'number' ? (C.mi - G.inicio) * G.compas : 0, off = corrida && calzan(corrida) > calzan(0) ? corrida : 0;
    let u = -1; con.forEach(n => { const h = en.get(V[n].i + off); if (h !== undefined && h > u) B[n] = u = h; });
    con.forEach(n => {
        if (B[n] !== null) return;
        let a = -1, z = G.length; for (let k = 0; k < n; k++) if (B[k] !== null) a = B[k]; for (let k = V.length - 1; k > n; k--) if (B[k] !== null) z = B[k];
        let m = null; for (let h = a + 1; h < z; h++) { const d = Math.abs(G[h].q - V[n].i - off); if (d <= G.compas / 2 && (m === null || d < m.d)) m = { d, h }; }
        if (m) B[n] = m.h;
    });
    const F = B.map(() => G.length); let z = G.length;
    for (let n = V.length - 1; n >= 0; n--) { F[n] = z; if (B[n] !== null) z = B[n]; }
    return { B, F };
}
function silabasAlDia() {
    const G = C.fuente === 'cancion' ? golpesDe() : null; if (!G || (VER && !C.versos.some(v => v.i !== undefined))) return false;
    const { B, F } = basesVersos(G); let cambia = false;
    for (const { s, v, i } of S) {
        const h = B[v] === null ? -1 : B[v] + (s.k ?? i), t = h >= 0 && h < F[v] ? G[h].t : null;
        if ((s.t ?? null) !== t) { s.t = t; cambia = true; }
    }
    return cambia;
}
function todoAlDia() { indexar(); const a = silabasAlDia(), b = palmasAlDia(); return a || b; }
// Automáticas y sobre la canción: siguen a la Ficha aunque haya cambiado con esto cerrado (regla 12)
function palmasAlDia() {
    if (!C.auto || C.fuente !== 'cancion' || !mapa) return false;
    const a = JSON.stringify(C.palmas); indexar(); palmasSolas();
    return JSON.stringify(C.palmas) !== a;
}
function armarMapa() {
    let d = null;
    if (C.fuente === 'grabacion') d = C.tempo;
    else { const f = recursos.find(a => a.tipo === 'tempo'); try { d = JSON.parse(f?.contenido || 'null'); } catch (_) {} }
    mapa = d?.pulsos?.length > 1 ? TempoMapa.crear(d) : null;
}
// Al mirar se ven solo los versos marcados (una grabación propia puede ser de una parte de la canción)
const versoVisible = v => paso > 0 || !S.some(o => conT(o.s)) || (C.versos[v].s || []).some(conT);

// ── Dibujo ────────────────────────────────────────────────────────────────────
let nSil = [], nVerso = [], golpes = [];    // nodos por sílaba y por verso · golpes: [{ seg, el }]
function pintar() {
    indexar();
    const filas = paso === 2 && C.fuente === 'cancion'; document.body.classList.toggle('filas', filas);
    if (filas) {      // redibujar no mueve la página: queda en el mismo lugar y no vuelve al verso del cursor
        const y = $('zona').scrollTop, v = marcado.v;
        window.pintarFilas(); tamano(); $('zona').scrollTop = y;
        marcado = { n: -1, v }; nVerso[v]?.classList.add('aqui'); marcar(posicion()); return;
    }
    const U = ubicarPalmas(), enSil = new Map(), antes = new Map(), fin = new Map();
    const poner = (m, k, j) => m.set(k, [...(m.get(k) || []), j]);
    U.forEach((u, j) => { if (u.sil !== undefined) enSil.set(u.sil, j); else if (u.antes !== undefined) poner(antes, u.antes, j); else if (u.fin !== undefined) poner(fin, u.fin, j); });
    const sola = L => (L || []).map(j => `<span class="k palma" data-j="${j}"><span>👏</span></span>`).join('');
    const hueco = (a, b) => paso === 3 ? `<span class="hueco" data-a="${a}" data-b="${b}" title="Agregar una palma aquí"></span>` : '';
    let n = 0, h = '', abierta = false;
    C.versos.forEach((ve, v) => {
        if (!ve.s?.length) { if (abierta) h += '<div class="verso pasa"></div>'; abierta = false; return; }
        const vis = versoVisible(v), n0 = n;
        let l = '';
        ve.s.forEach((s, i) => {
            const k = n++;
            if (s.p || !i) l += (i ? '</span> ' : '') + hueco(k - 1, k) + '<span class="pal">';
            l += sola(antes.get(k)) + `<span class="sil${enSil.has(k) ? ' k' : ''}${conT(s) ? ' marcada' : ''}${/\s/.test(s.x) ? ' junta' : ''}" data-n="${k}"${enSil.has(k) ? ` data-j="${enSil.get(k)}"` : ''}>${esc(s.x)}</span>`;
        });
        if (vis) { h += `<div class="verso" data-v="${v}" data-n0="${n0}">${l}</span> ${sola(fin.get(v))}${hueco(n - 1, n)}</div>`; abierta = true; }
    });
    const port = paso ? '' : `<div class="portada">${esc(cancion?.nombre || '')}${cancion?.artista ? `<small>${esc(cancion.artista)}</small>` : ''}</div>`;
    $('letra').innerHTML = port + h;
    nSil = []; nVerso = []; golpes = [];
    document.querySelectorAll('#letra .sil').forEach(e => { nSil[+e.dataset.n] = e; });
    document.querySelectorAll('#letra .verso[data-v]').forEach(e => { nVerso[+e.dataset.v] = e; });
    document.querySelectorAll('#letra .k').forEach(e => golpes.push({ seg: C.palmas[+e.dataset.j], el: e }));
    marcado = { n: -1, v: -1 };
    tamano();
    marcar(posicion());
}
// La letra lo más grande posible con cada verso en una línea; si quedara muy chica, los versos largos bajan de línea
function tamano() {
    const z = $('zona'), L = $('letra');
    if (paso) { document.documentElement.style.removeProperty('--fs'); L.style.fontSize = ''; return; }
    const ancho = z.clientWidth - 60, alto = z.clientHeight; if (ancho <= 0 || alto <= 0) return;
    L.style.fontSize = '40px'; L.style.width = 'max-content'; L.style.maxWidth = 'none';
    const w = Math.max(1, ...[...L.children].map(e => e.scrollWidth), L.offsetWidth);
    L.style.width = ''; L.style.maxWidth = '';
    const cabe = 40 * ancho / w, tope = alto / 7;
    L.style.fontSize = Math.max(Math.min(24, tope), Math.min(cabe, tope)).toFixed(1) + 'px';
}
new ResizeObserver(() => { if (document.body.classList.contains('filas')) { manualHasta = Date.now() + 500; pintar(); } tamano(); marcado.v = -1; marcar(posicion()); window.dibujarOnda?.(); }).observe($('zona'));

let marcado = { n: -1, v: -1 }, manualHasta = 0;
function marcar(seg) {
    let n = -1;
    for (const o of S) if (conT(o.s) && o.s.t <= seg + 0.02) { if (n < 0 || o.s.t >= S[n].s.t) n = o.n; }
    // El verso que se mira: el de la sílaba que suena; al terminar, el que viene apenas falte un compás
    let v = n >= 0 ? S[n].v : -1;
    const sig = S.find(o => conT(o.s) && o.s.t > seg + 0.02);
    if (sig && sig.v !== v && sig.s.t - seg < Math.min(2, pulsoSeg(seg) * (mapa ? mapa.cifraEn(1) : 3)) && (n < 0 || seg - S[n].s.t > 0.35)) v = sig.v;
    if (n !== marcado.n) {
        nSil[marcado.n]?.classList.remove('on');
        nSil.forEach((e, i) => { const ya = i <= n; if (e && e._ya !== ya) { e._ya = ya; e.classList.toggle('ya', ya); } });
        nSil[n]?.classList.add('on');
    }
    if (v !== marcado.v) {
        nVerso[marcado.v]?.classList.remove('aqui'); nVerso[v]?.classList.add('aqui');
        if (nVerso[v] && Date.now() > manualHasta) nVerso[v].scrollIntoView({ block: 'center', behavior: marcado.v < 0 ? 'auto' : 'smooth' });
    }
    marcado = { n, v };
    if (paso === 2) window.cursorFilas?.(seg);
    const sonando = SEGUIR ? remoto?.tocando : tocando;
    for (const g of golpes) g.el.classList.toggle('golpe', !!sonando && seg >= g.seg - 0.01 && seg < g.seg + 0.2);
}
['wheel', 'touchmove'].forEach(ev => $('zona').addEventListener(ev, () => { manualHasta = Date.now() + 3500; }, { passive: true }));

// ── Sonido ────────────────────────────────────────────────────────────────────
let ctx = null, gMaster = null, gVoz = null, gPalmas = null;
const grab = { g: null, duracion: 0 };       // el reproductor (comun/grabacion-tono.js)
let tocando = false, pos = 0, vel = 1, karaoke = false, cargandoN = 0, clicOn = false;
let palmasOn = localStorage.getItem('canto_palmas') !== 'no', volPalmas = +(localStorage.getItem('canto_vol_palmas') ?? 80);
function audioCtx() {
    if (ctx) return ctx;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    // Un tope a la salida: la palma va fuerte sobre la canción sin que el sonido se reviente
    const tope = ctx.createDynamicsCompressor(); tope.threshold.value = -3; tope.knee.value = 0; tope.ratio.value = 20; tope.attack.value = 0.001; tope.release.value = 0.08;
    gMaster = ctx.createGain(); gMaster.connect(tope).connect(ctx.destination);
    gVoz = ctx.createGain(); gVoz.connect(gMaster);
    gPalmas = ctx.createGain(); gPalmas.connect(gMaster);
    reproductorNuevo();
    volumenPalmas();
    // El volumen del Entrenador, que en clase maneja el celular
    Volumen.alCambiar(() => gMaster.gain.setTargetAtTime(Volumen.nivel(), ctx.currentTime, 0.02));
    return ctx;
}
// Uno por audio: una descarga que llega tarde queda en el suyo y no pisa al vigente
function reproductorNuevo() {
    const g = grab.g = GrabacionTono.crear(ctx, gVoz);
    g.alTerminar = () => { if (g !== grab.g) return; detener(); pos = 0; marcar(0); pintarBarra(); };
    grab.duracion = 0;
    return g;
}
function volumenPalmas() { if (gPalmas) gPalmas.gain.value = Math.pow(volPalmas / 80, 1.5) * 2.4; }
// La palmada del Ritmo del Entrenador (ritmo-render.js, copia: ráfagas cortas de ruido y una cola)
let ruido = null;
function palmada(t) {
    if (!ruido) {
        const sr = ctx.sampleRate, n = Math.ceil(sr * 0.2); ruido = ctx.createBuffer(1, n, sr);
        const d = ruido.getChannelData(0);
        for (let i = 0; i < n; i++) {
            const x = i / sr; let e = 0.28 * Math.exp(-x * 22);
            for (const r of [0, 0.009, 0.018, 0.027]) if (x >= r) e += Math.exp(-(x - r) * 300);
            d[i] = (Math.random() * 2 - 1) * Math.min(e, 1);
        }
    }
    const src = ctx.createBufferSource(); src.buffer = ruido;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 0.7;
    src.connect(bp).connect(gPalmas); src.start(Math.max(t, ctx.currentTime));
    return src;
}
function tic(t, fuerte, destino) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'square'; o.frequency.value = fuerte ? 1500 : 1000;
    t = Math.max(t, ctx.currentTime);
    g.gain.setValueAtTime(fuerte ? 0.3 : 0.17, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    o.connect(g).connect(destino || gMaster); o.start(t); o.stop(t + 0.05);
    return o;
}
// Palmas (y clic) se programan un poco antes, a la hora exacta en que sonará ese segundo de la grabación
// Más lento, el estirado saca cada golpe un poco antes de lo que informa (medido: 33 ms al 70 %, 83 ms al 50 %; al 100 %, nada).
// En segundos de la grabación: lo que se oye va adelantado esto
const adelanto = () => 0.08 * (1 - vel);
const horaDe = seg => grab.g.aCtx(seg - adelanto());
const oidoReal = () => { const s = grab.g?.oido(); return s === null || s === undefined ? null : s + adelanto(); };
let progHasta = 0, relojT = null, programados = [];
function programar() {
    const ahora = oidoReal(); if (ahora === null) return;
    const hasta = ahora + 0.35 * vel;
    if (hasta <= progHasta) return;
    const desde = progHasta, anotar = (seg, src) => { programados.push({ seg, src }); };
    if (palmasOn && volPalmas > 0) C.palmas.forEach(s => { if (s >= desde && s < hasta) anotar(s, palmada(horaDe(s))); });
    // El clic entero al editar; al mirar una grabación hecha con clic, solo su compás de entrada (en ella no se oye)
    const entrada = !clicOn && C.fuente === 'grabacion' && C.grab?.clic;
    if (mapa && (clicOn || entrada)) for (let p = Math.ceil(mapa.pulsoDeSeg(desde) - 1e-6); ; p++) {
        const s = mapa.segDePulso(p); if (s >= hasta || (entrada && p >= 0)) break;
        if (s >= desde) anotar(s, tic(horaDe(s), mapa.compasDePulso(p).tiempo === 1));
    }
    progHasta = hasta;
    programados = programados.filter(x => x.seg > ahora - 1);
}
function olvidarProgramados() {
    const ahora = oidoReal() ?? Infinity;
    programados.forEach(x => { if (x.seg > ahora) try { x.src.stop(); } catch (_) {} });
    programados = []; progHasta = oidoReal() ?? 0;
}
const posicion = () => SEGUIR ? remotoSeg() : (tocando ? oidoReal() ?? pos : pos);

async function urlAudio() {
    if (C.fuente === 'grabacion') {
        if (!C.grab?.path) return null;
        await Privados.preparar('curso-archivos', [C.grab.path]);
        return Privados.url('curso-archivos', C.grab.path);
    }
    const aud = recursos.filter(a => a.tipo === 'audio' && a.storage_path).sort((a, b) => (a.orden || 0) - (b.orden || 0));
    const mel = aud.find(a => a.rol === 'melodia') || aud.find(a => a.rol !== 'karaoke' && a.rol !== 'segunda'), kar = aud.find(a => a.rol === 'karaoke');
    $('b-kar').hidden = !(mel && kar); if (!kar) karaoke = false;
    const a = karaoke || !mel ? kar : mel;
    return a ? PUB + a.storage_path.split('/').map(encodeURIComponent).join('/') : null;
}
async function cargarAudio() {
    if (SEGUIR) return;
    const n = ++cargandoN; $('b-play').disabled = true; $('b-kar').hidden = true;
    const nuevoBuf = C.fuente === 'grabacion' && window.grabacionLista?.();      // recién grabada, aún sin subir
    try {
        audioCtx(); if (tocando) detener();
        const g = reproductorNuevo();
        if (nuevoBuf) { g.buffer = nuevoBuf; g.url = 'propia'; g.duracion = nuevoBuf.duration; aviso(''); }
        else {
            const url = await urlAudio();
            if (n !== cargandoN) return;
            if (!url) { aviso(''); pintarBarra(); window.dibujarOnda?.(true); return; }
            aviso('Preparando el audio…');
            await g.cargar(url, x => { if (n === cargandoN) aviso(`Preparando el audio… ${Math.round(x * 100)} %`); });
            if (n !== cargandoN) return;
            aviso('');
        }
        grab.duracion = g.duracion; if (todoAlDia()) pintar(); $('b-play').disabled = false;
        GrabacionTono.cargarLib().catch(() => {});
    } catch (e) {
        if (n === cargandoN) aviso(C.fuente === 'grabacion' ? 'No se pudo abrir tu grabación. Revisa la conexión y que tu cuenta esté abierta en este equipo.' : 'No se pudo abrir el audio de la canción. Revisa la conexión.', { mal: true });
    }
    pintarBarra(); window.dibujarOnda?.(true);
}
let arrancando = false;
async function tocar(desde = pos) {
    if (!grab.g?.buffer || arrancando) return false;
    arrancando = true;
    try {
        await ctx.resume();
        if (desde >= grab.duracion - 0.05) desde = 0;
        olvidarProgramados();
        await grab.g.tocar(desde, 0, vel, null, { en: ctx.currentTime + 0.2 });     // a la hora exacta: las palmas calzan desde el primer instante
        tocando = true; pos = desde; progHasta = desde; manualHasta = 0;
        clearInterval(relojT); relojT = setInterval(programar, 40); programar();
    } catch (e) { breve('No se pudo reproducir. Revisa la conexión.', true); }
    finally { arrancando = false; }
    pintarPlay();
    return tocando;
}
function detener() {
    if (tocando) pos = oidoReal() ?? pos;
    olvidarProgramados(); clearInterval(relojT);
    tocando = false; grab.g?.detener();
    pintarPlay();
}
const alternar = () => tocando ? detener() : tocar();
function ir(seg, quieta) {
    if (SEGUIR) return;
    seg = Math.max(0, Math.min(seg, Math.max(0, grab.duracion - 0.05)));
    manualHasta = quieta ? Date.now() + 1500 : 0;      // quieta: el clic fue en la letra, ya está a la vista
    if (tocando) tocar(seg).then(() => { if (quieta) manualHasta = Date.now() + 1500; }); else { pos = seg; marcado.v = -1; marcar(pos); pintarBarra(); window.dibujarOnda?.(); }
}
function ponerVel(v) {
    v = Math.max(0.4, Math.min(1.2, Math.round(v * 20) / 20)); if (v === vel) return;
    if (tocando) olvidarProgramados();
    vel = v; if (tocando) grab.g.velocidad(v);
    $('v-txt').textContent = Math.round(v * 100) + ' %';
}
function pintarPlay() { $('b-play').innerHTML = `<svg viewBox="0 0 24 24">${tocando ? '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>' : '<path d="M8 5.5v13l10.5-6.5z"/>'}</svg>`; }
function pintarBarra() {
    const d = grab.duracion, t = posicion(), p = d ? Math.min(100, t / d * 100) : 0;
    $('avance-fill').style.width = $('avance-punto').style.left = p + '%';
    $('t-act').textContent = fmtT(t); $('t-dur').textContent = fmtT(d);
}
(function cuadro() {
    if (tocando || (SEGUIR && remoto)) { marcar(posicion()); if (!SEGUIR) { pintarBarra(); window.dibujarOnda?.(); } }
    requestAnimationFrame(cuadro);
})();

// ── Barra y teclas ────────────────────────────────────────────────────────────
pintarPlay();
$('b-palmas').classList.toggle('on', palmasOn); $('vol-palmas').value = volPalmas;
$('b-play').onclick = e => { e.currentTarget.blur(); alternar(); };
$('b-inicio').onclick = e => { e.currentTarget.blur(); ir(0); };
function estrofaSiguiente() {
    const t = posicion() + 1.05, ini = [];
    let abre = true;
    C.versos.forEach(ve => { if (!ve.s?.length) { abre = true; return; } const s = ve.s.find(conT); if (s && abre) { ini.push(s.t); abre = false; } });
    const x = ini.find(y => y > t); if (x !== undefined) ir(x - 1);
}
$('b-estrofa').onclick = e => { e.currentTarget.blur(); estrofaSiguiente(); };
$('v-menos').onclick = e => { e.currentTarget.blur(); ponerVel(vel - 0.05); };
$('v-mas').onclick = e => { e.currentTarget.blur(); ponerVel(vel + 0.05); };
$('b-palmas').onclick = e => { e.currentTarget.blur(); palmasOn = !palmasOn; localStorage.setItem('canto_palmas', palmasOn ? 'si' : 'no'); e.currentTarget.classList.toggle('on', palmasOn); if (tocando) olvidarProgramados(); };
$('vol-palmas').oninput = e => { volPalmas = +e.target.value; localStorage.setItem('canto_vol_palmas', volPalmas); volumenPalmas(); };
$('vol-palmas').onchange = e => e.target.blur();
$('b-clic').onclick = e => { e.currentTarget.blur(); clicOn = !clicOn; e.currentTarget.classList.toggle('on', clicOn); if (tocando) olvidarProgramados(); };
$('b-kar').onclick = async e => {
    e.currentTarget.blur(); karaoke = !karaoke; $('b-kar').classList.toggle('on', karaoke);
    const n = cargandoN;
    try { const u = await urlAudio(); if (u && n === cargandoN) await grab.g.cambiar(u); }
    catch (_) { karaoke = !karaoke; $('b-kar').classList.toggle('on', karaoke); breve('No se pudo abrir el otro audio.', true); }
};
$('b-editar').hidden = Q.get('editar') !== '1';
$('b-editar').onclick = () => { detener(); window.parent.postMessage({ tipo: 'canto-editar', id: assetId }, '*'); };
$('avance').addEventListener('pointerdown', e => {
    if (!grab.duracion) return;
    const en = ev => { const r = $('avance').getBoundingClientRect(); return Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * grab.duracion; };
    const seguia = tocando; if (seguia) detener();
    ir(en(e)); $('avance').setPointerCapture(e.pointerId);
    const mover = ev => ir(en(ev));
    $('avance').addEventListener('pointermove', mover);
    const fin = () => { $('avance').removeEventListener('pointermove', mover); if (seguia) tocar(); };
    $('avance').addEventListener('lostpointercapture', fin, { once: true });
});
function tecla(key) {
    if (key === ' ' || /^k$/i.test(key)) alternar();
    else if (/^j$/i.test(key)) ir(posicion() - 5);
    else if (/^l$/i.test(key)) ir(posicion() + 5);
    else if (key === '{') ponerVel(vel - 0.05);
    else if (key === '}') ponerVel(vel + 0.05);
    else if (key === '+') ponerVel(1);
    else if (key === 'Home') ir(0);
    else return false;
    return true;
}
const escribiendo = e => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName || '') && e.target.type !== 'range';
document.addEventListener('keydown', e => {
    if (SEGUIR || escribiendo(e) || e.ctrlKey || e.metaKey || e.altKey) return;
    if (window.teclaEditor?.(e)) { e.preventDefault(); return; }
    if (tecla(e.key)) { e.preventDefault(); return; }
    // Dentro del Entrenador: las demás teclas (Esc, ← →…) son las suyas
    if (VER && window.parent !== window && !e.shiftKey) window.parent.postMessage({ tipo: 'canto-tecla-padre', key: e.key }, '*');
});
// Al mirar: tocar una sílaba lleva ahí
$('letra').addEventListener('click', e => {
    if (paso || SEGUIR) return;
    const s = e.target.closest('.sil'), o = s && S[+s.dataset.n];
    if (o && conT(o.s)) ir(o.s.t - 0.05);
});

// ── Dentro del Entrenador y en la Pizarra ─────────────────────────────────────
window.cantoEstado = () => ({ seg: posicion(), tocando, vel });      // la copia de la Pizarra la pide el Entrenador
const remotoSeg = () => !remoto ? 0 : remoto.seg + (remoto.tocando ? Math.max(0, (Date.now() - remoto.enviado) / 1000) * remoto.vel : 0);
window.addEventListener('message', e => {
    const m = e.data || {};
    if (e.source === window.parent && m.tipo === 'canto-seg' && SEGUIR) remoto = { seg: +m.seg || 0, tocando: !!m.tocando, vel: +m.vel || 1, enviado: +m.enviado || Date.now() };
    else if (e.source === window.parent && m.tipo === 'canto-tecla' && !SEGUIR) tecla(m.key);
    else if (e.source === window.parent && m.tipo === 'canto-tema') { document.body.classList.toggle('claro', !!m.claro); }
});
window.UnSonido?.alDetener(() => { window.cortarGrabacion?.(); detener(); }, () => tocando);

// ── Abrir ─────────────────────────────────────────────────────────────────────
function tomarContenido(txt) {
    let d = null; try { d = JSON.parse(txt || 'null'); } catch (_) {}
    C = { ...vacio(), ...(d || {}) };
    C.versos = C.versos || []; C.palmas = C.palmas || []; C.dif = C.dif || {};
    if (d?.tiempos && !d.patron) C.patron = { c: 1, p: d.tiempos.map(t => '0:' + t) };      // guardado antes de OR
    delete C.tiempos;
    armarMapa(); todoAlDia();
}
async function leerRecursos() {
    const { data, error } = await sb.from('repertorio_assets').select('id, tipo, rol, etiqueta, storage_path, orden, contenido, synced')
        .eq('cancion_id', cancionId).in('tipo', ['letra', 'audio', 'tempo', 'melodia']);
    if (error) throw error;
    recursos = data || [];
}
async function abrir() {
    try {
        let fila = null;
        if (assetId) {
            const { data, error } = await sb.from('repertorio_assets').select('id, cancion_id, etiqueta, contenido').eq('id', assetId).maybeSingle();
            if (error) throw error;
            if (!data) { aviso('Este Canto con palmas ya no existe.'); return; }
            fila = data; cancionId = data.cancion_id; existe = true;
        }
        if (!cancionId) { aviso('Ábrelo desde una canción de la Biblioteca.'); return; }
        const [rc] = await Promise.all([sb.from('repertorio_canciones').select('id, nombre, artista').eq('id', cancionId).maybeSingle(), leerRecursos()]);
        if (rc.error) throw rc.error;
        cancion = rc.data || { nombre: 'Canción' };
        $('nombre').textContent = cancion.nombre;
        tomarContenido(fila?.contenido);
        $('etiqueta').value = fila?.etiqueta || '';
        aviso('');
        if (!VER) await window.abrirEditor(fila);
        pintar();
        if (VER && !S.some(o => conT(o.s))) aviso('Todavía le falta algo: ábrelo con ✏️ en la Biblioteca.');
        await cargarAudio();
        AlDia.conectar(sb);
        AlDia.escuchar(alDia);
    } catch (e) { console.error(e); aviso('No se pudo abrir. Revisa la conexión y vuelve a intentarlo.', { mal: true }); }
}
// Regla 12: lo guardado en otra pestaña o equipo llega solo, sin cortar lo que suena
async function alDia(m) {
    if (m.cancion !== cancionId) return;
    if (m.tipo === 'canto' && m.id === assetId) {
        const { data } = await sb.from('repertorio_assets').select('etiqueta, contenido').eq('id', assetId).maybeSingle();
        if (!data) return;
        if (!VER) { window.cantoCambioAfuera(data); return; }
        const antes = C.fuente + (C.grab?.path || '');
        tomarContenido(data.contenido); aviso(''); pintar();
        if (C.fuente + (C.grab?.path || '') !== antes) { detener(); cargarAudio(); }
    } else if (['tempo', 'letra', 'audio', 'melodia'].includes(m.tipo)) {
        const audAntes = JSON.stringify(recursos.filter(a => a.tipo === 'audio').map(a => a.storage_path));
        try { await leerRecursos(); } catch (_) { return; }
        armarMapa();
        if (VER && todoAlDia()) pintar();
        if (!VER) window.recursosCambiaron?.(m.tipo);
        if (C.fuente === 'cancion' && m.tipo === 'audio' && !tocando && JSON.stringify(recursos.filter(a => a.tipo === 'audio').map(a => a.storage_path)) !== audAntes) cargarAudio();
    }
}
// 📍 ⌨ Anotar rápido: qué tenía abierto
window.anotarContexto = () => [`Canto con palmas${cancion ? ` de "${cancion.nombre}"` : ''}`, ['mirando', 'paso ① Preparar', 'paso ② Sílabas y palmas', 'paso ③ Palmas'][paso],
    C.fuente === 'grabacion' ? 'mi grabación' : 'la canción', marcado.n >= 0 && S[marcado.n] ? `en "${C.versos[S[marcado.n].v].x}"` : '', fmtT(posicion()), tocando ? 'sonando' : 'detenido',
    assetId ? `[recurso ${assetId}]` : ''].filter(Boolean).join(' · ');
window.addEventListener('DOMContentLoaded', abrir);
