// ═══════════════════════════════════════════════════════════════════════
// 🌱 EVALUACIÓN DOCENTE · Reflexiones (deuda NZ, 2026-12-17)
// Lo que el profe ve y piensa sobre su práctica, para su Portafolio. Se escribe sin ordenar; si quiere, marca a qué
// parte sirve y después lo ve reunido por parte. Tabla `evaluacion_docente` (tipo 'reflexion').
// SIN IA en esta pantalla: el Portafolio exige que la reflexión sea solo del docente.
// Nada se pierde: cada cambio queda primero en este equipo (borrador) y se borra de ahí cuando ya se guardó.
// ═══════════════════════════════════════════════════════════════════════
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const PARTES = [
    { id: 'planificacion', nom: 'Planificación',         dice: 'Tres experiencias de aprendizaje y por qué calzan con la diversidad del curso' },
    { id: 'evaluacion',    nom: 'Evaluación formativa',  dice: 'Cómo ves si aprenden, qué resultó, por qué y qué hiciste después' },
    { id: 'socioemocional', nom: 'Socioemocional',       dice: 'Una situación con tus estudiantes y qué mantendrías o cambiarías en tu forma de actuar' },
    { id: 'clase',         nom: 'Clase grabada',         dice: 'Ambiente, participación, colaboración y uso de lo que dicen y hacen los estudiantes' },
    { id: 'colegas',       nom: 'Trabajo con colegas',   dice: 'Un problema de aprendizaje trabajado con otros, con su respaldo' },
];
const ORDEN_CTX = ['GENERAL', 'PRIMERO', 'SEGUNDO', 'TERCERO', 'CUARTO', 'QUINTO', 'SEXTO', 'SEPTIMO', 'OCTAVO',
    'CASTIGADAS', 'KIDS CASTIGADAS', 'CUERDAS', 'RECREO', 'ORIENTACIÓN', 'ENLACE'];
const DIAS  = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const BORRADOR = 'evdoc_borrador:';

// Entrada: { id, fecha, contenido, partes, created_at, updated_at (null = aún no está en la base), ed, sucio, timer }
let entradas = [];
let filtro = null;           // id de la parte que se mira; null = todas
let contextos = [];
let cargado = false;
let cadena = Promise.resolve();
const propios = TiempoReal.propios();

const hoyISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function fechaLarga(iso) {
    const d = new Date(iso + 'T12:00:00'), anio = d.getFullYear() === new Date().getFullYear() ? '' : ` de ${d.getFullYear()}`;
    return `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}${anio}`;
}
const estado = (t, err) => { $('estado').textContent = t || ''; $('estado').className = err ? 'err' : ''; };
const deId = id => entradas.find(E => E.id === id);
const enBlanco = E => !E.updated_at && !E.contenido.trim();
const visibles = () => entradas.filter(E => !filtro || E.partes.includes(filtro));
const ordenar = () => entradas.sort((a, b) => (enBlanco(b) - enBlanco(a)) || b.fecha.localeCompare(a.fecha) || String(b.created_at).localeCompare(String(a.created_at)));
const escribiendo = E => !!document.activeElement?.closest?.(`.ent[data-k="${E.id}"]`);

// ── Columna ─────────────────────────────────────────────────────────────
function pintarColumna() {
    const n = p => entradas.filter(E => !enBlanco(E) && (!p || E.partes.includes(p))).length || '';
    const fila = (id, nom, dice) => `<button class="fila${!Pruebas.actual && (filtro || '') === id ? ' activa' : ''}" data-f="${id}" title="${esc(dice)}"><span class="nom">${esc(nom)}</span><span class="n">${n(id)}</span></button>`;
    $('col').innerHTML = '<h1>🌱 Evaluación docente</h1>' + fila('', 'Reflexiones', 'Todo lo que has escrito')
        + '<h2>Portafolio</h2>' + PARTES.map(p => fila(p.id, p.nom, p.dice)).join('') + Pruebas.filas();
}
$('col').addEventListener('click', e => {
    const pr = e.target.closest('[data-prueba]');
    if (pr) {
        guardarTodo(); cerrarMenu();
        entradas.forEach(E => { E.ed?.destruir(); E.ed = null; });
        $('nueva').style.visibility = 'hidden';
        Pruebas.abrir(pr.dataset.prueba); pintarColumna(); $('principal').scrollTop = 0;
        return;
    }
    const f = e.target.closest('[data-f]'); if (!f) return;
    guardarTodo(); Pruebas.guardarTodo(); Pruebas.cerrar();
    $('nueva').style.visibility = '';
    filtro = f.dataset.f || null;
    entradas = entradas.filter(E => !enBlanco(E));   // la hoja en blanco nace con la parte que se mira
    pintar(); $('principal').scrollTop = 0;
});

