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
    try { firebase.firestore().enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}
    db = firebase.firestore();
    firebase.auth().getRedirectResult().catch(() => {});
    firebase.auth().onAuthStateChanged(u => { user = u; status = u ? "Conectando…" : "Desconectada"; paint(); if (u) pull(); });
  }).catch(() => { btn.hidden = true; });
})();
/* Questões privadas (PDFs e provas): só carregam para contas liberadas nas regras do Firestore. */
(function () {
  const A = window.CANTINHO; if (!window.FIREBASE_CONFIG || !A) return;
  const wait = setInterval(() => {
    if (!window.firebase || !firebase.apps || !firebase.apps.length) return;
    clearInterval(wait);
    const db = firebase.firestore();
    let loaded = false;
    firebase.auth().onAuthStateChanged(u => {
      if (!u || loaded) return;
      db.collection("privado").doc("_index").get().then(ix => {
        if (!ix.exists) return;
        const docs = ix.data().docs || [];
        window.PRIV_STATUS = "Carregando questões das provas e PDFs…";
        return Promise.all(docs.map(id => db.collection("privado").doc(id).get())).then(snaps => {
          let list = []; snaps.forEach(s => { if (s.exists) list = list.concat(JSON.parse(s.data().data)); });
          loaded = true; const n = A.addQuestoes(list);
          window.PRIV_STATUS = list.length + " questões de provas e PDFs liberadas para esta conta.";
          const c = document.getElementById("priv"); if (c) c.textContent = window.PRIV_STATUS;
        });
      }).catch(() => {});
    });
  }, 300);
  /* envio (só aparece com ?admin na URL; só a conta autorizada nas regras consegue gravar) */
  window.renderAdmin = el => {
    if (!/admin/.test(location.search)) return;
    const box = document.createElement("div"); box.className = "panel stack";
    box.innerHTML = `<h3>Enviar questões privadas</h3><div class="small">Escolha o arquivo <b>questoes-privadas.json</b> que está no seu PC. Elas ficam guardadas no Firebase, só para as contas liberadas.</div><label class="btn primary">Escolher arquivo e enviar<input type="file" id="pf" accept=".json" hidden></label><div class="small" id="pm"></div>`;
    el.appendChild(box);
    box.querySelector("#pf").onchange = e => {
      const f = e.target.files[0]; if (!f) return; const msg = box.querySelector("#pm");
      if (!firebase.auth().currentUser) { msg.textContent = "Entre com sua conta primeiro."; return; }
      msg.textContent = "Lendo o arquivo…";
      f.text().then(t => {
        const all = JSON.parse(t), chunks = [];
        Object.keys(all).forEach(d => { let cur = [], size = 0; all[d].forEach(q => { const s = JSON.stringify(q).length; if (size + s > 450000 && cur.length) { chunks.push([d, cur]); cur = []; size = 0; } cur.push(q); size += s; }); if (cur.length) chunks.push([d, cur]); });
        const db = firebase.firestore(), ids = []; let done = 0;
        const next = () => {
          if (done === chunks.length) return db.collection("privado").doc("_index").set({ docs: ids, at: Date.now() }).then(() => { msg.textContent = "Pronto! " + chunks.reduce((a, c) => a + c[1].length, 0) + " questões enviadas. Recarregue a página."; });
          const [d, list] = chunks[done], id = d + "_" + done; ids.push(id);
          msg.textContent = "Enviando parte " + (done + 1) + " de " + chunks.length + "…";
          return db.collection("privado").doc(id).set({ d, data: JSON.stringify(list) }).then(() => { done++; return next(); });
        };
        next().catch(err => { msg.textContent = "Erro ao enviar: " + (err.code || err.message) + ". Confira se entrou com a conta autorizada."; });
      }).catch(() => { msg.textContent = "Não consegui ler esse arquivo."; });
    };
  };
  if ((location.hash || "").indexOf("#ajustes") === 0) { const sec = document.querySelector("#app section"); if (sec) window.renderAdmin(sec); }
})();
