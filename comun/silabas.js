// ═══════════════════════════════════════════════════════════════════════
// Silabas — divide una letra en sílabas (deuda OM, 2026-12-22)
//   Silabas.palabra('diablo')      → ['dia', 'blo']
//   Silabas.verso('Cantó el gallo') → [{ x: 'Can', p: 1 }, { x: 'tó' }, { x: 'el', p: 1 }, …]   (p: 1 = comienza palabra)
//   Silabas.aTexto(silabas)        → 'Can/tó /el /ga/llo'   (para corregir a mano: "/" separa; un trozo con espacio = sinalefa)
//   Silabas.deTexto('Can/tó el /ga/llo') → [{ x: 'Can', p: 1 }, { x: 'tó el' }, { x: 'ga', p: 1 }, { x: 'llo' }]
// Reglas del castellano; los signos quedan pegados a su sílaba. La sinalefa no se decide sola: la marca el profe.
// ═══════════════════════════════════════════════════════════════════════
(function () {
    'use strict';
    const FUERTE = /[aeoáéóíúàèòäëö]/i, VOCAL = /[aeiouáéíóúüàèìòùäëö]/i;
    const UNIDAS = /^(?:[pbcgfkt][rl]|dr|ch|ll|rr|qu)$/i;
    const LETRA = /[\p{L}\p{M}]/u;

    // Cada letra: 'V' (vocal) o 'C' (consonante); la u muda de que, qui, gue, gui y la y según el lugar
    function clases(w) {
        const L = [...w], n = L.length;
        return L.map((c, i) => {
            const a = (L[i - 1] || '').toLowerCase(), s = L[i + 1] || '', l = c.toLowerCase();
            if (l === 'u' && (a === 'q' || (a === 'g' && /[eiéí]/i.test(s)))) return 'C';
            if (l === 'y') return s && VOCAL.test(s) ? 'C' : 'V';
            return VOCAL.test(c) ? 'V' : 'C';
        });
    }
    function silabasDe(w) {
        const L = [...w], K = clases(w), n = L.length, nucleos = [];
        for (let i = 0; i < n; i++) {
            if (K[i] !== 'V') continue;
            const u = nucleos[nucleos.length - 1];
            // Dos vocales seguidas van juntas salvo dos fuertes (í y ú con tilde cuentan como fuertes)
            const junta = u && u.b === i - 1 && !(FUERTE.test(L[i]) && FUERTE.test(L[i - 1]));
            if (junta) u.b = i; else nucleos.push({ a: i, b: i });
        }
        if (nucleos.length < 2) return [w];
        const cortes = [0];
        for (let k = 1; k < nucleos.length; k++) {
            const ini = nucleos[k - 1].b + 1, fin = nucleos[k].a, m = fin - ini;   // consonantes entre los dos núcleos
            let c = fin;
            if (m >= 1) {
                c = fin - 1;
                const muda = K[fin - 1] === 'C' && /u/i.test(L[fin - 1]);          // qu, gu: la u va con su consonante
                if (muda) c = fin - 2;
                else if (m >= 2 && UNIDAS.test(L[fin - 2] + L[fin - 1])) c = fin - 2;
            }
            cortes.push(Math.max(c, ini));
        }
        return cortes.map((c, i) => L.slice(c, cortes[i + 1] ?? n).join(''));
    }
    // Una palabra con sus signos: los de adelante van con la primera sílaba y los de atrás con la última
    function palabra(t) {
        const m = String(t).match(/^([^\p{L}\p{M}]*)([\s\S]*?)([^\p{L}\p{M}]*)$/u);
        if (!m || !m[2]) return [String(t)];
        // "pa'l", "uoh-oh": cada tramo de letras por separado; un tramo sin vocal se junta con el vecino
        const partes = m[2].split(/([^\p{L}\p{M}]+)/u), out = [];
        for (const p of partes) {
            if (!p) continue;
            if (!LETRA.test(p)) { out[out.length - 1] += p; continue; }
            const s = silabasDe(p), previa = out[out.length - 1];
            if (previa !== undefined && !/-$/.test(previa) && (!VOCAL.test(s[0]) || /['’]$/.test(previa))) { out[out.length - 1] += s.shift(); }
            out.push(...s);
        }
        out[0] = m[1] + out[0]; out[out.length - 1] += m[3];
        return out;
    }
    function verso(t) {
        const out = [];
        String(t || '').trim().split(/\s+/).filter(Boolean).forEach(w => {
            if (!LETRA.test(w) && !/\d/.test(w) && out.length) { out[out.length - 1].x += ' ' + w; return; }   // un signo suelto ("–")
            palabra(w).forEach((x, i) => out.push(i ? { x } : { x, p: 1 }));
        });
        return out;
    }
    const aTexto = S => S.map((s, i) => (i ? (s.p ? ' /' : '/') : '') + s.x).join('');
    function deTexto(t) {
        const out = [];
        String(t || '').replace(/\s+/g, ' ').trim().split('/').forEach((trozo, i, L) => {
            const x = trozo.trim(); if (!x) return;
            const nueva = !out.length || /^\s/.test(trozo) || /\s$/.test(L[i - 1] || '');
            out.push(nueva ? { x, p: 1 } : { x });
        });
        return out;
    }
    const texto = S => S.map((s, i) => (i && s.p ? ' ' : '') + s.x).join('');
    window.Silabas = { palabra, verso, aTexto, deTexto, texto };
})();
