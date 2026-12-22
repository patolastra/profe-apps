// ═══════════════════════════════════════════════════════════════════════
// COMIENZA 2027 (deuda OK, etapa 5, 2026-12-22): la app pasa sola al año nuevo el 1 de enero. Si ese año no está armado,
// parte en blanco y pide lo mínimo: escuela, cursos y fechas (⚙️ Configuración). Lo demás se arma después.
// Solo se ofrece si se pudo leer la base: sin señal, sin la cuenta o consultando el 🗂 Archivo no aparece.
//
//   await AnioNuevo.revisar()              → { anio, pasos: [{ paso, nombre, listo }] } | null (nada que pedir) | undefined (no se pudo leer)
//   AnioNuevo.pedir({ seguir(paso) })      → muestra la pantalla si hace falta ("Ahora no": vuelve la próxima vez que se abra)
// Necesita supabase/config.js (Sesion, Consulta). Lo usan el Workspace (pantalla) y el inicio del celular (aviso).
// ═══════════════════════════════════════════════════════════════════════
const AnioNuevo = (() => {
    const CSS = `
#anio-nuevo { position: fixed; inset: 0; z-index: 9000; background: #0f172a; color: #f1f5f9; display: flex; align-items: center; justify-content: center; padding: 16px; font-family: system-ui, -apple-system, sans-serif; }
#anio-nuevo > div { width: 100%; max-width: 380px; }
#anio-nuevo h1 { font-size: 26px; font-weight: 600; margin: 0 0 18px; }
#anio-nuevo .an-paso { display: flex; align-items: center; gap: 12px; padding: 13px 2px; border-bottom: 1px solid #253455; font-size: 16px; color: #cbd5e1; }
#anio-nuevo .an-paso.sigue { color: #fff; font-weight: 600; }
#anio-nuevo .an-n { width: 26px; height: 26px; border-radius: 50%; background: #1a2540; display: flex; align-items: center; justify-content: center; font-size: 13px; }
#anio-nuevo .listo .an-n { background: #14532d; color: #bbf7d0; }
#anio-nuevo .an-pie { display: flex; align-items: center; gap: 10px; margin-top: 24px; }
#anio-nuevo button { height: 46px; border: 0; border-radius: 10px; font: inherit; font-size: 16px; cursor: pointer; }
#anio-nuevo .an-si { width: 170px; background: #2563eb; color: #fff; font-weight: 600; }
#anio-nuevo .an-no { padding: 0 16px; background: none; color: #94a3b8; }
#anio-nuevo button:focus-visible { outline: 2px solid #60a5fa; outline-offset: 2px; }`;

    async function revisar() {
        if (window.Consulta && Consulta.activa) return null;
        if (typeof Sesion === 'undefined' || !(Sesion.guardada() || {}).access_token) return undefined;
        const anio = new Date().getFullYear();
        const pedir = async t => {
            const r = await fetch(`${SUPABASE_URL}/rest/v1/${t}`);
            if (!r.ok) throw new Error(t);
            return r.json();
        };
        try {
            const [esc, cur, lib] = await Promise.all([
                pedir(`escuela_anios?select=escuela_id&anio=eq.${anio}&limit=1`),
                pedir(`contexto_anios?select=contexto_id&anio=eq.${anio}&limit=1`),
                pedir(`libro_anios?select=s1_inicio,s2_fin&anio=eq.${anio}`),
            ]);
            const pasos = [
                { paso: 'escuela', nombre: 'Escuela', listo: esc.length > 0 },
                { paso: 'cursos', nombre: 'Cursos', listo: cur.length > 0 },
                { paso: 'fechas', nombre: 'Fechas', listo: lib.some(a => a.s1_inicio && a.s2_fin) },
            ];
            return pasos.every(p => p.listo) ? null : { anio, pasos };
        } catch (_) { return undefined; }
    }

    function cerrar() { const c = document.getElementById('anio-nuevo'); if (c) c.remove(); }

    let enCurso = null;
    function pedir(op) {
        enCurso ||= mostrar(op).finally(() => { enCurso = null; });
        return enCurso;
    }
    async function mostrar({ seguir, alCerrar } = {}) {
        const f = await revisar();
        if (!f || document.getElementById('anio-nuevo')) return f;
        if (!document.getElementById('anio-nuevo-css')) {
            const s = document.createElement('style'); s.id = 'anio-nuevo-css'; s.textContent = CSS; document.head.appendChild(s);
        }
        const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
        const sigue = f.pasos.find(p => !p.listo);
        const capa = el('div'), caja = el('div'), pie = el('div', 'an-pie');
        capa.id = 'anio-nuevo';
        capa.setAttribute('role', 'dialog'); capa.setAttribute('aria-modal', 'true'); capa.setAttribute('aria-label', `Comienza ${f.anio}`);
        caja.append(el('h1', '', `Comienza ${f.anio}`));
        f.pasos.forEach((p, i) => {
            const d = el('div', 'an-paso' + (p.listo ? ' listo' : p === sigue ? ' sigue' : ''));
            d.append(el('span', 'an-n', p.listo ? '✓' : String(i + 1)), el('span', '', p.nombre));
            caja.append(d);
        });
        const si = el('button', 'an-si', 'Seguir'), no = el('button', 'an-no', 'Ahora no');
        si.onclick = () => { cerrar(); if (seguir) seguir(sigue.paso); };
        no.onclick = () => { cerrar(); if (alCerrar) alCerrar(); };
        pie.append(si, no); caja.append(pie); capa.append(caja);
        document.body.appendChild(capa);
        si.focus();
        return f;
    }

    return { revisar, pedir, visible: () => !!document.getElementById('anio-nuevo') };
})();
