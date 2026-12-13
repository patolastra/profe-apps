// ═══════════════════════════════════════════════════════════════════════
// 🔒 FOTOS Y AUDIOS PRIVADOS (deuda NT, 2026-12-13)
// 📁 Archivos del curso, las imágenes del 📔 Cuaderno y los audios de la bitácora solo se abren con la cuenta del profe:
// cada uno se muestra con un enlace temporal (12 horas) que el servidor entrega a su sesión.
//
//   await Privados.preparar(bucket, rutas)  → pide los enlaces de varias rutas de una vez (antes de dibujar)
//   Privados.url(bucket, ruta)              → el enlace ya pedido; si falta, la dirección fija
// La dirección fija no abre por sí sola: si una foto, audio o video la usa (o su enlace venció), aquí se pide uno nuevo
// y se vuelve a poner; lo mismo al tocar un link. Requiere ../supabase/config.js (Sesion).
// ═══════════════════════════════════════════════════════════════════════
window.Privados = (() => {
    const BUCKETS = ['curso-archivos', 'cuaderno-imagenes', 'memorias-audio'];
    const DURA = 12 * 3600, MARGEN = 3600e3;      // segundos · se renueva si le queda menos de una hora
    const listos = new Map();                     // 'bucket/ruta' → { url, hasta }
    const raiz = SUPABASE_URL + '/storage/v1';
    const fija = (b, r) => `${raiz}/object/public/${b}/${r.split('/').map(encodeURIComponent).join('/')}`;
    const vigente = k => { const x = listos.get(k); return x && x.hasta - MARGEN > Date.now() ? x.url : null; };

    async function preparar(bucket, rutas, denuevo) {
        const faltan = [...new Set(rutas.filter(Boolean))].filter(r => denuevo || !vigente(bucket + '/' + r));
        for (let i = 0; i < faltan.length; i += 200) {
            try {
                const r = await fetch(`${raiz}/object/sign/${bucket}`, { method: 'POST', headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ expiresIn: DURA, paths: faltan.slice(i, i + 200) }) });
                if (!r.ok) continue;
                (await r.json()).forEach(x => { if (x.signedURL) listos.set(bucket + '/' + x.path, { url: raiz + x.signedURL, hasta: Date.now() + DURA * 1000 }); });
            } catch (_) {}      // sin señal o sin cuenta: queda la dirección fija y se reintenta al usarla
        }
    }
    const url = (bucket, ruta) => vigente(bucket + '/' + ruta) || fija(bucket, ruta);

    // ¿Es de un depósito privado? (dirección fija o enlace temporal) → { b, r, resto }
    function deDonde(dir) {
        const m = String(dir || '').startsWith(raiz) && dir.slice(raiz.length).match(/^\/object\/(?:public|sign)\/([^/]+)\/([^?#]+)(\?[^#]*)?/);
        if (!m || !BUCKETS.includes(m[1])) return null;
        const bajar = new URLSearchParams(m[3] || '').get('download');
        return { b: m[1], r: decodeURIComponent(m[2]), bajar };
    }
    const conBajar = (u, bajar) => bajar === null ? u : u + (u.includes('?') ? '&' : '?') + 'download=' + encodeURIComponent(bajar);

    // Una foto, audio o video que no abrió: se pide su enlace y se intenta una vez más.
    const intentos = new WeakMap();
    document.addEventListener('error', async e => {
        const el = e.target;
        if (!/^(IMG|AUDIO|VIDEO)$/.test(el?.tagName || '')) return;
        const dir = el.currentSrc || el.src, x = deDonde(dir);
        if (!x) return;
        const k = x.b + '/' + x.r, ya = intentos.get(el);
        if (ya?.k === k && Date.now() - ya.t < 30000) return;
        intentos.set(el, { k, t: Date.now() });
        const t = el.currentTime || 0, sonaba = el.tagName !== 'IMG' && (el.autoplay || !el.paused);
        await preparar(x.b, [x.r], true);
        const nueva = vigente(k);
        if (!nueva || deDonde(el.src)?.r !== x.r) return;      // sin enlace, o ya muestra otra cosa
        el.src = nueva;
        if (sonaba) { if (t) el.currentTime = t; el.play().catch(() => {}); }
    }, true);
    // Un link (Abrir, Descargar) con la dirección fija o con un enlace por vencer
    document.addEventListener('click', async e => {
        const a = e.target.closest?.('a[href]'), x = a && deDonde(a.href);
        if (!x || a.href === conBajar(vigente(x.b + '/' + x.r) || '', x.bajar)) return;
        e.preventDefault();
        const v = x.bajar === null && a.target === '_blank' ? window.open('', '_blank') : null;
        await preparar(x.b, [x.r]);
        const u = vigente(x.b + '/' + x.r);
        if (!u) { v?.close(); alert('No se pudo abrir — revisa la conexión.'); return; }
        a.href = conBajar(u, x.bajar);
        if (v) v.location.href = a.href; else location.href = a.href;
    }, true);
    return { preparar, url };
})();
