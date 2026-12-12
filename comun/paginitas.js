// Paginitas para compartir (deuda NG): los links a/<…>/ con el nombre de la canción para el cuadro de WhatsApp.
// Las crea herramientas/paginas-compartir.js (también en GitHub, que usa este mismo slugPaginita).
(function () {
    const BASE = 'https://patolastra.github.io/profe-apps/a/';
    // "Parte 1" → "parte-1" (el nombre de una sección dentro de la dirección)
    const slugPaginita = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    // ¿Ya existe en línea? true / false; null si no se pudo saber (sin señal o demora)
    async function existe(ruta) {
        try {
            const r = await fetch(`../a/${ruta}/`, { method: 'HEAD', cache: 'no-store', signal: AbortSignal.timeout(2500) });
            return r.ok ? true : r.status === 404 ? false : null;
        } catch (_) { return null; }
    }
    // El link de la paginita. Si aún no existe, 404.html lleva igual a la app; con `antiguo`, se usa ese link en su lugar.
    async function link(ruta, { antiguo, avisar } = {}) {
        const hay = await existe(ruta);
        if (hay === false) avisar?.('El link ya funciona. El nombre de la canción en WhatsApp puede tardar un rato en aparecer');
        return hay !== true && antiguo ? antiguo : `${BASE}${ruta}/`;
    }
    const api = { slugPaginita, link };
    if (typeof module !== 'undefined' && module.exports) module.exports = api; else window.Paginitas = api;
})();
