/* Construtor compacto: window.ADD(disc, materia, aulas). Cada aula: [n, titulo, [[h, html],...], [[enunciado, [alts], correta, explicação, tema],...], [[frente, verso],...]] */
window.ADD = function (disc, materia, aulas, off) {
  const C = window.CONTEUDO;
  aulas.forEach(([n, titulo, secs, qs, fcs]) => {
    const nn = String(n).padStart(2, "0"), rid = disc + "-A" + nn, dn = String(n - (off || 0)).padStart(2, "0"), pre = off ? materia + " · " : "";
    C.resumos.push({ id: rid, disc, titulo: pre + "Aula " + dn + " · " + titulo, fonte: "Estratégia · " + materia + " · Aula " + dn, secoes: secs.map(([h, html]) => ({ h, html })) });
    (qs || []).forEach((q, i) => C.questoes.push({ id: disc + nn + "-" + String(i + 1).padStart(2, "0"), disc, tema: q[4] || titulo, s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · " + pre + "Aula " + dn }));
    (fcs || []).forEach((f, i) => C.flashcards.push({ id: "F" + disc + nn + "-" + (i + 1), disc, f: f[0], b: f[1] }));
  });
};
/* Questões extras para uma aula já criada: ADDQ(disc, n, [[enunciado, alts, correta, exp, tema?],...]). Ids continuam a numeração. */
window.ADDQ = function (disc, n, qs) {
  const C = window.CONTEUDO, nn = String(n).padStart(2, "0"), rid = disc + "-A" + nn, pre = disc + nn + "-";
  const r = C.resumos.find(x => x.id === rid);
  let k = C.questoes.filter(q => q.id.startsWith(pre)).reduce((m, q) => Math.max(m, +q.id.slice(pre.length) || 0), 0);
  qs.forEach(q => { k++; C.questoes.push({ id: pre + String(k).padStart(2, "0"), disc, tema: q[4] || (r ? r.titulo.replace(/^.*?Aulas? [^·]*· /, "") : ""), s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · " + (r ? r.fonte.replace(/^Estratégia · [^·]+ · /, "") : "Aula " + nn), res: rid }); });
};
/* MAIS(resumoId, [[titulo, html], ...]) acrescenta seções a um resumo já criado (aprofundamento). */
window.MAIS = function (rid, secs) {
  const r = window.CONTEUDO.resumos.find(x => x.id === rid);
  if (r) secs.forEach(([h, html]) => r.secoes.push({ h, html }));
};
/* EXP({id: "explicação"}) substitui a explicação de questões já criadas. Não citar letras: as alternativas são embaralhadas. */
window.EXP = function (map) {
  const Q = window.CONTEUDO.questoes;
  Object.keys(map).forEach(id => { const q = Q.find(x => x.id === id); if (q) q.exp = map[id]; });
};
