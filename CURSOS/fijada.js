// ═══════════════════════════════════════════════════════════════════════
// Fijada — una nota o una clase al lado, a la vista y editable, mientras se recorre lo demás (deuda OC, 2026-12-21).
// Ocupa el espacio de la Lista y Pendientes (se ve una cosa a la vez). Se suelta sola al salir de su página
// (otro curso, otro día de ☀ Hoy, Estudios o Mejoras): decisión del PO, 🐞 4eaf51aa.
// Es una entrada propia (E.fija), con su editor: la de la página queda sin editor mientras tanto, así el mismo
// texto nunca está abierto dos veces. Se guarda con lo mismo que las demás (marcarSucio / guardar de index.html).
// Usa lo de CURSOS/index.html (sb, $, esc, entradas, ctxActual, editorDe, montarEditor, marcarSucio, guardarAhora…).
// ═══════════════════════════════════════════════════════════════════════
const Fijada = (() => {
    const LS = 'profe_cursos_fijada';
    let F = null, visible = true;

    const cidDe = E => E.cid || ctxActual;
    const es = E => !!F && E !== F && E.tipo === F.tipo
        && (F.tipo === 'nota' ? E.id === F.id : cidDe(E) === F.cid && E.fecha === F.fecha);
    const par = () => F && entradas.find(es);
    const nombre = E => E.tipo === 'clase' ? tituloFecha(E.fecha) : (E.titulo || 'Sin título');

    function recordar() {
        try {
            if (F) localStorage.setItem(LS, JSON.stringify({ tipo: F.tipo, id: F.id, cid: F.cid, fecha: F.fecha, visible }));
            else localStorage.removeItem(LS);
        } catch (_) {}
    }

    // Lo que se estaba mirando no se mueve aunque las columnas cambien de ancho.
    function sinSaltar(sec, hacer) {
        const pr = $('principal'), tope = pr.getBoundingClientRect().top + 60;
        const ancla = sec || [...document.querySelectorAll('#pagina .entrada')].find(s => s.getBoundingClientRect().bottom > tope);
        const antes = ancla?.getBoundingClientRect().top;
        hacer();
        if (ancla?.isConnected && pr.scrollTop > 0) pr.scrollTop += ancla.getBoundingClientRect().top - antes;
    }

    // ── La columna ──
    function pintarCab() {
        const c = $('col-fija'), t = c.querySelector('.ent-tit');
        if (!F || !t) return;
        if (t.textContent !== nombre(F) && document.activeElement !== t) t.textContent = F.tipo === 'nota' ? F.titulo : nombre(F);
        const info = nombreCtx(F.cid);
        c.querySelector('.fj-sub').textContent = `${info.icono} ${info.label} · ` + (F.tipo === 'nota' ? `📝 Nota · ${cortoFecha(F.fecha)}` : 'Clase');
    }
    function montar() {
        const c = $('col-fija');
        c.innerHTML = `<div class="fj-cab"><div class="ent-tit"${F.tipo === 'nota' ? ' contenteditable="plaintext-only" spellcheck="true"' : ''}></div>
            <button class="fj-x" title="Soltar: vuelve a su lugar" aria-label="Soltar">✕</button></div><div class="fj-sub"></div><div class="fj-editor"></div>`;
        pintarCab();
        F.ed = editorDe(F, c.querySelector('.fj-editor'), c.querySelector('.ent-tit'));
        c.scrollTop = 0;
    }
    function pintar() {
        const on = !!F && visible;
        $('btn-fija').style.visibility = F ? 'visible' : 'hidden';
        $('btn-fija').classList.toggle('on', on);
        document.body.style.setProperty('--alto-barra', $('barra').offsetHeight + 'px');
        document.body.classList.toggle('con-fija', on);
    }
    function ver(si) {
        if (!F || visible === si) return;
        if (si) cerrarOtras();
        visible = si;
        sinSaltar(null, pintar);
        recordar();
    }
    function cerrarOtras() {
        if (colLista) { colLista = false; pintarListaCurso(); }
        if (colPend) { colPend = false; pintarPendientes(); }
    }

    // ── Su lugar en la página: true = está fijada (queda la línea, sin editor) ──
    function lugar(E, sec) {
        const si = es(E);
        sec.classList.toggle('fijada', si);
        if (!si) return false;
        E.ed?.destruir(); E.ed = null;
        const caja = sec.querySelector('.ent-editor');
        caja.innerHTML = ''; caja.removeAttribute('data-eb');
        let b = sec.querySelector('.ent-aqui');
        if (!b) {
            b = document.createElement('button');
            b.className = 'ent-aqui'; b.title = 'Mostrarla al lado';
            sec.querySelector('.ent-cuerpo').prepend(b);
        }
        b.textContent = `${nombre(F)} · fijada al lado`;
        return true;
    }
    // La entrada de la página queda con lo último de la fijada.
    function alPar() {
        const P = par(); if (!P) return;
        P.contenido = F.ed ? F.ed.texto() : F.contenido;
        P.updated = F.updated;
        if (F.tipo === 'nota') P.titulo = F.titulo; else P.sesionId = F.sesionId;
        F.k = P.k;
    }

    // ── Fijar / soltar ──
    async function fijar(E) {
        if (F && !(await soltar())) return;
        await guardarAhora(E);
        if (porK[E.k] !== E || !E.ed) return;      // se cambió de curso mientras guardaba
        clearTimeout(E.timer);
        const pendiente = E.sucio; E.sucio = false;  // sin conexión: lo que falta guardar pasa a la fijada
        F = { fija: true, k: E.k, tipo: E.tipo, cid: cidDe(E), id: E.id, sesionId: E.sesionId, fecha: E.fecha,
            titulo: E.titulo, contenido: E.ed.texto(), audios: E.audios, updated: E.updated, creado: E.creado };
        visible = true;
        sinSaltar(secDe(E.k), () => { cerrarOtras(); montar(); pintar(); montarEditor(E); });
        recordar();
        if (pendiente) marcarSucio(F);
    }
    // Al abrir otra página: si la fijada no es de ahí, se suelta (sin conexión y con algo sin guardar, se queda).
    async function alAbrir(esDeAhi) { if (F && !esDeAhi(F)) await soltar(); }
    async function soltar() {
        if (!F) return true;
        await guardarAhora(F);
        if (F?.sucio) return false;                  // no se pudo guardar: se queda (estado() ya lo dice)
        quitar();
        return true;
    }
    function quitar() {
        if (!F) return;
        alPar();
        const P = par(), f = F;
        clearTimeout(f.timer); f.ed?.destruir();
        sinSaltar(P && secDe(P.k), () => {
            F = null;
            $('col-fija').innerHTML = '';
            pintar();
            if (P) montarEditor(P);
        });
        recordar();
    }

    // ── Volver a leerla: al abrir la página y al recuperar la conexión ──
    async function leer(x) {
        if (x.tipo === 'nota') {
            const { data: p, error } = await sb.from('bitacora_paginas').select('*').eq('id', x.id).maybeSingle();
            return { error, r: p && { cid: p.contexto_id, id: p.id, fecha: p.fecha || isoLocal(p.created_at), titulo: p.titulo || '',
                contenido: p.contenido || '', updated: p.updated_at } };
        }
        const { data: s, error } = await sb.from('sesiones').select('id, fecha, memorias(contenido, updated_at)').eq('contexto_id', x.cid).eq('fecha', x.fecha).maybeSingle();
        const m = Array.isArray(s?.memorias) ? s.memorias[0] : s?.memorias;
        return { error, r: s && { cid: x.cid, sesionId: s.id, fecha: x.fecha, titulo: '', contenido: m?.contenido || '', updated: m?.updated_at || null } };
    }
    async function restaurar() {
        let x = null;
        try { x = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (_) {}
        if (!x) return;
        try {
            const { error, r } = await leer(x);
            if (error) return;                       // sin conexión: se intenta la próxima vez
            if (!r) { recordar(); return; }          // ya no existe
            F = { fija: true, k: (x.tipo === 'nota' ? 'n' + r.id : 'c' + r.sesionId), tipo: x.tipo, audios: [], creado: '', ...r };
            visible = x.visible !== false;
            montar(); pintar();
        } catch (_) {}
    }
    async function refrescar() {
        const f = F; if (!f) return;
        try {
            const { error, r } = await leer(f);
            if (F !== f || error) return;
            if (!r) { if (f.tipo === 'nota' && !f.sucio) quitar(); return; }
            if (!f.sucio) aplicarRemoto(f, r);
        } catch (_) {}
    }

    // ── Clics y título ──
    $('btn-fija').addEventListener('click', () => ver(!visible));
    $('pagina').addEventListener('click', e => {
        const b = e.target.closest('.ent-fijar');
        if (b) { const E = entDe(b); if (E) fijar(E); return; }
        if (e.target.closest('.ent-aqui')) ver(true);
    });
    const col = $('col-fija');
    col.addEventListener('click', e => { if (e.target.closest('.fj-x')) soltar(); });
    col.addEventListener('input', e => {
        const t = e.target.closest('.fj-cab .ent-tit'); if (!t || !F) return;
        if (t.textContent === '') t.innerHTML = '';
        F.titulo = t.textContent.replace(/\n/g, ' ');
        const P = par();
        if (P) {
            P.titulo = F.titulo;
            const f = $('lista-ent').querySelector(`.fila[data-k="${P.k}"] .nom`);
            if (f) f.textContent = F.titulo || 'Sin título';
            lugar(P, secDe(P.k));
        }
        marcarSucio(F);
    });
    col.addEventListener('keydown', e => {
        if (e.target.closest('.fj-cab .ent-tit') && (e.key === 'Enter' || e.key === 'ArrowDown')) { e.preventDefault(); F.ed.enfocar('inicio'); }
    });

    return { get E() { return F; }, alAbrir, es, lugar, alPar, pintarCab, ver, soltar, quitar, restaurar, refrescar };
})();