// ── Página ──────────────────────────────────────────────────────────────
function pintar() {
    if (Pruebas.actual) { pintarColumna(); return; }   // se está mirando una prueba
    entradas.forEach(E => { E.ed?.destruir(); E.ed = null; });
    if (cargado && !entradas.some(enBlanco)) entradas.push(hojaNueva());
    ordenar();
    pintarColumna();
    $('titulo').textContent = PARTES.find(p => p.id === filtro)?.nom || 'Reflexiones';
    $('lista').innerHTML = '';
    visibles().forEach(E => { const el = armar(E); $('lista').appendChild(el); montar(E, el); });
}
const hojaNueva = () => ({ id: crypto.randomUUID(), fecha: hoyISO(), contenido: '', partes: filtro ? [filtro] : [], created_at: new Date().toISOString(), updated_at: null });
function armar(E) {
    const el = document.createElement('section');
    el.className = 'ent'; el.dataset.k = E.id;
    el.innerHTML = `<div class="cab"><label class="fecha"><span>${esc(fechaLarga(E.fecha))}</span><input type="date" value="${E.fecha}" aria-label="Fecha"></label>
            <span class="hueco"></span><button class="acc" data-a="citar" title="Traer algo de una bitácora o del Libro">❝ Citar</button><button class="acc" data-a="borrar" title="Borrar" aria-label="Borrar">🗑</button></div>
        <div class="texto"></div><div class="partes"></div>`;
    pintarPartes(E, el);
    return el;
}
function montar(E, el) {
    E.ed = EditorBloques.crear(el.querySelector('.texto'), {
        texto: E.contenido, donde: 'r' + E.id, vacio: 'Escribe lo que viste o pensaste…',
        alCambiar: () => { E.contenido = E.ed.texto(); marcar(E); },
    });
}
function pintarPartes(E, el = document.querySelector(`.ent[data-k="${E.id}"]`)) {
    if (!el) return;
    el.querySelector('.partes').innerHTML = PARTES.filter(p => E.partes.includes(p.id))
        .map(p => `<button class="parte" data-quitar="${p.id}" title="Quitar">${esc(p.nom)}</button>`).join('')
        + '<button class="acc" data-a="partes" aria-haspopup="true" style="font-size:12.5px;color:var(--suave)">＋ Parte</button>';
}
$('lista').addEventListener('click', e => {
    const E = deId(e.target.closest('.ent')?.dataset.k); if (!E) return;
    const q = e.target.closest('[data-quitar]');
    if (q) { E.partes = E.partes.filter(p => p !== q.dataset.quitar); pintarPartes(E); marcar(E); return; }
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'citar') Citar.abrir({ sb, contextos, alCitar: t => { E.ed.insertar(t); E.contenido = E.ed.texto(); marcar(E); } });
    else if (a === 'partes') abrirMenu(E, e.target.closest('button'));
    else if (a === 'borrar') borrar(E);
});
$('lista').addEventListener('click', e => { if (e.target.matches('.fecha input')) { try { e.target.showPicker(); } catch (_) {} } });
$('lista').addEventListener('change', e => {
    if (!e.target.matches('.fecha input') || !e.target.value) return;
    const E = deId(e.target.closest('.ent').dataset.k);
    E.fecha = e.target.value;
    e.target.previousElementSibling.textContent = fechaLarga(E.fecha);
    marcar(E);
});
$('nueva').onclick = () => {
    let E = entradas.find(enBlanco);
    if (!E) { E = hojaNueva(); entradas.unshift(E); const el = armar(E); $('lista').prepend(el); montar(E, el); }
    $('principal').scrollTop = 0; E.ed?.enfocar('inicio');
};

// ── Menú de partes ──────────────────────────────────────────────────────
let menuE = null;
function abrirMenu(E, boton) {
    menuE = E;
    $('menu').innerHTML = PARTES.map(p => `<button data-p="${p.id}" title="${esc(p.dice)}"><span class="v">${E.partes.includes(p.id) ? '✓' : ''}</span>${esc(p.nom)}</button>`).join('');
    $('menu').hidden = false;
    const r = boton.getBoundingClientRect(), alto = $('menu').offsetHeight;
    $('menu').style.left = Math.min(r.left, innerWidth - 232) + 'px';
    $('menu').style.top = (r.bottom + alto + 8 > innerHeight ? Math.max(8, r.top - alto - 4) : r.bottom + 4) + 'px';
}
const cerrarMenu = () => { $('menu').hidden = true; menuE = null; };
$('menu').addEventListener('click', e => {
    const p = e.target.closest('[data-p]')?.dataset.p; if (!p || !menuE) return;
    menuE.partes = menuE.partes.includes(p) ? menuE.partes.filter(x => x !== p) : [...menuE.partes, p];
    pintarPartes(menuE); marcar(menuE); cerrarMenu();
});
document.addEventListener('pointerdown', e => { if (!e.target.closest('#menu')) cerrarMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });
$('principal').addEventListener('scroll', cerrarMenu);

