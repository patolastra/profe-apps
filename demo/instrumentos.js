// Los instrumentos reales de la app dentro de la demo (deuda OV). Se abren en su vista previa (?vista=arreglo; el Lector,
// en su modo estudiante, sin nada que edite) y aquí se les entrega el arreglo recortado a una estrofa y un coro. No se cambia nada de las apps.
window.Instrumentos = (() => {
    'use strict';
    const DESDE = 62.948, CORO = 84.448, FINAL = 109.34, HASTA = 123.049;   // compases 50 a 100 de la canción
    const C1 = 50, C_ESTROFA = 51, C_CORO = 69, C_FINAL = 91, C_FIN = 101, NEGRAS = 2;
    const APPS = {
        metalofono: { url: '../METAL%C3%93FONO%20APP/METAL21%20(ALPHA).HTML?modo=alumno&vista=arreglo', listo: 'metal-listo', tipo: 'arreglo-metalofono' },
        cajon: { url: '../CAJON-PERUANO/index.html?vista=arreglo', listo: 'cajon-listo', tipo: 'arreglo-cajon' },
        ukelele: { url: '../tabs/index.html?r=demo&i=ukelele' }   // el Lector, en su modo estudiante (ver lector())
    };
    // Digitación del ukelele: lugar = cuerda de cada altura (69 = La, al aire en la 1ª; 67 = Sol, en la 2ª; 70 = Si♭, en la 1ª); nota y dedo = notas sueltas
    const DIGITACION = { lugar: { 69: 1, 67: 2, 70: 1 }, nota: {}, oct: {}, dedo: {} };
    // Dedos del PO: la primera vuelta de cada parte, repetida en las demás (la estrofa cada 4 compases; el coro, a los 8)
    const repetir = (vuelta, cada, hasta) => Object.entries(vuelta).forEach(([k, d]) => {
        const [c, ...resto] = k.split(':');
        for (let x = +c; x <= hasta; x += cada) DIGITACION.dedo[[x, ...resto].join(':')] = d;
    });
    repetir({ '51:0:82': 1, '52:0:87': 3, '53:0:86': 2 }, 4, 68);
    repetir({ '70:0.5:91': 3, '70:1.5:94': 1, '71:0.5:91': 3, '72:0:89': 1, '72:0.5:87': 2, '72:1:91': 3, '72:1.5:89': 1, '73:0.5:86': 2 }, 8, 90);
    let digit = structuredClone(DIGITACION), editando = false;
    const VERSION = 'ow2';   // subirla al cambiar el Lector, el Cajón o el Metalófono: si no, el navegador puede abrir la copia antigua
    const dentro = s => s >= DESDE - 0.02 && s < HASTA - 0.02;
    let datos = null;

    function preparar(arreglo, tempo, karaoke) {
        const audio = d => ({ ...d.audio, karaoke: d.audio.karaoke || karaoke || null, saltos: [{ desde: 0, hasta: DESDE }, { desde: HASTA, hasta: 9999 }] });
        const practicar = [{ nombre: 'Estrofa', desde: 64.089, hasta: CORO }, { nombre: 'Coro', desde: CORO, hasta: FINAL }, { nombre: 'Final del coro', desde: FINAL, hasta: HASTA }];
        const M = arreglo.metalofono, K = arreglo.cajon;
        // Ukelele: la línea del metalófono, repartida en compases (en negras) para el Lector
        const P = tempo.pulsos;
        const negra = s => { let i = 0; while (i + 2 < P.length && P[i + 1] <= s + 1e-4) i++; return i + (s - P[i]) / (P[i + 1] - P[i]); };
        // Los dos últimos compases de la estrofa (67 y 68) repiten el Do del 66, para ir al coro (PO); solo en la demo
        const enCompas = n => Math.floor(negra(n.s) / NEGRAS + 0.02) + 1;
        const notas = M.notas.filter(n => dentro(n.s)), ultimo = notas.find(n => enCompas(n) === C_CORO - 3);
        notas.forEach((n, i) => { if (ultimo && [C_CORO - 2, C_CORO - 1].includes(enCompas(n))) notas[i] = { ...ultimo, s: n.s, e: n.e }; });
        const r = v => Math.round(v * 12) / 12, compases = [];
        for (let c = C1; c < C_FIN; c++) {
            const q = (c - 1) * NEGRAS, g = c < C_CORO ? 'estrofa' : 'coro';
            compases.push({
                c, n: NEGRAS, g, z: 0, golpes: [], ...(c === C_ESTROFA ? { seccion: 'Estrofa' } : c === C_CORO ? { seccion: 'Coro' } : c === C_FINAL ? { seccion: 'Final del coro' } : {}),
                notas: notas.map(n => ({ t: r(negra(n.s) - q), d: r(negra(n.e) - negra(n.s)), m: n.m }))
                    .filter(n => n.t >= 0 && n.t < NEGRAS)
                    .map(n => ({ ...n, d: Math.min(n.d, NEGRAS - n.t), k: `${c}:${n.t}:${n.m}` }))
            });
        }
        datos = {
            metalofono: { ...M, notas, practicar, audio: audio(M) },
            cajon: { ...K, golpes: K.golpes.filter(g => dentro(g.s)), practicar, audio: audio(K) },
            ukelele: { v: 1, cancion: M.cancion, etiqueta: '', instrumento: 'ukelele', cifra: M.cifra, tempo: tempo.bpm, cancionId: 'mpkev7qfxkbw', desde: C1, tonalidad: M.tonalidad, compases, audio: audio(M) }
        };
        abiertos.forEach(enviar);
    }

    const abiertos = new Map();   // marco → instrumento (listo para recibir)
    const ukelele = () => ({ ...structuredClone(datos.ukelele), ...structuredClone(digit) });
    // Espacio = tocar o pausar, aunque el teclado siga en la página de la demo
    addEventListener('keydown', e => {
        const f = document.querySelector('iframe[data-inst-real]');
        if (e.code !== 'Space' || !f || document.querySelector('#capa')?.hidden || e.target.closest?.('button, input, textarea')) return;
        e.preventDefault(); if (e.repeat) return;
        f.focus(); espacio(f);
    });
    function espacio(f) {
        const w = f.contentWindow, d = f.contentDocument;
        if (f.dataset.instReal !== 'ukelele') { d.body.dispatchEvent(new w.KeyboardEvent('keydown', { code: 'Space', key: ' ', bubbles: true, cancelable: true })); return; }
        if (f.style.visibility) return;   // todavía cargando
        d.getElementById(w.eval('isPlaying || despertarPendiente') ? 'btnPause' : 'btnPlay').onclick();
    }
    // El Lector del estudiante no recibe mensajes: busca un arreglo «demo», que no existe, y entonces se le carga el nuestro
    function lector(f) {
        if (!f.isConnected) return;
        let no = null;
        try { no = editando ? f._listo && f.contentDocument.body : f.contentDocument.getElementById('accesoNoDisponible'); } catch (_) {}
        if (!no || !datos) { setTimeout(lector, 60, f); return; }
        f.contentDocument.head.insertAdjacentHTML('beforeend', '<style>#btnAbrirCtrl, #btnAbrirCtrl + * { display: none !important; }</style>');   // aquí no se abre la Biblioteca
        if (!editando) no.remove();
        f.contentWindow.eval('clickOn = false');   // sin metrónomo al abrir (se prende en Pistas)
        f.contentWindow.arrCargar(ukelele()); f.style.visibility = '';
        f.contentDocument.addEventListener('keydown', e => {   // el mismo camino que el botón ▶
            if (e.code !== 'Space' || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
            e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) espacio(f);
        }, true);
        f.focus();
        // Al llegar al final del trozo se detiene y vuelve al comienzo (su reloj seguiría con el resto de la canción)
        const w = f.contentWindow, reloj = setInterval(() => {
            if (!f.isConnected) { clearInterval(reloj); return; }
            if (w.eval('isPlaying && tabAudioEl.currentTime') >= HASTA - 0.05) { w.stopSyncedPlayback(); w.seekTab(DESDE); }
        }, 50);
    }
    const enviar = (inst, f) => { if (datos && f.contentWindow) f.contentWindow.postMessage({ tipo: APPS[inst].tipo, datos: datos[inst] }, location.origin); };
    addEventListener('message', e => {
        const f = [...document.querySelectorAll('iframe[data-inst-real]')].find(x => x.contentWindow === e.source);
        const inst = f?.dataset.instReal;
        if (inst === 'ukelele' && editando) { cambioDigitacion(f, e.data || {}); return; }
        if (!inst || e.data?.tipo !== APPS[inst].listo) return;
        abiertos.set(f, inst); enviar(inst, f);
    });
    // ✏️ Digitación (solo en el computador de Pato, desde editar.js): el Lector en su vista editable avisa cada cambio
    function cambioDigitacion(f, m) {
        if (m.tipo === 'lector-listo') { f._listo = true; return; }
        const poner = (o, k, v) => { if (v === null || v === undefined) delete o[k]; else o[k] = v; };
        if (m.tipo === 'arreglo-notas') {
            (m.cambios || []).forEach(c => { poner(digit.nota, c.clave, c.cuerda); if ('oct' in c) poner(digit.oct, c.clave, c.oct); });
            (m.lugares || []).forEach(q => poner(digit.lugar, q.ms, q.cuerda));
        } else if (m.tipo === 'arreglo-dedos') (m.cambios || []).forEach(c => poner(digit.dedo, c.clave, c.dedo));
        else return;
        f.contentWindow.arrCargar(ukelele());
        api.alCambiar?.();
    }
    function abrir(caja, inst) {
        cerrar(caja);
        const f = document.createElement('iframe');
        // Sin pantalla completa propia: el Lector la pedía solo para él y tapaba la barra con ← Volver (la pide la demo, con la barra)
        f.dataset.instReal = inst; f.allow = "autoplay; fullscreen 'none'";
        f.title = { metalofono: 'Metalófono', cajon: 'Cajón', ukelele: 'Ukelele en tablatura' }[inst];
        f.src = (inst === 'ukelele' && editando ? '../tabs/index.html?vista=arreglo&i=ukelele' : APPS[inst].url) + '&v=' + VERSION + '&n=' + encodeURIComponent('El Dinosaurio Anacleto');
        if (inst === 'ukelele') f.style.visibility = 'hidden';
        // El celular en modo oscuro no les cambia los colores: cada uno se ve como es
        // (el Metalófono ya se protege solo). La página va siempre clara, pero al instrumento se le dice el modo real del celular:
        // si no, algunos navegadores se saltan su protección y lo oscurecen igual
        if (matchMedia('(prefers-color-scheme: dark)').matches) f.style.colorScheme = 'dark';
        if (inst !== 'metalofono') f.addEventListener('load', () => { try { f.contentDocument.documentElement.style.colorScheme = 'only light'; } catch (_) {} });
        caja.append(f);
        if (inst === 'ukelele') lector(f); else f.addEventListener('load', () => f.focus());
    }
    function cerrar(caja) { caja.querySelectorAll('iframe').forEach(f => { abiertos.delete(f); f.remove(); }); }
    const api = {
        preparar, abrir, cerrar, DIGITACION, alCambiar: null,
        get digitacion() { return digit; }, set digitacion(d) { digit = structuredClone(d); },
        get editando() { return editando; }, set editando(v) { editando = v; }
    };
    return api;
})();
