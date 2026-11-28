/* Meu Cantinho de Estudos · app 100% local. Todo o progresso fica no navegador (localStorage). */
(function () {
  "use strict";
  const C = window.CONTEUDO;
  /* embaralha as alternativas de forma fixa por questão (mesma ordem sempre), para o gabarito não ficar previsível */
  C.questoes.forEach(q => {
    if (q.fixa) return;
    let h = 2166136261; for (const ch of q.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
    const idx = q.o.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    q.o = idx.map(i => q.o[i]); q.a = idx.indexOf(q.a);
  });
  const KEY = "cantinho-rfb-v1";
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const today = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10); };
  const addDays = (iso, n) => { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
  const fmtDate = iso => { const [y, m, d] = iso.split("-"); return d + "/" + m + "/" + y; };
  const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  const L = "ABCDE";

  /* ---------- estado ---------- */
  const blank = { nome: "", cargo: "AT", prova: "", tema: "light", topicos: {}, resumos: {}, resp: {}, postits: [], fc: {}, sims: [], simAtual: null };
  let S;
  try { S = Object.assign({}, blank, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = Object.assign({}, blank); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { alert("Não consegui salvar o progresso neste navegador."); } };

  const cargo = () => C.cargos[S.cargo] || C.cargos.AT;
  const discs = () => cargo().disciplinas;
  const discName = id => { for (const k in C.cargos) { const d = C.cargos[k].disciplinas.find(x => x.id === id); if (d) return d.nome; } return id; };
  const discIds = () => new Set(discs().map(d => d.id));
  const myQ = () => C.questoes.filter(q => discIds().has(q.disc));

  /* ---------- tema e cabeçalho ---------- */
  function applyTheme() {
    document.documentElement.dataset.theme = S.tema;
    $("#theme").textContent = S.tema === "dark" ? "☀️" : "🌙";
    $("#hname").textContent = S.nome ? "Cantinho da " + S.nome : "Meu Cantinho de Estudos";
    $("#hsub").textContent = "Receita Federal · " + cargo().nome;
  }
  $("#theme").onclick = () => { S.tema = S.tema === "dark" ? "light" : "dark"; save(); applyTheme(); };

  /* ---------- roteamento ---------- */
  const views = { inicio, edital, resumos, questoes, simulado, flashcards, erros, mural, desempenho, ajustes };
  let simTimer = null;
  function route() {
    clearInterval(simTimer);
    const v = (location.hash || "#inicio").slice(1).split("/")[0];
    const fn = views[v] || inicio;
    document.querySelectorAll("nav a").forEach(a => a.setAttribute("aria-current", a.getAttribute("href") === "#" + (views[v] ? v : "inicio") ? "page" : "false"));
    $("#app").innerHTML = "";
    fn($("#app"));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  /* ---------- helpers de progresso ---------- */
  function topicStats(d) { const done = d.topicos.filter((t, i) => S.topicos[S.cargo + ":" + d.id + ":" + i]).length; return { done, total: d.topicos.length }; }
  function qStats(filterFn) {
    let ok = 0, n = 0;
    for (const q of myQ()) { if (filterFn && !filterFn(q)) continue; const r = S.resp[q.id]; if (r) { n++; if (r.last === q.a) ok++; } }
    return { ok, n };
  }
  function dueCards() { const t = today(); return C.flashcards.filter(f => discIds().has(f.disc) && (!S.fc[f.id] || S.fc[f.id].due <= t)); }

  /* ---------- Início ---------- */
  function inicio(el) {
    let big, title, desc;
    if (S.prova) {
      const days = Math.ceil((new Date(S.prova + "T08:00:00") - new Date()) / 864e5);
      big = Math.max(0, days); title = "dias até a prova"; desc = "Prova em " + fmtDate(S.prova) + ".";
    } else {
      big = "🌷"; title = "Edital previsto para dezembro"; desc = C.concurso.status;
    }
    let tt = 0, td = 0; discs().forEach(d => { const s = topicStats(d); tt += s.total; td += s.done; });
    const qs = qStats(); const due = dueCards().length;
    const hoje = C.cronograma.find(c => c.data === today());
    el.innerHTML = `
      <section class="stack">
        ${!S.nome ? `<div class="panel row" style="justify-content:space-between"><span>Oi! Coloca seu nome e o cargo em <b>Ajustes</b> para deixar a plataforma com a sua cara.</span><a class="btn soft" href="#ajustes">Abrir ajustes</a></div>` : ""}
        <div class="panel hero"><div class="count">${big}</div><div class="stack" style="gap:6px"><h1>${esc(title)}</h1><div class="muted small">${esc(desc)}</div></div></div>
        <div class="panel stack"><h3>Hoje</h3>
          <div>${hoje ? "<ul style='margin:0;padding-left:20px'>" + hoje.tarefas.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>" : "<span class='muted'>O cronograma personalizado entra assim que o material do Estratégia for organizado. Enquanto isso, marque no <b>Edital</b> o que você já estudou.</span>"}</div>
          <div class="row"><a class="btn primary" href="#questoes">Treinar questões</a><a class="btn" href="#resumos">Ler resumos</a><a class="btn" href="#flashcards">Flashcards${due ? " (" + due + ")" : ""}</a><a class="btn" href="#simulado">Simulado</a></div>
        </div>
        <div class="grid3">
          <div class="stat"><div class="v">${pct(td, tt)}%</div><div class="l">do edital estudado (${td}/${tt} tópicos)</div></div>
          <div class="stat"><div class="v">${qs.n}</div><div class="l">questões respondidas</div></div>
          <div class="stat"><div class="v">${qs.n ? pct(qs.ok, qs.n) + "%" : "–"}</div><div class="l">de acertos</div></div>
        </div>
        ${C.cronograma.length ? `<div class="panel stack"><h3>Cronograma</h3><table class="sched">${C.cronograma.map(c => `<tr class="${c.data === today() ? "now" : ""}"><td class="num">${fmtDate(c.data)}</td><td>${c.tarefas.map(esc).join(" · ")}</td></tr>`).join("")}</table></div>` : ""}
        <div class="note">Seu progresso fica salvo neste navegador. Para não perder, faça um backup de vez em quando em <a href="#ajustes">Ajustes</a>.</div>
      </section>`;
  }

  /* ---------- Edital verticalizado ---------- */
  function edital(el) {
    const blocos = ["Básicos", "Específicos"];
    el.innerHTML = `<section class="stack">
      <div class="panel stack"><h2>${esc(cargo().nome)} · ${esc(C.concurso.banca)}</h2>
        <div class="small">${cargo().vagas} vagas · ${esc(cargo().remuneracao)}</div>
        <div class="call hot"><span class="ic">Atenção</span><span>${esc(C.concurso.status)}</span></div>
        <div class="note">${esc(C.concurso.criterio2022)}</div></div>
      ${blocos.map(b => `<h3>Conhecimentos ${b}</h3>` + discs().filter(d => d.bloco === b).map(d => {
        const s = topicStats(d);
        return `<details class="sec"><summary><span>${esc(d.nome)}</span><span class="tag ${s.done === s.total ? "rose" : ""}">${s.done}/${s.total}</span></summary><div class="in">${d.topicos.map((t, i) => {
          const k = S.cargo + ":" + d.id + ":" + i;
          return `<label class="topic"><input type="checkbox" data-k="${esc(k)}" ${S.topicos[k] ? "checked" : ""}><span>${esc(t)}</span></label>`;
        }).join("")}</div></details>`;
      }).join("")).join("")}
    </section>`;
    el.querySelectorAll("input[data-k]").forEach(i => i.onchange = () => { if (i.checked) S.topicos[i.dataset.k] = today(); else delete S.topicos[i.dataset.k]; save(); const det = i.closest("details"); const d = discs().find(x => x.id === i.dataset.k.split(":")[1]); if (d) { const s = topicStats(d); det.querySelector(".tag").textContent = s.done + "/" + s.total; } });
  }

  /* ---------- Resumos ---------- */
  let resDisc = "";
  function resumos(el) {
    const [, linkR, linkS] = (location.hash || "").slice(1).split("/");
    if (linkR) { const lr = C.resumos.find(x => x.id === linkR); if (lr) resDisc = lr.disc; }
    const list = C.resumos.filter(r => discIds().has(r.disc) && (!resDisc || r.disc === resDisc));
    el.innerHTML = `<section class="stack">
      <div class="row"><select id="rd"><option value="">Todas as matérias</option>${discs().map(d => `<option value="${d.id}" ${d.id === resDisc ? "selected" : ""}>${esc(d.nome)}</option>`).join("")}</select></div>
      ${list.length ? list.map(r => `<details class="sec" ${r.id === linkR ? "open" : ""} id="res-${esc(r.id)}"><summary><span>${S.resumos[r.id] ? "✅ " : ""}${esc(r.titulo)}<br><span class="note">${esc(discName(r.disc))}${r.fonte ? " · " + esc(r.fonte) : ""}</span></span></summary>
        <div class="in res">${r.secoes.map((s, si) => `<h4 id="res-${esc(r.id)}-${si}" class="${r.id === linkR && String(si) === linkS ? "alvo" : ""}">${esc(s.h)}</h4>${s.html}`).join("")}
        <div class="row"><button class="btn ${S.resumos[r.id] ? "" : "primary"}" data-r="${esc(r.id)}">${S.resumos[r.id] ? "Desmarcar" : "Marcar como estudado"}</button></div></div></details>`).join("")
        : `<div class="panel empty"><div class="e">📚</div>Os resumos desta matéria entram assim que os PDFs do Estratégia forem organizados.</div>`}
    </section>`;
    $("#rd", el).onchange = e => { resDisc = e.target.value; location.hash = "#resumos"; route(); };
    if (linkR) { const t = document.getElementById("res-" + linkR + "-" + (linkS || 0)) || document.getElementById("res-" + linkR); if (t) setTimeout(() => t.scrollIntoView({ behavior: "smooth", block: "start" }), 60); }
    el.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { const id = b.dataset.r; if (S.resumos[id]) delete S.resumos[id]; else S.resumos[id] = today(); save(); route(); });
  }



  /* ---------- Trilha (ordem das aulas) ---------- */
  function aulaOf(q) { const m = /^([A-Z]+)(\d+)-/.exec(q.id || ""); return m ? +m[2] : null; }
  function aulaStats(disc) {
    const map = {};
    myQ().filter(q => q.disc === disc && aulaOf(q) != null).forEach(q => {
      const n = aulaOf(q); const a = map[n] || (map[n] = { n, tot: 0, resp: 0, ok: 0 });
      a.tot++; const r = S.resp[q.id]; if (r) { a.resp++; if (r.last === q.a) a.ok++; }
    });
    return Object.values(map).sort((x, y) => x.n - y.n).map(a => ({ ...a, pct: a.resp ? Math.round(100 * a.ok / a.resp) : 0, feita: a.resp >= Math.ceil(a.tot * 0.6) && (a.ok / Math.max(1, a.resp)) >= 0.7 }));
  }
  function aulaAtual(disc) {
    S.trilha = S.trilha || {};
    const st = aulaStats(disc); if (!st.length) return null;
    const pulo = S.trilha[disc] || -1;
    return st.find(a => !a.feita && a.n > pulo) || st[st.length - 1];
  }
  function matOf(disc, n) {
    const r = C.resumos.find(x => x.id === disc + "-A" + String(n).padStart(2, "0"));
    return r && r.fonte ? r.fonte.split(" · Aula")[0] : "";
  }
  function resumoTitulo(disc, n) {
    const pre = (myQ().find(q => q.disc === disc && aulaOf(q) === n) || {}).id;
    const m = pre && /^([A-Z]+)/.exec(pre); const r = m && C.resumos.find(x => x.id === m[1] + "-A" + String(n).padStart(2, "0"));
    return r ? r.titulo : "Aula " + String(n).padStart(2, "0");
  }

  /* ---------- Referência de teoria para cada questão ---------- */
  function refFor(q) {
    let rid = q.res;
    if (!rid) { const m = /^([A-Z]+)(\d+)-/.exec(q.id || ""); if (m) rid = m[1] + "-A" + m[2]; }
    let r = C.resumos.find(x => x.id === rid);
    if (!r && rid) { const m2 = /^(.*-A)(\d+)$/.exec(rid); if (m2) { const cand = C.resumos.filter(x => x.id.startsWith(m2[1]) && +x.id.slice(m2[1].length) <= +m2[2]).sort((a, b) => b.id.localeCompare(a.id)); r = cand[0]; } }
    if (!r) return null;
    const norm = t => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const words = norm(q.tema).split(/[^a-z0-9]+/).filter(w => w.length > 3);
    let best = 0, score = -1;
    r.secoes.forEach((sc, i) => {
      const h = norm(sc.h), b = norm(sc.html);
      let v = 0; words.forEach(w => { if (h.includes(w)) v += 5; if (b.includes(w)) v += 1; });
      if (v > score) { score = v; best = i; }
    });
    return { r, i: best, sec: r.secoes[best] };
  }
  function refHTML(q) {
    const f = refFor(q);
    if (!f) return "";
    const n = aulaOf(q); let pre = "";
    if (n != null) { const ant = aulaStats(q.disc).find(a => a.n < n && matOf(q.disc, a.n) === matOf(q.disc, n) && a.resp === 0); if (ant) pre = `<br><span class="note">⚠️ Base recomendada antes: <a href="#resumos/${esc(f.r.id.replace(/\d+$/, String(ant.n).padStart(2, "0")))}">${esc(resumoTitulo(q.disc, ant.n))}</a> (ainda não praticada).</span>`; }
    return `<div class="ref"><span class="ic">📖</span><span><b>Onde estudar:</b> <a href="#resumos/${esc(f.r.id)}/${f.i}">${esc(f.r.titulo)} › ${esc(f.sec.h)}</a>${f.r.fonte ? `<br><span class="note">Aprofundar no PDF: ${esc(f.r.fonte)}</span>` : ""}${pre}</span></div>`;
  }

  /* ---------- Questões ---------- */
  const F = { disc: "", tema: "", novas: false, modo: "trilha" };
  let qIdx = 0;
  function qPool() {
    let base = myQ().filter(q => (!F.disc || q.disc === F.disc) && (!F.tema || q.tema === F.tema) && (!F.novas || !S.resp[q.id]));
    if (F.modo === "trilha" && !F.tema) {
      const atual = {}; discs().forEach(d => { const a = aulaAtual(d.id); if (a) atual[d.id] = a.n; });
      base = base.filter(q => aulaOf(q) == null || aulaOf(q) === atual[q.disc]);
      base.sort((x, y) => (S.resp[x.id] ? 1 : 0) - (S.resp[y.id] ? 1 : 0));
    }
    return base;
  }
  function record(q, i) {
    const r = S.resp[q.id] || { n: 0, ok: 0 };
    r.n++; if (i === q.a) r.ok++; r.last = i; r.at = today(); S.resp[q.id] = r; save();
  }
  function questionHTML(q, chosen, showRes) {
    return `<div class="row"><span class="tag rose">${esc(discName(q.disc))}</span>${q.tema ? `<span class="tag">${esc(q.tema)}</span>` : ""}<span class="tag">${esc(q.src || "")}</span></div>
      <div class="stem">${esc(q.s)}</div>
      <ul class="alts">${q.o.map((o, i) => {
        let cls = "";
        if (showRes) { if (i === q.a) cls = "right"; else if (i === chosen) cls = "wrong"; } else if (i === chosen) cls = "sel";
        return `<li><button class="alt ${cls}" data-i="${i}" ${showRes ? "disabled" : ""}><span class="k">${L[i]}</span><span>${esc(o)}</span></button></li>`;
      }).join("")}</ul>`;
  }
  function trilhaBanner() {
    if (F.modo !== "trilha" || F.tema) return "";
    const ds = discs().filter(d => (!F.disc || d.id === F.disc) && aulaAtual(d.id));
    if (!ds.length) return "";
    return `<div class="panel trilha stack"><div><b>🧭 Trilha</b> <span class="note">Cada matéria segue a ordem das aulas. A próxima aula é liberada quando você responde 60% das questões da atual com 70% de acerto.</span></div>
      ${ds.map(d => { const a = aulaAtual(d.id); const st = aulaStats(d.id); const i = st.findIndex(x => x.n === a.n); const prox = st[i + 1];
        return `<div class="row trow"><span class="tag rose">${esc(d.nome)}</span><span>${esc(resumoTitulo(d.id, a.n))}</span><span class="note">${a.resp}/${a.tot} respondidas · ${a.pct}% de acerto · aula ${i + 1} de ${st.length}</span>
        ${prox ? `<button class="btn" data-pula="${d.id}" data-n="${a.n}">Pular para a próxima</button>` : ""}${S.trilha && S.trilha[d.id] != null ? `<button class="btn" data-volta="${d.id}">Voltar ao início</button>` : ""}</div>`; }).join("")}</div>`;
  }
  function questoes(el) {
    const temas = [...new Set(myQ().filter(q => !F.disc || q.disc === F.disc).map(q => q.tema).filter(Boolean))].sort();
    const pool = qPool();
    if (qIdx >= pool.length) qIdx = 0;
    el.innerHTML = `<section class="stack">
      <div class="row">
        <select id="fd"><option value="">Todas as matérias</option>${discs().map(d => `<option value="${d.id}" ${d.id === F.disc ? "selected" : ""}>${esc(d.nome)}</option>`).join("")}</select>
        <select id="ft"><option value="">Todos os temas</option>${temas.map(t => `<option ${t === F.tema ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>
        <label class="chk"><input type="checkbox" id="fn" ${F.novas ? "checked" : ""}> Só as que nunca respondi</label>
        <select id="fm"><option value="trilha" ${F.modo === "trilha" ? "selected" : ""}>Modo trilha (na ordem das aulas)</option><option value="livre" ${F.modo === "livre" ? "selected" : ""}>Modo livre (tudo misturado)</option></select>
      </div>${trilhaBanner()}<div id="qb"></div></section>`;
    $("#fd", el).onchange = e => { F.disc = e.target.value; F.tema = ""; qIdx = 0; route(); };
    $("#ft", el).onchange = e => { F.tema = e.target.value; qIdx = 0; route(); };
    $("#fn", el).onchange = e => { F.novas = e.target.checked; qIdx = 0; route(); };
    $("#fm", el).onchange = e => { F.modo = e.target.value; qIdx = 0; route(); };
    el.querySelectorAll("[data-pula]").forEach(b => b.onclick = () => { S.trilha = S.trilha || {}; S.trilha[b.dataset.pula] = +b.dataset.n; save(); qIdx = 0; route(); });
    el.querySelectorAll("[data-volta]").forEach(b => b.onclick = () => { S.trilha = S.trilha || {}; delete S.trilha[b.dataset.volta]; save(); qIdx = 0; route(); });
    const box = $("#qb", el);
    if (!pool.length) { box.innerHTML = `<div class="panel empty"><div class="e">✨</div>Nenhuma questão com esse filtro ainda. As questões chegam junto com os resumos.</div>`; return; }
    const q = pool[qIdx];
    const draw = (chosen, done) => {
      box.innerHTML = `<div class="panel stack"><div class="note">Questão ${qIdx + 1} de ${pool.length}</div>${questionHTML(q, chosen, done)}
        ${done ? `<div class="fb ${chosen === q.a ? "ok" : "bad"}">${chosen === q.a ? "Acertou! 💖" : "Quase! A correta é a " + L[q.a] + "."}</div>${q.exp ? `<div class="exp">${esc(q.exp)}</div>` : ""}${chosen !== q.a ? refHTML(q) : ""}
          <div class="row"><button class="btn primary" id="nx">Próxima</button><button class="btn soft" id="pi">Guardar regra num post-it</button></div>`
        : `<div class="row"><button class="btn primary" id="ok" ${chosen == null ? "disabled" : ""}>Responder</button>${pool.length > 1 ? `<button class="btn" id="sk">Pular</button>` : ""}</div>`}</div>`;
      box.querySelectorAll(".alt:not(:disabled)").forEach(b => b.onclick = () => draw(+b.dataset.i, false));
      if (!done) {
        const ok = $("#ok", box); if (ok) ok.onclick = () => { record(q, chosen); draw(chosen, true); };
        const sk = $("#sk", box); if (sk) sk.onclick = () => { qIdx = (qIdx + 1) % pool.length; route(); };
      } else {
        $("#nx", box).onclick = () => { if (!F.novas) qIdx = (qIdx + 1) % pool.length; route(); };
        $("#pi", box).onclick = () => addPostit(q);
      }
    };
    draw(null, false);
  }
  function addPostit(q) {
    const t = prompt("Escreva a regra que você quer lembrar:", q.exp || "");
    if (t && t.trim()) { S.postits.push({ t: t.trim(), src: discName(q.disc) + (q.tema ? " · " + q.tema : "") + (refFor(q) ? " · " + refFor(q).r.titulo.split(" · ")[0] : ""), at: today() }); save(); }
  }

  /* ---------- Simulados (salva a cada resposta) ---------- */
  function simulado(el) {
    const sim = S.simAtual;
    if (sim && !sim.fim) return simRun(el, sim);
    const total = myQ().length;
    el.innerHTML = `<section class="stack">
      <div class="panel stack"><h2>Montar simulado</h2>
        <div class="row"><label class="small">Matéria <select id="sd"><option value="">Misturado (todas)</option>${discs().map(d => `<option value="${d.id}">${esc(d.nome)}</option>`).join("")}</select></label>
        <label class="small">Questões <input type="number" id="sn" min="1" value="${Math.min(20, total) || 1}" style="width:90px"></label>
        <label class="small">Minutos <input type="number" id="sm" min="0" value="40" style="width:90px"></label></div>
        <div class="note">Sorteia entre as ${total} questões disponíveis. Cada resposta é salva na hora: se fechar a página, dá para continuar de onde parou.</div>
        <div class="row"><button class="btn primary" id="go" ${total ? "" : "disabled"}>Começar</button></div></div>
      ${S.sims.length ? `<div class="panel stack"><h3>Simulados feitos</h3><ul class="list">${S.sims.slice().reverse().map(s => `<li><span>${fmtDate(s.data)} · ${esc(s.nome)}</span><span class="num">${s.ok}/${s.n} (${pct(s.ok, s.n)}%)</span></li>`).join("")}</ul></div>` : ""}
    </section>`;
    $("#go", el).onclick = () => {
      const d = $("#sd", el).value; let pool = myQ().filter(q => !d || q.disc === d);
      pool = pool.map(q => [Math.random(), q.id]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
      const n = Math.max(1, Math.min(+$("#sn", el).value || 1, pool.length));
      S.simAtual = { nome: d ? discName(d) : "Misturado", ids: pool.slice(0, n), ans: {}, i: 0, seg: 0, lim: (+$("#sm", el).value || 0) * 60, ini: today() };
      save(); route();
    };
  }
  function simRun(el, sim) {
    const qs = sim.ids.map(id => C.questoes.find(q => q.id === id)).filter(Boolean);
    const q = qs[sim.i];
    const fmt = s => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    el.innerHTML = `<section class="stack"><div class="panel row" style="justify-content:space-between"><b>Simulado · ${esc(sim.nome)}</b><span class="timer" id="tm"></span></div>
      <div class="panel stack"><div class="note">Questão ${sim.i + 1} de ${qs.length} · respondidas: ${Object.keys(sim.ans).length}</div>${questionHTML(q, sim.ans[q.id], false)}
      <div class="row"><button class="btn" id="pv" ${sim.i ? "" : "disabled"}>Anterior</button><button class="btn" id="nx" ${sim.i < qs.length - 1 ? "" : "disabled"}>Próxima</button><button class="btn primary" id="end">Finalizar</button><button class="btn" id="quit">Descartar</button></div></div></section>`;
    const tm = $("#tm", el);
    const tick = () => { tm.textContent = sim.lim ? "⏳ " + fmt(Math.max(0, sim.lim - sim.seg)) : "⏱ " + fmt(sim.seg); };
    tick();
    simTimer = setInterval(() => { sim.seg++; tick(); if (sim.seg % 5 === 0) save(); if (sim.lim && sim.seg >= sim.lim) { clearInterval(simTimer); alert("Tempo esgotado!"); finish(); } }, 1000);
    el.querySelectorAll(".alt").forEach(b => b.onclick = () => { sim.ans[q.id] = +b.dataset.i; save(); route(); });
    $("#pv", el).onclick = () => { sim.i--; save(); route(); };
    $("#nx", el).onclick = () => { sim.i++; save(); route(); };
    $("#quit", el).onclick = () => { if (confirm("Descartar este simulado?")) { S.simAtual = null; save(); route(); } };
    $("#end", el).onclick = () => { const falt = qs.length - Object.keys(sim.ans).length; if (!falt || confirm("Faltam " + falt + " questões. Finalizar mesmo assim?")) finish(); };
    function finish() {
      clearInterval(simTimer);
      let ok = 0; const per = {};
      qs.forEach(x => { const a = sim.ans[x.id]; per[x.disc] = per[x.disc] || { ok: 0, n: 0 }; per[x.disc].n++; if (a != null) record(x, a); if (a === x.a) { ok++; per[x.disc].ok++; } });
      S.sims.push({ data: today(), nome: sim.nome, ok, n: qs.length, seg: sim.seg, per });
      S.simAtual = null; save();
      el.innerHTML = `<section class="stack"><div class="panel stack"><h2>Resultado: ${ok}/${qs.length} (${pct(ok, qs.length)}%)</h2><div class="muted small">Tempo: ${fmt(sim.seg)}</div>
        ${Object.keys(per).map(d => `<div class="mrow"><span>${esc(discName(d))}</span><div class="meter"><i style="width:${pct(per[d].ok, per[d].n)}%"></i></div><span class="num">${per[d].ok}/${per[d].n}</span></div>`).join("")}
        <div class="row"><a class="btn primary" href="#erros">Ver caderno de erros</a><a class="btn" href="#simulado" id="again">Outro simulado</a></div></div>
        ${qs.map((x, i) => `<details class="sec"><summary><span>${sim.ans[x.id] === x.a ? "✅" : "❌"} Questão ${i + 1} · ${esc(discName(x.disc))}</span></summary><div class="in">${questionHTML(x, sim.ans[x.id], true)}${x.exp ? `<div class="exp">${esc(x.exp)}</div>` : ""}${sim.ans[x.id] !== x.a ? refHTML(x) : ""}</div></details>`).join("")}</section>`;
      $("#again", el).onclick = e => { e.preventDefault(); route(); };
    }
  }

  /* ---------- Flashcards (1, 2, 4, 7 dias) ---------- */
  function flashcards(el) {
    const due = dueCards();
    const total = C.flashcards.filter(f => discIds().has(f.disc)).length;
    if (!due.length) { el.innerHTML = `<div class="panel empty"><div class="e">🌸</div>${total ? "Nenhum cartão para hoje. Volte amanhã!" : "Os flashcards chegam junto com os resumos."}</div>`; return; }
    const f = due[0]; let open = false;
    const draw = () => {
      el.innerHTML = `<section class="stack"><div class="muted small">${due.length} cartão(ões) para hoje</div>
        <div class="panel card"><div class="note">${esc(discName(f.disc))}</div><div class="front">${esc(f.f)}</div>${open ? `<div class="back">${esc(f.b)}</div>` : ""}
        <div class="row" style="justify-content:center">${open ? `<button class="btn" id="no">Errei</button><button class="btn primary" id="yes">Acertei</button>` : `<button class="btn primary" id="show">Mostrar resposta</button>`}</div></div>
        <div class="note">Acertou: o cartão volta em 1, 2, 4 e depois 7 dias. Errou: volta hoje.</div></section>`;
      if (!open) $("#show", el).onclick = () => { open = true; draw(); };
      else {
        $("#yes", el).onclick = () => { const st = S.fc[f.id] || { lv: 0 }; const steps = [1, 2, 4, 7]; const lv = Math.min(st.lv + 1, 4); S.fc[f.id] = { lv, due: addDays(today(), steps[lv - 1]) }; save(); route(); };
        $("#no", el).onclick = () => { S.fc[f.id] = { lv: 0, due: today() }; save(); due.push(due.shift()); route(); };
      }
    };
    draw();
  }

  /* ---------- Caderno de erros ---------- */
  function erros(el) {
    const list = myQ().filter(q => S.resp[q.id] && S.resp[q.id].last !== q.a);
    if (!list.length) { el.innerHTML = `<div class="panel empty"><div class="e">🎀</div>Caderno zerado! As questões que você errar aparecem aqui até você acertar.</div>`; return; }
    const q = list[0];
    const draw = (chosen, done) => {
      el.innerHTML = `<section class="stack"><div class="muted small">${list.length} questão(ões) no caderno. Acertou aqui, ela sai.</div>
      <div class="panel stack">${questionHTML(q, chosen, done)}
      ${done ? `<div class="fb ${chosen === q.a ? "ok" : "bad"}">${chosen === q.a ? "Agora foi! Saiu do caderno." : "Ainda não. A correta é a " + L[q.a] + "."}</div>${q.exp ? `<div class="exp">${esc(q.exp)}</div>` : ""}${refHTML(q)}<div class="row"><button class="btn primary" id="nx">Continuar</button><button class="btn soft" id="pi">Guardar regra num post-it</button></div>`
      : `<div class="row"><button class="btn primary" id="ok" ${chosen == null ? "disabled" : ""}>Responder</button></div>`}</div></section>`;
      el.querySelectorAll(".alt:not(:disabled)").forEach(b => b.onclick = () => draw(+b.dataset.i, false));
      if (done) { $("#nx", el).onclick = route; $("#pi", el).onclick = () => addPostit(q); }
      else $("#ok", el).onclick = () => { record(q, chosen); draw(chosen, true); };
    };
    draw(null, false);
  }

  /* ---------- Post-its ---------- */
  function mural(el) {
    el.innerHTML = `<section class="stack"><div class="muted small">Regras que você guardou nas correções. Releia na véspera da prova.</div>
      <div class="panel row"><input type="text" id="nt" placeholder="Escreva uma regra nova..." style="flex:1;min-width:200px"><button class="btn primary" id="ad">Colar post-it</button></div>
      ${S.postits.length ? `<div class="mural">${S.postits.map((p, i) => `<div class="postit"><div class="pt">${esc(p.t)}</div><div class="src">${esc(p.src || "")} · ${fmtDate(p.at)}</div><button class="btn" data-i="${i}">Tirar</button></div>`).join("")}</div>` : `<div class="panel empty"><div class="e">📝</div>Nenhum post-it ainda.</div>`}</section>`;
    $("#ad", el).onclick = () => { const v = $("#nt", el).value.trim(); if (v) { S.postits.push({ t: v, src: "Minha anotação", at: today() }); save(); route(); } };
    el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { S.postits.splice(+b.dataset.i, 1); save(); route(); });
  }

  /* ---------- Desempenho ---------- */
  function desempenho(el) {
    const rows = discs().map(d => { const s = qStats(q => q.disc === d.id); const t = topicStats(d); return { d, s, t }; });
    const temas = {};
    myQ().forEach(q => { const r = S.resp[q.id]; if (!r) return; const k = discName(q.disc) + " · " + (q.tema || "Geral"); temas[k] = temas[k] || { ok: 0, n: 0 }; temas[k].n++; if (r.last === q.a) temas[k].ok++; });
    const weak = Object.entries(temas).filter(([, v]) => v.n >= 2).sort((a, b) => a[1].ok / a[1].n - b[1].ok / b[1].n).slice(0, 8);
    el.innerHTML = `<section class="stack">
      <div class="panel stack"><h3>Acertos por matéria</h3>${rows.map(r => `<div class="mrow"><span>${esc(r.d.nome)}</span><div class="meter"><i style="width:${pct(r.s.ok, r.s.n)}%"></i></div><span class="num">${r.s.n ? pct(r.s.ok, r.s.n) + "%" : "–"}</span></div>`).join("")}</div>
      <div class="panel stack"><h3>Edital estudado</h3>${rows.map(r => `<div class="mrow"><span>${esc(r.d.nome)}</span><div class="meter"><i style="width:${pct(r.t.done, r.t.total)}%"></i></div><span class="num">${r.t.done}/${r.t.total}</span></div>`).join("")}</div>
      <div class="panel stack"><h3>Temas para revisar</h3>${weak.length ? `<ul class="list">${weak.map(([k, v]) => `<li><span>${esc(k)}</span><span class="num">${v.ok}/${v.n}</span></li>`).join("")}</ul>` : `<span class="muted small">Aparece quando você tiver respondido pelo menos 2 questões de um tema.</span>`}</div>
      <div class="panel stack"><h3>Simulados</h3>${S.sims.length ? `<ul class="list">${S.sims.slice().reverse().map(s => `<li><span>${fmtDate(s.data)} · ${esc(s.nome)}</span><span class="num">${s.ok}/${s.n} (${pct(s.ok, s.n)}%)</span></li>`).join("")}</ul>` : `<span class="muted small">Nenhum simulado ainda.</span>`}</div>
    </section>`;
  }

  /* ---------- Ajustes e backup ---------- */
  function ajustes(el) {
    el.innerHTML = `<section class="stack">
      <div class="panel stack"><h3>Sobre você</h3>
        <label class="small">Seu nome <input type="text" id="an" value="${esc(S.nome)}" placeholder="Como quer ser chamada"></label>
        <div class="small">Cargo <div class="seg" id="ac">${Object.keys(C.cargos).map(k => `<button aria-selected="${k === S.cargo}" data-k="${k}">${esc(C.cargos[k].nome)}</button>`).join("")}</div></div>
        <label class="small">Data da prova (quando sair) <input type="date" id="ap" value="${esc(S.prova)}"></label>
        <div class="row"><button class="btn primary" id="as">Salvar</button><span class="note" id="am"></span></div></div>
      <div class="panel stack"><h3>Backup do progresso</h3>
        <div class="small">O progresso fica guardado só neste navegador. Baixe um backup de vez em quando, e use-o para levar o progresso para outro computador ou celular.</div>
        <div class="row"><button class="btn" id="ex">Baixar backup</button><label class="btn">Restaurar backup<input type="file" id="im" accept=".json" hidden></label></div></div>
      <div class="panel stack"><h3>Conteúdo</h3><div class="small">Versão do conteúdo: <span class="num">${esc(C.versao)}</span> · ${C.resumos.length} resumo(s), ${C.questoes.length} questões, ${C.flashcards.length} flashcards.</div>
        <div class="row"><button class="btn" id="rs">Apagar todo o progresso</button></div></div>
    </section>`;
    let cg = S.cargo;
    el.querySelectorAll("#ac button").forEach(b => b.onclick = () => { cg = b.dataset.k; el.querySelectorAll("#ac button").forEach(x => x.setAttribute("aria-selected", x === b)); });
    $("#as", el).onclick = () => { S.nome = $("#an", el).value.trim(); S.cargo = cg; S.prova = $("#ap", el).value; save(); applyTheme(); $("#am", el).textContent = "Salvo 💖"; };
    $("#ex", el).onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = "backup-cantinho-" + today() + ".json"; a.click(); };
    $("#im", el).onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (typeof o !== "object" || !o.resp) throw 0; S = Object.assign({}, blank, o); save(); applyTheme(); alert("Backup restaurado!"); route(); } catch (x) { alert("Esse arquivo não parece um backup da plataforma."); } }); };
    $("#rs", el).onclick = () => { if (confirm("Apagar TODO o progresso? Isso não tem volta.")) { const t = S.tema; S = Object.assign({}, blank, { tema: t }); save(); applyTheme(); route(); } };
  }

  applyTheme();
  route();
})();
