// Paginitas para compartir (deudas NF, NG y NH). WhatsApp arma su cuadro leyendo el título fijo de la página (no ejecuta
// JavaScript): por eso cada cosa que se comparte tiene la suya. Solo llevan a la versión del estudiante (p/ t/ c/ m/ l/).
//   a/<id del arreglo>-<instrumento>/ · a/<id de la canción>-cancion/ · a/<id de la tablatura>-tab/ · …-tab-<sección>/
//   a/<id de la melodía>-melodia-piano/ · …-melodia-metal/ · a/<id del ritmo de cajón>-ritmo/
// La corre .github/workflows/paginas-compartir.yml cada cierto rato; a mano: node herramientas/paginas-compartir.js
const fs = require('fs'), path = require('path');
const RAIZ = path.dirname(__dirname), SITIO = 'https://patolastra.github.io/profe-apps/';
globalThis.window = globalThis;
require('../comun/nombre-asset.js');          // la regla única de nombres (partesAsset)
const { slugPaginita } = require('../comun/paginitas.js');

const cfg = fs.readFileSync(path.join(RAIZ, 'supabase', 'config.js'), 'utf8');
const URL_SB = cfg.match(/https:\/\/[a-z0-9]+\.supabase\.co/)[0], LLAVE = cfg.match(/sb_publishable[\w-]+/)[0];   // la pública
async function leer(consulta) {               // de a 1000 filas (tope de Supabase)
    const todo = [];
    for (let i = 0; ; i += 1000) {
        const r = await fetch(`${URL_SB}/rest/v1/${consulta}&order=id&limit=1000&offset=${i}`, { headers: { apikey: LLAVE } });
        if (!r.ok) throw new Error(`${r.status} ${consulta}`);
        const filas = await r.json(); todo.push(...filas);
        if (filas.length < 1000) return todo;
    }
}

const ARR = { piano: ['Piano', 'p'], cajon: ['Cajón', 'c'], metal: ['Metalófono', 'm'], guitarra: ['Guitarra', 't'], ukelele: ['Ukelele', 't'], bajo: ['Bajo', 't'] };
function instrumentosArreglo(a) {             // la misma regla del Mapa del Editor de arreglos (instUsados)
    let d = null; try { d = JSON.parse(a.contenido || 'null'); } catch (_) {}
    if (!d) return [];
    const usa = { piano: d.secciones?.length || d.orden?.length, cajon: d.cajon, metal: d.metal, guitarra: d.cuerdas?.guitarra, ukelele: d.cuerdas?.ukelele, bajo: d.cuerdas?.bajo };
    return Object.keys(ARR).filter(k => usa[k]);
}

const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// "Tablatura · Quintas · Estrofa y coro". Un acorde suelto ("C", "F#m") o "TABSYNC" no le dicen nada al estudiante (PO)
function detalleDe(que, a) {
    const p = partesAsset(a), sirve = !/^(tabsync|[A-G][#b♯♭]?(m|maj)?7?)$/i.test(p.descripcion);
    return [que === 'Melodía' && p.clase ? '' : que, p.clase, sirve ? p.descripcion : ''].filter(Boolean).join(' · ');
}
const conEtiqueta = (n, a) => [n, (a.etiqueta || '').trim()].filter(Boolean).join(' — ');   // como se titula en la app
const consulta = q => Object.entries(q).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
function pagina(ruta, titulo, detalle, carpeta, q, conVersion) {
    const destino = JSON.stringify(`../../${carpeta}/?${consulta(q)}`).replace(/</g, '\\u003c');
    return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(detalle)}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(detalle)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITIO}a/${ruta}/">
<script>location.replace(${destino}${conVersion ? " + location.search.replace('?', '&')" : ''});</script>
</head>
<body></body>
</html>
`;
}

(async () => {
    const canciones = new Map((await leer('repertorio_canciones?select=id,nombre')).map(c => [c.id, c.nombre]));
    const assets = await leer('repertorio_assets?tipo=in.(arreglo,tab,melodia,metalofono,cajon)&select=*');
    const letras = await leer('repertorio_assets?tipo=eq.letra&select=id,cancion_id,estado');
    const paginas = new Map();
    const poner = (ruta, ...x) => { if (/^[a-z0-9-]+$/.test(ruta) && !paginas.has(ruta)) paginas.set(ruta, pagina(ruta, ...x)); };
    for (const l of letras) {                  // la ✂ versión va en la dirección (?v=) y pasa tal cual a Cantar
        const n = canciones.get(l.cancion_id);
        if (n && l.estado !== 'archivado') poner(`${l.cancion_id}-cancion`, n, 'Canción para cantar y ensayar, con letra y audio', 'l', { a: l.cancion_id, n }, true);
    }
    for (const a of assets) {
        const n = canciones.get(a.cancion_id);
        if (!n || a.estado === 'archivado') continue;
        if (a.tipo === 'arreglo') {
            for (const k of instrumentosArreglo(a)) poner(`${a.id}-${k}`, `${n} · ${ARR[k][0]}`, 'Arreglo para ensayar con la canción', ARR[k][1],
                { r: a.id, ...(ARR[k][1] === 't' ? { i: k } : {}), n });
        } else if (a.tipo === 'cajon') {
            poner(`${a.id}-ritmo`, `${n} · Cajón`, detalleDe('Ritmo', a), 'c', { a: a.id, n: conEtiqueta(n, a) });
        } else if (a.storage_path && a.tipo !== 'tab') {       // Melodía del Editor o MIDI de metalófono: la regla de la ficha
            let inst = []; try { inst = JSON.parse(a.contenido || '{}').inst || []; } catch (_) {}
            const mel = a.tipo === 'melodia', q = { a: a.id, n: conEtiqueta(n, a) };
            if (mel && (inst.includes('piano') || inst.includes('melodica'))) poner(`${a.id}-melodia-piano`, `${n} · Piano`, detalleDe('Melodía', a), 'p', q);
            if (!mel || !inst.length || inst.includes('metalofono')) poner(`${a.id}-melodia-metal`, `${n} · Metalófono`, detalleDe('Melodía', a), 'm', q);
        } else if (a.storage_path) {
            const p = partesAsset(a), inst = p.instrumento === 'Tab' ? 'Tablatura' : p.instrumento;
            const detalle = detalleDe('Tablatura', a);
            poner(`${a.id}-tab`, `${n} · ${inst}`, detalle, 't', { a: a.id });
            for (const s of a.tab_sync?.secciones || []) {
                const sl = slugPaginita(s.nombre);
                if (sl) poner(`${a.id}-tab-${sl}`, `${n} · ${inst} · ${s.nombre}`, detalle, 't', { a: a.id, s: s.nombre });
            }
        }
    }
    let hechas = 0;
    for (const [ruta, texto] of paginas) {
        const f = path.join(RAIZ, 'a', ruta, 'index.html');
        if (fs.existsSync(f) && fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n') === texto) continue;
        fs.mkdirSync(path.dirname(f), { recursive: true });
        fs.writeFileSync(f, texto); hechas++;
        console.log('Lista:', `a/${ruta}/`);
    }
    console.log(`${hechas} nuevas o cambiadas, de ${paginas.size}`);   // nunca se borran: puede haber links ya compartidos
})().catch(e => { console.error(e); process.exit(1); });
