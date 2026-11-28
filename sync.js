/* Login com Google + sincronização do progresso (Firebase). Só liga se firebase-config.js tiver a configuração. */
(function () {
  const cfg = window.FIREBASE_CONFIG; const A = window.CANTINHO;
  if (!cfg || !A) return;
  const V = "10.12.5", base = "https://www.gstatic.com/firebasejs/" + V + "/";
  const load = src => new Promise((ok, err) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = err; document.head.appendChild(s); });
  let user = null, db = null, timer = null, status = "Desconectada", pulling = false;
  const btn = document.getElementById("login");
  btn.hidden = false;

  /* junta dois progressos sem perder nada */
  function merge(a, b) {
    const o = Object.assign({}, A.blank(), b, a);
    const newer = (x, y) => ((x && x._at) || 0) >= ((y && y._at) || 0) ? x : y;
    const pref = newer(a, b);
    ["nome", "cargo", "prova", "tema", "simAtual", "trilha"].forEach(k => { if (pref[k] !== undefined) o[k] = pref[k]; });
    o.resp = Object.assign({}, b.resp); Object.entries(a.resp || {}).forEach(([k, v]) => { const w = o.resp[k]; o.resp[k] = !w || (v.n || 0) > (w.n || 0) || ((v.n || 0) === (w.n || 0) && (v.at || "") >= (w.at || "")) ? v : w; });
    o.topicos = Object.assign({}, b.topicos, a.topicos); o.resumos = Object.assign({}, b.resumos, a.resumos);
    o.fc = Object.assign({}, b.fc); Object.entries(a.fc || {}).forEach(([k, v]) => { const w = o.fc[k]; o.fc[k] = !w || (v.due || "") >= (w.due || "") ? v : w; });
    const uniq = (arr, key) => { const seen = new Set(); return arr.filter(x => { const k = key(x); if (seen.has(k)) return false; seen.add(k); return true; }); };
    o.postits = uniq([...(b.postits || []), ...(a.postits || [])], p => (p.titulo || "") + "|" + (p.t || "") + "|" + (p.at || ""));
    o.sims = uniq([...(b.sims || []), ...(a.sims || [])], s => (s.data || "") + "|" + (s.nome || "") + "|" + (s.ok || 0) + "|" + (s.n || 0));
    o._at = Math.max(a._at || 0, b._at || 0);
    return o;
  }
  const ref = () => db.collection("progresso").doc(user.uid);
  function push() {
    if (!user) return;
    clearTimeout(timer);
    timer = setTimeout(() => { status = "Salvando…"; paint(); ref().set({ s: JSON.stringify(A.get()), at: Date.now() }).then(() => { status = "Tudo salvo na nuvem ✓"; paint(); }).catch(e => { status = "Não consegui salvar na nuvem agora (" + e.code + ")"; paint(); }); }, 1200);
  }
  function pull() {
    if (!user || pulling) return; pulling = true;
    return ref().get().then(d => {
      const local = A.get();
      if (d.exists) { const remote = JSON.parse(d.data().s || "{}"); const m = merge(local, remote); const strip = x => JSON.stringify(Object.assign({}, x, { _at: 0 })); if (strip(m) !== strip(local)) A.set(m); }
      status = "Tudo salvo na nuvem ✓"; push(); paint();
    }).catch(e => { status = "Erro ao buscar o progresso (" + e.code + ")"; paint(); }).finally(() => { pulling = false; });
  }
  window.onCantinhoSave = push;
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") pull(); });

  function login() {
    const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
    firebase.auth().signInWithPopup(p).catch(e => { if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") firebase.auth().signInWithRedirect(p); else if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") alert("Não consegui entrar: " + e.message); });
  }
  function logout() { if (confirm("Sair da conta? O progresso continua salvo na nuvem e neste aparelho.")) firebase.auth().signOut(); }
  let contaEl = null;
  function paint() {
    btn.innerHTML = user ? (user.photoURL ? `<img src="${user.photoURL}" alt="">` : "") + "Conta" : "Entrar";
    btn.onclick = () => user ? (location.hash = "#ajustes") : login();
    if (contaEl && document.body.contains(contaEl)) window.renderConta(contaEl);
  }
  window.renderConta = el => {
    contaEl = el;
    const esc = t => String(t || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    el.innerHTML = user
      ? `<h3>Conta e sincronização</h3><div class="small">Conectada como <b>${esc(user.displayName || user.email)}</b> (${esc(user.email)}).</div><div class="small syncok">${esc(status)}</div><div class="small muted">O progresso é salvo na nuvem a cada resposta e aparece em qualquer aparelho em que você entrar com essa conta.</div><div class="row"><button class="btn" id="sx">Sair</button><button class="btn" id="sy">Sincronizar agora</button></div>`
      : `<h3>Conta e sincronização</h3><div class="small">Entre com sua conta Google para salvar o progresso na nuvem e continuar no PC ou no celular. O que já está neste aparelho é juntado com o da nuvem, sem perder nada.</div><div class="row"><button class="btn primary" id="si">Entrar com Google</button></div>`;
    const b1 = el.querySelector("#si"); if (b1) b1.onclick = login;
    const b2 = el.querySelector("#sx"); if (b2) b2.onclick = logout;
    const b3 = el.querySelector("#sy"); if (b3) b3.onclick = pull;
  };
  { const c0 = document.getElementById("conta"); if (c0) window.renderConta(c0); }
  paint();
  Promise.all([load(base + "firebase-app-compat.js")]).then(() => Promise.all([load(base + "firebase-auth-compat.js"), load(base + "firebase-firestore-compat.js")])).then(() => {
    firebase.initializeApp(cfg);
    db = firebase.firestore();
    firebase.auth().getRedirectResult().catch(() => {});
    firebase.auth().onAuthStateChanged(u => { user = u; status = u ? "Conectando…" : "Desconectada"; paint(); if (u) pull(); });
  }).catch(() => { btn.hidden = true; });
})();
