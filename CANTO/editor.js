// 👏 Canto con palmas (deuda OM) — los tres pasos: ① audio, ② sílabas, ③ palmas; onda, deshacer y guardar.
'use strict';
const pausaR = ms => new Promise(r => setTimeout(r, ms));
let sel = -1;                    // sílaba elegida (n)
let marcando = null;             // ● Marcar: { n: la que viene } · compases: { unos: [seg] }
let letraVersos = [];            // [{ x, seg }] de la letra sincronizada: para saber desde dónde partir
let grabando = null;             // grabación en curso
let bufPropio = null, mp3Propio = null;     // recién hecha: suena desde aquí mientras se sube
window.grabacionLista = () => (C.grab && !C.grab.path ? bufPropio : null);

// ── Letra → versos ────────────────────────────────────────────────────────────
const letraDe = () => recursos.find(a => a.tipo === 'letra');
const lineasLetra = () => {
    const a = letraDe(); if (!a) return [];
    const t = (a.contenido || '').trim() ? a.contenido : (a.synced || '').replace(/\[[^\]]*\]/g, '');
    const L = t.split('\n').map(x => x.trim());
    while (L.length && !L[0]) L.shift(); while (L.length && !L[L.length - 1]) L.pop();
    return L;
};
function leerTiemposLetra() {
    letraVersos = [];
    (letraDe()?.synced || '').split('\n').forEach(l => {
        const m = l.match(/^\[(\d+):(\d+(?:\.\d+)?)[^\]]*\](.*)$/);
        if (m && m[3].trim()) letraVersos.push({ x: m[3].trim(), seg: +m[1] * 60 + +m[2] });
    });
}
// La letra manda: un verso que sigue igual conserva sus sílabas y marcas; uno nuevo o cambiado se divide de nuevo
function versosDeLetra(L, viejos = []) {
    const n = L.length, m = viejos.length, T = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
    const igual = (i, j) => L[i] === (viejos[j].x || '');
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) T[i][j] = igual(i, j) ? T[i + 1][j + 1] + 1 : Math.max(T[i + 1][j], T[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < n) {
        if (j < m && igual(i, j)) { out.push(viejos[j]); i++; j++; }
        else if (j < m && T[i][j + 1] >= T[i + 1][j]) j++;
        else { out.push(L[i] ? { x: L[i], s: Silabas.verso(L[i]) } : { x: '' }); i++; }
    }
    return out;
}
// ── Lo que necesita (OQ, decisión del PO): letra, tempo en la Ficha y rítmica; sin las tres no se crea ──
const melodias = () => recursos.filter(a => a.tipo === 'melodia').map(a => ({ a, d: datosMelodia(a) }));
const falta = () => C.fuente === 'grabacion' ? null : !C.versos.length ? 'letra' : !mapa ? 'tempo' : !golpesMelodia() ? 'ritmo' : null;
function completar() {
    if (!C.versos.length) { C.versos = versosDeLetra(lineasLetra()); indexar(); }
    if (C.fuente !== 'cancion') return;
    if (!C.melodia) { const L = melodias().filter(m => melodiaSirve(m.d)); if (L.length === 1) C.melodia = L[0].a.id; }
    calzar();
    if (!C.auto && mapa) {      // palmas puestas a mano antes de OR: quedan como cambios sueltos sobre el ritmo
        const P = C.palmas; C.auto = true; todoAlDia(); const E = C.palmas, clave = s => { const p = Math.round(mapa.pulsoDeSeg(s) * 4) / 4, c = mapa.compasDePulso(p).compas; return `${c}:${p - mapa.pulsoDeCompas(c)}`; }, a = new Set(P.map(clave)), b = new Set(E.map(clave));
        a.forEach(k => { if (!b.has(k)) C.dif[k] = 1; }); b.forEach(k => { if (!a.has(k)) C.dif[k] = 0; });
    }
}
const letraDistinta = () => { const L = lineasLetra(); return L.length > 0 && JSON.stringify(L) !== JSON.stringify(C.versos.map(v => v.x || '')); };

// ── Deshacer y guardar (solo) ─────────────────────────────────────────────────
const hist = { antes: [], despues: [], actual: '' };
const foto = () => JSON.stringify({ melodia: C.melodia || null, mi: C.mi, tempo: C.tempo, patron: C.patron, dif: C.dif, auto: C.auto, versos: C.versos, palmas: C.palmas });
function cambio(op = {}) {
    indexar(); silabasAlDia();
    if (C.auto && !op.sinPalmas) palmasSolas();
    const f = foto();
    if (f !== hist.actual) { hist.antes.push(hist.actual); if (hist.antes.length > 150) hist.antes.shift(); hist.actual = f; hist.despues = []; }
    pintar(); pintarSel(); pintarPanel(); dibujarOnda(); porGuardar();
}
function deshacer(rehacer) {
    if (marcando || grabando) return;
    const de = rehacer ? hist.despues : hist.antes, a = rehacer ? hist.antes : hist.despues;
    if (!de.length) return;
    a.push(hist.actual); hist.actual = de.pop();
    Object.assign(C, JSON.parse(hist.actual));
    armarMapa(); todoAlDia(); hist.actual = foto(); pintar(); pintarSel(); pintarPanel(); dibujarOnda(); porGuardar();
}
function reiniciarHist() { hist.antes = []; hist.despues = []; hist.actual = foto(); }
$('b-deshacer').onclick = e => { e.currentTarget.blur(); deshacer(); };

const contenido = () => JSON.stringify(C);
let guardado = { c: '', e: '' }, guardando = null, guardarT = null;
const pendiente = () => contenido() !== guardado.c || $('etiqueta').value.trim() !== guardado.e;
// Uno nuevo se crea recién cuando tiene las tres cosas (antes, abrirlo y cerrarlo no deja nada)
const conAlgo = () => existe || !!C.grab || (!!C.melodia && !falta());
const claveBorr = () => 'canto_borrador:' + (existe ? assetId : 'nuevo:' + cancionId);
function estado(t, mal) { const e = $('estado'); e.textContent = t; e.classList.toggle('mal', !!mal); e.title = mal || ''; }
function porGuardar() {
    $('b-deshacer').disabled = !hist.antes.length;
    if (!pendiente() || !conAlgo()) return;
    estado('Sin guardar');
    try { localStorage.setItem(claveBorr(), JSON.stringify({ id: assetId, base: guardado.c, c: contenido(), e: $('etiqueta').value.trim(), h: Date.now() })); } catch (_) {}
    clearTimeout(guardarT); guardarT = setTimeout(() => { if (!marcando && !grabando) guardar(); else porGuardar(); }, 1200);
}
async function guardar() {
    clearTimeout(guardarT);
    if (guardando) { await guardando; }
    if (!pendiente() || !conAlgo()) return true;
    guardando = (async () => {
        estado('Guardando…');
        const borr = claveBorr();
        try {
            // Nunca se escribe la fila con una grabación sin subir; si entremedio se grabó otra, se sube también
            while (C.grab && !C.grab.path) {
                const g = C.grab;
                if (!mp3Propio) throw new Error('la grabación no está en este equipo');
                const path = `canto/${assetId}/${Date.now()}.mp3`;
                const { error } = await sb.storage.from('curso-archivos').upload(path, mp3Propio, { contentType: 'audio/mpeg' });
                if (error) throw error;
                g.path = path;
            }
            const c = contenido(), e = $('etiqueta').value.trim();
            if (existe) {
                const { data, error } = await sb.from('repertorio_assets').update({ contenido: c, etiqueta: e }).eq('id', assetId).select('id');
                if (error) throw error;
                if (!data?.length) throw new Error('no se encontró el recurso (¿se borró?) o este equipo no tiene la cuenta abierta');
            } else {
                const { data: h } = await sb.from('repertorio_assets').select('orden').eq('cancion_id', cancionId);
                const orden = Math.max(-1, ...(h || []).map(x => x.orden || 0).filter(o => o < 1000)) + 1;
                const { error } = await sb.from('repertorio_assets').insert({ id: assetId, cancion_id: cancionId, tipo: 'canto', etiqueta: e, contenido: c, instrumento: '', synced: '', orden, dificultad: '', nombre_archivo: '' });
                if (error) throw error;
                existe = true; history.replaceState(null, '', '?asset=' + assetId);
            }
            guardado = { c, e };
            try { localStorage.removeItem(borr); } catch (_) {}
            AlDia.avisar({ cancion: cancionId, tipo: 'canto', id: assetId });
            estado(pendiente() ? 'Sin guardar' : 'Guardado');
            if (pendiente()) porGuardar();
            return true;
        } catch (err) {
            estado('No se guardó · Reintentar', err?.message || String(err));
            return false;
        }
    })();
    const ok = await guardando; guardando = null;
    return ok;
}
$('estado').onclick = () => { if ($('estado').classList.contains('mal')) guardar(); };
$('etiqueta').oninput = porGuardar;
$('etiqueta').onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
window.addEventListener('message', async e => {       // Workspace: al cerrar la pestaña se guarda lo pendiente
    if (e.data?.tipo !== 'ws-guardar' || e.source !== window.parent) return;
    // Preparar y subir una grabación larga puede tardar: se avisa que sigue, para que la pestaña no se cierre antes
    const sigue = () => window.parent.postMessage({ tipo: 'ws-guardando', reqId: e.data.reqId }, '*'), late = setInterval(sigue, 4000);
    sigue(); pararMarcar();
    let ok = true;
    try { await cortarGrabacion(); detener(); ok = VER ? true : await guardar(); } catch (_) { ok = false; }
    clearInterval(late);
    window.parent.postMessage({ tipo: 'ws-guardado', reqId: e.data.reqId, ok: ok !== false }, '*');
});
window.addEventListener('beforeunload', e => { if (!VER && window.parent === window && (grabando || preparando || (pendiente() && conAlgo()))) { e.preventDefault(); e.returnValue = ''; } });
// Guardado en otra pestaña o equipo: se toma si aquí no hay nada a medias
window.cantoCambioAfuera = async d => {
    if (d.contenido === guardado.c && (d.etiqueta || '') === guardado.e) return;
    // Puede ser el eco de un guardado de aquí: se lee de nuevo cuando ya no hay ninguno en camino
    do {
        if (guardando) await guardando;
        const antesG = guardado, r = await sb.from('repertorio_assets').select('etiqueta, contenido').eq('id', assetId).maybeSingle();
        if (!r.data) return;
        d = guardando || guardado !== antesG ? null : r.data;
    } while (!d);
    if (d.contenido === guardado.c && (d.etiqueta || '') === guardado.e) return;
    if (pendiente() || marcando || grabando || preparando) { breve('Se cambió en otra pestaña o equipo. Aquí hay cambios sin guardar: queda lo último que se guarde.', true); return; }
    const antes = C.fuente + (C.grab?.path || '');
    tomarContenido(d.contenido); $('etiqueta').value = d.etiqueta || ''; guardado = { c: contenido(), e: d.etiqueta || '' };
    sel = -1; reiniciarHist(); pintar(); pintarPanel(); dibujarOnda();
    if (C.fuente + (C.grab?.path || '') !== antes) { detener(); cargarAudio(); }
};
window.recursosCambiaron = tipo => {
    if (tipo === 'letra') leerTiemposLetra();
    if (C.fuente === 'cancion' && !marcando && tipo !== 'audio') { const antes = foto(); completar(); todoAlDia(); if (foto() !== antes) { cambio(); return; } }
    pintarPanel(); dibujarOnda();
};