// ── Guardar ─────────────────────────────────────────────────────────────
function aBorrador(E) {
    try { localStorage.setItem(BORRADOR + E.id, JSON.stringify({ id: E.id, fecha: E.fecha, contenido: E.contenido, partes: E.partes, created_at: E.created_at, base: E.updated_at })); return true; }
    catch (_) { return false; }
}
function marcar(E) {
    if (enBlanco(E)) { E.sucio = false; clearTimeout(E.timer); try { localStorage.removeItem(BORRADOR + E.id); } catch (_) {} return; }
    E.sucio = true; aBorrador(E);
    estado('Sin guardar…'); pintarColumna();
    clearTimeout(E.timer); E.timer = setTimeout(() => guardar(E), 800);
}
function guardar(E) {
    clearTimeout(E.timer);
    if (!E.sucio) return cadena;
    cadena = cadena.then(async () => {
        if (!E.sucio) return;
        E.sucio = false;
        const ahora = new Date().toISOString();
        const fila = { id: E.id, tipo: 'reflexion', fecha: E.fecha, contenido: E.contenido, partes: E.partes, created_at: E.created_at, updated_at: ahora };
        estado('Guardando…'); propios.anotar(ahora);
        let error = null;
        try { ({ error } = await sb.from('evaluacion_docente').upsert(fila)); } catch (x) { error = x; }
        if (error) {
            E.sucio = true;
            estado(aBorrador(E) ? 'Quedó guardado en este equipo; se sube cuando haya conexión.' : 'No se pudo guardar. Copia tu texto antes de cerrar.', true);
            return;
        }
        E.updated_at = ahora;
        if (E.sucio) aBorrador(E);   // siguió escribiendo mientras se guardaba
        else { try { localStorage.removeItem(BORRADOR + E.id); } catch (_) {} }
        if (!entradas.some(x => x.sucio)) estado('Guardado');
    }).catch(() => {});
    return cadena;
}
const guardarTodo = () => { entradas.forEach(guardar); return cadena; };
async function borrar(E) {
    if (enBlanco(E)) return;
    if (!confirm('¿Borrar esta reflexión? No se puede deshacer.')) return;
    clearTimeout(E.timer); E.sucio = false;
    await cadena;
    if (E.updated_at) {
        const { error } = await sb.from('evaluacion_docente').delete().eq('id', E.id);
        if (error) { estado('No se pudo borrar. Revisa la conexión.', true); return; }
    }
    try { localStorage.removeItem(BORRADOR + E.id); } catch (_) {}
    quitar(E); estado('');
}
function quitar(E) {
    E.ed?.destruir();
    entradas = entradas.filter(x => x !== E);
    document.querySelector(`.ent[data-k="${E.id}"]`)?.remove();
    pintarColumna();
}

