/* Preenche os tópicos vazios de cada matéria com os títulos das aulas (uma pasta = uma matéria). */
(function () {
  const C = window.CONTEUDO;
  Object.values(C.cargos).forEach(c => c.disciplinas.forEach(d => {
    if (d.topicos && d.topicos.length) return;
    d.topicos = C.resumos.filter(r => r.disc === d.id).map(r => r.titulo.replace(/^.*?Aula \d+ · /, ""));
  }));
})();