// ── Pasos ─────────────────────────────────────────────────────────────────────
function irPaso(p) {
    pararMarcar(); cortarGrabacion();
    if (p > 1 && falta()) p = 1;
    if (p === 3 && C.fuente === 'cancion') p = 2;       // las palmas van junto con las sílabas (OR)
    paso = p; sel = -1; escala.U = 0; marcado.v = -1;
    document.body.classList.toggle('edita', p > 0);
    [1, 2, 3].forEach(k => document.body.classList.toggle('paso' + k, p === k));
    document.querySelectorAll('#pasos button').forEach(b => b.classList.toggle('on', +b.dataset.paso === p));
    pintar(); pintarPanel(); dibujarOnda(true);
}
document.querySelectorAll('#pasos button').forEach(b => { b.onclick = () => { b.blur(); irPaso(+b.dataset.paso); }; });

const opcionesCifra = def => TempoMapa.CIFRAS.map(c => { const t = typeof c === 'string' ? c : c.texto; return `<option${t === def ? ' selected' : ''}>${t}</option>`; }).join('');
let clicCfg = { bpm: 90, cifra: '3/4' };
const infoTempo = () => {
    if (!mapa) return '';
    const i = TempoMapa.cifraInfo(mapa.cifraTexto());
    return `${mapa.cifraTexto()} · ${i ? `${i.figura} ${Math.round(mapa.bpm * i.mapa / i.pulso)}` : mapa.bpm}`;
};
// ① lo que ya está, con ✓ (clic lo abre), y el botón de lo primero que falta
function panelPreparar() {
    const f = falta(), orden = ['letra', 'tempo', 'ritmo'], va = f ? orden.indexOf(f) : 3, M = melodias(), sirven = M.filter(m => melodiaSirve(m.d));
    const listo = (a, t, tit) => `<button class="chip on" data-a="${a}" title="${tit}">✓ ${t}</button>`;
    const pide = (a, t, b, porque = '') => `<span><b>${t}</b>${porque ? ' · ' + porque : ''}</span><button class="btn pri" data-a="${a}">${b}</button>`;
    let h = va > 0 ? listo('ir-letra', 'Letra', 'Abrir la letra en la Biblioteca') : pide('ir-letra', 'Falta la letra', 'Escribir la letra');
    h += va > 1 ? listo('ficha', `Tempo: ${infoTempo()}`, 'Abrir la Ficha') : va === 1 ? pide('ficha', 'Falta el tempo', 'Marcar el tempo en la Ficha') : '<span class="req">Tempo</span>';
    if (va < 2) return h + '<span class="req">Rítmica</span>';
    const elegir = sirven.length > 1 || (sirven.length && va === 2) ? `<select id="de-mel" title="La melodía que da el ritmo de la voz">${va === 2 ? '<option value="">Elige la melodía…</option>' : ''}${sirven.map(m => `<option value="${m.a.id}"${m.a.id === C.melodia ? ' selected' : ''}>${esc(m.a.etiqueta || 'Melodía')} · ${cantadas(m.d).length} golpes</option>`).join('')}</select>` : '';
    if (va === 3) return h + listo('ritmo', 'Rítmica', 'Abrir la melodía en el Editor de Melodías') + elegir + '<button class="btn pri" data-a="seguir">Seguir con las sílabas</button>';
    if (elegir) return h + '<span><b>Rítmica</b></span>' + elegir;
    const x = M.find(m => cantadas(m.d).length);
    return h + pide('ritmo-nuevo', 'Falta la rítmica', 'Escribir el ritmo de la voz')      // las que hay pueden ser de otro instrumento
        + (x ? '<button class="btn" data-a="ritmo" title="Para que sirva, elige «Canción completa» en el Editor de Melodías">Usar una melodía ya escrita</button>' : '');
}
// ② el ritmo de las palmas y cuántos versos calzan
function panelSilabas() {
    const d = divPalmas(), n = tiemposMax(), P = C.patron, Fs = filas.filter(f => f.B !== null), bien = Fs.filter(f => !f.sobran && !f.libres).length, sueltas = Object.keys(C.dif).length;
    const cel = Array.from({ length: P.c }, (_, c) => `<span class="cels">${Array.from({ length: n * d }, (_, i) => { const q = i / d, tpo = Math.floor(q / pulsosTiempo(1)) % 4; return `<button class="chip tiempo t${tpo}${P.p.includes(c + ':' + q) ? ' on' : ''}${i % d ? ' medio' : ''}" data-pal="${c}:${q}" title="Compás ${c + 1}, tiempo ${Math.floor(q) + 1}${q % 1 ? ' y algo' : ''}">${i % d ? '·' : q + 1}</button>`; }).join('')}</span>`).join('');
    return `<span>Palmas</span><select id="pal-c" title="Cuánto dura el ritmo antes de repetirse"><option value="1"${P.c === 1 ? ' selected' : ''}>cada compás</option><option value="2"${P.c === 2 ? ' selected' : ''}>cada 2 compases</option></select>${cel}<button class="chip${P.fino ? ' on' : ''}" data-a="fino" title="Dividir cada cuadro en dos">÷2</button>`
        + (sueltas ? `<button class="btn" data-a="sueltas" title="Las que pusiste o quitaste en un solo lugar">Quitar ${sueltas === 1 ? 'el cambio suelto' : `los ${sueltas} cambios sueltos`}</button>` : '')
        + `<button class="btn" data-a="ritmo">Corregir la melodía</button><span class="der">${Fs.length && bien === Fs.length ? '<b>✓ Todo calza</b>' : `Calzan ${bien} de ${Fs.length} versos`}</span>`;
}
function abrirEditorDe(tab, asset = null, nueva = false) {
    const src = `../EDITOR/index.html?${new URLSearchParams({ cancion: cancionId, tab, ...(asset ? { asset } : nueva ? { nueva: 1, inst: 'completa' } : {}) })}`;
    if (window.parent !== window) window.parent.postMessage({ tipo: 'ws-abrir', key: 'editor:' + cancionId, titulo: `${cancion.nombre} · Editor de arreglos`, ico: '🎼', src, guardarAlCerrar: true, ir: { tab, asset, ...(nueva ? { inst: 'completa' } : {}) } }, '*');
    else window.open(src, '_blank');
}
function pintarPanel() {
    const P = $('panel'), prop = C.fuente === 'grabacion';
    $('b-deshacer').disabled = !hist.antes.length;
    document.querySelectorAll('#pasos button').forEach(b => { b.disabled = +b.dataset.paso !== 1 && !!falta(); });
    document.querySelector('#pasos [data-paso="3"]').hidden = !prop;
    if (!paso) { P.innerHTML = ''; return; }
    const distinta = letraDistinta() && !marcando ? '<button class="btn" data-a="letra" title="Los versos que siguen iguales conservan sus marcas">La letra cambió: actualizarla</button>' : '';
    if (paso === 1 && !prop) { P.innerHTML = panelPreparar() + distinta; return; }
    if (paso === 2 && !prop) { P.innerHTML = panelSilabas() + distinta; return; }
    if (paso === 1) {
        let h = `<button class="chip" data-a="f-cancion">💿 La canción</button><button class="chip on">🎙 Mi grabación</button><span class="sep"></span>`;
        if (grabando) h += `<span class="grande" id="cuenta"></span><span id="nivel"><i></i></span><button class="btn rec" data-a="parar">■ Terminar</button><span id="g-t">0:00</span>`;
        else if (marcando?.unos) h += `<span>Espacio en el <b>1</b> de cada compás: ${marcando.unos.length}</span><button class="btn rec" data-a="fin">■ Terminar</button>`;
        else {
            h += `<select id="g-cifra" title="Compás">${opcionesCifra(C.tempo?.cifras ? `${C.tempo.cifras[0].n}/${C.tempo.cifras[0].d || 4}` : clicCfg.cifra)}</select>`;
            h += `<input id="g-bpm" type="number" min="30" max="260" value="${C.grab?.clic || clicCfg.bpm}" title="Pulsos por minuto"><button class="btn${C.grab ? '' : ' pri'}" data-a="grabar" title="Con audífonos: el clic se escucha y no queda en la grabación">● Grabar${C.grab ? ' de nuevo' : ' con clic'}</button>`;
            h += `<button class="btn" data-a="subir">Subir un audio</button><input type="file" id="g-file" accept="audio/*,.m4a,.mp3,.wav,.ogg" hidden>`;
            if (C.grab) h += '<span class="sep"></span>' + (mapa ? `<span>${infoTempo()}</span>` : '<span>Falta marcar el tempo</span>') + `<button class="btn" data-a="unos">Marcar los compases</button>`
                + (mapa ? `<button class="chip" data-a="corre-" title="Correr el clic 10 milésimas antes">‹ Clic</button><button class="chip" data-a="corre+" title="Correr el clic 10 milésimas después">Clic ›</button>` : '');
        }
        P.innerHTML = h + distinta;
    } else if (paso === 2) {
        const hechas = S.filter(o => conT(o.s)).length;
        if (marcando) P.innerHTML = `<span>Espacio en cada sílaba</span><span class="grande">${esc(S[marcando.n]?.s.x || '')}</span><span>Retroceso: volver una</span><button class="btn rec" data-a="fin">■ Terminar</button>`;
        else {
            const o = S[sel];
            P.innerHTML = `<button class="btn pri" data-a="marcar"${grab.duracion ? '' : ' disabled'}>● Marcar ${o ? `desde “${esc(o.s.x)}”` : hechas && hechas < S.length ? 'lo que falta' : ''}</button>`
                + (o ? (/\s/.test(o.s.x) ? '<button class="btn" data-a="separar">Separar</button>' : '') + (conT(o.s) ? '<button class="btn" data-a="borrar">Quitar la marca</button>' : '')
                    : '<span>Arrastra de una sílaba a otra para unirlas · doble clic en un verso para corregirlo</span>')
                + distinta + `<span class="der">${hechas} de ${S.length}</span>`;
        }
    } else {
        const n = mapa ? tiemposMax() : 0;
        P.innerHTML = (mapa ? `<span>Palmas en</span>${Array.from({ length: n }, (_, i) => `<button class="chip tiempo${C.patron.p.includes('0:' + i) ? ' on' : ''}" data-pal="0:${i}" title="Tiempo ${i + 1} del compás">${i + 1}</button>`).join('')}` : `<span>Sin tempo: pon las palmas a mano.</span>`)
            + (mapa && !C.auto ? '<button class="btn" data-a="rehacer" title="Vuelve a ponerlas según los tiempos elegidos">Volver a ponerlas solas</button>' : '')
            + '<span>Clic en una sílaba o entre palabras: poner o quitar</span>' + distinta + `<span class="der">${C.palmas.length} palmas</span>`;
    }
}
const ACC = {
    'f-cancion': () => cambiarFuente('cancion'), 'f-grab': () => cambiarFuente('grabacion'),
    ficha: () => abrirEditorDe('ficha'), 'ritmo-nuevo': () => abrirEditorDe('melodia', null, true),
    ritmo: () => { const M = melodias(); abrirEditorDe('melodia', (M.find(m => m.a.id === C.melodia) || M.find(m => cantadas(m.d).length) || M[0])?.a.id || null); },
    'ir-letra': () => {
        if (window.parent !== window) window.parent.postMessage({ tipo: 'ws-entrenador', cancion: cancionId, ctx: '' }, '*');
        else window.open('../REPERTORIO/index.html?cancion=' + encodeURIComponent(cancionId), '_blank');
    },
    seguir: () => irPaso(2),
    sueltas: () => { C.dif = {}; trasEditar(); },
    fino: () => { C.patron = { ...C.patron, fino: C.patron.fino ? 0 : 1 }; trasEditar(); },
    grabar: () => grabar(), parar: () => cortarGrabacion(), subir: () => $('g-file').click(), unos: () => marcarUnos(), fin: () => pararMarcar(),
    'corre-': () => correrTempo(-0.01), 'corre+': () => correrTempo(0.01),
    marcar: () => marcar2(), separar: () => separar(sel),
    borrar: () => { const o = S[sel]; if (o) { o.s.t = null; cambio(); } },
    letra: () => { C.versos = versosDeLetra(lineasLetra(), C.versos); sel = -1; indexar(); completar(); cambio(); },
    rehacer: () => { C.auto = true; cambio(); },
};
$('panel').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    b.blur();
    if (b.dataset.pal !== undefined) {
        const t = b.dataset.pal, L = C.patron.p.slice(), i = L.indexOf(t);
        if (!C.auto && !confirm('Pusiste o quitaste palmas a mano.\n\nAl cambiar los tiempos se ponen todas de nuevo. ¿Seguir?')) return;
        if (i < 0) L.push(t); else L.splice(i, 1);
        C.patron = { ...C.patron, p: L }; C.auto = true; trasEditar();
    } else ACC[b.dataset.a]?.();
});
$('panel').addEventListener('change', e => {
    if (e.target.id === 'g-file') { const f = e.target.files[0]; e.target.value = ''; if (f && !preparando) preparar(subirAudio(f)); }
    else if (e.target.id === 'de-mel') { const id = e.target.value; e.target.blur(); if (id && id !== C.melodia) { C.melodia = id; C.versos.forEach(v => { delete v.i; }); delete C.mi; calzar(); cambio(); } }
    else if (e.target.id === 'pal-c') { C.patron = { ...C.patron, c: +e.target.value, p: C.patron.p.filter(x => +x.split(':')[0] < +e.target.value) }; e.target.blur(); trasEditar(); }
    else if (e.target.id === 'g-bpm') clicCfg.bpm = Math.max(30, Math.min(260, +e.target.value || 90));
    else if (e.target.id === 'g-cifra') {
        clicCfg.cifra = e.target.value; e.target.blur();
        // Con los compases ya marcados, otra cifra reparte de nuevo los pulsos de cada compás
        const u = C.tempo && !C.grab?.clic ? unosDe(C.tempo) : null;
        if (u) { C.tempo = tempoDeUnos(u, clicCfg.cifra); armarMapa(); cambio(); }
        else if (C.tempo) breve('El compás cambia al grabar de nuevo.');
    }
});
const hayMarcas = () => S.some(o => conT(o.s)) || C.palmas.length > 0;
function limpiarMarcas() { C.versos.forEach(v => (v.s || []).forEach(s => { s.t = null; })); C.palmas = []; C.auto = true; }
function cambiarFuente(f) {
    if (C.fuente === f || preparando || grabando) return;
    if (hayMarcas() && !confirm('Las sílabas y palmas marcadas son del audio de ahora: se borran al cambiar.\n\n¿Cambiar el audio?')) return;
    detener(); limpiarMarcas(); C.fuente = f; pos = 0; karaoke = false; $('b-kar').classList.remove('on');
    armarMapa(); cambio(); reiniciarHist(); cargarAudio();
}