// ── Cargar ──────────────────────────────────────────────────────────────
const deFila = f => ({ id: f.id, fecha: f.fecha, contenido: f.contenido || '', partes: f.partes || [], created_at: f.created_at, updated_at: f.updated_at });
function borradores() {
    const r = [];
    try { Object.keys(localStorage).filter(k => k.startsWith(BORRADOR)).forEach(k => { try { r.push(JSON.parse(localStorage.getItem(k))); } catch (_) {} }); } catch (_) {}
    return r;
}
// Lo que quedó en este equipo sin subir. Si entremedio cambió en otro equipo, queda como una reflexión aparte: no se pisa nada.
function sumarBorradores() {
    borradores().forEach(b => {
        if (deId(b.id)?.sucio) return;
        const E = deId(b.id);
        if (E && (!b.base || !TiempoReal.mismaHora(b.base, E.updated_at))) {
            try { localStorage.removeItem(BORRADOR + b.id); } catch (_) {}
            if (E.contenido === b.contenido) return;
            const copia = { ...deFila(b), id: crypto.randomUUID(), updated_at: null, sucio: true };
            entradas.push(copia); aBorrador(copia);
            return;
        }
        if (E) Object.assign(E, { fecha: b.fecha, contenido: b.contenido, partes: b.partes || [], sucio: true });
        else entradas.push({ ...deFila(b), updated_at: b.base || null, sucio: true });
    });
}
async function cargar() {
    if (!cargado && !Pruebas.actual) { estado('Cargando…'); $('lista').innerHTML = ''; }
    let data = null, error = null;
    try { ({ data, error } = await sb.from('evaluacion_docente').select('id, fecha, contenido, partes, created_at, updated_at').eq('tipo', 'reflexion')); } catch (x) { error = x; }
    if (error) {
        const falta = error.code === '42P01' || error.code === 'PGRST205';
        if (!cargado) { cargado = true; sumarBorradores(); pintar(); }   // sin señal igual se puede escribir
        estado(falta ? 'Falta crear la tabla (supabase/evaluacion_docente.sql). Lo que escribas queda en este equipo.' : 'No se pudo cargar. Lo que escribas queda en este equipo.', true);
        return;
    }
    if (entradas.some(escribiendo)) { cargado = true; data.forEach(f => aplicar(f)); guardarTodo(); return; }
    entradas = [...entradas.filter(E => E.sucio), ...data.filter(f => !deId(f.id)?.sucio).map(deFila)];
    cargado = true;
    sumarBorradores(); estado(''); pintar(); guardarTodo();
}
async function cargarContextos() {
    const { data } = await sb.from('contextos').select('id, nombre, activo');
    const pos = n => typeof ctxOrdenEn === 'function' ? ctxOrdenEn(ORDEN_CTX, n) : (ORDEN_CTX.indexOf(n) < 0 ? 99 : ORDEN_CTX.indexOf(n));
    contextos = (data || []).filter(c => (typeof ctxVigente === 'function' ? ctxVigente(c) : c.activo !== false)).sort((a, b) => pos(a.nombre) - pos(b.nombre));
}

// ── Al instante entre equipos: nunca se pisa lo que se está escribiendo ──
function aplicar(f) {
    const E = deId(f.id);
    if (E && (E.sucio || TiempoReal.mismaHora(E.updated_at, f.updated_at))) return;
    if (E && escribiendo(E)) {
        // Cambió solo afuera: al dejar de escribir se pone al día
        document.querySelector(`.ent[data-k="${E.id}"]`).addEventListener('focusout', () => setTimeout(() => { if (deId(f.id) === E && !E.sucio) aplicar(f); }, 200), { once: true });
        return;
    }
    if (!E) { entradas.push(deFila(f)); if (entradas.some(escribiendo)) pintarColumna(); else pintar(); return; }
    Object.assign(E, deFila(f));
    if (Pruebas.actual) { pintarColumna(); return; }
    const viejo = document.querySelector(`.ent[data-k="${E.id}"]`), va = !filtro || E.partes.includes(filtro);
    E.ed?.destruir(); E.ed = null;
    if (viejo && va) { const el = armar(E); viejo.replaceWith(el); montar(E, el); } else viejo?.remove();
    pintarColumna();
}
TiempoReal.conectar(sb);
TiempoReal.escuchar('evaluacion_docente', ({ evento, nuevo, viejo }) => {
    if (evento === 'DELETE') { const E = deId(viejo?.id); if (E && !E.sucio && !escribiendo(E)) quitar(E); return; }
    if (!nuevo || propios.es(nuevo.updated_at)) return;
    if (nuevo.tipo === 'reflexion') aplicar(nuevo); else if (nuevo.tipo === 'pregunta' || nuevo.tipo === 'tema') Pruebas.aplicar(nuevo);
});
TiempoReal.alVolver(() => { cargar(); Pruebas.cargar(); });
window.addEventListener('online', () => { guardarTodo(); Pruebas.guardarTodo(); });

// ── Workspace: guardar antes de cerrar · 📍 lugar para ⌨ Anotar ─────────
window.addEventListener('message', async e => {
    if (e.data?.tipo !== 'ws-guardar') return;
    await Promise.all([guardarTodo(), Pruebas.guardarTodo()]);
    try { window.parent.postMessage({ tipo: 'ws-guardado', reqId: e.data.reqId, ok: !entradas.some(x => x.sucio) && !Pruebas.pendiente() }, '*'); } catch (_) {}
});
window.addEventListener('pagehide', () => { guardarTodo(); Pruebas.guardarTodo(); });
window.anotarContexto = () => {
    if (Pruebas.actual) return '🌱 ' + Pruebas.lugar();
    const E = deId(document.activeElement?.closest?.('.ent')?.dataset.k);
    return ['🌱 Reflexiones', filtro && PARTES.find(p => p.id === filtro).nom, E && `reflexión del ${E.fecha}`].filter(Boolean).join(' · ');
};

Pruebas.iniciar({ sb, propios, estado, alCambiar: pintarColumna });
pintarColumna();
cargarContextos().catch(() => {});
cargar();
Pruebas.cargar();
