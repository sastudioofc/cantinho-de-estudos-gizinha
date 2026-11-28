/* Direito Tributário · Aulas 16 e 17 · IBS e CBS (texto próprio). */
(function (C) {
  C.resumos.push({
    id: "TRIB-A16", disc: "TRIB", titulo: "Aula 16 · Imposto sobre Bens e Serviços (IBS)", fonte: "Estratégia · Direito Tributário · Aula 16",
    secoes: [
      { h: "1. Competência e princípios", html: `
<p>Art. 156-A: instituído por <b>lei complementar</b>, de <b>competência compartilhada</b> entre Estados, DF e Municípios. Substitui <b>ICMS e ISS</b>. Modelo de IVA. Informado pela <b>neutralidade</b>. O sistema tributário passa a observar simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente (art. 145, §3º).</p>
<table class="rt"><tr><th>Característica</th><th>Regra</th></tr>
<tr><td>Incidência</td><td>Operações com bens materiais ou imateriais, inclusive direitos, e com serviços; também na <b>importação</b>, por qualquer pessoa</td></tr>
<tr><td>Exportação</td><td><b>Não incide</b>, com manutenção dos créditos</td></tr>
<tr><td>Legislação</td><td><b>Única e uniforme</b> em todo o país (salvo a alíquota de cada ente)</td></tr>
<tr><td>Alíquota</td><td>Cada ente fixa a <b>sua</b> por lei específica, <b>a mesma para todas as operações</b> (salvo exceções da CF). Cobrança pela soma das alíquotas do Estado e do Município de <b>destino</b></td></tr>
<tr><td>Referência</td><td><b>Resolução do Senado</b> fixa alíquota de referência para cada esfera, aplicada se o ente não fixar a sua</td></tr>
<tr><td>Não cumulatividade</td><td><b>Ampla</b>: crédito em toda aquisição, exceto uso e consumo pessoal, nos termos da LC</td></tr>
<tr><td>Por fora</td><td>Não integra a própria base, nem a do ICMS, ISS, IPI, PIS, COFINS (na transição) nem da CBS</td></tr>
<tr><td>Benefícios</td><td>Não será objeto de concessão de incentivos e benefícios, salvo os da própria CF</td></tr></table>` },
      { h: "2. Isenção, imunidade e regimes", html: `
<div class="call trap"><span class="ic">Isenção e imunidade</span><span>Não geram crédito para a operação seguinte e <b>anulam o crédito</b> das operações anteriores, salvo exceções da LC (ex.: exportação).</span></div>
<ul><li>Imune ao IBS: as imunidades do art. 150, VI (exceto onde a CF disser outra coisa); exportações; radiodifusão livre e gratuita; ouro ativo financeiro; fornecimento a entes públicos tem regras próprias.</li>
<li><b>Regimes específicos</b> (§6º): combustíveis (monofásico, alíquota uniforme por unidade), serviços financeiros, imóveis, planos de saúde, concursos de prognósticos, cooperativas, hotelaria, parques, bares e restaurantes, agências de turismo, aviação regional, entre outros.</li>
<li>Bens de capital: crédito integral imediato, diferimento ou redução a zero (LC).</li>
<li><b>Cashback</b>: LC prevê devolução a pessoas físicas, com objetivo de reduzir desigualdade de renda.</li></ul>` },
      { h: "3. Comitê Gestor (art. 156-B)", html: `
<p>Entidade pública sob regime especial, com independência técnica, administrativa, orçamentária e financeira. Funções: <b>regulamento único</b> e uniformização da interpretação; <b>arrecadar</b>, compensar e <b>distribuir</b>; decidir o <b>contencioso administrativo</b>.</p>
<p>Instância máxima: 27 membros dos Estados e DF + 27 dos Municípios e DF (14 por voto igual entre Municípios, 13 ponderado pela população). Fiscalização, lançamento e cobrança continuam com as administrações de cada ente, integradas.</p>` }
    ]
  });
  C.resumos.push({
    id: "TRIB-A17", disc: "TRIB", titulo: "Aula 17 · Contribuição sobre Bens e Serviços (CBS)", fonte: "Estratégia · Direito Tributário · Aula 17",
    secoes: [
      { h: "1. Natureza e regras", html: `
<p>Art. 195, V: <b>contribuição de seguridade social</b> da União, instituída por <b>lei complementar</b>, que substitui <b>PIS e COFINS</b>. O IBS é imposto; a CBS é contribuição: espécies diferentes, mas com as <b>mesmas regras</b> de fato gerador, base de cálculo, imunidades, regimes específicos, não cumulatividade e creditamento (art. 149-B).</p>
<table class="rt"><tr><th>Ponto</th><th>CBS</th></tr>
<tr><td>Alíquota</td><td>Fixada pela União por lei ordinária; referência pelo Senado</td></tr>
<tr><td>Anterioridade</td><td>Respeita a <b>noventena</b> (contribuição de seguridade), não a anual</td></tr>
<tr><td>Administração</td><td>Receita Federal (o IBS é do Comitê Gestor). Atuação integrada e compartilhamento de informações</td></tr>
<tr><td>Transição</td><td>2026: teste com alíquota de 0,9% (compensável). 2027: CBS plena, extinção do PIS e da COFINS</td></tr></table>` }
    ]
  });
  const Q = [
    ["O IBS é de competência:", ["privativa da União.", "compartilhada entre Estados, DF e Municípios.", "residual da União.", "exclusiva dos Estados.", "comum a todos os entes, inclusive a União."], 1, "Art. 156-A.", "Competência"],
    ["O IBS será instituído por:", ["lei ordinária de cada Estado.", "lei complementar.", "resolução do Senado.", "convênio.", "medida provisória."], 1, "Art. 156-A, caput.", "Competência"],
    ["Sobre a alíquota do IBS:", ["é única, fixada pelo Senado para todo o país.", "cada ente fixa a sua por lei específica, igual para todas as operações, e a cobrança é pela soma das alíquotas do destino.", "é fixada pelo Comitê Gestor.", "varia por produto, a critério do Estado.", "é cobrada na origem."], 1, "Art. 156-A, §1º, V a VII.", "Competência"],
    ["Na exportação, o IBS:", ["incide normalmente.", "não incide, assegurada a manutenção dos créditos.", "incide pela metade.", "é substituído pelo IE.", "incide só sobre serviços."], 1, "Art. 156-A, §1º, III.", "Competência"],
    ["Salvo exceções previstas em lei complementar, a isenção e a imunidade no IBS:", ["geram crédito para as operações seguintes.", "não geram crédito e anulam o crédito das operações anteriores.", "não afetam os créditos.", "dobram o crédito.", "transferem o crédito ao Comitê Gestor."], 1, "Art. 156-A, §7º.", "Isenção"],
    ["Compete ao Comitê Gestor do IBS:", ["fixar a alíquota de cada ente.", "editar regulamento único, arrecadar e distribuir o imposto e decidir o contencioso administrativo.", "instituir o imposto.", "julgar ações judiciais.", "fixar a alíquota de referência."], 1, "Art. 156-B. A referência é do Senado.", "Comitê Gestor"],
    ["A CBS é:", ["um imposto estadual.", "uma contribuição de seguridade social da União, que substitui PIS e COFINS.", "uma taxa.", "uma contribuição de melhoria.", "um imposto residual."], 1, "Art. 195, V.", "Natureza"],
    ["IBS e CBS devem ter as mesmas regras sobre:", ["alíquota.", "fatos geradores, bases de cálculo, imunidades, regimes específicos e não cumulatividade.", "titular da arrecadação.", "órgão de administração.", "anterioridade anual."], 1, "Art. 149-B.", "Natureza"],
    ["Quanto à anterioridade, a CBS:", ["respeita só a anual.", "respeita a noventena, por ser contribuição de seguridade social.", "é exceção às duas.", "respeita as duas.", "não se sujeita à legalidade."], 1, "Art. 195, §6º.", "Natureza"],
    ["O IBS integra a base de cálculo:", ["dele mesmo.", "de nenhum dos tributos citados na CF: não integra a própria base nem a da CBS e dos tributos substituídos.", "da CBS.", "do ICMS.", "do ISS."], 1, "Art. 156-A, §1º, IX: tributo 'por fora'.", "Competência"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: (i < 6 ? "TRIB16-" : "TRIB17-") + String(i + 1).padStart(2, "0"), disc: "TRIB", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · Aula " + (i < 6 ? "16" : "17") }));
  [
    ["IBS", "LC, competência compartilhada E/DF/M, substitui ICMS e ISS"],
    ["CBS", "Contribuição de seguridade da União, LC, substitui PIS e COFINS"],
    ["Alíquota do IBS", "Cada ente fixa a sua (igual para todas as operações); soma no destino; Senado fixa referência"],
    ["IBS/CBS na exportação", "Não incidem, mantidos os créditos"],
    ["Isenção/imunidade no IBS", "Sem crédito adiante e anulam créditos anteriores (salvo LC)"],
    ["Comitê Gestor", "Regulamento único, arrecada e distribui, contencioso administrativo"],
    ["Art. 149-B", "IBS e CBS com mesmas regras de FG, base, imunidades, regimes e créditos"],
    ["CBS e anterioridade", "Noventena (art. 195, §6º)"]
  ].forEach((f, i) => C.flashcards.push({ id: "FTRIB16-" + (i + 1), disc: "TRIB", f: f[0], b: f[1] }));
})(window.CONTEUDO);
