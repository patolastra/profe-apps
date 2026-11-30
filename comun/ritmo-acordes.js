// ═══════════════════════════════════════════════════════════════════════
// RitmoAcordes — cómo suenan los acordes: ritmo de acordes y bajo (deudas FM y KA)
// Un mismo modelo y una misma ventana para el 🥁 Ritmo por secuencia del Editor de arreglos y el
// ritmo de la parte / del compás de la 🎶 Armonía.
//
// Ritmo: { div: 'negra'|'corchea'|'tresillo'|'semicorchea', compases: 1|2, bajo: bool,
//          acordes: [[inicio, largo]…], bajos: [[inicio, largo]…] }   (en casillas de la división)
// `cif` = TempoMapa.cifraInfo(…) de la canción: { compas (negras por compás), pulso, pulsos, figura, n, d }.
//
//   RitmoAcordes.patrones(cif)            → [[id, nombre]…] (Todo el compás, Blancas, Negras, Corcheas, Bajo + acorde…)
//   RitmoAcordes.nuevo(cif) · aplicarPatron(r, id, cif) · acomodar(r, cif[, div]) · nombre(r, cif)
//   RitmoAcordes.golpes(r, cif, ci)       → [{ fila: 'acordes'|'bajos', t, d }] del compás ci (en negras desde su comienzo)
//   RitmoAcordes.tira(r, cif, ci)         → HTML de una tira chica con el ritmo de ese compás
//   RitmoAcordes.abrir({ ritmo, cif, titulo, subAcordes, subBajo, aviso, copiar: [{ id, nombre, ritmo }], conLargo,
//                        quitarTexto, quitarTitulo, alCambiar(r), alQuitar(), alCerrar(), escuchar(r) → detener })
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';
    const DIVS = { negra: { n: 1, nombre: 'Negras' }, corchea: { n: 2, nombre: 'Corcheas' }, tresillo: { n: 3, nombre: 'Tresillos' },
        semicorchea: { n: 4, nombre: 'Semicorcheas' } };
    const NOMBRE_FIG = { '𝅗𝅥': 'Blancas', '♩': 'Negras', '♩.': 'Negras con punto', '♪': 'Corcheas' };
    const celdas = (r, cif) => Math.round(cif.compas * DIVS[r.div].n);     // casillas por compás
    const celdaT = r => 4 / DIVS[r.div].n;                                  // largo de una casilla, en semicorcheas
    // Divisiones que calzan con el pulso de la cifra (6/8: corcheas y semicorcheas; x/4: todas)
    const divsValidas = cif => Object.keys(DIVS).filter(d => Number.isInteger(Math.round(cif.pulso * DIVS[d].n * 1e6) / 1e6));

    // Patrones listos para un compás, contados en el pulso de la cifra (FO): { div, acordes, bajos }
    function patron(id, cif) {
        const div = Number.isInteger(cif.pulso) ? 'negra' : 'corchea';
        const N = Math.round(cif.compas * DIVS[div].n), cp = Math.round(cif.pulso * DIVS[div].n);
        const cada = (largo, desde = 0, n = N) => { const o = []; for (let i = desde; i < n; i += largo) o.push([i, Math.min(largo, n - i)]); return o; };
        switch (id) {
            case 'redonda': return { div, acordes: [[0, N]], bajos: [[0, N]] };
            case 'blancas': return { div: 'negra', acordes: cada(2), bajos: [[0, N]] };
            case 'pulsos': case 'negras': return { div, acordes: cada(cp), bajos: [[0, N]] };
            case 'corcheas': { const n = Math.round(cif.compas * 2); return { div: 'corchea', acordes: cada(1, 0, n), bajos: [[0, n]] }; }
            case 'bajo-acorde': case 'vals': return { div, acordes: cada(cp, cp), bajos: [[0, cp]] };
        }
        return null;
    }
    function patrones(cif) {
        const todo = { 4: 'Redonda', 3: 'Blanca con punto', 2: 'Blanca', 1: 'Negra' }[cif.compas] || 'Todo el compás';
        const l = [['redonda', todo]];
        if (cif.d === 4 && cif.n % 2 === 0 && cif.n > 2) l.push(['blancas', 'Blancas']);
        if (cif.pulsos > 1) l.push(['pulsos', NOMBRE_FIG[cif.figura]]);   // en 1/4 sería lo mismo que todo el compás (HH)
        if (cif.pulso !== 0.5) l.push(['corcheas', 'Corcheas']);
        if (cif.pulsos >= 2) l.push(cif.pulsos === 3 ? ['vals', 'Vals'] : ['bajo-acorde', 'Bajo + acorde']);
        return l;
    }
    // Un patrón de un compás, repetido en los compases del ritmo
    function aplicarPatron(r, id, cif) {
        const q = patron(id, cif); if (!q) return;
        r.div = q.div;
        const N = Math.round(cif.compas * DIVS[q.div].n);
        const rep = l => Array.from({ length: r.compases }, (_, c) => l.map(([a, b]) => [a + c * N, b])).flat();
        r.acordes = rep(q.acordes); r.bajos = rep(q.bajos);
    }
    function nuevo(cif, id = 'redonda') { const r = { div: 'negra', compases: 1, bajo: true, acordes: [], bajos: [] }; aplicarPatron(r, id, cif); return r; }
    // Lleva un ritmo a otra división y/o a la cifra actual: figuras al valor más cercano, sin pisarse ni pasarse del compás
    function acomodar(r, cif, div = r.div, viejoT = celdaT(r)) {
        if (!divsValidas(cif).includes(div)) div = 'corchea';
        r.div = div;
        const nuevoT = celdaT(r), T = celdas(r, cif) * r.compases;
        const llevar = lista => {
            const out = [];
            for (const [a, l] of lista) {
                const a2 = Math.round(a * viejoT / nuevoT), l2 = Math.max(1, Math.round(l * viejoT / nuevoT));
                if (a2 >= T || out.some(([x, y]) => a2 < x + y)) continue;
                out.push([a2, Math.min(l2, T - a2)]);
            }
            return out;
        };
        r.acordes = llevar(r.acordes); r.bajos = llevar(r.bajos);
    }
    // Nombre del ritmo: el del patrón si es idéntico a uno; si no, "Ritmo propio"
    function nombre(r, cif) {
        if (!r) return 'Ritmo';
        const txt = JSON.stringify([r.div, r.acordes, r.bajos]);
        for (const [id, n] of patrones(cif)) {
            const x = { compases: r.compases }; aplicarPatron(x, id, cif);
            if (JSON.stringify([x.div, x.acordes, x.bajos]) === txt) return n;
        }
        return 'Ritmo propio';
    }
    // Golpes de un compás (ci cuenta desde 0; en un ritmo de 2 compases, los impares toman el segundo)
    function golpes(r, cif, ci = 0) {
        const N = celdas(r, cif), cT = celdaT(r) / 4, k0 = (ci % r.compases) * N, out = [];
        const poner = (fila, lista) => lista.forEach(([a, l]) => {
            if (a < k0 || a >= k0 + N) return;
            out.push({ fila, t: (a - k0) * cT, d: Math.min(l, k0 + N - a) * cT });
        });
        poner('acordes', r.acordes);
        if (r.bajo) poner('bajos', r.bajos);
        return out;
    }
    function tira(r, cif, ci = 0) {
        const C = cif.compas;
        return golpes(r, cif, ci).map(g => `<i class="ra-t ${g.fila}" style="left:${g.t / C * 100}%;width:calc(${g.d / C * 100}% - 2px)"></i>`).join('');
    }

    // ── Estilo (tema oscuro de los editores) ─────────────────────────────
    let estilo = false;
    function ponerEstilo() {
        if (estilo) return; estilo = true;
        const s = document.createElement('style');
        s.textContent = `
#ra-fondo{position:fixed;inset:0;background:rgba(2,6,23,.7);display:none;align-items:center;justify-content:center;z-index:35}
#ra-fondo.on{display:flex}
#ra{width:min(980px,96vw);max-height:92vh;overflow-y:auto;background:var(--panel,#1e293b);border:1px solid var(--borde,#334155);border-radius:12px;padding:12px 14px;color:var(--texto,#e2e8f0)}
#ra .ra-cab{display:flex;align-items:center;gap:10px;margin-bottom:6px}
#ra .ra-cab b{font-size:16px}
#ra .ra-cab .sep{flex:1}
#ra .fila{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0;font-size:14px}
#ra select{height:32px;background:#0f172a;border:1px solid #475569;border-radius:8px;color:inherit;font:inherit;padding:0 6px}
#ra .seg{display:inline-flex}
#ra .seg .btn{border-radius:0;width:40px;padding:0}
#ra .seg .btn:first-child{border-radius:8px 0 0 8px}
#ra .seg .btn:last-child{border-radius:0 8px 8px 0}
#ra-grilla{margin:10px 0;user-select:none}
#ra .rf{display:flex;align-items:center;gap:8px;margin:6px 0}
#ra .rf-nom{flex:0 0 150px;font-size:13px}
#ra .rf-nom small{display:block;color:var(--tenue,#94a3b8);font-size:11px}
#ra .rf-g{flex:1 1 auto;display:grid;height:38px;cursor:pointer;touch-action:none}
#ra .rf.apagada .rf-g{opacity:.3;pointer-events:none}
#ra .rc{grid-row:1;border:1px solid #334155;border-left-color:#263247;background:#0f172a}
#ra .rc.pulso{border-left:1px solid #64748b}
#ra .rc.compas{border-left:3px solid var(--acento,#22d3ee)}
#ra .rb{grid-row:1;margin:4px 2px;border-radius:6px;background:#22c55e;border:1px solid #86efac;z-index:1;pointer-events:none}
#ra .rf[data-f="bajos"] .rb{background:#3b82f6;border-color:#93c5fd}
#ra .rb.nueva{opacity:.6}
#ra .ra-nums{display:flex;gap:8px}
#ra .ra-nums .rf-nom{visibility:hidden;height:0}
#ra .ra-nums .rf-g{height:16px;cursor:default;font-size:11px;color:var(--tenue,#94a3b8)}
#ra .ra-nums span{grid-row:1;padding-left:3px}
#ra-aviso{color:#fbbf24;font-size:12px;min-height:16px}
#ra .ayuda{font-size:12px;color:var(--tenue,#94a3b8)}
.ra-t{position:absolute;height:5px;border-radius:2px;background:#22c55e;top:0}
.ra-t.bajos{background:#3b82f6;top:7px}`;
        document.head.appendChild(s);
    }

    // ── La ventana ───────────────────────────────────────────────────────
    let O = null, trazo = null, detenerOir = null, el = null;
    const $ = id => document.getElementById(id);
    const esc = t => String(t ?? '').replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    function crear() {
        if (el) return;
        ponerEstilo();
        el = document.createElement('div');
        el.id = 'ra-fondo';
        el.innerHTML = `<div id="ra">
    <div class="ra-cab"><b id="ra-tit">🥁 Ritmo</b><span class="sep"></span><button class="btn" id="ra-oir">▶ Escuchar</button><button class="btn" id="ra-listo">Listo</button></div>
    <div class="fila"><span>Patrón</span><select id="ra-patron"></select><span id="ra-copiar-l">Copiar de</span><select id="ra-copiar"></select></div>
    <div class="fila"><span>División</span><select id="ra-div"></select>
        <span id="ra-largo-l">Compases</span><div class="seg" id="ra-largo"><button class="btn" data-v="1">1</button><button class="btn" data-v="2">2</button></div>
        <label><input type="checkbox" id="ra-bajo"> Con bajo</label></div>
    <div id="ra-grilla"></div>
    <div id="ra-aviso"></div>
    <div class="ayuda">Clic en una casilla: una figura de ese valor · <b>arrastrar</b> sobre varias casillas: una figura larga (p. ej. 4 corcheas = una blanca) · clic sobre una figura: se borra. Con 2 o 4 acordes en un compás, cada golpe toca el acorde que suena en ese momento.</div>
    <div class="fila"><button class="btn" id="ra-quitar"></button></div>
</div>`;
        document.body.appendChild(el);
        const g = $('ra-grilla');
        g.addEventListener('pointerdown', e => {
            const gg = e.target.closest('.rf-g'), fila = e.target.closest('.rf[data-f]'); if (!gg || !fila || !O) return;
            const f = fila.dataset.f, lista = O.ritmo[f], i = casilla(e, gg);
            const k = lista.findIndex(([a, l]) => i >= a && i < a + l);
            if (k >= 0) { lista.splice(k, 1); cambio(); return; }     // clic sobre una figura: se borra
            trazo = { f, a: i, b: i };
            e.preventDefault();
            pintar();
        });
        g.addEventListener('pointermove', e => {
            if (!trazo) return;
            const lista = O.ritmo[trazo.f], gg = g.querySelector(`.rf[data-f="${trazo.f}"] .rf-g`);
            let i = casilla(e, gg);
            const paso = i >= trazo.a ? 1 : -1;     // no pasa por encima de otra figura
            for (let x = trazo.a; x !== i + paso; x += paso) if (lista.some(([a, l]) => x >= a && x < a + l)) { i = x - paso; break; }
            if (i !== trazo.b) { trazo.b = i; pintar(); }
        });
        window.addEventListener('pointerup', () => {          // aunque se suelte fuera de la cuadrícula
            if (!trazo || !O) { trazo = null; return; }
            const { f, a, b } = trazo; trazo = null;
            const lista = O.ritmo[f];
            lista.push([Math.min(a, b), Math.abs(b - a) + 1]);
            lista.sort((x, y) => x[0] - y[0]);
            cambio();
        });
        g.addEventListener('pointercancel', () => { trazo = null; pintar(); });
        $('ra-patron').onchange = e => { if (!e.target.value) return; aplicarPatron(O.ritmo, e.target.value, O.cif); cambio(); };
        $('ra-copiar').onchange = e => {
            const o = (O.copiar || []).find(x => String(x.id) === e.target.value); if (!o?.ritmo) return;
            const c = JSON.parse(JSON.stringify(o.ritmo));
            if (!O.conLargo && c.compases > 1) { const N = celdas(c, O.cif); ['acordes', 'bajos'].forEach(f => { c[f] = c[f].filter(([a]) => a < N).map(([a, l]) => [a, Math.min(l, N - a)]); }); c.compases = 1; }
            Object.assign(O.ritmo, c); cambio();
        };
        // Cambiar la división: las figuras se llevan al valor más cercano de la nueva (sin pisarse)
        $('ra-div').onchange = e => { acomodar(O.ritmo, O.cif, e.target.value); cambio(); };
        // 1 ⇄ 2 compases: al pasar a 2 se copia el primero; al volver a 1 se queda el primero
        $('ra-largo').onclick = e => {
            const b = e.target.closest('[data-v]'); if (!b) return;
            const r = O.ritmo, n = +b.dataset.v; if (n === r.compases) return;
            const N = celdas(r, O.cif);
            const ajustar = lista => n === 2 ? [...lista, ...lista.map(([a, l]) => [a + N, l])]
                : lista.filter(([a]) => a < N).map(([a, l]) => [a, Math.min(l, N - a)]);
            r.acordes = ajustar(r.acordes); r.bajos = ajustar(r.bajos); r.compases = n;
            cambio();
        };
        $('ra-bajo').onchange = e => { O.ritmo.bajo = e.target.checked; cambio(); };
        $('ra-quitar').onclick = () => { const q = O?.alQuitar; cerrar(); q && q(); };
        $('ra-listo').onclick = cerrar;
        el.addEventListener('click', e => { if (e.target === el) cerrar(); });
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && el.classList.contains('on')) { e.stopPropagation(); cerrar(); } }, true);
        $('ra-oir').onclick = () => {
            if (detenerOir) { pararOir(); return; }
            if (!O?.escuchar) return;
            const d = O.escuchar(O.ritmo);
            if (typeof d === 'function') { detenerOir = d; $('ra-oir').textContent = '■ Detener'; }
        };
    }
    function casilla(e, g) {
        const r = O.ritmo, T = celdas(r, O.cif) * r.compases, b = g.getBoundingClientRect();
        return Math.max(0, Math.min(T - 1, Math.floor((e.clientX - b.left) / b.width * T)));
    }
    function pararOir() { if (detenerOir) { try { detenerOir(); } catch (_) {} } detenerOir = null; if (el) $('ra-oir').textContent = '▶ Escuchar'; }
    // La página avisa cuando el sonido terminó solo
    function terminoOir() { detenerOir = null; if (el) $('ra-oir').textContent = '▶ Escuchar'; }
    function cambio() { pintar(); O?.alCambiar && O.alCambiar(O.ritmo); }
    function pintar() {
        const r = O?.ritmo; if (!r) return;
        const cif = O.cif;
        $('ra-div').value = r.div;
        $('ra-patron').value = '';
        $('ra-bajo').checked = r.bajo;
        document.querySelectorAll('#ra-largo .btn').forEach(b => b.classList.toggle('on', +b.dataset.v === r.compases));
        const N = celdas(r, cif), T = N * r.compases, n = Math.round(DIVS[r.div].n * cif.pulso);   // n = casillas por pulso
        const cs = Array.from({ length: T }, (_, i) =>
            `<div class="rc${i % N === 0 && i ? ' compas' : i % n === 0 && i ? ' pulso' : ''}" style="grid-column:${i + 1}"></div>`).join('');
        const bloques = (f, lista) => lista.map(([a, l]) => `<div class="rb" style="grid-column:${a + 1} / span ${l}"></div>`).join('')
            + (trazo && trazo.f === f ? `<div class="rb nueva" style="grid-column:${Math.min(trazo.a, trazo.b) + 1} / span ${Math.abs(trazo.b - trazo.a) + 1}"></div>` : '');
        const fila = (f, nom, sub, apagada) => `<div class="rf${apagada ? ' apagada' : ''}" data-f="${f}"><div class="rf-nom">${nom}<small>${esc(sub || '')}</small></div>
            <div class="rf-g" style="grid-template-columns:repeat(${T},1fr)">${cs}${bloques(f, r[f])}</div></div>`;
        const PC = cif.pulsos;
        const nums = Array.from({ length: PC * r.compases }, (_, k) => `<span style="grid-column:${k * n + 1} / span ${n}">${(k % PC) + 1}</span>`).join('');
        $('ra-grilla').innerHTML = `<div class="ra-nums"><div class="rf-nom"></div><div class="rf-g" style="grid-template-columns:repeat(${T},1fr)">${nums}</div></div>`
            + fila('acordes', 'Acordes', O.subAcordes, false) + fila('bajos', 'Bajo', O.subBajo, !r.bajo);
        $('ra-aviso').textContent = O.aviso || '';
    }
    function abrir(opc) {
        crear();
        pararOir();
        O = { conLargo: true, ...opc };
        $('ra-tit').textContent = O.titulo || '🥁 Ritmo';
        $('ra-patron').innerHTML = '<option value="">Elegir…</option>' + patrones(O.cif).map(([v, n]) => `<option value="${v}">${n}</option>`).join('');
        const otras = O.copiar || [];
        $('ra-copiar').innerHTML = '<option value="">' + (otras.length ? 'Elegir…' : '(ninguno con ritmo)') + '</option>'
            + otras.map(x => `<option value="${esc(x.id)}">${esc(x.nombre)}</option>`).join('');
        $('ra-copiar').disabled = !otras.length;
        $('ra-div').innerHTML = divsValidas(O.cif).map(v => `<option value="${v}">${DIVS[v].nombre}</option>`).join('');
        $('ra-largo').style.display = $('ra-largo-l').style.display = O.conLargo ? '' : 'none';
        $('ra-quitar').textContent = O.quitarTexto || 'Quitar el ritmo';
        $('ra-quitar').title = O.quitarTitulo || '';
        $('ra-quitar').style.display = O.alQuitar ? '' : 'none';
        $('ra-oir').style.display = O.escuchar ? '' : 'none';
        el.classList.add('on');
        pintar();
    }
    function cerrar() {
        pararOir();
        if (!el || !O) return;
        el.classList.remove('on');
        const c = O.alCerrar; O = null; trazo = null;
        c && c();
    }

    window.RitmoAcordes = {
        DIVS, celdas, celdaT, divsValidas, patron, patrones, aplicarPatron, nuevo, acomodar, nombre, golpes, tira,
        abrir, cerrar, terminoOir, abierto: () => !!O, ritmo: () => O?.ritmo || null,
        aviso: t => { if (O) { O.aviso = t; if (el) $('ra-aviso').textContent = t || ''; } },
    };
})();