// ── 🎙 Grabación propia ───────────────────────────────────────────────────────
// Se graba en el mismo reloj del clic, así se sabe dónde cae cada pulso. Dos compases de entrada; el segundo queda en la grabación
// (por si la melodía entra antes del 1). `compas1` = el primer 1 después de la entrada.
const PROCESO = `registerProcessor('graba', class extends AudioWorkletProcessor { process(e) { const c = e[0] && e[0][0]; if (c) this.port.postMessage({ f: currentFrame, d: c.slice(0) }); return true; } });`;
let pidiendo = false, preparando = null;     // permiso del micrófono en espera · promesa de la grabación que se está preparando
async function grabar() {
    if (grabando || pidiendo || preparando) return;
    if (C.grab && !confirm('La grabación nueva reemplaza a la de ahora, con sus sílabas y palmas marcadas.\n\n¿Grabar de nuevo?')) return;
    clicCfg.bpm = Math.max(30, Math.min(260, +$('g-bpm').value || 90)); clicCfg.cifra = $('g-cifra').value;
    detener(); audioCtx();
    let flujo; pidiendo = true;
    try {
        await ctx.resume();
        flujo = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch (e) { aviso(e?.name === 'NotFoundError' ? 'No se encontró un micrófono.' : 'El navegador no dio permiso para usar el micrófono. Permítelo en el candado de la barra de direcciones.', { breve: true, mal: true }); return; }
    finally { pidiendo = false; }
    if (paso !== 1 || C.fuente !== 'grabacion' || marcando) { flujo.getTracks().forEach(t => t.stop()); return; }     // se fue a otro paso mientras tanto
    const G = grabando = { flujo, trozos: [], clics: [] };
    pintarPanel();
    try {
        const url = URL.createObjectURL(new Blob([PROCESO], { type: 'text/javascript' }));
        if (!ctx._graba) { await ctx.audioWorklet.addModule(url); ctx._graba = true; }
        URL.revokeObjectURL(url);
        if (grabando !== G) { flujo.getTracks().forEach(t => t.stop()); return; }
        G.fte = ctx.createMediaStreamSource(flujo); G.nodo = new AudioWorkletNode(ctx, 'graba'); G.mudo = ctx.createGain(); G.mudo.gain.value = 0;
        G.nodo.port.onmessage = ev => { G.trozos.push(ev.data); let m = 0; for (const x of ev.data.d) m = Math.max(m, Math.abs(x)); G.nivel = Math.max(m, (G.nivel || 0) * 0.95); };
        G.fte.connect(G.nodo).connect(G.mudo).connect(ctx.destination);
        flujo.getTracks()[0].onended = () => { if (grabando === G) cortarGrabacion(); };
    } catch (e) { console.error(e); flujo.getTracks().forEach(t => t.stop()); grabando = null; pintarPanel(); breve('No se pudo comenzar a grabar en este navegador.', true); return; }
    const [n, d] = clicCfg.cifra.split('/').map(Number);
    Object.assign(G, { n, d, T: 60 / clicCfg.bpm / (compuesta(n, d) ? 3 : 1), bpm: clicCfg.bpm, t0: ctx.currentTime + 0.4, k: 0, demora: (ctx.outputLatency || ctx.baseLatency || 0) + (flujo.getAudioTracks()[0].getSettings().latency || 0.01) });
    window.UnSonido?.suena(G, true);
    G.reloj = setInterval(() => {
        while (G.t0 + G.k * G.T < ctx.currentTime + 0.3) { G.clics.push(tic(G.t0 + G.k * G.T, G.k % n === 0)); if (G.clics.length > 8) G.clics.shift(); G.k++; }
        const p = Math.floor((ctx.currentTime - G.t0) / G.T), c = $('cuenta');
        if (c) c.textContent = p < 0 ? '' : p < 2 * n ? p % n + 1 : '●';
        const niv = document.querySelector('#nivel i'); if (niv) niv.style.width = Math.min(100, Math.round(Math.sqrt(G.nivel || 0) * 100)) + '%';
        if ($('g-t')) $('g-t').textContent = fmtT(ctx.currentTime - G.t0 - 2 * n * G.T);
        if (ctx.currentTime - G.t0 > 600) cortarGrabacion();
    }, 50);
}
window.cortarGrabacion = () => {
    const G = grabando; if (!G) return preparando || Promise.resolve();
    grabando = null;
    return preparar(terminarGrabacion(G));
};
function preparar(p) { return preparando = p.finally(() => { preparando = null; }); }
async function terminarGrabacion(G) {
    clearInterval(G.reloj); window.UnSonido?.suena(G, false);
    G.clics.forEach(o => { try { o.stop(); } catch (_) {} });
    await pausaR(120);
    G.flujo.getTracks().forEach(t => t.stop());
    try { G.fte.disconnect(); G.nodo.disconnect(); G.mudo.disconnect(); } catch (_) {}
    const sr = ctx.sampleRate, f0 = G.trozos[0]?.f, fin = G.trozos.length ? G.trozos[G.trozos.length - 1].f + 128 : 0;
    const ini = Math.round((G.t0 + G.n * G.T + G.demora) * sr);           // desde el segundo compás de entrada
    if (f0 === undefined || fin - ini < (G.n * G.T + 1) * sr) { pintarPanel(); breve('Muy corta: no se guardó.'); return; }
    const buf = ctx.createBuffer(1, fin - ini, sr), x = buf.getChannelData(0);
    for (const t of G.trozos) { const o = t.f - ini; if (o >= 0 && o + t.d.length <= x.length) x.set(t.d, o); else if (o < 0 && o + t.d.length > 0) x.set(t.d.subarray(-o), 0); }
    let m = 0; for (const v of x) m = Math.max(m, Math.abs(v));
    if (m < 0.003) { pintarPanel(); breve('No se escuchó nada: revisa el micrófono.', true); return; }
    const amp = Math.min(20, 0.85 / m); for (let i = 0; i < x.length; i++) x[i] *= amp;       // al volumen de una canción
    const pulsos = Array.from({ length: Math.floor(buf.duration / G.T) + 1 }, (_, k) => +(k * G.T).toFixed(4));
    await tomarGrabacion(buf, { clic: G.bpm }, { v: 1, pulsos, compas1: G.n, cifras: [{ compas: 1, n: G.n, d: G.d }] });
}
let lameP = null;
const cargarLame = () => lameP || (lameP = new Promise((ok, mal) => { const s = document.createElement('script'); s.src = '../comun/lame.min.js'; s.onload = ok; s.onerror = () => { lameP = null; mal(new Error('lame')); }; document.head.appendChild(s); }));
async function aMp3(buf) {
    await cargarLame();
    const sr = buf.sampleRate, n = buf.length, dos = buf.numberOfChannels > 1, enc = new lamejs.Mp3Encoder(dos ? 2 : 1, sr, dos ? 160 : 128);
    const ent = c => { const f = buf.getChannelData(c), o = new Int16Array(n); for (let i = 0; i < n; i++) { const v = Math.max(-1, Math.min(1, f[i])); o[i] = v < 0 ? v * 0x8000 : v * 0x7FFF; } return o; };
    const L = ent(0), R = dos ? ent(1) : null, out = [], B = 1152 * 40;
    for (let i = 0; i < n; i += B) {
        const m = R ? enc.encodeBuffer(L.subarray(i, i + B), R.subarray(i, i + B)) : enc.encodeBuffer(L.subarray(i, i + B));
        if (m.length) out.push(new Uint8Array(m));
        aviso(`Preparando la grabación… ${Math.round(i / n * 100)} %`); await pausaR(0);
    }
    const u = enc.flush(); if (u.length) out.push(new Uint8Array(u));
    return new Blob(out, { type: 'audio/mpeg' });
}
// Cuánto se corre el sonido al pasar por el MP3 (algunos navegadores dejan un silencio al comienzo): se mide comparando
function corrimiento(a, b) {
    if (a.sampleRate !== b.sampleRate) return 0;
    const x = a.getChannelData(0), y = b.getChannelData(0), sr = a.sampleRate, N = Math.min(x.length, sr * 20), W = Math.min(8192, x.length >> 1);
    let ini = 0, mejorE = 0;
    for (let i = 0; i + W < N; i += W >> 1) { let e = 0; for (let j = 0; j < W; j += 4) e += x[i + j] * x[i + j]; if (e > mejorE) { mejorE = e; ini = i; } }
    if (!mejorE) return 0;
    let d = 0, mejor = -Infinity;
    for (let k = -2600; k <= 2600; k++) { let s = 0; for (let j = 0; j < W; j += 5) { const q = ini + j + k; if (q >= 0 && q < y.length) s += x[ini + j] * y[q]; } if (s > mejor) { mejor = s; d = k; } }
    return d / sr;
}
async function tomarGrabacion(buf, grabInfo, tempo, mp3) {
    try {
        aviso('Preparando la grabación…');
        const listo = mp3 || await aMp3(buf);
        const deMp3 = await ctx.decodeAudioData(await listo.arrayBuffer());     // se marca sobre lo mismo que se escuchará después
        const corre = mp3 ? 0 : corrimiento(buf, deMp3);
        if (tempo && corre) tempo.pulsos = tempo.pulsos.map(p => +(p + corre).toFixed(4));
        bufPropio = deMp3; mp3Propio = listo;
        limpiarMarcas(); C.fuente = 'grabacion'; C.grab = { path: null, ...grabInfo }; C.tempo = tempo || null; pos = 0;
        aviso(''); armarMapa(); cambio(); reiniciarHist();
        await cargarAudio(); pintarPanel(); guardar();
    } catch (e) { console.error(e); pintarPanel(); aviso('No se pudo preparar la grabación.', { breve: true, mal: true }); }
}
async function subirAudio(f) {
    if (C.grab && !confirm('Este audio reemplaza a la grabación de ahora, con sus sílabas y palmas marcadas.\n\n¿Seguir?')) return;
    if (f.size > 60e6) { breve('El archivo es muy grande (máximo 60 MB).', true); return; }
    detener(); audioCtx(); aviso('Abriendo el audio…');
    let buf; try { buf = await ctx.decodeAudioData(await f.arrayBuffer()); } catch (_) { aviso('No se pudo abrir ese archivo: ¿es un audio?', { breve: true, mal: true }); return; }
    if (buf.duration > 900) { aviso('El audio dura más de 15 minutos.', { breve: true, mal: true }); return; }
    await tomarGrabacion(buf, {}, null, /\.mp3$/i.test(f.name) && f.size < 15e6 ? new Blob([f], { type: 'audio/mpeg' }) : null);
}
// Compases marcados con Espacio en cada 1 → los pulsos de cada compás van parejos (como en la Ficha)
function tempoDeUnos(u, cifra) {
    const [n, d] = cifra.split('/').map(Number), P = [];
    u.forEach((a, i) => { const b = i + 1 < u.length ? u[i + 1] : a + (a - u[i - 1]); for (let k = 0; k < n; k++) P.push(+(a + (b - a) * k / n).toFixed(4)); });
    return { v: 1, pulsos: P, compas1: 0, cifras: [{ compas: 1, n, d }] };
}
const unosDe = t => { const n = t.cifras[0].n; return t.compas1 === 0 && t.pulsos.length >= 2 * n ? t.pulsos.filter((_, i) => i % n === 0) : null; };
async function marcarUnos() {
    if (C.tempo && !confirm('Los compases se marcan de nuevo, desde el comienzo.\n\n¿Seguir?')) return;
    if ($('g-cifra')) clicCfg.cifra = $('g-cifra').value;
    marcando = { unos: [] }; pintarPanel();
    if (!await tocar(0)) { marcando = null; pintarPanel(); }
}
function correrTempo(d) {
    if (!C.tempo) return;
    C.tempo.pulsos = C.tempo.pulsos.map(p => +(p + d).toFixed(4));
    if (!C.auto) C.palmas = C.palmas.map(p => +Math.max(0, p + d).toFixed(3));     // las puestas a mano se corren con él
    armarMapa(); if (tocando) olvidarProgramados(); cambio();
}

// ── ② Sílabas ─────────────────────────────────────────────────────────────────
function pintarSel() { document.querySelectorAll('.sil.sel').forEach(e => e.classList.remove('sel')); nSil[sel]?.classList.add('sel'); }
function elegir(n, llevar = true) {
    sel = n; pintarSel(); pintarPanel(); dibujarOnda();
    if (n >= 0 && llevar && conT(S[n].s)) ir(S[n].s.t);
}
const mismaDivision = (a, b) => a.length === b.length && a.every((s, i) => s.x === b[i].x && !!s.p === !!b[i].p && s.k === b[i].k);
// Corregir un verso corrige también los iguales: los que vienen después (con rítmica) o los que aún no tienen marcas (grabación)
function ponerSilabas(v, nuevas) {
    const ve = C.versos[v], antes = ve.s.map(s => ({ ...s }));
    ve.s = nuevas;
    C.versos.forEach((o, i) => { if (i !== v && o.x === ve.x && o.s && mismaDivision(o.s, antes) && (C.fuente === 'cancion' ? i > v : !o.s.some(conT))) o.s = nuevas.map(s => { const { t, ...r } = s; return r; }); });
}
function unir(a, b) {
    if (a > b) [a, b] = [b, a];
    const A = S[a], B = S[b]; if (!A || !B || A.v !== B.v || a === b) return;
    const s = C.versos[A.v].s, tr = s.slice(A.i, B.i + 1), primero = tr.find(conT);
    const u = { x: Silabas.texto(tr) }; if (tr[0].p) u.p = 1; if (primero) u.t = primero.t;
    ponerSilabas(A.v, [...s.slice(0, A.i), u, ...s.slice(B.i + 1)]);
    sel = a; cambio();
}
function separar(n) {
    const o = S[n]; if (!o || !/\s/.test(o.s.x)) return;
    const partes = o.s.x.split(/\s+/).map((x, i) => i ? { x, p: 1 } : { ...(o.s.p ? { p: 1 } : {}), x, ...(conT(o.s) ? { t: o.s.t } : {}) });
    const s = C.versos[o.v].s;
    ponerSilabas(o.v, [...s.slice(0, o.i), ...partes, ...s.slice(o.i + 1)]); cambio();
}
function editarVerso(v) {
    const el = nVerso[v]; if (!el || el.querySelector('input')) return;
    const ve = C.versos[v], inp = document.createElement('input');
    inp.className = 'verso-ed'; inp.value = Silabas.aTexto(ve.s); inp.title = 'La barra separa las sílabas. Enter: listo · Esc: cancelar';
    el.innerHTML = ''; el.appendChild(inp); inp.focus();
    let listo = false;
    const fin = ok => {
        if (listo) return; listo = true;
        const N = Silabas.deTexto(inp.value), pelar = t => t.replace(/\s+/g, '');
        if (!ok || !N.length || inp.value === Silabas.aTexto(ve.s)) { pintar(); pintarSel(); return; }
        if (pelar(Silabas.texto(N)) !== pelar(ve.x)) { breve('Aquí solo se separan sílabas: el texto se cambia en la letra de la canción.', true); pintar(); return; }
        // Cada sílaba nueva hereda la marca de la que empezaba en la misma letra
        const t = new Map(); let k = 0; ve.s.forEach(s => { t.set(k, s); k += pelar(s.x).length; });
        k = 0; let ant = null;       // y su distancia con la anterior, si las dos ya existían; una nueva toma el golpe que sigue
        N.forEach((s, i) => {
            const x = t.get(k), n = x ? ve.s.indexOf(x) : -1; if (x && conT(x)) s.t = x.t;
            s.k = !i ? 0 : N[i - 1].k + (x && ant && ve.s[n - 1] === ant ? x.k - ant.k : 1);
            ant = x; k += pelar(s.x).length;
        });
        ponerSilabas(v, N); sel = -1; trasEditar();
    };
    inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') fin(true); else if (e.key === 'Escape') fin(false); };
    inp.onblur = () => fin(true);
}
let arr = null;         // arrastre de una sílaba a otra
$('letra').addEventListener('pointerdown', e => {
    if (paso !== 2 || marcando || e.button || e.target.closest('input')) return;
    const s = e.target.closest('.sil');
    if (!s) { if (sel >= 0) elegir(-1); return; }
    arr = { a: +s.dataset.n, b: +s.dataset.n };
});
document.addEventListener('pointermove', e => {
    if (!arr) return;
    const s = document.elementFromPoint(e.clientX, e.clientY)?.closest?.('.sil'), n = s ? +s.dataset.n : -1;
    if (n >= 0 && S[n].v === S[arr.a].v) arr.b = n;
    const lo = Math.min(arr.a, arr.b), hi = Math.max(arr.a, arr.b);
    nSil.forEach((x, i) => x.classList.toggle('rango', arr.a !== arr.b && i >= lo && i <= hi));
});
document.addEventListener('pointerup', () => { if (!arr) return; const { a, b } = arr; arr = null; nSil.forEach(x => x.classList.remove('rango')); if (a !== b) unir(a, b); else elegir(a); });
document.addEventListener('pointercancel', () => { arr = null; nSil.forEach(x => x.classList.remove('rango')); });
$('letra').addEventListener('dblclick', e => { const v = e.target.closest('.verso[data-v]'); if (paso === 2 && !marcando && v) { sel = -1; editarVerso(+v.dataset.v); } });

function desdeDonde(n) {
    const o = S[n];
    if (conT(o.s)) return o.s.t - 2.5;
    for (let k = n - 1; k >= 0 && S[k].v >= o.v - 1; k--) if (conT(S[k].s)) return S[k].s.t - 2;
    if (C.fuente === 'cancion') {        // la letra sincronizada dice dónde entra ese verso (el mismo, si se repite)
        const x = C.versos[o.v].x, rep = C.versos.slice(0, o.v).filter(q => q.x === x).length, L = letraVersos.filter(q => q.x === x)[rep];
        if (L) return L.seg - 3;
    }
    return pos;
}
async function marcar2() {
    if (marcando || !S.length) return;
    let n = sel; if (n < 0) { n = S.findIndex(o => !conT(o.s)); if (n < 0) n = 0; }
    marcando = { n, desde: n }; sel = n; pintarSel(); pintarPanel();
    if (!await tocar(Math.max(0, desdeDonde(n)))) pararMarcar();
}
function golpeMarca() {
    const t = +posicion().toFixed(3);
    if (marcando.unos) {
        const u = marcando.unos; if (u.length && t - u[u.length - 1] < 0.25) return;
        u.push(t); pintarPanel(); return;
    }
    const o = S[marcando.n]; if (!o) return;
    const ant = S[marcando.n - 1]; if (ant && conT(ant.s) && t <= ant.s.t && marcando.n > marcando.desde) return;
    o.s.t = t;
    nSil[o.n]?.classList.add('marcada');
    marcando.n++; sel = marcando.n;
    if (marcando.n >= S.length) { pararMarcar(); return; }
    pintarSel(); pintarPanel();
    nVerso[S[marcando.n].v]?.scrollIntoView({ block: 'center', behavior: 'smooth' }); manualHasta = Date.now() + 1500;
}
function pararMarcar() {
    const m = marcando; if (!m) return;
    marcando = null; detener();
    if (m.unos) {
        if (m.unos.length < 2) { pintarPanel(); if (m.unos.length) breve('Hay que marcar al menos dos compases.'); return; }
        delete C.grab.clic; C.tempo = tempoDeUnos(m.unos, $('g-cifra')?.value || clicCfg.cifra); armarMapa(); cambio(); return;
    }
    // Lo marcado antes de este tramo que ahora quedó pisado (en desorden) pierde su marca
    const ult = m.n > m.desde ? S[m.n - 1].s.t : null, prim = m.n > m.desde ? S[m.desde].s.t : null;
    if (ult !== null) { S.slice(m.n).forEach(o => { if (conT(o.s) && o.s.t <= ult) o.s.t = null; }); S.slice(0, m.desde).forEach(o => { if (conT(o.s) && o.s.t >= prim) o.s.t = null; }); }
    if (sel >= S.length) sel = -1;
    cambio();
}
// ── ② Calzar (OR): cada verso en una fila, sus golpes arriba, las sílabas debajo y las palmas en cuadros ──
let escala = { ancho: 0, U: 0 };      // px por pulso: queda fija mientras se edita, para que nada se mueva
let huecos = [];        // los compases sin canto entre dos versos: { p0, p1, c0, U, el, pista, cur }
let filas = [];          // una por verso: { v, B, F, sobran, libres, p0, p1, el, cur }
const versoCantable = ve => !!ve.s?.length && !ve.no;
const partesDe = s => (s.j || s.x.split(/\s+/).map((x, i) => ({ x, ...(i || s.p ? { p: 1 } : {}) }))).map(p => ({ ...p }));
const juntar = (P, k) => ({ x: Silabas.texto(P), ...(P[0].p ? { p: 1 } : {}), ...(P.length > 1 ? { j: P } : {}), k });
// Pone lo que falte: k de cada sílaba (y lo guardado antes de OR, con g) y dónde empieza cada verso
function calzar() {
    C.versos.forEach(ve => {
        if (!ve.s?.length) return;
        if (ve.s.some(s => s.g !== undefined)) {
            if (ve.s.every(s => s.g === 0)) { ve.no = 1; ve.s.forEach(s => { delete s.g; }); }
            else {      // una sílaba sin golpe propio se cantaba junto con la anterior
                let k = 0; const N = [];
                ve.s.forEach(s => { if (s.g === 0 && N.length) { const u = N.pop(); N.push(juntar([...partesDe(u), ...partesDe(s)], u.k)); } else { N.push(juntar(partesDe(s), k)); k += s.g ?? 1; } });
                ve.s = N;
            }
        }
        let k = -1; ve.s.forEach(s => { if (s.k === undefined) s.k = k + 1; k = s.k; });
    });
    const G = golpesDe(); if (!G) return;
    const V = C.versos, { B } = basesVersos(G), nuevos = V.map((ve, n) => n).filter(n => versoCantable(V[n]) && V[n].i === undefined);
    if (nuevos.length) buscarInicios(G, B, nuevos);
    V.forEach((ve, n) => { if (B[n] !== null) ve.i = G[B[n]].q; });      // y queda anotado su golpe de ahora
    C.mi = G.inicio;
}
// Dónde empieza cada verso: cerca de donde entra en la letra sincronizada, mejor después de un silencio y dejándole sus golpes
// al anterior. Sin sincronizar, uno después del otro
function buscarInicios(G, B, nuevos) {
    const V = C.versos, orden = V.map((ve, n) => n).filter(n => versoCantable(V[n])), H = G.length, largo = n => V[n].s[V[n].s.length - 1].k + 1;
    const veces = {}, seg = {};
    V.forEach((ve, n) => { if (!ve.x) return; const r = veces[ve.x] = (veces[ve.x] ?? -1) + 1, L = letraVersos.filter(q => q.x === ve.x)[r]; if (L) seg[n] = L.seg; });
    const aire = h => h ? Math.min(1, Math.max(0, G[h].t - G[h - 1].t - 0.35)) : 1;
    if (!nuevos.some(n => seg[n] !== undefined)) {
        let sig = 0;
        orden.forEach(n => {
            if (B[n] === null && nuevos.includes(n)) {
                let m = null; const z = orden.filter(k => k > n && B[k] !== null).map(k => B[k])[0] ?? H, min = orden.filter(k => k < n && B[k] !== null).map(k => B[k]).pop() ?? -1;
                for (let h = Math.max(min + 1, sig - 3); h <= sig + 2 && h < z; h++) { const c = Math.abs(h - sig) * 0.2 - aire(h); if (!m || c < m.c) m = { c, h }; }
                if (m) B[n] = m.h;
            }
            if (B[n] !== null) sig = B[n] + largo(n);
        });
        return;
    }
    const usa = orden.filter(n => B[n] !== null || (nuevos.includes(n) && (seg[n] === undefined || (seg[n] > G[0].t - 3 && seg[n] < G[H - 1].t + 1.5))));
    let F = null; const de = [];
    usa.forEach((n, i) => {
        const N = new Array(H).fill(Infinity), D = new Array(H).fill(-1);
        for (let h = 0; h < H; h++) {
            if (B[n] !== null && B[n] !== h) continue;
            const c = B[n] !== null ? 0 : (seg[n] === undefined ? 0 : Math.abs(G[h].t - seg[n])) + 0.5 * (1 - aire(h));
            if (!i) { N[h] = c; continue; }
            const l = largo(usa[i - 1]);
            for (let a = 0; a < h; a++) { const x = F[a] + c + 0.12 * Math.abs(h - a - l); if (x < N[h]) { N[h] = x; D[h] = a; } }
        }
        F = N; de.push(D);
    });
    if (!F) return;
    let h = F.indexOf(Math.min(...F)); if (F[h] === Infinity) return;
    for (let i = usa.length - 1; i >= 0; i--) { B[usa[i]] = h; h = de[i][h]; }
}
window.pintarFilas = () => {
    const G = golpesDe() || [], { B, F } = G.length ? basesVersos(G) : { B: C.versos.map(() => null), F: [] };
    nSil = []; nVerso = []; golpes = []; filas = []; huecos = [];
    let n0 = 0;
    const primero = B.findIndex(b => b !== null);
    C.versos.forEach((ve, v) => {
        const f = { v, B: B[v], F: F[v], n0, pasa: !ve.s?.length }; n0 += ve.s?.length || 0;
        if (f.B !== null) {
            const usados = new Set(ve.s.map(s => f.B + s.k));
            f.sobran = ve.s.filter(s => f.B + s.k >= f.F).length;
            f.libres = 0; for (let h = f.B; h < f.F; h++) if (!usados.has(h)) f.libres++;
            const cif = mapa.cifraEn(mapa.compasDePulso(G[f.B].p).compas), fin = f.F - 1, acaba = G[fin].p + G[fin].dp, sig = G[f.F]?.p;
            f.p0 = G[f.B].p - 0.08; for (let h = f.B - 1; h >= 0 && h >= f.B - 2 && G[f.B].p - G[h].p <= cif / 2; h--) f.p0 = G[h].p - 0.08;
            if (v === primero) f.p0 = Math.min(f.p0, mapa.pulsoDeCompas(compasEn(G[f.B].p)) - 0.06);
            f.c0 = v === primero ? f.p0 : G[f.B].p;
            // La fila llega hasta el verso que sigue; si falta mucho, los compases de entremedio van en filas propias
            const compasFin = mapa.pulsoDeCompas(compasEn(acaba - 0.1) + 1);
            f.p1 = sig === undefined ? compasFin : sig - acaba <= cif * 1.5 ? Math.max(sig, G[fin].p + 0.5) : compasFin;
            f.sigue = sig !== undefined && sig > f.p1 ? sig : null;
        }
        filas.push(f);
    });
    const vis = filas.filter(f => f.B !== null), ancho = Math.max(400, $('letra').clientWidth - 4);
    if (vis.length && (escala.ancho !== ancho || !escala.U)) escala = { ancho, U: Math.max(26, Math.min(64, ancho / Math.max(1, ...vis.map(f => f.p1 - f.p0)))) };
    const U = escala.U || 40;
    const L = $('letra'); L.innerHTML = '';
    const D = (cls, donde, txt) => { const e = document.createElement('div'); e.className = cls; if (txt !== undefined) e.textContent = txt; donde.appendChild(e); return e; };
    // Compases, tiempos y palmas de una fila
    const regla = (f, P, X) => {
        for (let c = mapa.compasDePulso(f.p0).compas; mapa.pulsoDeCompas(c) < f.p1 - 1e-6; c++) {
            const p0 = mapa.pulsoDeCompas(c), d = divPalmas(), n = mapa.cifraEn(c), pt = pulsosTiempo(c);
            for (let q = 0, t = 0; q < n; q += pt, t++) {
                const a = Math.max(f.p0, p0 + q), z = Math.min(f.p1, p0 + Math.min(n, q + pt)); if (z - a < 0.02) continue;
                const b = D(`fv-tiempo t${t % 4}`, P); b.style.left = X(a); b.style.width = (z - a) * U + 'px';
            }
            if (p0 >= f.p0) { D('fv-linea', P).style.left = X(p0); D('fv-num', P, c).style.left = X(p0); }
            for (let i = 0; i < n * d; i++) {
                const p = p0 + i / d; if (p < f.p0 - 1e-6 || p >= f.p1 - 1e-6) continue;
                const s = mapa.segDePulso(p), on = C.palmas.some(y => Math.abs(y - s) < 0.02), b = D('fv-pal' + (on ? ' on' : ''), P, on ? '👏' : '');
                b.style.left = X(p); b.style.width = U / d - 3 + 'px'; b.dataset.dif = `${c}:${i / d}`; b.title = on ? 'Quitar esta palma, solo aquí' : 'Poner una palma, solo aquí';
                if (on) golpes.push({ seg: s, el: b });
            }
        }
        f.cur = D('fv-cur', P); f.cur.hidden = true;
    };
    filas.forEach(f => {
        const ve = C.versos[f.v]; if (f.pasa) { D('fv-pasa', L); return; }
        const el = f.el = D('fv', L), cab = D('fv-cab', el); el.dataset.v = f.v; nVerso[f.v] = el;
        const est = D('fv-est' + (f.B !== null && !f.sobran && !f.libres ? ' bien' : ''), cab, f.B === null ? '' : f.sobran ? 'Sobran:' : f.libres ? (f.libres === 1 ? '1 golpe sin sílaba' : `${f.libres} golpes sin sílaba`) : '✓');
        if (f.sobran) ve.s.filter(s => f.B + s.k >= f.F).forEach(s => D('fv-sobra', cab, s.x));
        if (f.B === null) { el.classList.add('fuera'); est.textContent = ve.x; if (!ve.no) D('fv-nota', cab, 'sin golpes en la melodía'); }
        const M = D('fv-menu', cab);
        const boton = (t, tit, fn) => { const b = document.createElement('button'); b.textContent = t; b.title = tit; b.onclick = fn; M.appendChild(b); };
        if (f.B !== null) boton('Dividir distinto', 'Corregir cómo se separan las sílabas de este verso', () => editarVerso(f.v));
        boton(ve.no ? 'Sí se canta' : 'No se canta', ve.no ? '' : 'Sus golpes quedan para el verso anterior', () => { if (ve.no) delete ve.no; else { ve.no = 1; delete ve.i; } if (!ve.no) calzar(); trasEditar(); });
        if (f.B === null) return;
        const P = D('pista', D('fv-caja', el)), X = p => (p - f.p0) * U + 'px';
        P.style.width = (f.p1 - f.p0) * U + 'px'; f.pista = P; f.U = U;
        const ficha = (S0, h, z, propia) => {
            const g = G[h], sig = G[h + 1], w = Math.max(16, (Math.min(g.dp, sig ? sig.p - g.p : g.dp)) * U - 3), e = D('fsil' + (propia ? '' : ' ajena'), P);
            e.style.left = X(g.p); e.style.width = w + 'px';
            partesDe(S0).forEach((p, m) => { const q = document.createElement('span'); q.textContent = p.x; q.dataset.m = m; if (m) q.className = p.p ? 'otra' : 'misma'; e.appendChild(q); });
            if (propia) { e.dataset.v = f.v; e.dataset.i = z; nSil[f.n0 + z] = e; }
            const cabe = e.scrollWidth > w ? Math.max(0.62, w / e.scrollWidth) : 1; if (cabe < 1) e.style.fontSize = cabe * 17 + 'px';
        };
        const dueno = h => filas.find(x => x.B !== null && h >= x.B && h < x.F);
        G.forEach((g, h) => {
            if (g.p < f.p0 || g.p >= f.p1) return;
            const propio = h >= f.B && h < f.F, x = propio ? f : dueno(h), z = x ? C.versos[x.v].s.findIndex(s => x.B + s.k === h) : -1;
            const b = D('fv-golpe' + (z < 0 ? ' vacio' : '') + (propio ? '' : ' ajeno'), P); b.style.left = X(g.p); b.style.width = Math.max(5, g.dp * U - 3) + 'px';
            if (z >= 0) ficha(C.versos[x.v].s[z], h, z, propio);
        });
        regla(f, P, X);
        for (let a = f.sigue !== null ? f.p1 : Infinity; a < f.sigue - 1e-6;) {
            const c = compasEn(a), n = Math.max(1, Math.floor(ancho / U / mapa.cifraEn(c))), h = { p0: a, c0: a, p1: Math.min(f.sigue, mapa.pulsoDeCompas(c + n)), U };
            h.el = D('fv hueco-fila', L); D('fv-nota', D('fv-cab', h.el), 'Sin canto');
            h.pista = D('pista', D('fv-caja', h.el)); h.pista.style.width = (h.p1 - h.p0) * U + 'px';
            regla(h, h.pista, p => (p - h.p0) * U + 'px'); huecos.push(h); a = h.p1;
        }
    });
};
window.cursorFilas = seg => {
    if (!mapa || !filas.length) return;
    const p = mapa.pulsoDeSeg(seg) + 0.01;
    [...filas, ...huecos].forEach(f => { if (!f.cur) return; const si = p >= f.c0 && p < f.p1; f.cur.hidden = !si; if (si) f.cur.style.left = (p - f.p0) * f.U + 'px'; });
};
function trasEditar() { manualHasta = Date.now() + 8000;      // mientras se corrige, la canción que suena no se lleva la página
    cambio(); }
// La sílaba i del verso v (desde su parte m) va al golpe h. Lo que sigue en el verso se corre con ella; sobre el golpe de la
// anterior, se une a ella. La primera mueve el comienzo del verso
function moverSilaba(v, i, m, h) {
    const G = golpesDe(), { B, F } = basesVersos(G), ve = C.versos[v], s = ve.s.map(x => ({ ...x }));
    if (B[v] === null) return;
    if (m > 0) { const P = partesDe(s[i]), k = s[i].k; s.splice(i, 1, juntar(P.slice(0, m), k), juntar(P.slice(m), k)); i++; }
    if (!i) {
        const ant = B.slice(0, v).filter(x => x !== null).pop() ?? -1; h = Math.max(ant + 1, Math.min(F[v] - 1, h));
        if (h === B[v]) return;
        ve.i = G[h].q; trasEditar(); return;
    }
    const min = s[i - 1].k, rel = Math.max(min, Math.min(F[v] - 1 - B[v], h - B[v])), d = rel - s[i].k;
    if (!d) return;
    for (let k = i; k < s.length; k++) s[k].k += d;
    if (rel === min) s.splice(i - 1, 2, juntar([...partesDe(s[i - 1]), ...partesDe(s[i])], min));
    ponerSilabas(v, s); trasEditar();
}
let lleva = null;        // arrastre de una sílaba a un golpe
$('letra').addEventListener('pointerdown', e => {
    if (!document.body.classList.contains('filas') || e.button || e.target.closest('button, input')) return;
    const pal = e.target.closest('.fv-pal');
    if (pal) {
        const k = pal.dataset.dif, [c, q] = k.split(':').map(Number), pon = !pal.classList.contains('on');
        if (enPatron(c, q) === pon && k in C.dif) delete C.dif[k]; else C.dif[k] = pon ? 1 : 0;
        trasEditar(); return;
    }
    const f = [...filas, ...huecos].find(x => x.el?.contains(e.target)); if (!f?.pista || !f.pista.contains(e.target)) return;
    const pulso = x => f.p0 + (x - f.pista.getBoundingClientRect().left) / f.U, el = e.target.closest('.fsil:not(.ajena)');
    if (!el) { ir(mapa.segDePulso(pulso(e.clientX)), true); return; }
    e.preventDefault();
    lleva = { f, el, pulso, x: e.clientX, i: +el.dataset.i, m: +(e.target.dataset.m || 0), G: golpesDe(), movio: false }; el.setPointerCapture(e.pointerId);
});
const golpeEn = (G, p) => { let h = 0; G.forEach((g, k) => { if (g.p <= p + 0.05) h = k; }); return h; };
$('letra').addEventListener('pointermove', e => {
    if (!lleva) return;
    const d = e.clientX - lleva.x; if (!lleva.movio && Math.abs(d) < 5) return;
    lleva.movio = true; lleva.el.classList.add('mueve');
    const parte = lleva.m ? [...lleva.el.children].slice(lleva.m) : [lleva.el];
    parte.forEach(x => { x.style.transform = `translateX(${d}px)`; });
    const g = lleva.G[golpeEn(lleva.G, lleva.pulso(e.clientX))];
    if (!lleva.meta) { lleva.meta = document.createElement('div'); lleva.meta.className = 'fv-meta'; lleva.f.pista.appendChild(lleva.meta); }
    lleva.meta.style.left = (g.p - lleva.f.p0) * lleva.f.U - 3 + 'px'; lleva.meta.style.width = Math.max(16, g.dp * lleva.f.U + 3) + 'px';
});
$('letra').addEventListener('pointerup', e => {
    const a = lleva; lleva = null; if (!a) return;
    if (!a.movio) { const s = C.versos[a.f.v].s[a.i]; if (conT(s)) ir(s.t, true); return; }
    const antes = JSON.stringify(C.versos); moverSilaba(a.f.v, a.i, a.m, golpeEn(a.G, a.pulso(e.clientX)));
    if (JSON.stringify(C.versos) === antes) { manualHasta = Date.now() + 1500; pintar(); }
});
$('letra').addEventListener('pointercancel', () => { if (lleva) { lleva = null; pintar(); } });

// ── ③ Palmas ──────────────────────────────────────────────────────────────────
function ponerPalma(seg) { C.palmas = [...C.palmas, +Math.max(0, seg).toFixed(3)].sort((a, b) => a - b); C.auto = false; cambio({ sinPalmas: true }); }
function quitarPalma(j) { C.palmas.splice(j, 1); C.auto = false; cambio({ sinPalmas: true }); }
const alPulso = seg => { if (!mapa) return seg; const s = mapa.segDePulso(Math.round(mapa.pulsoDeSeg(seg))); return Math.abs(s - seg) <= tolerancia(seg) ? s : seg; };
$('letra').addEventListener('click', e => {
    if (paso !== 3) return;
    const p = e.target.closest('.palma'); if (p) { quitarPalma(+p.dataset.j); return; }
    const s = e.target.closest('.sil');
    if (s) {
        if (s.dataset.j !== undefined) { quitarPalma(+s.dataset.j); return; }
        const o = S[+s.dataset.n]; if (!conT(o.s)) { breve('Esa sílaba no tiene un golpe en la rítmica: revísalo en ② Sílabas.'); return; }
        ponerPalma(alPulso(o.s.t)); return;
    }
    const h = e.target.closest('.hueco'); if (!h) return;
    const a = S[+h.dataset.a], b = S[+h.dataset.b], ta = a && conT(a.s) ? a.s.t : null, tb = b && conT(b.s) ? b.s.t : null;
    if (ta === null && tb === null) { breve('Esas sílabas no tienen un golpe en la rítmica: revísalo en ② Sílabas.'); return; }
    const largo = pulsoSeg(ta ?? tb), d = ta !== null ? ta + tolerancia(ta) : tb - largo * 1.6, f = tb !== null ? tb - tolerancia(tb) : ta + largo * 1.6;
    // Al comienzo de un verso, el pulso más cercano a él; en lo demás, el primero después de la sílaba
    const alFinal = b && a && a.v !== b.v && h.closest('.verso').dataset.v == b.v || ta === null;
    let op = [];
    if (mapa) for (let q = Math.ceil(mapa.pulsoDeSeg(d)); mapa.segDePulso(q) < f; q++) { const x = mapa.segDePulso(q); if (x > d && !C.palmas.some(y => Math.abs(y - x) < 0.05)) op.push(x); }
    if (alFinal) op.reverse();
    ponerPalma(op[0] ?? (ta !== null && tb !== null ? (ta + tb) / 2 : ta !== null ? ta + largo : tb - largo));
});

// ── Onda: el audio de cerca, con compases, sílabas y palmas ───────────────────
const onda = $('onda'), VENT = 8;
let picos = null, w0 = 0, mov = null, encima = null;
window.dibujarOnda = nuevo => {
    if (!paso || VER) return;
    if (nuevo) {
        picos = null; const b = grab.g?.buffer;
        if (b) { const x = b.getChannelData(0), k = Math.floor(b.sampleRate / 100), n = Math.ceil(x.length / k); picos = new Float32Array(n); let mx = 0.01; for (let i = 0; i < n; i++) { let m = 0; for (let j = i * k; j < Math.min(x.length, (i + 1) * k); j += 3) m = Math.max(m, Math.abs(x[j])); picos[i] = m; mx = Math.max(mx, m); } for (let i = 0; i < n; i++) picos[i] /= mx; }
    }
    const W = onda.clientWidth, H = onda.clientHeight, r = devicePixelRatio || 1; if (!W) return;
    if (onda.width !== Math.round(W * r) || onda.height !== Math.round(H * r)) { onda.width = Math.round(W * r); onda.height = Math.round(H * r); }
    const c = onda.getContext('2d'), t = posicion(), X = s => (s - w0) / VENT * W;
    if (!mov && (t < w0 || t > w0 + VENT * 0.94)) w0 = Math.max(0, t - VENT * 0.12);
    c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, W, H);
    if (picos) { c.fillStyle = '#33527a'; const med = H * 0.52, alto = H * 0.3; for (let x = 0; x < W; x += 2) { const p = picos[Math.floor((w0 + x / W * VENT) * 100)] || 0; c.fillRect(x, med - p * alto, 1.5, Math.max(1, p * alto * 2)); } }
    if (mapa) for (let p = Math.ceil(mapa.pulsoDeSeg(w0)); mapa.segDePulso(p) < w0 + VENT; p++) {
        const u = mapa.compasDePulso(p), x = X(mapa.segDePulso(p)); c.fillStyle = u.tiempo === 1 ? 'rgba(148,163,184,.75)' : 'rgba(148,163,184,.25)'; c.fillRect(x, 20, 1, H - 40);
    }
    c.font = '600 13px system-ui'; c.textBaseline = 'middle';
    let libre = -99;
    for (const o of S) if (conT(o.s) && o.s.t > w0 - 1 && o.s.t < w0 + VENT) {
        const x = X(o.s.t), si = o.n === sel || (encima?.sil === o.n);
        c.fillStyle = si ? '#ea580c' : '#38bdf8'; c.fillRect(x, 4, 2, H * 0.52);
        if (x > libre || si) { c.fillText(o.s.x, x + 5, 11); libre = x + 5 + c.measureText(o.s.x).width + 3; }
    }
    c.font = '15px "Segoe UI Emoji", system-ui';
    C.palmas.forEach((s, j) => { if (s > w0 - 0.3 && s < w0 + VENT) { const x = X(s); c.fillStyle = '#fbbf24'; c.fillRect(x, H * 0.55, 2, H * 0.45); c.fillText('👏', x + 4, H - 11); } });
    c.fillStyle = '#ea580c'; c.fillRect(X(t) - 0.5, 0, 2, H);
};
const enOnda = e => { const r = onda.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top, W: r.width, H: r.height, seg: w0 + (e.clientX - r.left) / r.width * VENT }; };
function cosaEn(p) {
    const cerca = 8 / p.W * VENT; let m = null;
    if (C.fuente === 'cancion') return null;       // se corrigen en las filas
    if (p.y < p.H * 0.52) { S.forEach(o => { if (conT(o.s)) { const d = Math.abs(o.s.t - p.seg); if (d < cerca && (!m || d < m.d)) m = { d, sil: o.n }; } }); }
    else C.palmas.forEach((s, j) => { const d = Math.abs(s - p.seg); if (d < cerca && (!m || d < m.d)) m = { d, palma: j }; });
    return m;
}
onda.addEventListener('pointerdown', e => {
    if (e.button || marcando || grabando || !grab.duracion) return;
    const p = enOnda(e); mov = { ...(cosaEn(p) || {}), x: p.x, seg: p.seg, movio: false }; onda.setPointerCapture(e.pointerId);
});
onda.addEventListener('pointermove', e => {
    const p = enOnda(e);
    if (!mov) { const k = cosaEn(p); onda.style.cursor = k ? 'ew-resize' : 'text'; if (k?.sil !== encima?.sil) { encima = k; if (!tocando) dibujarOnda(); } return; }
    if (!mov.movio && Math.abs(p.x - mov.x) < 4) return;
    mov.movio = true;
    if (mov.sil !== undefined) {
        const T = S.filter(o => conT(o.s)), k = T.findIndex(o => o.n === mov.sil), a = T[k - 1]?.s.t ?? -0.02, b = T[k + 1]?.s.t ?? grab.duracion;
        S[mov.sil].s.t = +Math.max(0, a + 0.02, Math.min(b - 0.02, p.seg)).toFixed(3);
    } else if (mov.palma !== undefined) C.palmas[mov.palma] = +Math.max(0, Math.min(grab.duracion, e.altKey ? p.seg : alPulso(p.seg))).toFixed(3);
    dibujarOnda();
});
onda.addEventListener('pointerup', e => {
    const m = mov; mov = null; if (!m) return;
    if (!m.movio) { ir(enOnda(e).seg); return; }       // el clic solo mueve el cursor
    if (m.sil !== undefined) cambio();
    else if (m.palma !== undefined) { C.palmas.sort((a, b) => a - b); C.auto = false; cambio({ sinPalmas: true }); }
});
onda.addEventListener('pointercancel', () => { mov = null; });
onda.addEventListener('wheel', e => { e.preventDefault(); if (!tocando) ir(pos + Math.sign(e.deltaY || e.deltaX) * 1); }, { passive: false });

