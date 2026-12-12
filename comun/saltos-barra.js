// ✂ Barra de avance sin lo omitido (deuda MQ): con una adaptación, la barra mide solo lo que suena. Lo omitido (al
// comienzo, en medio o al final) no ocupa espacio y lo de antes queda pegado a lo de después.
// saltos = [{ desde, hasta }] en segundos de la grabación; dur = duración de la grabación.
//   SaltosBarra.oido(t, saltos, dur)  segundo de la grabación → segundo de lo que suena
//   SaltosBarra.real(o, saltos, dur)  segundo de lo que suena → segundo de la grabación (nunca dentro de lo omitido)
//   SaltosBarra.total(saltos, dur)    duración de lo que suena
// Sin saltos, las tres devuelven lo mismo que reciben.
(function () {
    const tramos = (S, dur) => (S || [])
        .map(x => ({ desde: Math.max(0, x.desde), hasta: dur > 0 ? Math.min(dur, x.hasta) : x.hasta }))
        .filter(x => x.hasta > x.desde)
        .sort((a, b) => a.desde - b.desde)
        .reduce((L, x) => { const u = L[L.length - 1]; if (u && x.desde <= u.hasta) u.hasta = Math.max(u.hasta, x.hasta); else L.push(x); return L; }, []);
    function oido(t, S, dur) {
        let o = t;
        for (const x of tramos(S, dur)) {
            if (t <= x.desde) break;
            o -= Math.min(t, x.hasta) - x.desde;
        }
        return Math.max(0, o);
    }
    function real(o, S, dur) {
        let t = Math.max(0, o);
        for (const x of tramos(S, dur)) {
            if (t < x.desde - 1e-6) break;
            t += x.hasta - x.desde;
        }
        return dur > 0 ? Math.min(t, dur) : t;
    }
    function total(S, dur) {
        return Math.max(0, (dur || 0) - tramos(S, dur).reduce((s, x) => s + x.hasta - x.desde, 0));
    }
    window.SaltosBarra = { oido, real, total };
})();
