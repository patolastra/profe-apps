// Identidad de PRESENTACIÓN de los contextos (cursos e instancias).
// FUENTE ÚNICA del nombre visible + ícono de cada instancia del ecosistema.
//
// La LLAVE es el nombre TÉCNICO actual (contextos.nombre, en MAYÚSCULAS). Esta
// capa es SOLO de display: NO cambia ninguna clave, URL, FK, UUID ni dato. Los
// joins y la persistencia siguen usando contexto_id / contextos.nombre como hoy.
//
// Se incluye como <script src="../supabase/contextos.js"> (igual que config.js):
// classic script → las funciones quedan globales para los scripts de cada app.

const CTX_IDENTIDAD = {
    'PRIMERO':         { icono: '1️⃣', label: 'Primero'  },
    'SEGUNDO':         { icono: '2️⃣', label: 'Segundo'  },
    'TERCERO':         { icono: '3️⃣', label: 'Tercero'  },
    'CUARTO':          { icono: '4️⃣', label: 'Cuarto'   },
    'QUINTO':          { icono: '5️⃣', label: 'Quinto'   },
    'SEXTO':           { icono: '6️⃣', label: 'Sexto'    },
    'SEPTIMO':         { icono: '7️⃣', label: 'Séptimo'  },
    'OCTAVO':          { icono: '8️⃣', label: 'Octavo'   },
    'CUERDAS':         { icono: '🎸', label: 'Taller de Cuerdas' },
    'CASTIGADAS':      { icono: '🏅', label: 'Castigadas' },
    'KIDS CASTIGADAS': { icono: '👧', label: 'Kids Castigadas' },
    'RECREO':          { icono: '🪁', label: 'Recreo Entretenido' },
    'ENLACE':          { icono: '💻', label: 'Enlaces'  },
    'ORIENTACIÓN':     { icono: '🧭', label: 'Orientación' },
    'GENERAL':         { icono: '💼', label: 'General'  },
};

// Identidad completa a partir del nombre técnico. Fallback SEGURO para nombres
// desconocidos (p. ej. 'PERSONAL'): sin ícono y label = el nombre recibido,
// para no romper vistas existentes.
//   { nombre, icono, label, display }  (display = "ícono label", o solo label)
function contextoInfo(nombre) {
    const raw = (nombre == null ? '' : String(nombre)).trim();
    const key = raw.toUpperCase();
    const base = CTX_IDENTIDAD[key];
    if (base) {
        return { nombre: key, icono: base.icono, label: base.label,
                 display: base.icono + ' ' + base.label };
    }
    return { nombre: key, icono: '', label: raw, display: raw };
}

// Helpers de conveniencia (todos derivan de contextoInfo).
function ctxIcono(nombre)         { return contextoInfo(nombre).icono; }   // '3️⃣'
function ctxNombreVisible(nombre) { return contextoInfo(nombre).label; }   // 'Tercero'
function ctxDisplay(nombre)       { return contextoInfo(nombre).display; } // '3️⃣ Tercero'
// Nombre MÍNIMO (DECISIÓN del PO 2026-10-12): solo el ícono ('2️⃣', '💼', '🎸'…), para
// listas donde el curso es un dato al margen (p. ej. Pendientes · Hoy). Siempre con el
// nombre completo en `title`. Sin ícono conocido, el nombre visible.
function ctxMinimo(nombre)         { const i = contextoInfo(nombre); return i.icono || i.label; }       // '2️⃣'

