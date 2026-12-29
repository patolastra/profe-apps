// Demo pública para el CV (deuda OV). Sin cuenta ni base de datos: lee archivos públicos de una canción.
// clase.js = el plan · instrumentos.js = las pantallas reales de la app
(() => {
    'use strict';

    // ── Lo que falta completar ──
    const RESULTADO = 'resultado.mp3';   // la presentación en la graduación de kínder, solo audio (el video no se muestra)
    const CONTACTO = { correo: 'patolastra@gmail.com', telefono: '56952205573' };   // teléfono con código de país, solo números: 569XXXXXXXX

    const DESDE = 62.9, HASTA = 122.9, CORO = 84.4;   // una estrofa y el coro, hasta «no fui feliz» (la anécdota de Resultado), en segundos
    const NOMBRE = 'El Dinosaurio Anacleto';

    const $ = (s, de = document) => de.querySelector(s);
    const $$ = (s, de = document) => [...de.querySelectorAll(s)];
    const crear = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto != null) e.textContent = texto; return e; };
    const enPrueba = ['localhost', '127.0.0.1'].includes(location.hostname);
    const tarea = new URLSearchParams(location.search).get('tarea');

    // ── Portada: el metalófono que se toca ──
    let ac;
    function placaSuena(m) {
        ac = ac || new (window.AudioContext || window.webkitAudioContext)();
        if (ac.state === 'suspended') ac.resume();
        [[1, 0.34, 1.3], [4, 0.05, 0.25]].forEach(([x, vol, dur]) => {
            const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
            o.frequency.value = 440 * Math.pow(2, (m - 69) / 12) * x;
            g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
            o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + 0.02);
        });
    }
    [[79, 'Sol', '#f09595', '#501313'], [81, 'La', '#f0997b', '#4a1b0c'], [83, 'Si', '#fac775', '#412402'], [84, 'Do', '#c0dd97', '#173404'],
        [86, 'Re', '#9fe1cb', '#04342c'], [88, 'Mi', '#b5d4f4', '#042c53'], [90, 'Fa♯', '#cecbf6', '#26215c'], [91, 'Sol', '#f4c0d1', '#4b1528']]
        .forEach(([m, nombre, fondo, letra], i) => {
            const b = crear('button', 'placa', nombre);
            b.style.cssText = `background:${fondo};color:${letra};height:${100 - i * 5}%`;
            const toca = () => { placaSuena(m); b.classList.add('on'); clearTimeout(b._apagar); b._apagar = setTimeout(() => b.classList.remove('on'), 170); };
            b.addEventListener('pointerdown', e => { if (!e.button) toca(); });
            b.addEventListener('click', e => { if (e.detail === 0) toca(); });   // teclado
            $('[data-placas]').append(b);
        });

    // ── La clase (clase.js), con las mismas piezas de la app ──
    const ABRE = {
        letra: ['🎵 Canción', '▶ Abrir canción'],
        metalofono: [Iconos.metal + ' Metalófono', '▶ Abrir metalófono'],
        cajon: [Iconos.cajon + ' Cajón', '▶ Abrir cajón'],
        ukelele: ['🪕 Ukelele', '▶ Abrir tablatura']
    };
    // Botones de los recursos de una actividad (en el plan y en la pantalla final de sus diapositivas)
    function recursos(a, antes) {
        const f = crear('div', 'fila');
        a.abre.forEach(k => {
            const b = crear('button', 'canc');
            b.innerHTML = `<span><small>${ABRE[k][0]}</small><b>${NOMBRE}</b></span><span class="abrir">${ABRE[k][1]}</span>`;
            b.onclick = () => { anotarSitio(b); antes?.(); k === 'letra' ? verLetra() : verInstrumento(k); };
            f.append(b);
        });
        return f;
    }
    { const { w, h } = Diapo.tamPizarra(); document.documentElement.style.setProperty('--diapo', w + ' / ' + h); }
    function actividad(a) {
        const s = crear('section', 'act');
        s.append(crear('h3', '', a.titulo));
        const lineas = (a.texto || '').split('\n'), oa = lineas.filter(l => l.startsWith('OA:')).join('\n'), resto = lineas.filter(l => !l.startsWith('OA:')).join('\n');
        const texto = x => { if (x.trim()) { const d = crear('div'); d.innerHTML = EditorBloques.html(x, { objetivo: true }); s.append(d); } };
        texto(oa);
        if (a.diapos) {
            const c = crear('div', 'diapos');
            a.diapos.forEach(raw => {
                const b = crear('button', raw === '@grupos' ? 'diapo de-grupos' : 'diapo'); b._raw = raw;
                b.setAttribute('aria-label', 'Ver la diapositiva en grande');
                b._act = a; b.onclick = () => verDiapo(b);
                c.append(b);
            });
            s.append(c);
        }
        if (a.abre) s.append(recursos(a));
        texto(resto);
        return s;
    }
    const cabeza = () => { const c = crear('div', 'cab'); c.append(crear('b', '', CLASE.curso), crear('span', '', CLASE.fecha)); return c; };
    const saludo = crear('p', 'saludo', 'A quien corresponda: esta es la planificación de una clase real, hecha a un curso durante este año. Incluye anotaciones, objetivos de aprendizaje, diapositivas y recursos pedagógicos. Todo se puede revisar y probar: abra las diapositivas, escuche la canción y toque los instrumentos.');
    const nota = crear('div', 'nota-profe');
    nota.append(crear('b', '', 'Bitácora:'));
    CLASE.nota.split('\n').forEach(x => nota.append(crear('div', '', x)));
    $('#planificar').append(cabeza(), saludo, nota, ...CLASE.actividades.map(actividad));
    const una = id => CLASE.actividades.find(a => a.id === id);
    $('#cantar').append(cabeza(), actividad(una('cantar')));
    $('#tocar').append(cabeza(), actividad(una('tocar')));
    Diapo.aplicarTema(document.documentElement, Diapo.TEMAS[0]);
    // La diapositiva '@grupos' se dibuja aquí, a la medida de su caja; las demás, con la pieza de la Pizarra
    function dibujar(caja, raw) {
        if (raw !== '@grupos') return Diapo.miniatura(caja, raw);
        const { w, h } = Diapo.tamPizarra(), g = crear('div', 'g-diapo');
        caja.classList.add('de-grupos'); caja.style.aspectRatio = w + ' / ' + h;
        g.append(crear('strong', '', 'GRUPOS DE TRABAJO'));
        CLASE.grupos.forEach(([n, m]) => { const x = crear('div'); x.append(crear('b', '', n)); m.forEach(y => x.append(crear('span', '', y))); g.append(x); });
        caja.replaceChildren(g);
    }
    const miniaturas = de => $$('.diapo', de).forEach(b => dibujar(b, b._raw));

    // ── Pantalla completa ──
    const capa = $('#capa');
    let volverAlFin = null;   // un recurso abierto desde la pantalla final vuelve a ella
    // Al volver, la página queda donde iba: en lo que se abrió o en la última diapositiva vista
    let sitioT, sitio = null;   // { el, top }: top = altura en la pantalla al abrir; null = al centro
    function anotarSitio(el) { if (capa.hidden) sitio = { el, top: el.getBoundingClientRect().top }; }
    function reponerSitio() {
        if (!sitio || !capa.hidden || !sitio.el.offsetParent) return;
        const c = sitio.el.getBoundingClientRect();
        scrollBy({ top: c.top - (sitio.top ?? (innerHeight - c.height) / 2), behavior: 'instant' });
    }
    // Salir de la pantalla completa cambia el tamaño un poco después: se repone hasta 1,5 s, o hasta que la persona se mueva
    document.addEventListener('fullscreenchange', () => requestAnimationFrame(() => requestAnimationFrame(reponerSitio)));
    addEventListener('resize', () => requestAnimationFrame(() => requestAnimationFrame(reponerSitio)));
    ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(x => addEventListener(x, () => { if (capa.hidden) sitio = null; }, { passive: true, capture: true }));
    // El Atrás del celular o del navegador cierra lo abierto, en vez de salir de la planificación
    let atrasPropio = false;
    history.scrollRestoration = 'manual';
    function abrirCapa(ve, titulo) {
        if (!tarea && !history.state?.capa) history.pushState({ capa: 1 }, '', location.href);
        parar();
        capa.dataset.ve = ve; $('#capa-tit').textContent = titulo; capa.hidden = false;
        document.body.style.overflow = 'hidden';
        $('#volver').textContent = tarea ? 'Ver la demo completa' : paso === 'planificar' && innerWidth > 600 ? '← Volver al plan' : '← Volver';
        if (!tarea) document.documentElement.requestFullscreen?.()
            .then(() => { if (ve === 'inst') return screen.orientation?.lock?.('landscape'); }).catch(() => {});
        pedirGiro();
    }
    function cerrarCapa() {
        volverAlFin = null;
        if (capa.hidden) return;
        parar(); capa.hidden = true; document.body.style.overflow = '';
        $('#escena').replaceChildren(); Instrumentos.cerrar($('#capa-inst')); pedirGiro();
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        if (history.state?.capa) { atrasPropio = true; history.back(); }
        reponerSitio(); requestAnimationFrame(() => requestAnimationFrame(reponerSitio));   // las miniaturas se reacomodan un cuadro después
        clearTimeout(sitioT); sitioT = setTimeout(() => { if (capa.hidden) sitio = null; }, 1500);
    }
    $('#volver').onclick = () => tarea ? (location.href = location.pathname) : volverAlFin ? volverAlFin() : cerrarCapa();
    addEventListener('keydown', e => { if (e.key === 'Escape' && !tarea) { cerrarCapa(); menu(false); } });

    // En grande se pasan como en la clase compartida: clic, ◀ ▶, flechas o deslizando; solo las de esa actividad (PO)
    let diapos = [], nDiapo = 0;
    function verDiapo(boton) {
        boton.blur(); anotarSitio(boton);
        diapos = $$('button.diapo', boton.parentElement);
        abrirCapa('diapo', '');
        irDiapo(diapos.indexOf(boton));
    }
    function irDiapo(i) {
        if (i === diapos.length) return finActividad();
        if (!diapos[i]) return;
        nDiapo = i;
        if (sitio?.el !== diapos[i]) sitio = { el: diapos[i], top: null };
        const caja = crear('div', 'diapo'); caja._raw = diapos[i]._raw;
        $('#escena').replaceChildren(caja);
        $('#capa-tit').textContent = diapos[i]._act.titulo;
        $('#n-diapo').textContent = `${i + 1} / ${diapos.length}`;
        $('#d-ant').disabled = !i; $('#d-sig').disabled = false;
        acomodarDiapo();
    }
    // Después de la última: los recursos de la actividad, las diapositivas de la próxima o volver
    function finActividad() {
        nDiapo = diapos.length;
        const a = diapos[0]._act, act = diapos[0].closest('.act'), fin = crear('div', 'clase fin'), va = crear('div', 'va');
        const sig = act.nextElementSibling?.querySelector('button.diapo');
        fin.append(crear('h3', '', 'Fin de la actividad: ' + a.titulo));
        if (a.abre) fin.append(recursos(a, () => {
            Instrumentos.cerrar($('#capa-inst'));
            const lista = diapos;
            volverAlFin = () => { volverAlFin = null; Instrumentos.cerrar($('#capa-inst')); diapos = lista; abrirCapa('diapo', a.titulo); finActividad(); };
        }));
        if (sig) { const b = crear('button', a.abre ? '' : 'cta', 'Siguiente: ' + sig._act.titulo + ' ▶'); b.onclick = () => verDiapo(sig); va.append(b); }
        const v = crear('button', a.abre || sig ? '' : 'cta', paso === 'planificar' ? 'Volver a la planificación' : 'Volver a la actividad'); v.onclick = cerrarCapa;
        va.append(v); fin.append(va);
        $('#escena').replaceChildren(fin);
        $('#n-diapo').textContent = 'Fin'; $('#d-ant').disabled = false; $('#d-sig').disabled = true;
    }
    $('#d-ant').onclick = () => irDiapo(nDiapo - 1);
    $('#d-sig').onclick = () => irDiapo(nDiapo + 1);
    let desdeX = null, deslizo = false;
    $('#escena').addEventListener('pointerdown', e => { desdeX = e.clientX; deslizo = false; });
    $('#escena').addEventListener('pointerup', e => {
        const d = desdeX === null ? 0 : e.clientX - desdeX; desdeX = null;
        if (Math.abs(d) > 40) { deslizo = true; irDiapo(nDiapo + (d < 0 ? 1 : -1)); }
    });
    $('#escena').addEventListener('click', e => { if (!deslizo && !e.target.closest('.fin')) irDiapo(nDiapo + 1); deslizo = false; });
    addEventListener('keydown', e => {
        if (capa.hidden || capa.dataset.ve !== 'diapo') return;
        if (e.key === ' ' && e.target.closest('button')) return;
        const d = ['ArrowRight', 'PageDown', ' '].includes(e.key) ? 1 : ['ArrowLeft', 'PageUp'].includes(e.key) ? -1 : 0;
        if (d) { e.preventDefault(); irDiapo(nDiapo + d); }
    });
    function acomodarDiapo() {
        const caja = $('#escena .diapo'); if (!caja) return;
        const e = $('#escena'), { w, h } = Diapo.tamPizarra(), an = Math.min(e.clientWidth, e.clientHeight * w / h);
        caja.style.width = an + 'px'; caja.style.left = (e.clientWidth - an) / 2 + 'px'; caja.style.top = (e.clientHeight - an * h / w) / 2 + 'px';
        dibujar(caja, caja._raw);
    }

    // ── Instrumentos reales ──
    let inst = 'metalofono';
    const marcar = (sel, el) => $$(sel).forEach(b => b.setAttribute('aria-pressed', b === el));
    function verInstrumento(cual) { inst = cual; abrirCapa('inst', NOMBRE); Instrumentos.abrir($('#capa-inst'), cual); }
    const parado = matchMedia('(orientation: portrait) and (pointer: coarse)');
    function pedirGiro() { $('#girar').hidden = !(parado.matches && !capa.hidden && capa.dataset.ve === 'inst'); }
    parado.addEventListener('change', pedirGiro);
    $('#girar').onclick = () => { $('#girar').hidden = true; };

    // ── La canción y su letra ──
    // Suena en el tono del arreglo, igual que los instrumentos (comun/grabacion-tono.js), no en el de la grabación original
    let ctx = null, salida = null, cancion = null, tono = 0, cual = 'melodia', pos = DESDE, turno = 0, cargando = false;
    let lineas = [], audios = {}, listo = false, verso = -1;
    // Copias propias de la demo: las de los estudiantes se quitan solas al vencer su «Disponible hasta». Si se rehacen, subir ?v=
    const pedir = u => fetch(u + '?v=1').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    async function cargar() {
        const [c, a, t] = await Promise.all([pedir('cancion.json'), pedir('arreglo.json'), pedir('tempo.json')]);
        Instrumentos.preparar(a, t, c.audios.karaoke);
        lineas = c.lineas.filter(l => l.t != null && l.t >= DESDE && l.t < HASTA - 1);
        audios = c.audios;
        tono = a.metalofono.audio.semitonos || 0;
        $('#audios').hidden = !audios.karaoke;
        listo = true;
        armarLetra();
    }
    const suena = () => !!cancion?.sonando;
    const ahora = () => Math.max(DESDE, (suena() && cancion.oido()) || pos);
    const mmss = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    function preparar() {   // en el primer toque: descarga la grabación para poder cambiarle el tono
        if (!cancion) {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
            salida = ctx.createGain(); salida.connect(ctx.destination);
            cancion = GrabacionTono.crear(ctx, salida);
            GrabacionTono.cargarLib().catch(() => {});
        }
        cancion.precargar(audios[cual]);
    }
    function boton() {
        const b = $('#b-play'), on = suena();
        b.textContent = cargando ? '…' : on ? '⏸' : '▶';
        b.setAttribute('aria-label', cargando ? 'Cargando la canción' : on ? 'Pausar' : 'Reproducir');
    }
    async function tocar() {
        if (!listo) return avisar('La canción todavía se está cargando.');
        preparar();
        const mio = ++turno;
        if (pos >= HASTA - 0.4) pos = DESDE;
        cargando = !suena(); boton();
        try {
            if (ctx.state === 'suspended') await ctx.resume();
            await Promise.all([cancion.cargar(audios[cual]), GrabacionTono.cargarLib()]);
            if (mio === turno) { salida.gain.value = 1; await cancion.tocar(pos, tono); }
        } catch (_) { if (mio === turno) avisar('No se pudo reproducir la canción. Revisa la conexión.'); }
        if (mio === turno) { cargando = false; boton(); }
    }
    function parar() { turno++; cargando = false; if (suena()) { pos = ahora(); cancion.detener(); } boton(); }
    function ir(t) { const seguia = suena(); if (seguia) cancion.detener(); pos = t; if (seguia) tocar(); }
    document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); });

    function armarLetra() {
        const caja = $('#letra');
        caja.replaceChildren(crear('h3', '', NOMBRE), crear('p', '', '31 Minutos · 2003'));
        let sec = null;
        lineas.forEach((l, i) => {
            const s = l.t < CORO - 1 ? 'Estrofa' : 'Coro';
            if (s !== sec) { sec = s; const e = crear('span', 'sec', s); e.dataset.sec = s; caja.append(e); }
            const b = crear('button', '', l.x); b.dataset.i = i; b.dataset.de = s;
            b.onclick = () => { ir(l.t); if (!suena() && !cargando) tocar(); };
            caja.append(b);
        });
        verso = -1;
    }
    function verLetra() { abrirCapa('letra', ''); if (listo) { ir(DESDE); preparar(); } $('#letra').scrollTop = 0; }
    $('#b-play').onclick = () => suena() || cargando ? parar() : tocar();
    $('#b-ini').onclick = () => { ir(DESDE); $('#letra').scrollTop = 0; };
    $('#mover').oninput = e => ir(DESDE + e.target.value / 1000 * (HASTA - DESDE));
    $$('[data-audio]').forEach(b => { b.onclick = () => {
        const seguia = suena();
        parar(); marcar('[data-audio]', b); cual = b.dataset.audio;
        if (seguia) tocar();
    }; });
    $('#t-fin').textContent = mmss(HASTA - DESDE);
    function cuadro() {
        requestAnimationFrame(cuadro);
        const t = ahora();
        if (suena()) {
            if (t >= HASTA) { parar(); ir(DESDE); return; }
            salida.gain.value = Math.max(0, Math.min(1, (HASTA - t) / 1.5));
        }
        if (capa.hidden || capa.dataset.ve !== 'letra') return;
        $('#t-ahora').textContent = mmss(t - DESDE);
        if (document.activeElement !== $('#mover') || suena()) $('#mover').value = (t - DESDE) / (HASTA - DESDE) * 1000;
        let i = -1;
        lineas.forEach((l, k) => { if (l.t <= t + 0.15) i = k; });
        if (i === verso) return;
        verso = i;
        const on = $(`#letra [data-i="${i}"]`);
        $$('#letra button').forEach(b => b.classList.toggle('on', b === on));
        $$('#letra .sec').forEach(s => s.classList.toggle('on', s.dataset.sec === on?.dataset.de));
        if (on) { const c = $('#letra'); c.scrollTo({ top: on.offsetTop - c.offsetTop - c.clientHeight * 0.35, behavior: 'smooth' }); }
    }

    // ── Código para el celular ──
    let qrLib;
    async function verQR(cual) {
        marcar('[data-qr]', $(`[data-qr="${cual}"]`));
        const url = location.origin + location.pathname + '?tarea=' + cual;
        $('#abrir-tarea').href = url;
        try {
            qrLib = qrLib || new Promise((si, no) => {
                const s = document.createElement('script');
                s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';
                s.onload = si; s.onerror = no; document.head.append(s);
            });
            await qrLib;
            const q = window.qrcode(0, 'M'); q.addData(url); q.make();
            const n = q.getModuleCount(), c = document.createElement('canvas'), z = 8;
            c.width = c.height = n * z;
            c.setAttribute('role', 'img'); c.setAttribute('aria-label', 'Código QR para abrir esta parte en el celular');
            const g = c.getContext('2d');
            for (let f = 0; f < n; f++) for (let k = 0; k < n; k++) if (q.isDark(f, k)) g.fillRect(k * z, f * z, z, z);
            $('#qr').replaceChildren(c);
        } catch (e) { qrLib = null; $('#qr').textContent = 'No se pudo crear el código. Usa el botón de abajo.'; }
    }
    $$('[data-qr]').forEach(b => { b.onclick = () => verQR(b.dataset.qr); });

    // ── Recorrido ──
    let paso = null;
    function menu(abierto) { document.body.classList.toggle('menu', abierto); $('#b-menu').setAttribute('aria-expanded', abierto); }
    const PASOS = [['planificar', 'Planificación'], ['cantar', 'Cantar'], ['tocar', 'Tocar'], ['casa', 'En casa'], ['resultado', 'Resultado'], ['mas', 'Y además'], ['contacto', 'Contacto']]
        .filter(([id]) => id !== 'resultado' || RESULTADO || enPrueba);
    PASOS.forEach(([id, nombre]) => {
        const b = crear('button');
        b.textContent = nombre; b.dataset.paso = id; b.onclick = () => abrir(id);
        $('#pasos').append(b);
    });
    function abrir(id, sinHistoria) {
        if (!PASOS.some(p => p[0] === id)) id = PASOS[0][0];
        paso = null; cerrarCapa(); $('#resultado-audio audio')?.pause();
        paso = id;
        $('#entrada').hidden = true; $('#recorrido').hidden = false;
        $$('.paso').forEach(s => s.classList.toggle('on', s.id === id));
        $$('#pasos button').forEach(b => b.dataset.paso === id ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
        $('#donde').textContent = PASOS.find(p => p[0] === id)[1];
        menu(false);
        miniaturas($('#' + id));
        if (id === 'casa') verQR(inst);
        if (!sinHistoria) history.pushState(null, '', '#/' + id);   // con / para que el navegador no salte al apartado
        scrollTo(0, 0);
    }
    function portada() { paso = null; cerrarCapa(); $('#resultado-audio audio')?.pause(); $('#entrada').hidden = false; $('#recorrido').hidden = true; }
    $('#entrar').onclick = () => abrir('planificar');
    $('#a-portada').onclick = () => { menu(false); history.pushState(null, '', location.pathname); portada(); };
    $('#b-menu').onclick = () => menu(!document.body.classList.contains('menu'));
    $('#velo').onclick = () => menu(false);
    $$('[data-ir]').forEach(b => { b.onclick = () => abrir(b.dataset.ir); });
    addEventListener('popstate', () => { if (tarea) return; if (atrasPropio) { atrasPropio = false; return; } if (!capa.hidden) return volverAlFin ? volverAlFin() : cerrarCapa(); const id = location.hash.slice(2); if (id) abrir(id, true); else portada(); });
    addEventListener('resize', acomodarDiapo);

    let avisoT;
    function avisar(x) { $('#aviso').textContent = x; clearTimeout(avisoT); avisoT = setTimeout(() => { $('#aviso').textContent = ''; }, 4500); }

    // ── Un audio con su onda, como en WhatsApp: clic o arrastrar = ir ahí. alturas: el volumen de cada trozo, ya calculado ──
    function onda(caja, src, alturas) {
        const a = document.createElement('audio'), b = crear('button', 'onda-b'), o = crear('div', 'onda-o'), t = crear('span', 'onda-t');
        a.preload = 'metadata'; a.src = src; caja.classList.add('onda'); caja.append(a, b, o, t);
        // Barras siempre del mismo grosor (3 px y 2,5 de aire): cambia cuántas, según el ancho
        const barras = () => {
            const n = Math.min(alturas.length, Math.max(20, Math.floor(o.clientWidth / 5.5))), k = alturas.length / n;
            if (!o.clientWidth || n === o.children.length) return;
            o.replaceChildren(...Array.from({ length: n }, (_, j) => {
                const trozo = alturas.slice(Math.floor(j * k), Math.max(Math.floor(j * k) + 1, Math.floor((j + 1) * k))), i = crear('i');
                i.style.height = trozo.reduce((x, y) => x + y) / trozo.length + '%'; return i;
            }));
            pintar();
        };
        o.tabIndex = 0; o.setAttribute('role', 'slider'); o.setAttribute('aria-label', 'Avance del audio'); o.setAttribute('aria-valuemin', 0);
        const reloj = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
        const pintar = () => {
            const d = a.duration || 0, p = d ? a.currentTime / d * o.children.length : 0;
            [...o.children].forEach((i, n) => i.style.setProperty('--va', Math.round(Math.max(0, Math.min(1, p - n)) * 100) + '%'));
            t.textContent = reloj(a.currentTime || a.duration || 0);
            o.setAttribute('aria-valuemax', Math.round(d)); o.setAttribute('aria-valuenow', Math.round(a.currentTime)); o.setAttribute('aria-valuetext', reloj(a.currentTime));
        };
        const boton = () => { b.innerHTML = a.paused ? '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>' : '<svg viewBox="0 0 24 24"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'; b.setAttribute('aria-label', a.paused ? 'Escuchar' : 'Pausa'); };
        const cuadro = () => { pintar(); if (!a.paused) requestAnimationFrame(cuadro); };
        const irA = x => { const r = o.getBoundingClientRect(); if (a.duration) a.currentTime = Math.max(0, Math.min(0.999, (x - r.left) / r.width)) * a.duration; pintar(); };
        b.onclick = () => a.paused ? a.play().catch(() => {}) : a.pause();
        a.onplay = () => { parar(); boton(); cuadro(); }; a.onpause = () => { boton(); pintar(); };
        a.onended = () => { a.currentTime = 0; }; a.onloadedmetadata = a.onseeked = a.ontimeupdate = pintar;
        o.onpointerdown = e => { if (e.button) return; o.setPointerCapture(e.pointerId); irA(e.clientX); };
        o.onpointermove = e => { if (o.hasPointerCapture(e.pointerId)) irA(e.clientX); };
        o.onkeydown = e => { const d = { ArrowLeft: -5, ArrowRight: 5 }[e.key]; if (d) { e.preventDefault(); a.currentTime = Math.max(0, Math.min(a.duration - 0.1, a.currentTime + d)); } else if (e.code === 'Space') { e.preventDefault(); b.onclick(); } };
        boton(); pintar(); new ResizeObserver(barras).observe(o);
    }

    // ── Lo que falta (en este computador se ve marcado; publicado, no aparece) ──
    const falta = (caja, x) => { if (enPrueba) $(caja).append(crear('p', 'falta', x)); };
    if (RESULTADO) onda($('#resultado-audio'), RESULTADO, [34,56,84,83,54,87,54,49,74,70,58,71,64,53,80,69,43,83,56,54,66,54,49,76,64,41,76,54,36,69,56,54,58,49,55,39,49,58,60,58,82,85,67,68,62,46,69,41,60,68,50,31,53,46,59,47,41,36,64,54,59,59,46,59,41,59,55,53,41,55,42,46,52,48,28,47,45,49,53,46,45,48,59,65,56,49,69,54,72,58,47,35,49,34,46,53,38,53,38,52,60,62,25,44,25,19,15,13,17,23,17,14,12,11,31,40,26,22,20,18,34,31,21,16,18,17,20,21,35,24,32,22,37,25,23,18,26,22,16,22,20,22,17,33,37,32,29,49,47,36,42,48,36,28,33,43,27,19,34,29,31,24,47,41,36,36,34,30,23,41,26,24,22,46,33,38,35,39,30,23,49,31,27,37,37,30,23,61,50,55,45,62,47,52,44,43,30,26,32,24,19,15,13,11,10,25,71,100,76,91,90,86,82,93,84,79,73,69,64,55,42,76,72,26,35,17,33,57,73,60,51,44,49,45,28,18,15,13,11,9]);
    else falta('#resultado-audio', 'Por completar: el audio de la presentación.');
    const via = (que, dato, enlace, fuera) => {
        const a = crear('a'); a.href = enlace; a.append(crear('small', '', que), crear('b', '', dato));
        if (fuera) { a.target = '_blank'; a.rel = 'noopener'; }
        $('#contacto-datos').append(a);
    };
    via('Correo', CONTACTO.correo, 'mailto:' + CONTACTO.correo);
    if (CONTACTO.telefono) {
        const n = CONTACTO.telefono;
        via('WhatsApp', 'Escribirme por WhatsApp', `https://wa.me/${n}?text=${encodeURIComponent('Hola, Patricio. Vi la demo de tu sistema para clases de música.')}`, true);
        via('Teléfono', n.replace(/^(\d{2})(\d)(\d{4})(\d{4})$/, '+$1 $2 $3 $4'), 'tel:+' + n);
    } else falta('#contacto-datos', 'Por completar: tu número, para WhatsApp y llamadas.');
    via('Currículum', 'Ver mi CV', 'cv.html', true);

    // ── Partir ──
    if (tarea) {
        document.body.classList.add('tarea');
        verInstrumento(['metalofono', 'cajon', 'ukelele'].includes(tarea) ? tarea : 'metalofono');
    } else if (location.hash.length > 2) abrir(location.hash.slice(2), true);
    cargar().catch(() => avisar('No se pudo cargar la canción. Revisa la conexión y recarga la página.'));
    requestAnimationFrame(cuadro);
    if (enPrueba && !tarea) document.body.append(Object.assign(document.createElement('script'), { src: 'editar.js?v=10' }));   // ✏️ solo en el computador de Pato
})();
