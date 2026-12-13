// Cuenta del profe (deuda NR): pantalla de entrada "silenciosa" y la sesión de este equipo.
// Se entra una vez por equipo y queda abierta. La sesión vive aparte (clave `profe-cuenta`): por ahora las apps
// no la usan para leer ni guardar. Las páginas de estudiantes y la de reemplazo no incluyen esta pieza.
// Uso: Cuenta.pedir() muestra la pantalla solo si hace falta · Cuenta.correo() · Cuenta.salir()
const Cuenta = (() => {
    const LLAVE = 'profe-cuenta', LUEGO = 'profe_cuenta_luego';
    const base = new URL('../', document.currentScript.src).href;
    const hoy = () => new Date().toLocaleDateString('sv');
    const leer = k => { try { return localStorage.getItem(k); } catch (_) { return null; } };
    const poner = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (_) {} };
    const guardada = () => { try { return JSON.parse(leer(LLAVE)); } catch (_) { return null; } };
    let cli = null, capa = null;
    const avisos = [];

    function cliente(opciones) {
        if (!cli && window.supabase) {
            cli = supabase.createClient(SUPABASE_URL, SUPABASE_ANON, {
                auth: { storageKey: LLAVE, persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, ...opciones },
            });
            // Otra pestaña (o el servidor) cerró la sesión: se vuelve a pedir. Sin señal no pasa: la sesión se conserva.
            cli.auth.onAuthStateChange(ev => {
                if (ev === 'SIGNED_IN') cerrarCapa();
                if (ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') avisos.forEach(f => { try { f(ev === 'SIGNED_IN'); } catch (_) {} });
            });
        }
        return cli;
    }
    const abierta = () => !!guardada()?.refresh_token;
    const correo = () => guardada()?.user?.email || '';

    const CSS = `
#cuenta-capa { position: fixed; inset: 0; z-index: 9998; background: #0f172a; color: #f1f5f9; display: flex; align-items: center; justify-content: center;
    padding: 16px; font-family: system-ui, -apple-system, sans-serif; }
#cuenta-capa form { width: 100%; max-width: 300px; display: flex; flex-direction: column; gap: 12px; }
#cuenta-capa .cc-campo { position: relative; }
#cuenta-capa input { width: 100%; height: 46px; box-sizing: border-box; padding: 0 14px; border-radius: 10px; border: 1px solid #253455; background: #1a2540;
    color: #f1f5f9; font: inherit; font-size: 16px; }
#cuenta-capa input::placeholder { color: #94a3b8; }
#cuenta-capa input:focus-visible, #cuenta-capa button:focus-visible { outline: 2px solid #60a5fa; outline-offset: 1px; }
#cuenta-capa .cc-clave input { padding-right: 50px; }
#cuenta-capa .cc-ver { position: absolute; right: 2px; top: 1px; width: 44px; height: 44px; border: 0; background: none; color: #94a3b8; cursor: pointer;
    display: flex; align-items: center; justify-content: center; }
#cuenta-capa .cc-ver.on { color: #f1f5f9; }
#cuenta-capa .cc-entrar { height: 46px; border: 0; border-radius: 10px; background: #2563eb; color: #fff; font: inherit; font-size: 16px; font-weight: 600; cursor: pointer; }
#cuenta-capa .cc-entrar:disabled { opacity: .7; cursor: default; }
#cuenta-capa .cc-dice { min-height: 40px; font-size: 14px; line-height: 20px; text-align: center; color: #fca5a5; }
#cuenta-capa .cc-dice.bien { color: #86efac; }
#cuenta-capa .cc-texto { height: 44px; border: 0; background: none; color: #94a3b8; font: inherit; font-size: 14px; cursor: pointer; }
#cuenta-capa .cc-olvide { color: #93c5fd; visibility: hidden; }
#cuenta-capa .cc-olvide.on { visibility: visible; }`;
    const OJO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';

    function motivo(e) {
        const m = `${e?.code || ''} ${e?.message || ''}`;
        if (e?.status === 429 || /rate/i.test(m)) return 'Demasiados intentos. Espera unos minutos.';
        if (/invalid_credentials|invalid login/i.test(m)) return 'El correo o la contraseña no coinciden.';
        if (/not.confirmed/i.test(m)) return 'Falta confirmar el correo de la cuenta.';
        if (!navigator.onLine || /fetch|network/i.test(m) || e?.status === 0) return 'Sin conexión. Vuelve a intentarlo.';
        return 'No se pudo entrar. Vuelve a intentarlo.';
    }
    function cerrarCapa() {
        if (!capa) return;
        capa.remove(); capa = null;
        avisosCierre.splice(0).forEach(f => { try { f(); } catch (_) {} });
    }
    const avisosCierre = [];

    function mostrar(alCerrar) {
        if (alCerrar) avisosCierre.push(alCerrar);
        if (capa) return;
        if (!document.getElementById('cuenta-css')) {
            const s = document.createElement('style'); s.id = 'cuenta-css'; s.textContent = CSS; document.head.appendChild(s);
        }
        capa = document.createElement('div');
        capa.id = 'cuenta-capa';
        capa.setAttribute('role', 'dialog'); capa.setAttribute('aria-modal', 'true'); capa.setAttribute('aria-label', 'Entrar con tu cuenta');
        capa.innerHTML = `<form novalidate>
            <div class="cc-campo"><input type="email" name="correo" placeholder="Correo" aria-label="Correo" autocomplete="username" autocapitalize="none" spellcheck="false"></div>
            <div class="cc-campo cc-clave"><input type="password" name="clave" placeholder="Contraseña" aria-label="Contraseña" autocomplete="current-password">
                <button type="button" class="cc-ver" aria-label="Mostrar contraseña" title="Mostrar contraseña">${OJO}</button></div>
            <button type="submit" class="cc-entrar">Entrar</button>
            <div class="cc-dice" role="status"></div>
            <button type="button" class="cc-texto cc-olvide">Olvidé mi contraseña</button>
            <button type="button" class="cc-texto cc-luego">Ahora no</button></form>`;
        document.body.appendChild(capa);
        const f = capa.querySelector('form'), cor = f.correo, cla = f.clave, ent = capa.querySelector('.cc-entrar');
        const dice = (t, bien) => { const d = capa?.querySelector('.cc-dice'); if (d) { d.textContent = t; d.classList.toggle('bien', !!bien); } };
        // Lo que se escribe aquí no llega a los atajos de la página de abajo.
        ['keydown', 'keyup', 'keypress'].forEach(t => capa.addEventListener(t, e => e.stopPropagation()));
        [cor, cla].forEach(i => i.addEventListener('input', () => dice('')));
        capa.querySelector('.cc-ver').onclick = e => {
            const ver = cla.type === 'password', t = ver ? 'Ocultar contraseña' : 'Mostrar contraseña';
            cla.type = ver ? 'text' : 'password';
            e.currentTarget.classList.toggle('on', ver); e.currentTarget.title = t; e.currentTarget.setAttribute('aria-label', t);
            cla.focus();
        };
        capa.querySelector('.cc-luego').onclick = () => { poner(LUEGO, hoy()); cerrarCapa(); };
        capa.querySelector('.cc-olvide').onclick = async e => {
            const c = cor.value.trim(), b = e.currentTarget;
            if (!/^\S+@\S+\.\S+$/.test(c)) { dice('Escribe tu correo.'); cor.focus(); return; }
            b.disabled = true; dice('Enviando…', true);
            try {
                const { error } = await cliente().auth.resetPasswordForEmail(c, { redirectTo: base + 'CUENTA/' });
                if (error) throw error;
                dice('Revisa tu correo: ahí va el enlace para cambiarla.', true);
            } catch (x) { dice(motivo(x).replace('entrar', 'enviar')); }
            b.disabled = false;
        };
        f.onsubmit = async e => {
            e.preventDefault();
            const c = cor.value.trim();
            if (!/^\S+@\S+\.\S+$/.test(c)) { dice('Escribe tu correo.'); cor.focus(); return; }
            if (!cla.value) { dice('Escribe tu contraseña.'); cla.focus(); return; }
            ent.disabled = true; ent.textContent = 'Entrando…'; dice('');
            try {
                const { error } = await cliente().auth.signInWithPassword({ email: c, password: cla.value });
                if (error) throw error;
                poner(LUEGO, null);
                cerrarCapa();
            } catch (x) {
                const t = motivo(x); dice(t);
                if (/no coinciden/.test(t)) { capa?.querySelector('.cc-olvide').classList.add('on'); cla.select(); }
                ent.disabled = false; ent.textContent = 'Entrar';
            }
        };
        cor.focus();
    }

    // Muestra la entrada si este equipo no tiene la sesión abierta. Sin señal, o si hoy se tocó "Ahora no", deja pasar.
    function pedir(alCerrar) {
        const sigue = () => { try { alCerrar?.(); } catch (_) {} return false; };
        if (!cliente()) return sigue();
        if (abierta() || !navigator.onLine || leer(LUEGO) === hoy()) return sigue();
        mostrar(alCerrar);
        return true;
    }
    // Cierra la sesión solo en este equipo.
    async function salir() {
        const c = cliente();
        poner(LUEGO, null);
        try { await c?.auth.signOut({ scope: 'local' }); } catch (_) {}
        poner(LLAVE, null);   // sin señal también queda cerrada aquí
    }
    return { cliente, pedir, mostrar, salir, abierta, correo, base, motivo,
        visible: () => !!capa, alCambiar: f => { avisos.push(f); cliente(); } };
})();