// ── Teclas ────────────────────────────────────────────────────────────────────
window.teclaEditor = e => {
    if (VER || !paso) return false;
    if (grabando) { if (e.key === 'Escape' || (e.key === ' ' && !e.repeat)) { cortarGrabacion(); } return true; }
    if (marcando) {
        if (e.key === ' ') { if (!e.repeat) golpeMarca(); return true; }
        if (e.key === 'Escape' || e.key === 'Enter') { pararMarcar(); return true; }
        if (e.key === 'Backspace') {
            if (marcando.unos) marcando.unos.pop();
            else if (marcando.n > marcando.desde) { marcando.n--; S[marcando.n].s.t = null; sel = marcando.n; nSil[sel]?.classList.remove('marcada'); pintarSel(); const a = S[sel - 1]; ir((a && conT(a.s) ? a.s.t : posicion()) - 2); }
            pintarPanel(); return true;
        }
        return /^[jJkKlL{}+]$/.test(e.key) && !/[{}+]/.test(e.key);     // la velocidad sí se puede cambiar
    }
    if (paso === 2 && sel >= 0) {
        if (e.key === 'Escape') { elegir(-1); return true; }
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { elegir(Math.max(0, Math.min(S.length - 1, sel + (e.key === 'ArrowRight' ? 1 : -1)))); return true; }
        if ((e.key === 'Delete' || e.key === 'Backspace') && conT(S[sel].s)) { ACC.borrar(); return true; }
    }
    return false;
};
document.addEventListener('keydown', e => {
    if (VER || escribiendo(e) || !(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey && !/^z$/i.test(e.key)) return;
    if (/^z$/i.test(e.key)) { e.preventDefault(); deshacer(e.shiftKey); } else if (/^y$/i.test(e.key)) { e.preventDefault(); deshacer(true); }
});

// ── Abrir ─────────────────────────────────────────────────────────────────────
window.abrirEditor = async fila => {
    leerTiemposLetra();
    if (!assetId) assetId = genId();
    guardado = { c: fila?.contenido || '', e: fila?.etiqueta || '' };
    let b = null; try { b = JSON.parse(localStorage.getItem(claveBorr()) || 'null'); } catch (_) {}
    // Un borrador con una grabación que no alcanzó a subir no sirve: si ya hay algo guardado, manda lo guardado
    let sinAudio = false; try { const x = JSON.parse(b?.c || 'null'); sinAudio = !!x?.grab && !x.grab.path; } catch (_) { b = null; }
    if (sinAudio && fila) { try { localStorage.removeItem(claveBorr()); } catch (_) {} b = null; breve('La última grabación no alcanzó a guardarse. Queda la anterior.', true); }
    if (b?.c && b.c !== guardado.c && confirm('Quedaron cambios sin guardar en este equipo.\n\n¿Recuperarlos?')) {
        if (!fila && b.id) assetId = b.id;
        tomarContenido(b.c); $('etiqueta').value = b.e || '';
        if (C.grab && !C.grab.path) { C.grab = null; C.tempo = null; limpiarMarcas(); breve('La grabación no alcanzó a guardarse: hay que hacerla de nuevo.', true); }
    } else if (b) try { localStorage.removeItem(claveBorr()); } catch (_) {}
    if (!fila && !b?.c) guardado.c = contenido();
    completar(); todoAlDia(); reiniciarHist();
    $('estado').textContent = '';
    irPaso(falta() ? 1 : !existe ? 2 : S.some(o => conT(o.s)) ? 0 : 1);
    if (pendiente()) porGuardar();
};
