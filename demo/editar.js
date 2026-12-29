// ✏️ Editar los textos de la demo escribiendo encima (deuda OV). Solo en el computador de Pato: demo.js lo carga en
// localhost y publicada no aparece. Los cambios quedan en este navegador (demo_textos) hasta que Claude los pasa a los archivos.
(() => {
    'use strict';
    const CLAVE = 'demo_textos';
    let C = {};   // { t: { texto original: nuevo }, d: { diapositiva original: nueva } }
    try { C = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch (_) {}
    C.t = C.t || {}; C.d = C.d || {};
    const guardar = () => { localStorage.setItem(CLAVE, JSON.stringify(C)); pintar(); };
    const ZONAS = '#entrada, #recorrido', FUERA = '.diapo, .marco, #qr, .falta, script, style, select, #ed';

    const css = document.createElement('style');
    css.textContent = `
#ed { position: fixed; right: 14px; bottom: 14px; z-index: 90; display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 8px; }
#ed button, #ed-caja button { background: #1e293b; color: #fff; border-color: #1e293b; font-size: 15px; min-height: 42px; padding: 8px 14px; }
#ed button[aria-pressed="true"] { background: #ea580c; border-color: #ea580c; }
body.editando [data-orig], body.editando .diapo:hover { outline: 2px dashed #ea580c; outline-offset: 2px; }
[data-orig]:focus { outline: 2px solid #ea580c !important; background: #fff7ed; color: #1e293b; cursor: text; }
[data-orig]:empty::after { content: '(borrado)'; opacity: .5; }
body:not(.editando) [data-orig]:empty::after { content: none; }
#ed-caja { position: fixed; inset: 0; z-index: 95; display: grid; place-items: center; background: rgba(15,23,42,.45); padding: 16px; }
#ed-caja > div { background: #fff; color: #1e293b; border-radius: 14px; padding: 18px; width: min(620px, 100%); }
#ed-caja textarea { width: 100%; height: 220px; font: 17px/1.5 system-ui; margin: 10px 0; padding: 10px; box-sizing: border-box; }`;
    document.head.append(css);

    const textos = () => {
        const L = [];
        document.querySelectorAll(ZONAS).forEach(z => {
            const w = document.createTreeWalker(z, NodeFilter.SHOW_TEXT);
            while (w.nextNode()) { const n = w.currentNode; if (n.data.trim() && !n.parentElement.closest(FUERA + ', [data-orig]')) L.push(n); }
        });
        return L;
    };
    // Envuelve un texto para poder cambiarlo, dejando afuera los espacios de los lados
    function envolver(n) {
        const orig = n.data.trim(), i = n.data.indexOf(orig), medio = n.splitText(i);
        medio.splitText(orig.length);
        const s = document.createElement('span');
        s.dataset.orig = orig; s.textContent = orig;
        medio.replaceWith(s);
        return s;
    }
    // El mismo texto cambia en todos los lugares donde aparece
    function aplicar() {
        textos().forEach(n => { if (n.data.trim() in C.t) envolver(n); });
        document.querySelectorAll('[data-orig]').forEach(s => {
            const v = C.t[s.dataset.orig] ?? s.dataset.orig;
            if (s !== document.activeElement && s.textContent !== v) s.textContent = v;
        });
        document.querySelectorAll('button.diapo:not(.de-grupos)').forEach(b => {
            b._orig = b._orig ?? b._raw;
            const v = C.d[b._orig] ?? b._orig;
            if (b._raw !== v) { b._raw = v; if (b.clientWidth) Diapo.miniatura(b, v); }
        });
    }
    function editar(s) {
        s.contentEditable = 'plaintext-only'; s.focus();
        getSelection().selectAllChildren(s);
        const antes = s.textContent;
        s.onkeydown = e => {
            e.stopPropagation();
            if (e.key === 'Enter') { e.preventDefault(); s.blur(); }
            else if (e.key === 'Escape') { s.textContent = antes; s.blur(); }
            else if (e.key === ' ') { e.preventDefault(); document.execCommand('insertText', false, ' '); }   // dentro de un botón, Espacio lo apretaría
        };
        s.onkeyup = e => { if (e.key === ' ') e.preventDefault(); };
        s.onblur = () => {
            s.onblur = null; s.removeAttribute('contenteditable');
            const v = s.textContent.replace(/\s+/g, ' ').trim(), o = s.dataset.orig;
            if (v === o) delete C.t[o]; else C.t[o] = v;
            s.textContent = v;
            guardar(); setTimeout(aplicar);
        };
    }
    const crear = (tag, texto) => { const e = document.createElement(tag); e.textContent = texto; return e; };
    function ventana(titulo, valor, boton, alAceptar) {
        const f = document.createElement('div'); f.id = 'ed-caja';
        const d = document.createElement('div'), t = document.createElement('textarea'), si = crear('button', boton), no = crear('button', 'Cerrar');
        t.value = valor; d.append(crear('b', titulo), t, si, ' ', no); f.append(d); document.body.append(f);
        t.onkeydown = e => { e.stopPropagation(); if (e.key === 'Escape') f.remove(); };
        no.onclick = () => f.remove();
        si.onclick = () => { if (alAceptar(t) !== false) f.remove(); };
        t.focus();
        return t;
    }

    let on = false;
    addEventListener('click', e => {
        if (!on || !(e.target instanceof Element) || e.target.closest('#ed, #ed-caja, #capa')) return;
        const menu = e.target.closest('#menu, #arriba, #velo');
        if (menu && e.detail < 2) return;   // el menú sigue andando con un clic; se edita con doble clic
        e.preventDefault(); e.stopPropagation();
        if (e.target.closest('[contenteditable]')) return;
        const dia = e.target.closest('button.diapo:not(.de-grupos)');
        if (dia) {
            ventana('Texto de la diapositiva', dia._raw, 'Guardar', t => { const v = t.value.trim(); if (v === dia._orig) delete C.d[dia._orig]; else C.d[dia._orig] = v; guardar(); aplicar(); });
            return;
        }
        const hecho = e.target.closest('[data-orig]');
        if (hecho) return editar(hecho);
        const n = document.caretRangeFromPoint?.(e.clientX, e.clientY)?.startContainer, L = textos();
        const cual = L.includes(n) && e.target.contains(n) ? n : L.find(x => e.target.contains(x) && x.parentElement === e.target);
        if (cual) editar(envolver(cual));
    }, true);

    const barra = document.createElement('div'); barra.id = 'ed';
    const bE = crear('button', ''), bC = crear('button', ''), bD = crear('button', 'Deshacer todo');
    barra.append(bD, bC, bE); document.body.append(barra);
    const lista = () => [...Object.entries(C.t).map(([a, b]) => `«${a}» → ${b ? `«${b}»` : 'BORRAR'}`), ...Object.entries(C.d).map(([a, b]) => `DIAPOSITIVA\n${a}\n→\n${b || 'BORRAR'}`),
        ...(igual(I.digitacion) ? [] : ['DIGITACIÓN DEL UKELELE\n' + JSON.stringify(I.digitacion)])];
    // ✏️ Digitación del ukelele: aparece con la tablatura abierta. Doble clic en una nota = cuerda y dedo
    const CLAVE_D = 'demo_digitacion', I = window.Instrumentos, igual = d => JSON.stringify(orden(d)) === JSON.stringify(orden(I.DIGITACION));
    const orden = d => Object.fromEntries(['lugar', 'nota', 'oct', 'dedo'].map(k => [k, Object.entries(d[k] || {}).sort(([a], [b]) => a < b ? -1 : 1)]));
    const YA = ['{"lugar":{"67":2,"69":1,"70":1},"nota":{},"oct":{},"dedo":{"50:0:84":2,"51:0:82":1,"52:0:87":3,"53:0:86":2,"55:0:82":1,"56:0:87":3,"57:0:86":2,"70:0.5:91":3,"70:1.5:94":1,"71:0.5:91":3,"72:0:89":1,"72:0.5:87":2,"72:1:91":3,"72:1.5:89":1,"73:0.5:86":2}}'];   // entregadas y ya fijas en instrumentos.js
    try { const d = JSON.parse(localStorage.getItem(CLAVE_D)); if (d) { if (igual(d) || YA.includes(JSON.stringify(d))) localStorage.removeItem(CLAVE_D); else I.digitacion = d; } } catch (_) {}
    I.alCambiar = () => { if (igual(I.digitacion)) localStorage.removeItem(CLAVE_D); else localStorage.setItem(CLAVE_D, JSON.stringify(I.digitacion)); pintar(); };
    const bU = crear('button', ''); barra.prepend(bU);
    const caja = document.querySelector('#capa-inst'), uke = () => !document.querySelector('#capa').hidden && caja.querySelector('[data-inst-real="ukelele"]');
    bU.onclick = () => { I.editando = !I.editando; I.abrir(caja, 'ukelele'); pintar(); };
    new MutationObserver(() => { if (!uke() && I.editando) I.editando = false; pintar(); }).observe(caja, { childList: true });
    function pintar() {
        bU.hidden = !uke(); bE.hidden = !!uke();
        bU.textContent = I.editando ? '✓ Terminar digitación' : '✏️ Editar digitación'; bU.setAttribute('aria-pressed', I.editando);
        bU.title = I.editando ? 'Doble clic en una nota: cuerda y dedo. Con un recuadro eliges varias' : '';
        const n = lista().length;
        bE.textContent = on ? '✓ Terminar de editar' : '✏️ Editar textos'; bE.setAttribute('aria-pressed', on);
        bC.textContent = `Copiar cambios (${n})`; bC.hidden = bD.hidden = !n;
    }
    bE.onclick = () => { on = !on; document.body.classList.toggle('editando', on); pintar(); };
    bC.onclick = () => {
        const t = ventana('Cambios de la demo', lista().join('\n\n'), 'Copiar', x => { x.select(); document.execCommand('copy'); });
        t.readOnly = true;
    };
    bD.onclick = () => { if (confirm('¿Deshacer todos los cambios de texto y de digitación?')) { C = { t: {}, d: {} }; I.digitacion = I.DIGITACION; I.alCambiar(); guardar(); aplicar(); if (uke()) I.abrir(caja, 'ukelele'); } };
    // Lo que Claude ya dejó fijo en la demo sale solo de la lista: su original ya no está y lo nuevo sí
    const hoy = new Set(textos().map(n => n.data.trim())), hoyD = new Set([...document.querySelectorAll('button.diapo:not(.de-grupos)')].map(b => b._raw));
    const PEDIDOS = ['Inicio / agregar OA', '¿Cómo salió? $Levanta', 'Montaje 1 /// OA', '(emoticon dinosaurio)', 'van desde...'];   // indicaciones escritas como texto que ya se hicieron
    for (const [a, b] of Object.entries(C.t)) if ((!hoy.has(a) && (!b || hoy.has(b))) || PEDIDOS.some(p => b.includes(p))) delete C.t[a];
    for (const [a, b] of Object.entries(C.d)) if (PEDIDOS.some(p => b.includes(p)) || (!b && !hoyD.has(a)) || (!hoyD.has(a) || b.includes('\n---\n')) && b.split(/\n---\n/).every(x => hoyD.has(x.trim()) || hoyD.has(x.trim() + '_'))) delete C.d[a];
    guardar(); aplicar();
    new MutationObserver(() => { if (!document.querySelector('[data-orig][contenteditable]')) aplicar(); }).observe(document.querySelector('#recorrido'), { childList: true, subtree: true });
})();
