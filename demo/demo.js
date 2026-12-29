// Demo pública para el CV (deuda OV). Sin cuenta ni base de datos: lee dos archivos públicos de la canción.
(() => {
    'use strict';

    // ── Lo que falta completar ──
    const RESULTADO = null;   // audio del ensayo final: solo con la autorización confirmada por Pato
    const CONTACTO = null;    // { texto, enlace }: lo decide Pato

    const BASE = 'https://bfinpxcwcsteintikrtt.supabase.co/storage/v1/object/public/repertorio-assets/';
    const CANCION = BASE + 'cancion/mpkev7qfxkbw.json';
    const ARREGLO = BASE + 'arreglo/mwj7krwrrajn.json';
    const DESDE = 62.9, HASTA = 102.3, CORO = 84.4;   // solo una estrofa y la primera parte del coro (segundos)

    const $ = (s, de = document) => de.querySelector(s);
    const $$ = (s, de = document) => [...de.querySelectorAll(s)];
    const enPrueba = ['localhost', '127.0.0.1'].includes(location.hostname);
    const tarea = new URLSearchParams(location.search).get('tarea');

    // ── Sonidos ──
    let ac, salida;
    function audioCtx() {
        if (!ac) {
            ac = new (window.AudioContext || window.webkitAudioContext)();
            salida = ac.createDynamicsCompressor();
            salida.connect(ac.destination);
        }
        if (ac.state === 'suspended') ac.resume();
        return ac;
    }
    function tono(frec, t, vol, dur, tipo = 'sine', hasta) {
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = tipo;
        o.frequency.setValueAtTime(frec, t);
        if (hasta) o.frequency.exponentialRampToValueAtTime(hasta, t + dur * 0.6);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g); g.connect(salida);
        o.start(t); o.stop(t + dur + 0.02);
    }
    let ruidoBuf;
    function ruido(t, vol, dur, frec) {
        if (!ruidoBuf) {
            ruidoBuf = ac.createBuffer(1, ac.sampleRate * 0.3, ac.sampleRate);
            const d = ruidoBuf.getChannelData(0);
            for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        }
        const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
        n.buffer = ruidoBuf; f.type = 'bandpass'; f.frequency.value = frec; f.Q.value = 0.8;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        n.connect(f); f.connect(g); g.connect(salida); n.start(t); n.stop(t + dur);
    }
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const SUENA = {
        metalofono: (x, t) => { tono(hz(x.m), t, 0.34, 1.3); tono(hz(x.m) * 4, t, 0.05, 0.25); },
        cajon: (x, t) => {
            if (x.golpe === 'grave') { tono(120, t, 0.8, 0.26, 'sine', 62); ruido(t, 0.25, 0.05, 500); }
            else { ruido(t, 0.7, 0.11, 2600); tono(260, t, 0.16, 0.07, 'triangle'); }
        },
        ukelele: (x, t) => { tono(hz(x.m), t, 0.36, 0.95, 'triangle'); tono(hz(x.m) * 2, t, 0.12, 0.4); }
    };
    const sonar = (inst, x, t) => { const c = audioCtx(); SUENA[inst](x, t || c.currentTime); };

    // ── Instrumentos ──
    const PLACAS = [[79, 'Sol', '#f09595', '#501313'], [81, 'La', '#f0997b', '#4a1b0c'], [83, 'Si', '#fac775', '#412402'], [84, 'Do', '#c0dd97', '#173404'],
        [86, 'Re', '#9fe1cb', '#04342c'], [88, 'Mi', '#b5d4f4', '#042c53'], [90, 'Fa♯', '#cecbf6', '#26215c'], [91, 'Sol', '#f4c0d1', '#4b1528']];
    const CUERDAS = [[69, 'La'], [64, 'Mi'], [60, 'Do'], [67, 'Sol']];   // de arriba hacia abajo, como en una tablatura
    const DEDO = { 60: [2, 0], 62: [2, 2], 64: [1, 0], 66: [1, 2], 67: [1, 3], 69: [0, 0], 71: [0, 2], 72: [0, 3] };   // nota → [cuerda, traste]

    function encender(el, ms = 170) {
        if (!el) return;
        el.classList.add('on');
        clearTimeout(el._apagar);
        el._apagar = setTimeout(() => el.classList.remove('on'), ms);
    }
    function alTocar(el, fn) {
        el.addEventListener('pointerdown', e => { if (e.button) return; fn(); encender(el); });
        el.addEventListener('click', e => { if (e.detail === 0) { fn(); encender(el); } });   // teclado
    }
    $$('[data-placas]').forEach(caja => PLACAS.forEach(([m, nombre, fondo, letra], i) => {
        const b = document.createElement('button');
        b.className = 'placa'; b.textContent = nombre; b.dataset.m = m;
        b.style.cssText = `background:${fondo};color:${letra};height:${100 - i * 5}%`;
        alTocar(b, () => sonar('metalofono', { m }));
        caja.append(b);
    }));
    $$('[data-golpe]').forEach(b => alTocar(b, () => sonar('cajon', { golpe: b.dataset.golpe })));
    CUERDAS.forEach(([al_aire, nombre], c) => {
        const fila = document.createElement('div');
        for (let tr = 0; tr <= 3; tr++) {
            const b = document.createElement('button');
            b.textContent = tr ? tr : nombre; b.dataset.pos = c + '-' + tr;
            b.setAttribute('aria-label', `Cuerda ${nombre}, ${tr ? 'traste ' + tr : 'al aire'}`);
            alTocar(b, () => sonar('ukelele', { m: al_aire + tr }));
            fila.append(b);
        }
        $('#mastil').append(fila);
    });

    // ── La canción ──
    const cancion = new Audio();
    cancion.preload = 'auto';
    cancion.preservesPitch = true; cancion.webkitPreservesPitch = true;
    let lineas = [], audios = {}, listo = false, inst = 'metalofono', guia = true, lento = false, ultimo = DESDE;
    const partes = { metalofono: [], cajon: [], ukelele: [] };

    const pedir = u => fetch(u).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
    async function cargar() {
        const [c, a] = await Promise.all([pedir(CANCION), pedir(ARREGLO)]);
        lineas = c.lineas.filter(l => l.t != null && l.t >= DESDE && l.t < HASTA - 1);
        audios = c.audios;
        const bajar = a.audio.semitonos || 0;   // el arreglo suena en otro tono: aquí se vuelve al de la grabación
        partes.metalofono = a.metalofono.notas.filter(n => n.s >= DESDE + 1 && n.s < HASTA - 0.3).map(n => ({ s: n.s, e: n.e, m: n.m - bajar }));
        partes.cajon = a.cajon.golpes.filter(g => g.s >= DESDE && g.s < HASTA - 0.3).map(g => ({ s: g.s, golpe: g.t }));
        // Ukelele: la línea del metalófono en primera posición (trastes 0 a 3)
        partes.ukelele = partes.metalofono.map(n => {
            let m = n.m - (n.s < CORO ? 12 : 24);
            if (m < 60) m += 12;
            return { s: n.s, e: n.e, m, pos: DEDO[m] };
        }).filter(n => n.pos);
        cancion.src = audios.melodia;
        cancion.addEventListener('loadedmetadata', () => { if (cancion.currentTime < DESDE) cancion.currentTime = DESDE; });
        $('#audios').hidden = !audios.karaoke;
        listo = true;
        pintarLetra(true);
    }

    const suena = () => !cancion.paused;
    const ahora = () => Math.max(DESDE, cancion.currentTime || DESDE);
    async function tocar() {
        if (!listo) return avisar('La canción todavía se está cargando.');
        audioCtx();
        if (ahora() >= HASTA - 0.4) cancion.currentTime = DESDE;
        if (cancion.currentTime < DESDE) cancion.currentTime = DESDE;
        cancion.playbackRate = lento ? 0.7 : 1;
        ultimo = ahora() - 0.01;
        try { await cancion.play(); } catch (e) { if (e.name !== 'AbortError') avisar('No se pudo reproducir la canción. Revisa la conexión.'); }
    }
    const parar = () => cancion.pause();
    function ir(t) { cancion.currentTime = t; ultimo = t - 0.01; }
    ['play', 'pause'].forEach(ev => cancion.addEventListener(ev, () => $$('[data-play]').forEach(b => { b.textContent = suena() ? 'Pausar' : 'Reproducir'; })));
    document.addEventListener('visibilitychange', () => { if (document.hidden) parar(); });

    // ── Letra ──
    let verso = -2;
    function pintarLetra(forzar) {
        const t = ahora();
        let i = -1;
        lineas.forEach((l, k) => { if (l.t <= t + 0.15) i = k; });
        if (i === verso && !forzar) return;
        verso = i;
        const caja = $('#letra');
        caja.replaceChildren();
        const centro = Math.max(0, i);
        for (let k = centro - 1; k <= centro + 2; k++) {
            const l = lineas[k];
            const b = document.createElement('button');
            b.textContent = l ? l.x : '\u00a0';
            if (l) b.onclick = () => { ir(l.t); if (!suena()) tocar(); }; else b.disabled = true;
            if (k === centro) b.className = 'on';
            caja.append(b);
        }
    }

    // ── Cinta: las notas avanzan hacia la línea ──
    const lienzo = $('#cinta'), px = lienzo.getContext('2d');
    function pintarCinta() {
        const w = lienzo.clientWidth, h = lienzo.clientHeight, r = devicePixelRatio || 1;
        if (!w) return;
        if (lienzo.width !== Math.round(w * r)) { lienzo.width = Math.round(w * r); lienzo.height = Math.round(h * r); }
        px.setTransform(r, 0, 0, r, 0, 0);
        px.clearRect(0, 0, w, h);
        const t = ahora(), x0 = Math.min(110, w * 0.2), ps = Math.max(95, w / 5.5);
        px.textAlign = 'center'; px.textBaseline = 'middle';
        const filas = inst === 'cajon' ? 2 : inst === 'ukelele' ? 4 : 8, alto = h / filas;
        px.strokeStyle = '#343b4d'; px.lineWidth = 1;
        if (inst !== 'metalofono') for (let f = 0; f < filas; f++) { px.beginPath(); px.moveTo(0, alto * (f + 0.5)); px.lineTo(w, alto * (f + 0.5)); px.stroke(); }
        for (const n of partes[inst]) {
            const x = x0 + (n.s - t) * ps;
            if (x < -200 || x > w + 40) continue;
            const pasada = inst === 'metalofono' ? n.e < t : n.s < t - 0.12;
            px.globalAlpha = pasada ? 0.35 : 1;
            if (inst === 'metalofono') {
                const i = PLACAS.findIndex(p => p[0] === n.m);
                if (i < 0) continue;
                const an = Math.max(34, (n.e - n.s) * ps - 5), y = h - (i / 7) * (h - 28) - 28;
                px.fillStyle = PLACAS[i][2]; px.beginPath(); px.rect(x, y, an, 28); px.fill();
                px.fillStyle = PLACAS[i][3]; px.font = '650 15px system-ui'; px.fillText(PLACAS[i][1], x + 17, y + 15);
            } else {
                const f = inst === 'cajon' ? (n.golpe === 'agudo' ? 0 : 1) : n.pos[0], y = alto * (f + 0.5);
                const radio = inst === 'cajon' ? (f ? 17 : 12) : 14;
                px.fillStyle = inst === 'cajon' ? (f ? '#d85a30' : '#fac775') : '#fac775';
                px.beginPath(); px.arc(x, y, radio, 0, 7); px.fill();
                if (inst === 'ukelele') { px.fillStyle = '#412402'; px.font = '650 17px system-ui'; px.fillText(n.pos[1], x, y + 1); }
            }
        }
        px.globalAlpha = 1;
        px.fillStyle = '#fff'; px.fillRect(x0 - 1.5, 0, 3, h);
    }

    // ── Reloj ──
    let paso = null;
    function cuadro() {
        requestAnimationFrame(cuadro);
        const t = ahora();
        if (suena()) {
            if (t >= HASTA) { parar(); ir(DESDE); }
            else {
                cancion.volume = Math.max(0, Math.min(1, (HASTA - t) / 1.5)) * (paso === 'tocar' && guia ? 0.7 : 1);
                if (paso === 'tocar') {
                    const vel = cancion.playbackRate, tope = t + 0.09 * vel;
                    for (const n of partes[inst]) if (n.s > ultimo && n.s <= tope) {
                        const falta = Math.max(0, (n.s - t) / vel);
                        if (guia) sonar(inst, n, ac.currentTime + falta);
                        setTimeout(() => encender(botonDe(n), Math.max(110, Math.min(420, ((n.e || n.s) - n.s) * 700))), falta * 1000);
                    }
                    ultimo = Math.max(ultimo, tope);
                }
            }
        }
        if (paso === 'cantar') pintarLetra();
        if (paso === 'tocar') pintarCinta();
        const ancho = Math.min(100, (t - DESDE) / (HASTA - DESDE) * 100) + '%';
        $$('[data-avance]').forEach(i => { i.style.width = ancho; });
    }
    const botonDe = n => inst === 'metalofono' ? $(`#tocar [data-m="${n.m}"]`) : inst === 'cajon' ? $(`[data-golpe="${n.golpe}"]`) : $(`[data-pos="${n.pos.join('-')}"]`);

    // ── Controles ──
    const marcar = (sel, el) => $$(sel).forEach(b => b.setAttribute('aria-pressed', b === el));
    $$('[data-play]').forEach(b => { b.onclick = () => suena() ? parar() : tocar(); });
    $('[data-lento]').onclick = e => { lento = !lento; e.currentTarget.setAttribute('aria-pressed', lento); cancion.playbackRate = lento ? 0.7 : 1; };
    $('[data-guia]').onclick = e => { guia = !guia; e.currentTarget.setAttribute('aria-pressed', guia); };
    function elegir(cual) {
        inst = cual;
        marcar('[data-inst]', $(`[data-inst="${cual}"]`));
        $$('[data-de]').forEach(d => { d.hidden = d.dataset.de !== cual; });
    }
    $$('[data-inst]').forEach(b => { b.onclick = () => elegir(b.dataset.inst); });
    $$('[data-audio]').forEach(b => { b.onclick = () => {
        const t = ahora(), seguia = suena();
        marcar('[data-audio]', b);
        cancion.src = audios[b.dataset.audio];
        cancion.addEventListener('loadedmetadata', () => { cancion.currentTime = t; if (seguia) tocar(); }, { once: true });
    }; });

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
    const PASOS = [['planificar', 'Planificar'], ['cantar', 'Cantar'], ['tocar', 'Tocar'], ['casa', 'En casa'], ['resultado', 'Resultado'], ['mas', 'Y además'], ['contacto', 'Contacto']]
        .filter(([id]) => id !== 'resultado' || RESULTADO || enPrueba);
    PASOS.forEach(([id, nombre], i) => {
        const b = document.createElement('button');
        b.innerHTML = `<span class="n">${i + 1}</span>${nombre}`;
        b.setAttribute('aria-label', nombre); b.dataset.paso = id; b.onclick = () => abrir(id);
        $('#pasos').append(b);
    });
    function abrir(id, sinHistoria) {
        if (!PASOS.some(p => p[0] === id)) id = PASOS[0][0];
        parar();
        if (listo) ir(DESDE);
        paso = id;
        $('#entrada').hidden = true; $('#recorrido').hidden = false;
        $$('.paso').forEach(s => s.classList.toggle('on', s.id === id));
        $$('#pasos button').forEach(b => b.dataset.paso === id ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'));
        const i = PASOS.findIndex(p => p[0] === id), sig = PASOS[i + 1];
        $('#seguir').textContent = sig ? 'Seguir: ' + sig[1] : '';
        $('#seguir').style.visibility = sig ? '' : 'hidden';
        if (id === 'cantar') pintarLetra(true);
        if (id === 'casa') verQR(inst);
        if (!sinHistoria) history.pushState(null, '', '#/' + id)   /* con / para que el navegador no salte al apartado */;
        scrollTo(0, 0);
    }
    function portada() { parar(); paso = null; $('#entrada').hidden = false; $('#recorrido').hidden = true; }
    const mover = d => { const p = PASOS[PASOS.findIndex(x => x[0] === paso) + d]; if (p) abrir(p[0]); else if (d < 0) { history.pushState(null, '', location.pathname); portada(); } };
    $('#entrar').onclick = () => abrir('planificar');
    $('#seguir').onclick = () => tarea ? (location.href = location.pathname) : mover(1);
    $('#atras').onclick = () => mover(-1);
    $$('[data-ir]').forEach(b => { b.onclick = () => abrir(b.dataset.ir); });
    addEventListener('popstate', () => { if (tarea) return; const id = location.hash.slice(2); if (id) abrir(id, true); else portada(); });

    let avisoT;
    function avisar(x) { $('#aviso').textContent = x; clearTimeout(avisoT); avisoT = setTimeout(() => { $('#aviso').textContent = ''; }, 4500); }

    // ── Lo que falta (en este computador se ve marcado; publicado, no aparece) ──
    const falta = (caja, x) => { if (enPrueba) { const p = document.createElement('p'); p.className = 'falta'; p.textContent = x; $(caja).append(p); } };
    if (RESULTADO) { const a = document.createElement('audio'); a.controls = true; a.src = RESULTADO; a.style.width = '100%'; $('#resultado-audio').append(a); a.onplay = parar; }
    else falta('#resultado-audio', 'Por completar: el audio del ensayo final.');
    if (CONTACTO) { const a = document.createElement('a'); a.href = CONTACTO.enlace; a.textContent = CONTACTO.texto; $('#contacto-datos').append(a); }
    else falta('#contacto-datos', 'Por completar: tu contacto.');

    // ── Partir ──
    if (tarea) {
        document.body.classList.add('tarea');
        elegir(partes[tarea] ? tarea : 'metalofono');
        abrir('tocar', true);
        $('#tit-tocar').textContent = 'Tu parte: ' + $('[data-inst][aria-pressed="true"]').textContent;
        $('#baj-tocar').textContent = 'Así practica el estudiante en su casa. Parte con «Más lento» y toca cuando la nota llegue a la línea.';
        $('#instrumentos').hidden = true;
        $('#seguir').textContent = 'Ver la demo completa';
    } else if (location.hash.length > 2) abrir(location.hash.slice(2), true);
    cargar().catch(() => avisar('No se pudo cargar la canción. Revisa la conexión y recarga la página.'));
    requestAnimationFrame(cuadro);
})();