// ── Cursos de cada año (deuda OK, etapa 2, 2026-12-21) ─────────────────────────────────────
// El nombre visible, el ícono, el nivel y el paralelo viven en la tabla `contextos`; los cursos de cada año, con su
// escuela, en `contexto_anios` (supabase/cursos_anio.sql). Aquí se guarda una copia en el equipo (`profe-cursos`) y se
// pone al día sola al abrir cada página. Sin la copia (o sin el SQL) todo sigue como antes, con la lista de arriba.
//   ctxOrden(nombre)            → lugar en el orden del sistema (niveles, paralelos, talleres, General al final)
//   ctxAnioVigente(iso?)        → el año cuyos cursos rigen en esa fecha (el último que los tenga), o null
//   ctxEnAnio(nombre, anio?)    → ¿es de ese año? (sin datos, sí) · ctxVigente(fila) → activo y del año en curso
//   ctxDelAnio(anio?)           → nombres técnicos de los cursos y talleres de ese año, en orden (sin General)
//   ctxEscuela(nombre, iso?)    → { nombre, sigla, color } de su escuela, solo si ese año hay más de una
//   CtxDatos.cargar() · CtxDatos.datos() · CtxDatos.guardar(datos)
const CTX_NIVELES = ['PK', 'K', 'B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8', 'M1', 'M2', 'M3', 'M4'];
const CTX_FIJOS_ORDEN = Object.keys(CTX_IDENTIDAD);
const CtxDatos = (() => {
    const LLAVE = 'profe-cursos';
    let datos = null;
    try { datos = JSON.parse(localStorage.getItem(LLAVE)); } catch (_) {}
    if (!datos || !Array.isArray(datos.ctx)) datos = null;

    // Reordena la identidad: CTX_IDENTIDAD sigue siendo el orden que usan las páginas (Object.keys).
    function aplicar() {
        if (!datos) return;
        const fijo = n => { const i = CTX_FIJOS_ORDEN.indexOf(n); return i < 0 ? 500 : i; };
        const peso = c => {
            if (c.nombre === 'GENERAL') return [9000, 0, ''];
            const i = CTX_NIVELES.indexOf(c.nivel);
            if (i >= 0) return [i, 0, c.paralelo || ''];
            return [100, fijo(c.nombre), c.label || c.nombre];
        };
        const lista = datos.ctx.filter(c => c.nombre).slice().sort((a, b) => {
            const x = peso(a), y = peso(b);
            return x[0] - y[0] || x[1] - y[1] || String(x[2]).localeCompare(String(y[2]));
        });
        const previo = Object.assign({}, CTX_IDENTIDAD);
        Object.keys(CTX_IDENTIDAD).forEach(k => { delete CTX_IDENTIDAD[k]; });
        lista.forEach(c => {
            const k = String(c.nombre).toUpperCase(), p = previo[k] || {};
            CTX_IDENTIDAD[k] = { icono: c.icono || p.icono || '', label: c.label || p.label || c.nombre };
        });
        Object.keys(previo).forEach(k => { if (!CTX_IDENTIDAD[k]) CTX_IDENTIDAD[k] = previo[k]; });
    }
    aplicar();

    function guardar(d) {
        datos = d;
        try { localStorage.setItem(LLAVE, JSON.stringify(d)); } catch (_) {}
        aplicar();
        try { window.dispatchEvent(new Event('ctx-cursos')); } catch (_) {}
    }

    let enCurso = null;
    function cargar() {
        if (typeof SUPABASE_URL === 'undefined' || !window.Sesion || !(Sesion.guardada() || {}).access_token) return Promise.resolve(datos);
        const pedir = async t => {
            const r = await fetch(`${SUPABASE_URL}/rest/v1/${t}`);
            if (!r.ok) throw new Error(t);
            return r.json();
        };
        enCurso ||= Promise.all([
            pedir('contextos?select=id,nombre,tipo,icono,label,nivel,paralelo,activo'),
            pedir('contexto_anios?select=anio,contexto_id,escuela_id,jefatura'),
            pedir('escuelas?select=id,nombre,sigla,color'),
            pedir('escuela_anios?select=anio,escuela_id'),
            pedir('libro_anios?select=anio,s1_inicio,activo'),
        ]).then(([ctx, anios, escuelas, escAnios, lib]) => {
            const d = { ctx, anios, escuelas, escAnios, lib };
            if (!ctx.length) return datos;                      // sin la cuenta (páginas para otros): no se pisa la copia
            if (JSON.stringify(d) !== JSON.stringify(datos)) guardar(d);
            return datos;
        }).catch(() => datos).finally(() => { setTimeout(() => { enCurso = null; }, 0); });
        return enCurso;
    }
    if (typeof SUPABASE_URL !== 'undefined') setTimeout(cargar, 0);
    return { cargar, guardar, datos: () => datos, LLAVE };
})();

