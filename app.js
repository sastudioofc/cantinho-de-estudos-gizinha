/* Meu Cantinho de Estudos · app 100% local. Todo o progresso fica no navegador (localStorage). */
(function () {
  "use strict";
  const C = window.CONTEUDO;
  /* embaralha as alternativas de forma fixa por questão (mesma ordem sempre), para o gabarito não ficar previsível */
  function embaralha(q) {
    if (q.fixa || q.priv) return; /* questões do Estratégia: o comentário do professor cita as letras, então a ordem original é mantida */
    let h = 2166136261; for (const ch of q.id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
    const idx = q.o.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    q.o = idx.map(i => q.o[i]); q.a = idx.indexOf(q.a);
  }
  C.questoes.forEach(embaralha);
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
  const save = (fromSync) => { S._at = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { alert("Não consegui salvar o progresso neste navegador."); } if (!fromSync && window.onCantinhoSave) window.onCantinhoSave(S); };
  /* ponte para a sincronização (sync.js) */
  window.CANTINHO = { get: () => S, set: (o) => { S = Object.assign({}, blank, o); localStorage.setItem(KEY, JSON.stringify(S)); applyTheme(); route(); }, blank: () => Object.assign({}, blank),
    addQuestoes: (list) => { const have = new Set(C.questoes.map(q => q.id)); let n = 0; list.forEach(q => { if (have.has(q.id)) return; embaralha(q); C.questoes.push(q); n++; }); const v = (location.hash || "").slice(1).split("/")[0]; if (n && v !== "simulado" && !document.querySelector(".alt.sel, .fbox")) route(); return n; } };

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
  const views = { inicio, ciclo, edital, resumos, questoes, simulado, flashcards, erros, mural, desempenho, ajustes };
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
          <div>${hoje ? "<ul style='margin:0;padding-left:20px'>" + hoje.tarefas.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>" : hojeCicloHTML()}</div>
          <div class="row"><a class="btn primary" href="#ciclo">Estudar o ciclo de hoje</a><a class="btn" href="#questoes">Treinar questões</a><a class="btn" href="#resumos">Ler resumos</a><a class="btn" href="#flashcards">Flashcards${due ? " (" + due + ")" : ""}</a><a class="btn" href="#simulado">Simulado</a></div>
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
      ${list.length ? list.map(r => `<details class="sec" ${r.id === linkR ? "open" : ""} id="res-${esc(r.id)}"><summary><span>${S.resumos[r.id] ? "✅ " : ""}${esc(r.titulo)}<br><span class="note">${resDisc ? "" : esc(discName(r.disc)) + " · "}${r.fonte ? "Material: " + esc(r.fonte.replace(/^Estratégia · [^·]+ · /, "")) + " do Estratégia" : ""}</span></span></summary>
        <div class="in res">${r.secoes.map((s, si) => `<h4 id="res-${esc(r.id)}-${si}" class="${r.id === linkR && String(si) === linkS ? "alvo" : ""}"><span>${esc(s.h)}</span><button class="pin" data-pin="${esc(r.id)}" data-si="${si}" title="Guardar esta parte num post-it">📌</button></h4>${s.html}`).join("")}
        ${extrasResumo(r)}
        <div class="row"><button class="btn ${S.resumos[r.id] ? "" : "primary"}" data-r="${esc(r.id)}">${S.resumos[r.id] ? "Desmarcar" : "Marcar como estudado"}</button></div></div></details>`).join("")
        : `<div class="panel empty"><div class="e">📚</div>Os resumos desta matéria entram assim que os PDFs do Estratégia forem organizados.</div>`}
    </section>`;
    $("#rd", el).onchange = e => { resDisc = e.target.value; location.hash = "#resumos"; route(); };
    if (linkR) { const t = document.getElementById("res-" + linkR + "-" + (linkS || 0)) || document.getElementById("res-" + linkR); if (t) setTimeout(() => t.scrollIntoView({ behavior: "smooth", block: "start" }), 60); }
    el.querySelectorAll("[data-pin]").forEach(b => b.onclick = e => { e.preventDefault(); const r = C.resumos.find(x => x.id === b.dataset.pin), sc = r.secoes[+b.dataset.si]; const tmp = document.createElement("div"); tmp.innerHTML = sc.html.replace(/<li>/g, "\n• ").replace(/<br\s*\/?>/g, "\n").replace(/<\/t[dh]>/g, " | ").replace(/<\/tr>/g, "\n").replace(/<\/p>/g, "\n");
      S.postits.push({ titulo: sc.h, disc: r.disc, t: tmp.textContent.trim(), link: r.id + "/" + b.dataset.si, src: discName(r.disc) + " · " + r.titulo.split(" · ")[0], at: today(), cor: S.postits.length % 4 }); save(); b.textContent = "✓"; b.disabled = true; });
    el.querySelectorAll("[data-pr]").forEach(b => b.onclick = () => { const [d, n] = b.dataset.pr.split(":"); F.disc = d; F.modo = "trilha"; const cur = aulaAtual(d); F.aula = cur && cur.n === +n ? null : +n; qIdx = 0; location.hash = "#questoes"; });
    el.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { const id = b.dataset.r; if (S.resumos[id]) delete S.resumos[id]; else S.resumos[id] = today(); save(); route(); });
  }



  function extrasResumo(r) {
    const m = /^(.*)-A(\d+)$/.exec(r.id); if (!m) return "";
    const pre = m[1] + m[2] + "-", fcs = C.flashcards.filter(f => f.id.startsWith("F" + pre)), nq = C.questoes.filter(q => q.id.startsWith(pre) || q.res === r.id).length;
    return `${fcs.length ? `<div class="revq"><h4><span>⚡ Revisão rápida</span></h4><ul>${fcs.map(f => `<li><b>${esc(f.f)}</b><br><span>${esc(f.b)}</span></li>`).join("")}</ul></div>` : ""}
      ${nq ? `<div class="row"><button class="btn soft" data-pr="${esc(r.disc)}:${+m[2]}">✍️ Praticar esta aula (${nq} questões)</button></div>` : ""}`;
  }

  /* ---------- Ciclo de estudos ----------
     Várias matérias em paralelo, em blocos de ~1h30, alternando entre elas.
     Cada bloco: teoria da aula → ~20 questões → revisão da última vez. Domingo: revisão da semana com bateria de questões. */
  const BASE6 = ["PT", "RLM", "CONST", "ADM", "TRIB", "CONT", "CONTA"];
  const ORDEM = ["DADOS", "LEGT", "ANDC", "AUD", "EST", "EN", "TRIBJ", "REF", "PREV", "CI", "ADU", "ADMG", "ADMP", "ADMF", "ADMM"];
  const PRE = { LEGT: ["TRIB"], TRIBJ: ["TRIB"], REF: ["TRIB"], ANDC: ["CONT", "CONTA"], AUD: ["CONTA", "CONT"], EST: ["RLM"] };
  const DICA = { DADOS: "Se sobrar tempo, já inclua: leva mais tempo para pegar o jeito, então não deixe para depois do edital.", REF: "Vem depois de Tributário: sem essa base, fato gerador do IBS e da CBS não faz sentido.", AUD: "Contabilidade abre caminho para Auditoria.", ANDC: "Contabilidade abre caminho para Análise das Demonstrações.", LEGT: "Tributário abre caminho para Legislação Tributária.", TRIBJ: "A jurisprudência fica mais fácil depois da base de Tributário.", EST: "Raciocínio Lógico ajuda na base de Estatística." };
  const HORAS = [[1.5, 1], [3, 2], [4, 3], [6, 4]];
  const META_Q = 20;
  function cic() {
    S.ciclos = S.ciclos || {};
    let c = S.ciclos[S.cargo];
    const ids = discs().map(d => d.id);
    if (!c) {
      const at = BASE6.filter(id => ids.includes(id));
      const fila = ORDEM.filter(id => ids.includes(id)).concat(ids.filter(id => !at.includes(id) && !ORDEM.includes(id)));
      c = S.ciclos[S.cargo] = { blocos: 3, ativas: at, fila, feitas: [], pos: 0, dia: null, ult: {} };
    }
    return c;
  }
  const preOk = (c, id) => !PRE[id] || PRE[id].every(p => !discIds().has(p) || c.feitas.includes(p));
  const preNome = id => (PRE[id] || []).filter(p => discIds().has(p)).map(discName).join(" e ");
  const isDom = () => new Date(today() + "T12:00:00").getDay() === 0;
  function qHoje(d) { const t = today(); return myQ().filter(q => q.disc === d && S.resp[q.id] && S.resp[q.id].at === t).length; }
  function metaQ(d) { return Math.min(META_Q, myQ().filter(q => q.disc === d).length); }
  function rid(d, n) { return d + "-A" + String(n).padStart(2, "0"); }
  function diaDeHoje(c) {
    const t = today();
    if (c.dia && c.dia.data === t) return c.dia;
    const carry = c.dia ? c.dia.blocos.filter(b => !b.done && c.ativas.includes(b.d)).map(b => b.d) : [];
    const list = carry.slice();
    let guard = 0;
    while (list.length < Math.min(c.blocos, c.ativas.length) && guard++ < 50) { const d = c.ativas[c.pos % c.ativas.length]; c.pos++; if (!list.includes(d)) list.push(d); }
    c.dia = { data: t, blocos: list.map(d => { const a = aulaAtual(d); return { d, aula: a ? a.n : null, t: false, q: false, r: c.ult[d] == null, done: false }; }) };
    save();
    return c.dia;
  }
  function irQuestoes(d, modo) { F.disc = d; F.modo = modo || "trilha"; F.aula = null; F.tema = ""; qIdx = 0; location.hash = "#questoes"; }
  function bateriaSemana(c) {
    const semana = new Set(); const ini = addDays(today(), -7);
    myQ().forEach(q => { const r = S.resp[q.id]; if (r && r.at >= ini) semana.add(q.disc); });
    const ds = semana.size ? [...semana] : c.ativas;
    const pool = myQ().filter(q => ds.includes(q.disc));
    const pri = q => { const r = S.resp[q.id]; return r && r.last !== q.a ? 0 : r ? 2 : 1; };
    const ids = pool.map(q => [pri(q), Math.random(), q.id]).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 30).map(x => x[2]);
    if (!ids.length) return alert("Ainda não há questões das matérias desta semana.");
    S.simAtual = { nome: "Revisão da semana", ids, ans: {}, i: 0, seg: 0, lim: 0, ini: today() };
    save(); location.hash = "#simulado";
  }
  function blocoHTML(b, i) {
    const d = b.d, nome = discName(d), st = aulaStats(d);
    const a = b.aula != null ? st.find(x => x.n === b.aula) : null;
    const tit = a ? resumoTitulo(d, a.n).replace(/^.*?Aula \d+ · /, "") : "";
    const temRes = a && C.resumos.some(r => r.id === rid(d, a.n));
    const tOk = b.t || (a && S.resumos[rid(d, a.n)]);
    const qh = qHoje(d), mq = metaQ(d), qOk = b.q || (mq > 0 && qh >= mq) || mq === 0;
    const u = cic().ult[d];
    const done = tOk && qOk && b.r;
    return `<div class="panel bloco ${done ? "feito" : ""}">
      <div class="bh"><span class="tag rose">Bloco ${i + 1} · ~1h30</span><b>${esc(nome)}</b>${done ? `<span class="pill ok">✓ feito</span>` : ""}</div>
      ${a ? `<div class="note">Aula ${st.findIndex(x => x.n === a.n) + 1} de ${st.length}: ${esc(tit)}</div>` : `<div class="note">Siga pelos resumos desta matéria.</div>`}
      <ol class="passos">
        <li class="${tOk ? "ok" : ""}"><label class="chk"><input type="checkbox" data-k="t" data-b="${i}" ${tOk ? "checked" : ""}> <b>Teoria da aula</b></label>${temRes ? `<a class="btn sm soft" href="#resumos/${esc(rid(d, a.n))}">📖 Abrir resumo</a>` : `<a class="btn sm soft" href="#resumos">📖 Resumos</a>`}</li>
        <li class="${qOk ? "ok" : ""}"><label class="chk"><input type="checkbox" data-k="q" data-b="${i}" ${qOk ? "checked" : ""}> <b>~${META_Q} questões sobre ela</b></label>${mq ? `<span class="num small">${Math.min(qh, mq)}/${mq} hoje</span><button class="btn sm primary" data-go="${esc(d)}">Resolver</button>` : `<span class="note">sem questões ainda</span>`}</li>
        <li class="${b.r ? "ok" : ""}"><label class="chk"><input type="checkbox" data-k="r" data-b="${i}" ${b.r ? "checked" : ""}> <b>Revisão da última vez</b></label>${u != null ? `${C.resumos.some(r => r.id === rid(d, u)) ? `<a class="btn sm soft" href="#resumos/${esc(rid(d, u))}">Reler aula anterior</a>` : ""}<button class="btn sm" data-err="${esc(d)}">Refazer erros</button>` : `<span class="note">primeira vez nesta matéria</span>`}</li>
      </ol></div>`;
  }
  function ciclo(el) {
    const c = cic();
    const domingo = isDom() && !(c.domNormal === today());
    const dia = domingo ? null : diaDeHoje(c);
    if (dia) dia.blocos.forEach(b => { const a = b.aula != null ? b.aula : null; if (a != null && S.resumos[rid(b.d, a)]) b.t = true; if (metaQ(b.d) && qHoje(b.d) >= metaQ(b.d)) b.q = true; if (metaQ(b.d) === 0) b.q = true; const was = b.done; b.done = !!(b.t && b.q && b.r); if (b.done && !was) { c.ult[b.d] = b.aula; save(); } });
    const fila = c.fila.filter(id => !c.ativas.includes(id) && !c.feitas.includes(id));
    const prox = fila.find(id => preOk(c, id));
    const nFeitos = dia ? dia.blocos.filter(b => b.done).length : 0;
    el.innerHTML = `<section class="stack">
      <div class="panel stack"><h2>Ciclo de estudos</h2>
        <div class="small">Em vez de terminar uma matéria inteira antes da próxima (e esquecer a primeira), você estuda várias em paralelo, em blocos de cerca de 1h30, alternando entre elas. Se faltar um dia, o ciclo continua de onde parou.</div>
        <div class="row small">Quanto tempo por dia? <div class="seg" id="hh">${HORAS.map(([h, n]) => `<button data-n="${n}" aria-selected="${c.blocos === n}">${String(h).replace(".5", "h30").replace(/^(\d+)$/, "$1h")} · ${n} matéria${n > 1 ? "s" : ""}</button>`).join("")}</div></div></div>
      ${domingo ? `<div class="panel stack bloco"><div class="bh"><span class="tag rose">Domingo</span><b>Revisão da semana com bateria de questões</b></div>
          <div class="small">Hoje não entra matéria nova. Faça uma bateria com as matérias que você estudou nos últimos 7 dias (primeiro as que você errou) e passe no caderno de erros.</div>
          <div class="row"><button class="btn primary" id="bat">Começar bateria (até 30 questões)</button><a class="btn" href="#erros">Caderno de erros</a><a class="btn" href="#flashcards">Flashcards</a><button class="btn soft" id="dn">Hoje quero seguir o ciclo normal</button></div></div>`
        : `<div class="row" style="justify-content:space-between"><h3>Hoje · ${nFeitos}/${dia.blocos.length} blocos</h3>${nFeitos === dia.blocos.length && dia.blocos.length ? `<span class="pill ok">Dia concluído 🌷</span>` : ""}</div>
          ${dia.blocos.length ? dia.blocos.map(blocoHTML).join("") : `<div class="panel empty">Coloque pelo menos uma matéria no ciclo.</div>`}
          <div class="note">Terminou a teoria? Resolva cerca de ${META_Q} questões sobre ela e revise o que estudou na última vez. São as questões que mostram o que a banca realmente cobra. Simulado completo fica para depois, quando você já tiver avançado no conteúdo.</div>`}
      <div class="panel stack"><h3>Matérias no ciclo agora</h3>
        <ul class="list">${c.ativas.map((id, k) => { const st = aulaStats(id); const f = st.filter(x => x.feita).length; const tudo = st.length && f === st.length; return `<li><span>${k + 1}. ${esc(discName(id))}${st.length ? ` <span class="note">· ${f}/${st.length} aulas${tudo ? " · trilha concluída!" : ""}</span>` : ""}</span><span class="row" style="gap:6px"><button class="btn sm ${tudo ? "primary" : ""}" data-fim="${id}">Terminei ✓</button><button class="btn sm" data-out="${id}" title="Tirar do ciclo">Tirar</button></span></li>`; }).join("")}</ul>
        <div class="note">Terminou uma matéria? Entra outra: você não precisa fechar todas para avançar.${prox ? ` A próxima da fila é <b>${esc(discName(prox))}</b>.` : ""}</div></div>
      ${fila.length ? `<div class="panel stack"><h3>Próximas da fila</h3><ul class="list">${fila.map(id => { const ok = preOk(c, id); return `<li><span>${ok ? "" : "🔒 "}${esc(discName(id))}${DICA[id] ? `<br><span class="note">${esc(DICA[id])}</span>` : ""}${!ok ? `<br><span class="note">Libera quando você terminar ${esc(preNome(id))}.</span>` : ""}</span>${ok ? `<button class="btn sm soft" data-in="${id}">Pôr no ciclo</button>` : ""}</li>`; }).join("")}</ul></div>` : ""}
      ${c.feitas.length ? `<div class="panel stack"><h3>Já terminadas</h3><div class="row">${c.feitas.map(id => `<span class="tag">✓ ${esc(discName(id))} <button class="lnk" data-back="${id}" title="Voltar ao ciclo">↺</button></span>`).join("")}</div><div class="note">Continue revisando essas matérias nos domingos e no caderno de erros.</div></div>` : ""}
    </section>`;
    el.querySelectorAll("#hh button").forEach(b => b.onclick = () => { c.blocos = +b.dataset.n; if (c.dia && c.dia.data === today()) { const feitos = c.dia.blocos.filter(x => x.done || x.t || x.q); c.dia.blocos = c.dia.blocos.slice(0, Math.max(c.blocos, feitos.length)); let g = 0; while (c.dia.blocos.length < Math.min(c.blocos, c.ativas.length) && g++ < 50) { const d = c.ativas[c.pos % c.ativas.length]; c.pos++; if (!c.dia.blocos.some(x => x.d === d)) { const a = aulaAtual(d); c.dia.blocos.push({ d, aula: a ? a.n : null, t: false, q: false, r: c.ult[d] == null, done: false }); } } } save(); route(); });
    el.querySelectorAll("[data-k]").forEach(x => x.onchange = () => { const b = dia.blocos[+x.dataset.b]; b[x.dataset.k] = x.checked; if (x.dataset.k === "t" && b.aula != null && C.resumos.some(r => r.id === rid(b.d, b.aula))) { if (x.checked) S.resumos[rid(b.d, b.aula)] = today(); else delete S.resumos[rid(b.d, b.aula)]; } save(); route(); });
    el.querySelectorAll("[data-go]").forEach(x => x.onclick = () => irQuestoes(x.dataset.go, "trilha"));
    el.querySelectorAll("[data-err]").forEach(x => x.onclick = () => irQuestoes(x.dataset.err, "erros"));
    el.querySelectorAll("[data-fim]").forEach(x => x.onclick = () => { const id = x.dataset.fim; if (!confirm("Marcar " + discName(id) + " como terminada? Ela sai do ciclo e entra a próxima da fila.")) return; c.ativas = c.ativas.filter(y => y !== id); c.feitas.push(id); const nx = c.fila.find(y => !c.ativas.includes(y) && !c.feitas.includes(y) && preOk(c, y)); if (nx) c.ativas.push(nx); save(); route(); });
    el.querySelectorAll("[data-out]").forEach(x => x.onclick = () => { const id = x.dataset.out; c.ativas = c.ativas.filter(y => y !== id); if (!c.fila.includes(id)) c.fila.unshift(id); save(); route(); });
    el.querySelectorAll("[data-in]").forEach(x => x.onclick = () => { c.ativas.push(x.dataset.in); save(); route(); });
    el.querySelectorAll("[data-back]").forEach(x => x.onclick = () => { const id = x.dataset.back; c.feitas = c.feitas.filter(y => y !== id); c.ativas.push(id); save(); route(); });
    const bat = $("#bat", el); if (bat) bat.onclick = () => bateriaSemana(c);
    const dn = $("#dn", el); if (dn) dn.onclick = () => { c.domNormal = today(); save(); route(); };
  }
  function hojeCicloHTML() {
    const c = cic();
    if (isDom() && c.domNormal !== today()) return `<div class="small">Domingo é dia de <b>revisão da semana com bateria de questões</b>.</div><div class="row"><a class="btn primary" href="#ciclo">Abrir o ciclo</a></div>`;
    const dia = diaDeHoje(c);
    return `<ul class="hoje">${dia.blocos.map(b => `<li>${b.done ? "✅" : "⬜"} <b>${esc(discName(b.d))}</b> <span class="note">teoria → ~${META_Q} questões → revisão</span></li>`).join("")}</ul>`;
  }

  /* ---------- Trilha (ordem das aulas) ---------- */
  function aulaOf(q) { const m = /^([A-Z]+)(\d+)-/.exec(q.id || ""); return m ? +m[2] : null; }
  function aulaStats(disc) {
    const map = {};
    myQ().filter(q => q.disc === disc && aulaOf(q) != null).forEach(q => {
      const n = aulaOf(q); const a = map[n] || (map[n] = { n, tot: 0, resp: 0, ok: 0 });
      a.tot++; const r = S.resp[q.id]; if (r) { a.resp++; if (r.last === q.a) a.ok++; }
    });
    return Object.values(map).sort((x, y) => x.n - y.n).map(a => ({ ...a, pct: a.resp ? Math.round(100 * a.ok / a.resp) : 0, feita: a.resp >= Math.min(15, Math.ceil(a.tot * 0.6)) && (a.ok / Math.max(1, a.resp)) >= 0.7 }));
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
    if (n != null && ["PT", "RLM", "EST", "CONT", "ANDC", "CONST", "ADM"].includes(q.disc)) { const ant = aulaStats(q.disc).find(a => a.n === n - 1 && matOf(q.disc, a.n) === matOf(q.disc, n) && a.resp === 0); if (ant) pre = `<br><span class="note">⚠️ Base recomendada antes: <a href="#resumos/${esc(f.r.id.replace(/\d+$/, String(ant.n).padStart(2, "0")))}">${esc(resumoTitulo(q.disc, ant.n))}</a> (ainda não praticada).</span>`; }
    return `<div class="ref"><span class="ic">📖</span><span><b>Onde estudar:</b> <a href="#resumos/${esc(f.r.id)}/${f.i}">${esc(f.r.titulo)} › ${esc(f.sec.h)}</a>${f.r.fonte ? `<br><span class="note">Aprofundar no PDF: ${esc(f.r.fonte)}</span>` : ""}${pre}</span></div>`;
  }

  /* ---------- Questões ---------- */
  const F = { disc: "", tema: "", novas: false, modo: "trilha", aula: null, origem: "" };
  let qIdx = 0, sess = { n: 0, ok: 0 };
  function qPool() {
    let base = myQ().filter(q => (!F.disc || q.disc === F.disc));
    if (F.modo === "erros") return base.filter(q => S.resp[q.id] && S.resp[q.id].last !== q.a);
    if (F.modo === "trilha") {
      if (!F.disc) return [];
      const a = F.aula != null ? { n: F.aula } : aulaAtual(F.disc);
      base = base.filter(q => aulaOf(q) === (a && a.n));
      return base.sort((x, y) => (S.resp[x.id] ? 1 : 0) - (S.resp[y.id] ? 1 : 0));
    }
    const orig = q => !F.origem || (F.origem === "ined" ? !q.priv : F.origem === "fgv" ? q.fgv : q.priv);
    return base.filter(q => (!F.tema || q.tema === F.tema) && (!F.novas || !S.resp[q.id]) && orig(q));
  }
  function record(q, i) {
    const r = S.resp[q.id] || { n: 0, ok: 0 };
    r.n++; if (i === q.a) r.ok++; r.last = i; r.at = today(); S.resp[q.id] = r; save();
  }
  function questionHTML(q, chosen, showRes) {
    const n = aulaOf(q);
    return `<div class="qmeta">${!F.disc || location.hash.indexOf("#erros") === 0 ? `<span class="tag rose">${esc(discName(q.disc))}</span>` : ""}<span class="note">${n != null ? "Aula " + String(n).padStart(2, "0") + " · " : ""}${esc(q.tema || "")}</span>${q.priv ? `<span class="tag ${q.fgv ? "rose" : ""}">${esc(q.src.split(" · ")[0])}</span>` : ""}</div>
      <div class="stem">${esc(q.s)}</div>
      <ul class="alts">${q.o.map((o, i) => {
        let cls = "";
        if (showRes) { if (i === q.a) cls = "right"; else if (i === chosen) cls = "wrong"; } else if (i === chosen) cls = "sel";
        return `<li><button class="alt ${cls}" data-i="${i}" ${showRes ? "disabled" : ""}><span class="k">${L[i]}</span><span>${esc(o)}</span></button></li>`;
      }).join("")}</ul>`;
  }
  const normW = t => (t || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").split(/[^a-z0-9%]+/).filter(w => w.length > 3);
  const STOP = new Set("sobre entre pela pelo como para mais menos quando onde qual quais seja sera esta este essa esse isso pode deve devem todos todas cada alternativa correta afirmar assinale segundo acordo caso".split(" "));
  function teoriaPara(q) {
    const f = refFor(q); if (!f) return [];
    const alvo = new Set(normW(q.s + " " + q.o[q.a] + " " + (q.tema || "")).filter(w => !STOP.has(w)));
    const itens = [];
    f.r.secoes.forEach((sc, si) => {
      const tmp = document.createElement("div"); tmp.innerHTML = sc.html;
      tmp.querySelectorAll(".call .ic").forEach(x => x.remove());
      tmp.querySelectorAll("li, p, tr, .call").forEach(n => { if (n.querySelector("li, p, tr")) return; const t = n.tagName === "TR" ? [...n.children].map(c => c.textContent.trim()).join(" — ") : n.textContent.trim(); if (t.length > 25) itens.push({ t, si, h: sc.h }); });
    });
    itens.forEach(it => { const ws = normW(it.t); it.sc = ws.filter(w => alvo.has(w)).length + (normW(q.o[q.a]).some(w => ws.includes(w) && !STOP.has(w)) ? 1 : 0); });
    return itens.filter(it => it.sc >= 2).sort((a, b) => b.sc - a.sc || a.t.length - b.t.length).slice(0, 2).map(it => ({ ...it, rid: f.r.id }));
  }
  function feedbackHTML(q, chosen) {
    const ok = chosen === q.a;
    const curta = !q.priv && (q.exp || "").length < 220;
    const teo = curta ? teoriaPara(q) : [];
    return `<div class="fbox ${ok ? "ok" : "bad"}"><div class="fh">${ok ? "✅ Acertou!" : chosen == null ? "⚪ Não respondida. A correta é a letra " + L[q.a] + "." : "❌ Errou. A correta é a letra " + L[q.a] + "."}</div>
      ${curta ? `<div class="fexp"><b>Resposta:</b> ${L[q.a]}) ${esc(q.o[q.a])}</div>` : ""}
      ${!ok && chosen != null && curta ? `<div class="fexp muted small">Você marcou ${L[chosen]}) ${esc(q.o[chosen])}</div>` : ""}
      ${q.exp ? `<div class="fexp"><b>${q.priv ? "Comentário do professor" : "Por quê"}:</b> ${esc(q.exp)}</div>` : ""}
      ${teo.length ? `<div class="fteo"><b>📚 O que diz a teoria</b>${teo.map(t => `<p>${esc(t.t)} <a href="#resumos/${esc(t.rid)}/${t.si}" class="small">(${esc(t.h)})</a></p>`).join("")}</div>` : ""}
      ${!ok ? refHTML(q) : ""}</div>`;
  }
  function discPicker() {
    return `<div class="dgrid">${discs().map(d => {
      const st = aulaStats(d.id); if (!st.length) return "";
      const a = aulaAtual(d.id); const i = st.findIndex(x => x.n === a.n); const feitas = st.filter(x => x.feita).length;
      return `<button class="dcard" data-d="${d.id}"><b>${esc(d.nome)}</b><span class="note">Aula ${i + 1} de ${st.length}</span><div class="meter"><i style="width:${pct(feitas, st.length)}%"></i></div></button>`;
    }).join("")}</div>`;
  }
  function trilhaCard() {
    const st = aulaStats(F.disc); if (!st.length) return "";
    const a = F.aula != null ? st.find(x => x.n === F.aula) : aulaAtual(F.disc);
    const i = st.findIndex(x => x.n === a.n), need = Math.min(15, Math.ceil(a.tot * 0.6));
    const rid = F.disc + "-A" + String(a.n).padStart(2, "0");
    const msg = a.feita ? "Aula concluída! A próxima já está liberada." : a.resp < need ? `Responda mais ${need - a.resp} questão(ões) para liberar a próxima aula.` : "Para liberar a próxima, chegue a 70% de acerto (refaça as que errou).";
    return `<div class="panel tcard">
      <div class="tc-top"><span class="tag rose">Aula ${i + 1} de ${st.length}</span><select id="fa" aria-label="Escolher aula">${st.map((x, j) => `<option value="${x.n}" ${x.n === a.n ? "selected" : ""}>${x.feita ? "✓ " : ""}${j + 1}. ${esc(resumoTitulo(F.disc, x.n).replace(/^.*?Aula \d+ · /, ""))}</option>`).join("")}</select></div>
      <h3>${esc(resumoTitulo(F.disc, a.n).replace(/^.*?Aula \d+ · /, ""))}</h3>
      <div class="tc-stats"><div><b class="num">${a.resp}/${a.tot}</b><span class="note">respondidas</span></div><div><b class="num">${a.resp ? a.pct + "%" : "–"}</b><span class="note">de acerto</span></div><div><b class="num">${pct(st.filter(x => x.feita).length, st.length)}%</b><span class="note">da matéria</span></div></div>
      <div class="meter"><i style="width:${pct(Math.min(a.resp, need), need)}%"></i></div>
      <div class="note">${msg}</div>
      <div class="row"><a class="btn soft sm" href="#resumos/${esc(rid)}">📖 Ler o resumo da aula</a></div></div>`;
  }
  function questoes(el) {
    const temas = [...new Set(myQ().filter(q => !F.disc || q.disc === F.disc).map(q => q.tema).filter(Boolean))].sort();
    const nErros = myQ().filter(q => (!F.disc || q.disc === F.disc) && S.resp[q.id] && S.resp[q.id].last !== q.a).length;
    const pool = qPool();
    if (qIdx >= pool.length) qIdx = 0;
    el.innerHTML = `<section class="stack">
      <div class="panel qbar stack">
        <label class="lbl">Matéria<select id="fd"><option value="">${F.modo === "trilha" ? "Escolha uma matéria…" : "Todas as matérias"}</option>${discs().map(d => `<option value="${d.id}" ${d.id === F.disc ? "selected" : ""}>${esc(d.nome)}</option>`).join("")}</select></label>
        <div class="seg tabs" id="fm">
          <button data-m="trilha" aria-selected="${F.modo === "trilha"}">🧭 Trilha</button>
          <button data-m="livre" aria-selected="${F.modo === "livre"}">🔀 Treino livre</button>
          <button data-m="erros" aria-selected="${F.modo === "erros"}">🔁 Refazer erros${nErros ? ` <span class="badge">${nErros}</span>` : ""}</button>
        </div>
        <div class="note">${F.modo === "trilha" ? "Segue a ordem das aulas, uma de cada vez. A próxima libera com 60% das questões respondidas (no máximo 15) e 70% de acerto." : F.modo === "livre" ? "Questões misturadas, com filtro por tema." : "Só as questões que você errou. Acertou, ela sai da lista."}</div>
        ${F.modo === "livre" ? `<div class="row"><select id="ft" style="flex:1;min-width:180px"><option value="">Todos os temas</option>${temas.map(t => `<option ${t === F.tema ? "selected" : ""}>${esc(t)}</option>`).join("")}</select><label class="chk"><input type="checkbox" id="fn" ${F.novas ? "checked" : ""}> Só as que nunca respondi</label></div>
        ${C.questoes.some(q => q.priv) ? `<select id="fo"><option value="">Todas as origens</option><option value="ined" ${F.origem === "ined" ? "selected" : ""}>Inéditas da plataforma</option><option value="fgv" ${F.origem === "fgv" ? "selected" : ""}>Provas anteriores da FGV</option><option value="priv" ${F.origem === "priv" ? "selected" : ""}>Provas e exercícios do Estratégia (todas as bancas)</option></select>` : ""}` : ""}
      </div>
      ${F.modo === "trilha" && !F.disc ? `<h3>Por qual matéria você quer começar?</h3>${discPicker()}` : F.modo === "trilha" ? trilhaCard() : ""}
      <div id="qb"></div></section>`;
    $("#fd", el).onchange = e => { F.disc = e.target.value; F.tema = ""; F.aula = null; qIdx = 0; route(); };
    el.querySelectorAll("#fm button").forEach(b => b.onclick = () => { F.modo = b.dataset.m; F.aula = null; qIdx = 0; route(); });
    el.querySelectorAll(".dcard").forEach(b => b.onclick = () => { F.disc = b.dataset.d; F.aula = null; qIdx = 0; route(); });
    const fa = $("#fa", el); if (fa) fa.onchange = e => { const n = +e.target.value; const cur = aulaAtual(F.disc); F.aula = cur && cur.n === n ? null : n; qIdx = 0; route(); };
    const ft = $("#ft", el); if (ft) ft.onchange = e => { F.tema = e.target.value; qIdx = 0; route(); };
    const fo = $("#fo", el); if (fo) fo.onchange = e => { F.origem = e.target.value; qIdx = 0; route(); };
    const fn = $("#fn", el); if (fn) fn.onchange = e => { F.novas = e.target.checked; qIdx = 0; route(); };
    const box = $("#qb", el);
    if (F.modo === "trilha" && !F.disc) return;
    if (!pool.length) { box.innerHTML = `<div class="panel empty"><div class="e">${F.modo === "erros" ? "🎀" : "✨"}</div>${F.modo === "erros" ? "Nenhum erro para refazer. Muito bem!" : "Nenhuma questão com esse filtro."}</div>`; return; }
    if (F.modo === "trilha") qIdx = pool.findIndex(x => !S.resp[x.id]) >= 0 ? 0 : qIdx;
    const nResp = pool.filter(x => S.resp[x.id]).length;
    const q = pool[qIdx];
    const draw = (chosen, done) => {
      box.innerHTML = `<div class="panel qcard stack">
        <div class="qhead"><span class="num">Questão ${F.modo === "trilha" ? Math.min(nResp + 1, pool.length) : qIdx + 1} de ${pool.length}</span>${sess.n ? `<span class="note">Hoje nesta tela: ${sess.ok}/${sess.n} acertos</span>` : ""}</div>
        <div class="meter thin"><i style="width:${pct(qIdx + (done ? 1 : 0), pool.length)}%"></i></div>
        ${questionHTML(q, chosen, done)}
        ${done ? feedbackHTML(q, chosen) + `<div class="row actions"><button class="btn primary" id="nx">Próxima questão →</button><button class="btn soft" id="pi">📌 Guardar num post-it</button></div>`
        : `<div class="row actions"><button class="btn primary" id="ok" ${chosen == null ? "disabled" : ""}>Responder</button>${pool.length > 1 ? `<button class="btn" id="sk">Pular</button>` : ""}</div>`}</div>`;
      box.querySelectorAll(".alt:not(:disabled)").forEach(b => b.onclick = () => draw(+b.dataset.i, false));
      if (!done) {
        const ok = $("#ok", box); if (ok) ok.onclick = () => { record(q, chosen); sess.n++; if (chosen === q.a) sess.ok++; draw(chosen, true); };
        const sk = $("#sk", box); if (sk) sk.onclick = () => { qIdx = (qIdx + 1) % pool.length; route(); };
      } else {
        $("#nx", box).onclick = () => { if (F.modo === "livre" && !F.novas) qIdx = (qIdx + 1) % pool.length; else if (F.modo === "trilha") qIdx = qIdx + 1; route(); };
        $("#pi", box).onclick = e => { addPostit(q, chosen); e.target.textContent = "📌 Guardado no mural ✓"; e.target.disabled = true; };
      }
      if (done) box.querySelector(".fbox").scrollIntoView({ behavior: "smooth", block: "nearest" });
    };
    draw(null, false);
  }
  function addPostit(q, chosen) {
    const f = refFor(q);
    S.postits.push({
      titulo: q.tema || discName(q.disc), disc: q.disc,
      t: (q.exp || "").trim(),
      q: q.s.length > 220 ? q.s.slice(0, 217) + "…" : q.s, r: L[q.a] + ") " + q.o[q.a],
      errou: chosen != null && chosen !== q.a,
      link: f ? f.r.id + "/" + f.i : "", src: discName(q.disc) + (f ? " · " + f.r.titulo.split(" · ")[0] : ""), at: today(), cor: S.postits.length % 4
    }); save();
  }
  /* ---------- Simulados (salva a cada resposta) ---------- */
  function simulado(el) {
    const sk = (location.hash || "").split("/")[1]; if (sk !== undefined && sk !== "") return simResult(el, +sk);
    const sim = S.simAtual;
    if (sim && !sim.fim) return simRun(el, sim);
    const total = myQ().length;
    el.innerHTML = `<section class="stack">
      <div class="panel stack"><h2>Montar simulado</h2>
        <div class="row"><label class="small">Matéria <select id="sd"><option value="">Misturado (todas)</option>${discs().map(d => `<option value="${d.id}">${esc(d.nome)}</option>`).join("")}</select></label>
        <label class="small">Questões <input type="number" id="sn" min="1" value="${Math.min(20, total) || 1}" style="width:90px"></label>
        <label class="small">Minutos <input type="number" id="sm" min="0" value="40" style="width:90px"></label></div>
        ${(() => { let f = 0, t = 0; discs().forEach(d => { const st = aulaStats(d.id); t += st.length; f += st.filter(x => x.feita).length; }); return t && f / t < 0.4 ? `<div class="note">💡 Dica: simulado completo fica para depois, quando você já tiver avançado no conteúdo. Por enquanto, priorize as ~20 questões por aula no <a href="#ciclo">ciclo de estudos</a>. Você já concluiu ${pct(f, t)}% das aulas.</div>` : ""; })()}
        <div class="note">Sorteia entre as ${total} questões disponíveis. Cada resposta é salva na hora: se fechar a página, dá para continuar de onde parou.</div>
        <div class="row"><button class="btn primary" id="go" ${total ? "" : "disabled"}>Começar</button></div></div>
      ${S.sims.length ? `<div class="panel stack"><h3>Simulados feitos</h3><div class="note">Toque num simulado para rever as questões, suas respostas e as explicações.</div><ul class="list">${S.sims.map((s, k) => [s, k]).reverse().map(([s, k]) => `<li><a class="simlink" href="#simulado/${k}"><span>${fmtDate(s.data)} · ${esc(s.nome)}</span><span class="num">${s.ok}/${s.n} (${pct(s.ok, s.n)}%) ›</span></a></li>`).join("")}</ul></div>` : ""}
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
      S.sims.push({ data: today(), nome: sim.nome, ok, n: qs.length, seg: sim.seg, per, ids: sim.ids, ans: sim.ans });
      S.simAtual = null; save();
      location.hash = "#simulado/" + (S.sims.length - 1);
    }
  }
  function simResult(el, k) {
    const s = S.sims[k]; if (!s) { location.hash = "#simulado"; return; }
    const fmt = x => String(Math.floor((x || 0) / 60)).padStart(2, "0") + ":" + String((x || 0) % 60).padStart(2, "0");
    const qs = (s.ids || []).map(id => C.questoes.find(q => q.id === id)).filter(Boolean), ans = s.ans || {};
    const per = s.per || {};
    el.innerHTML = `<section class="stack"><div class="row"><a class="btn sm" href="#simulado">← Voltar aos simulados</a></div>
      <div class="panel stack"><h2>${esc(s.nome)} · ${fmtDate(s.data)}</h2><div class="small"><b>${s.ok}/${s.n} (${pct(s.ok, s.n)}%)</b> · tempo ${fmt(s.seg)}</div>
        ${Object.keys(per).map(d => `<div class="mrow"><span>${esc(discName(d))}</span><div class="meter"><i style="width:${pct(per[d].ok, per[d].n)}%"></i></div><span class="num">${per[d].ok}/${per[d].n}</span></div>`).join("")}
        <div class="row"><a class="btn primary" href="#erros">Refazer os erros</a>${qs.length ? `<label class="chk"><input type="checkbox" id="soerr"> Mostrar só as que errei</label>` : ""}</div></div>
      ${qs.length ? qs.map((x, i) => `<details class="sec simq ${ans[x.id] === x.a ? "okq" : "errq"}"><summary><span>${ans[x.id] === x.a ? "✅" : ans[x.id] == null ? "⚪" : "❌"} Questão ${i + 1} · ${esc(discName(x.disc))}</span></summary><div class="in">${questionHTML(x, ans[x.id], true)}${feedbackHTML(x, ans[x.id])}</div></details>`).join("")
        : `<div class="panel empty">As questões deste simulado não foram guardadas, porque ele foi feito antes desta atualização. Os próximos ficam salvos para revisar.</div>`}</section>`;
    const so = $("#soerr", el); if (so) so.onchange = () => el.querySelectorAll(".simq.okq").forEach(d => d.hidden = so.checked);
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
      ${done ? feedbackHTML(q, chosen) + `<div class="note">${chosen === q.a ? "Agora foi! Ela saiu do caderno." : "Ainda não. Ela continua no caderno."}</div><div class="row"><button class="btn primary" id="nx">Continuar</button><button class="btn soft" id="pi">Guardar regra num post-it</button></div>`
      : `<div class="row"><button class="btn primary" id="ok" ${chosen == null ? "disabled" : ""}>Responder</button></div>`}</div></section>`;
      el.querySelectorAll(".alt:not(:disabled)").forEach(b => b.onclick = () => draw(+b.dataset.i, false));
      if (done) { $("#nx", el).onclick = route; $("#pi", el).onclick = e => { addPostit(q, chosen); e.target.textContent = "📌 Guardado no mural ✓"; e.target.disabled = true; }; }
      else $("#ok", el).onclick = () => { record(q, chosen); draw(chosen, true); };
    };
    draw(null, false);
  }

  /* ---------- Post-its ---------- */
  let muralDisc = "";
  function postitHTML(p, i) {
    return `<div class="postit c${p.cor != null ? p.cor : i % 4}">
      <div class="ph"><b>${esc(p.titulo || (p.src === "Minha anotação" ? "Minha anotação" : "Regra"))}</b>${p.errou ? `<span class="pill">errei</span>` : ""}</div>
      ${p.q ? `<div class="pq">❓ ${esc(p.q)}</div><div class="pr">✔ ${esc(p.r)}</div>` : ""}
      ${p.t ? `<div class="pt">${esc(p.t)}</div>` : ""}
      <div class="src">${esc(p.src || "")}${p.at ? " · " + fmtDate(p.at) : ""}</div>
      <div class="pa">${p.link ? `<a class="btn" href="#resumos/${esc(p.link)}">📖 Resumo</a>` : ""}<button class="btn" data-e="${i}">Editar</button><button class="btn" data-i="${i}">Tirar</button></div></div>`;
  }
  function mural(el) {
    const ds = [...new Set(S.postits.map(p => p.disc).filter(Boolean))];
    const list = S.postits.map((p, i) => [p, i]).filter(([p]) => !muralDisc || p.disc === muralDisc);
    el.innerHTML = `<section class="stack"><div class="muted small">Regras que você guardou nas correções e nos resumos, com a questão e a resposta. Releia na véspera da prova.</div>
      <div class="panel stack"><h3>Novo post-it</h3>
        <input type="text" id="ntt" placeholder="Título (ex.: Crase antes de horas)">
        <textarea id="nt" rows="3" placeholder="Escreva a regra com suas palavras..."></textarea>
        <div class="row"><select id="nd"><option value="">Sem matéria</option>${discs().map(d => `<option value="${d.id}">${esc(d.nome)}</option>`).join("")}</select>
        <div class="seg" id="nc">${[0, 1, 2, 3].map(c => `<button class="sw c${c}" data-c="${c}" aria-pressed="${c === 0}" aria-label="Cor ${c + 1}"></button>`).join("")}</div>
        <button class="btn primary" id="ad" style="margin-left:auto">Colar post-it</button></div></div>
      ${ds.length > 1 ? `<div class="row"><select id="md"><option value="">Todas as matérias (${S.postits.length})</option>${ds.map(d => `<option value="${d}" ${d === muralDisc ? "selected" : ""}>${esc(discName(d))} (${S.postits.filter(p => p.disc === d).length})</option>`).join("")}</select></div>` : ""}
      ${list.length ? `<div class="mural">${list.map(([p, i]) => postitHTML(p, i)).join("")}</div>` : `<div class="panel empty"><div class="e">📝</div>Nenhum post-it ainda. Na correção de uma questão ou num resumo, toque em 📌 para guardar a regra aqui.</div>`}</section>`;
    let cor = 0;
    el.querySelectorAll("#nc button").forEach(b => b.onclick = () => { cor = +b.dataset.c; el.querySelectorAll("#nc button").forEach(x => x.setAttribute("aria-pressed", x === b)); });
    const md = $("#md", el); if (md) md.onchange = e => { muralDisc = e.target.value; route(); };
    $("#ad", el).onclick = () => { const v = $("#nt", el).value.trim(), tt = $("#ntt", el).value.trim(), d = $("#nd", el).value; if (v || tt) { S.postits.push({ titulo: tt, t: v, disc: d, src: d ? discName(d) + " · Minha anotação" : "Minha anotação", at: today(), cor }); save(); route(); } };
    el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { if (confirm("Tirar este post-it?")) { S.postits.splice(+b.dataset.i, 1); save(); route(); } });
    el.querySelectorAll("[data-e]").forEach(b => b.onclick = () => {
      const i = +b.dataset.e, p = S.postits[i], box = b.closest(".postit");
      box.innerHTML = `<input type="text" class="et" value="${esc(p.titulo || "")}" placeholder="Título"><textarea class="ex" rows="5">${esc(p.t || "")}</textarea><div class="pa"><button class="btn" data-s>Salvar</button><button class="btn" data-x>Cancelar</button></div>`;
      $("[data-s]", box).onclick = () => { p.titulo = $(".et", box).value.trim(); p.t = $(".ex", box).value.trim(); save(); route(); };
      $("[data-x]", box).onclick = route;
    });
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
      <div class="panel stack"><h3>Simulados</h3>${S.sims.length ? `<div class="note">Toque num simulado para rever as questões, suas respostas e as explicações.</div><ul class="list">${S.sims.map((s, k) => [s, k]).reverse().map(([s, k]) => `<li><a class="simlink" href="#simulado/${k}"><span>${fmtDate(s.data)} · ${esc(s.nome)}</span><span class="num">${s.ok}/${s.n} (${pct(s.ok, s.n)}%) ›</span></a></li>`).join("")}</ul>` : `<span class="muted small">Nenhum simulado ainda.</span>`}</div>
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
      <div class="panel stack" id="conta"><h3>Conta e sincronização</h3><div class="small muted">Carregando…</div></div>
      <div class="panel stack"><h3>Backup do progresso</h3>
        <div class="small">O progresso fica guardado só neste navegador. Baixe um backup de vez em quando, e use-o para levar o progresso para outro computador ou celular.</div>
        <div class="row"><button class="btn" id="ex">Baixar backup</button><label class="btn">Restaurar backup<input type="file" id="im" accept=".json" hidden></label></div></div>
      <div class="panel stack"><h3>Conteúdo</h3><div class="small">Versão do conteúdo: <span class="num">${esc(C.versao)}</span> · ${C.resumos.length} resumo(s), ${C.questoes.length} questões, ${C.flashcards.length} flashcards.</div>
        <div class="row"><button class="btn" id="rs">Apagar todo o progresso</button></div></div>
    </section>`;
    if (window.PRIV_STATUS) { const pv = document.createElement("div"); pv.className = "small muted"; pv.id = "priv"; pv.textContent = window.PRIV_STATUS; $("#conta", el).after(pv); }
    if (window.renderAdmin) window.renderAdmin($("section", el) || el);
    if (window.renderConta) window.renderConta($("#conta", el)); else $("#conta", el).innerHTML = `<h3>Conta e sincronização</h3><div class="small muted">O login com Google ainda não foi ativado. Por enquanto, use o backup abaixo para levar o progresso entre aparelhos.</div>`;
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
