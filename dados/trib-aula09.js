/* Direito Tributário · Aula 09 · Exclusão do crédito: isenção e anistia (texto próprio). */
(function (C) {
  C.resumos.push({
    id: "TRIB-A09", disc: "TRIB", titulo: "Aula 09 · Exclusão do crédito: isenção e anistia", fonte: "Estratégia · Direito Tributário · Aula 09",
    secoes: [
      { h: "1. Ideia geral (art. 175)", html: `
<p>A exclusão <b>impede a constituição</b> do crédito: o fato gerador ocorre, mas o lançamento não acontece. São só duas: <b>isenção</b> (exclui o <b>tributo</b>) e <b>anistia</b> (exclui a <b>multa</b>). Interpretação literal (art. 111).</p>
<div class="call trap"><span class="ic">Pegadinha</span><span>A exclusão <b>não dispensa as obrigações acessórias</b> (art. 175, parágrafo único).</span></div>
<table class="rt"><tr><th>Exclusão</th><th>Remissão</th></tr>
<tr><td>Antes do lançamento; impede a constituição</td><td>Perdão de crédito já constituído; é causa de <b>extinção</b> (art. 156, IV) e pode alcançar tributo e multa</td></tr></table>` },
      { h: "2. Isenção (arts. 176 a 179)", html: `
<ul><li>Sempre decorre de <b>lei</b>, que especifica condições, requisitos, tributos e prazo, ainda que prevista em contrato. Pode ser restrita a <b>região</b> com condições peculiares.</li>
<li>Salvo disposição em contrário, <b>não se estende</b> às taxas, às contribuições de melhoria e aos tributos instituídos <b>depois</b> da sua concessão (art. 177).</li>
<li>Em geral pode ser revogada ou modificada a qualquer tempo, observada a anterioridade dos impostos sobre patrimônio e renda (art. 178 c/c art. 104, III).</li>
<li>Em caráter <b>individual</b>: despacho da autoridade, a requerimento, com prova dos requisitos. <b>Não gera direito adquirido</b>; se depende de reconhecimento periódico, renova-se a cada período (art. 179).</li></ul>
<div class="call hot"><span class="ic">Isenção onerosa</span><span>Concedida por <b>prazo certo e em função de condições</b> (onerosa) não pode ser livremente suprimida: há direito adquirido (art. 178; Súmula STF 544). Exige os dois requisitos juntos.</span></div>
<div class="call tip"><span class="ic">Heterônoma</span><span>A União <b>não</b> pode isentar tributos estaduais e municipais (CF, art. 151, III). Exceções: tratados internacionais (o Brasil age como Estado soberano) e as hipóteses constitucionais específicas.</span></div>` },
      { h: "3. Anistia (arts. 180 a 182)", html: `
<p>Perdão das <b>infrações</b> cometidas <b>antes</b> da vigência da lei que a concede. Não alcança:</p>
<ul><li>atos qualificados como <b>crimes ou contravenções</b> e os praticados com <b>dolo, fraude ou simulação</b>, ainda que não criminosos;</li>
<li>salvo disposição em contrário, infrações resultantes de <b>conluio</b> entre duas ou mais pessoas.</li></ul>
<table class="rt"><tr><th>Caráter geral</th><th>Caráter limitado (art. 181)</th></tr>
<tr><td>Para todas as infrações daquele tipo</td><td>Às infrações de determinado tributo; às punidas com multa até certo valor; a determinada <b>região</b>; sob condição de pagamento do tributo no prazo da lei</td></tr></table>
<div class="call trap"><span class="ic">Guarde</span><span>Anistia individual (por despacho) também <b>não gera direito adquirido</b> (art. 182). E anistia é sempre para infrações <b>passadas</b>: lei que perdoa infração futura seria autorização para infringir.</span></div>` }
    ]
  });
  const Q = [
    ["Excluem o crédito tributário:", ["remissão e anistia.", "isenção e anistia.", "isenção e remissão.", "moratória e isenção.", "anistia e prescrição."], 1, "Art. 175. Remissão extingue; moratória suspende.", "Exclusão"],
    ["A exclusão do crédito tributário:", ["dispensa as obrigações acessórias dependentes.", "não dispensa o cumprimento das obrigações acessórias.", "extingue a obrigação acessória.", "só ocorre após o lançamento.", "depende de decisão judicial."], 1, "Art. 175, parágrafo único.", "Exclusão"],
    ["Diferencia-se a anistia da isenção porque:", ["a anistia exclui o tributo e a isenção, a multa.", "a anistia exclui a multa e a isenção, o tributo.", "ambas excluem apenas multas.", "a anistia extingue o crédito já constituído.", "a isenção alcança infrações futuras."], 1, "Isenção: tributo. Anistia: penalidade.", "Exclusão"],
    ["Salvo disposição de lei em contrário, a isenção:", ["estende-se às taxas e às contribuições de melhoria.", "não é extensiva às taxas, às contribuições de melhoria e aos tributos instituídos posteriormente à sua concessão.", "alcança todos os tributos do ente.", "alcança tributos instituídos depois.", "pode ser concedida por decreto."], 1, "Art. 177.", "Isenção"],
    ["Isenção concedida por prazo certo e em função de determinadas condições:", ["pode ser revogada a qualquer tempo, sem restrição.", "não pode ser livremente suprimida, gerando direito adquirido a quem cumpriu as condições.", "depende de renovação anual.", "é inconstitucional.", "só vale para impostos federais."], 1, "Art. 178 e Súmula STF 544. Os dois requisitos devem estar presentes.", "Isenção"],
    ["Uma isenção pode ser restrita a determinada região do território do ente tributante quando:", ["houver condições peculiares àquela região.", "o Senado autorizar.", "nunca, por violar a isonomia.", "a União determinar.", "houver tratado internacional."], 0, "Art. 176, parágrafo único.", "Isenção"],
    ["A isenção concedida em caráter individual, por despacho da autoridade:", ["gera direito adquirido.", "não gera direito adquirido e, se depender de reconhecimento periódico, deve ser renovada a cada período.", "dispensa lei.", "é irrevogável.", "abrange obrigações acessórias."], 1, "Art. 179 c/c art. 155.", "Isenção"],
    ["Uma lei federal isentou de ISS determinados serviços prestados no país. A lei é:", ["válida, pois a União pode isentar qualquer tributo.", "inconstitucional, pois a CF veda à União instituir isenções de tributos municipais.", "válida se houver convênio.", "válida por cinco anos.", "válida se aprovada por maioria absoluta."], 1, "CF, art. 151, III (isenção heterônoma vedada), salvo hipóteses constitucionais e tratados.", "Isenção"],
    ["A anistia abrange:", ["infrações cometidas após a vigência da lei que a concede.", "exclusivamente infrações cometidas anteriormente à vigência da lei que a concede.", "o tributo devido.", "crimes contra a ordem tributária, sempre.", "atos praticados com fraude."], 1, "Art. 180.", "Anistia"],
    ["Não pode ser objeto de anistia, segundo o CTN:", ["infração culposa sem crime.", "multa de mora de pequeno valor.", "ato praticado com dolo, fraude ou simulação.", "infração de determinado tributo.", "infração em determinada região."], 2, "Art. 180, I.", "Anistia"],
    ["A anistia concedida em caráter limitado pode abranger:", ["infrações futuras de determinado contribuinte.", "infrações punidas com penalidades pecuniárias até determinado montante.", "crimes contra a ordem tributária.", "o tributo devido.", "infrações com fraude."], 1, "Art. 181, II.", "Anistia"],
    ["A remissão distingue-se da anistia porque:", ["a remissão é causa de extinção do crédito já constituído e pode alcançar tributo.", "a remissão exclui o crédito antes do lançamento.", "são sinônimos.", "a remissão só alcança multas.", "a anistia extingue o tributo."], 0, "Remissão (art. 156, IV e 172) é perdão de crédito constituído, causa de extinção.", "Exclusão"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: "TRIB09-" + String(i + 1).padStart(2, "0"), disc: "TRIB", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · Aula 09" }));
  [
    ["Exclusão do crédito", "Isenção (tributo) e anistia (multa). Impede o lançamento"],
    ["Art. 175, parágrafo único", "Exclusão não dispensa obrigações acessórias"],
    ["Art. 177", "Isenção não alcança taxas, contribuição de melhoria e tributos posteriores"],
    ["Isenção onerosa", "Prazo certo + condições: direito adquirido (Súmula STF 544)"],
    ["Isenção heterônoma", "Vedada à União (CF, art. 151, III), salvo tratados e casos da CF"],
    ["Art. 179", "Isenção individual por despacho, sem direito adquirido"],
    ["Anistia (art. 180)", "Só infrações anteriores à lei. Não alcança crime, dolo, fraude, simulação, conluio (salvo lei)"],
    ["Anistia limitada (art. 181)", "Por tributo, por valor de multa, por região, sob condição de pagamento"],
    ["Remissão × anistia", "Remissão extingue crédito constituído; anistia exclui a multa antes"]
  ].forEach((f, i) => C.flashcards.push({ id: "FTRIB09-" + (i + 1), disc: "TRIB", f: f[0], b: f[1] }));
})(window.CONTEUDO);