function ctxOrden(nombre) {
    const i = Object.keys(CTX_IDENTIDAD).indexOf(String(nombre || '').toUpperCase());
    return i < 0 ? 999 : i;
}
// Lugar en la lista propia de una página (su orden de siempre). Uno que no está en ella va junto a su vecino en el orden
// del sistema: 1° B después de 1°, prekínder antes de 1°.
function ctxOrdenEn(lista, nombre) {
    const n = String(nombre || '').toUpperCase(), i = lista.indexOf(n);
    if (i >= 0) return i;
    const claves = Object.keys(CTX_IDENTIDAD), k = claves.indexOf(n);
    if (k < 0) return 999;
    for (let j = k - 1; j >= 0; j--) { const p = lista.indexOf(claves[j]); if (p >= 0 && claves[j] !== 'GENERAL') return p + 0.5 + k / 1000; }
    for (let j = k + 1; j < claves.length; j++) { const p = lista.indexOf(claves[j]); if (p >= 0 && claves[j] !== 'GENERAL') return p - 0.5 + k / 1000; }
    return lista.length + k / 1000;
}
// Un año rige desde su primer día de clases (⚙️ Configuración · Fechas); sin fechas, desde el 1 de enero. Así, en el
// verano los cursos siguen siendo los del año que termina y el año que se prepara queda de prueba (deuda OK, etapa 3).
function ctxAnioVigente(iso) {
    const d = CtxDatos.datos();
    if (!d || !d.anios || !d.anios.length) return null;
    const dia = String(iso || new Date().toLocaleDateString('sv')).slice(0, 10);
    // Igual que el Libro: un año sin fechas no empieza (salvo el marcado activo); sin datos del Libro, desde el 1 de enero
    const inicio = y => {
        const l = (d.lib || []).find(a => Number(a.anio) === y);
        if (l && l.s1_inicio) return l.s1_inicio;
        if (l && l.activo) return '0000-01-01';
        return d.lib && d.lib.length ? '9999-12-31' : y + '-01-01';
    };
    const antes = [...new Set(d.anios.map(a => Number(a.anio)))].filter(y => inicio(y) <= dia);
    return antes.length ? Math.max(...antes) : null;
}
// El año del Libro que rige en una fecha (filas de libro_anios): el último cuyo primer día de clases ya llegó; si
// ninguno tiene fechas, el marcado activo. Nadie lo cambia a mano: el Libro pasa solo al año nuevo ese día.
function libroAnioDe(filas, iso) {
    const dia = String(iso || new Date().toLocaleDateString('sv')).slice(0, 10);
    const ya = (filas || []).filter(a => a.s1_inicio && a.s1_inicio <= dia);
    if (ya.length) return ya.reduce((m, a) => Number(a.anio) > Number(m.anio) ? a : m);
    return (filas || []).find(a => a.activo) || null;
}
async function libroAnioActual(sb) {
    const { data, error } = await sb.from('libro_anios').select('*');
    if (error) throw error;
    return libroAnioDe(data);
}
function ctxEnAnio(nombre, anio) {
    const d = CtxDatos.datos(), n = String(nombre || '').toUpperCase();
    if (n === 'GENERAL' || !d) return true;
    const y = anio == null ? ctxAnioVigente() : Number(anio);
    if (y == null) return true;
    const c = d.ctx.find(x => String(x.nombre).toUpperCase() === n);
    if (!c) return true;                                   // recién creado en otro equipo: no se esconde
    return d.anios.some(a => Number(a.anio) === y && a.contexto_id === c.id);
}
function ctxVigente(fila) { return !!fila && fila.activo !== false && ctxEnAnio(fila.nombre); }
function ctxDelAnio(anio) {
    const d = CtxDatos.datos();
    const y = anio == null ? ctxAnioVigente() : Number(anio);
    if (!d || y == null) return Object.keys(CTX_IDENTIDAD).filter(n => n !== 'GENERAL');
    const ids = new Set(d.anios.filter(a => Number(a.anio) === y).map(a => a.contexto_id));
    return d.ctx.filter(c => ids.has(c.id)).map(c => String(c.nombre).toUpperCase()).sort((a, b) => ctxOrden(a) - ctxOrden(b));
}
function ctxEscuela(nombre, iso) {
    const d = CtxDatos.datos();
    const y = ctxAnioVigente(iso);
    if (!d || y == null || !d.escAnios || d.escAnios.filter(e => Number(e.anio) === y).length < 2) return null;
    const c = d.ctx.find(x => String(x.nombre).toUpperCase() === String(nombre || '').toUpperCase());
    const a = c && d.anios.find(x => Number(x.anio) === y && x.contexto_id === c.id);
    return (a && (d.escuelas || []).find(e => e.id === a.escuela_id)) || null;
}
