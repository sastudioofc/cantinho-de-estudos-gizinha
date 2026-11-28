/* Direito Tributário · Aula 13 · Impostos da União (texto próprio). */
(function (C) {
  C.resumos.push({
    id: "TRIB-A13", disc: "TRIB", titulo: "Aula 13 · Impostos da União", fonte: "Estratégia · Direito Tributário · Aula 13",
    secoes: [
      { h: "1. Quadro-resumo", html: `
<table class="rt"><tr><th>Imposto</th><th>Finalidade</th><th>Alíquota por ato do Executivo?</th><th>Anterioridade</th></tr>
<tr><td><b>II</b></td><td>Extrafiscal</td><td>Sim (condições e limites da lei)</td><td>Exceção à anual e à noventena</td></tr>
<tr><td><b>IE</b></td><td>Extrafiscal</td><td>Sim</td><td>Exceção à anual e à noventena</td></tr>
<tr><td><b>IR</b></td><td>Fiscal</td><td>Não</td><td>Exceção só à <b>noventena</b></td></tr>
<tr><td><b>IPI</b></td><td>Extrafiscal</td><td>Sim</td><td>Exceção só à <b>anual</b> (respeita a noventena)</td></tr>
<tr><td><b>IOF</b></td><td>Extrafiscal</td><td>Sim</td><td>Exceção à anual e à noventena</td></tr>
<tr><td><b>ITR</b></td><td>Extrafiscal</td><td>Não</td><td>Regra geral</td></tr>
<tr><td><b>IGF</b></td><td>—</td><td>Não (LC)</td><td>Regra geral. Nunca instituído</td></tr>
<tr><td><b>Imposto Seletivo</b></td><td>Extrafiscal</td><td>Lei ordinária fixa alíquotas</td><td>Exceção à anual, respeita a noventena</td></tr></table>
<p>Lançamento: todos por <b>homologação</b> (o ITR também).</p>` },
      { h: "2. II e IE", html: `
<ul><li><b>II</b>: fato gerador é a <b>entrada</b> de produto estrangeiro no território nacional (considerada no registro da declaração de importação). Base: unidade de medida (alíquota específica) ou <b>valor aduaneiro</b> (ad valorem). Contribuinte: importador ou equiparado; arrematante de produtos apreendidos ou abandonados.</li>
<li><b>IE</b>: <b>saída</b> de produto nacional ou nacionalizado. Base: preço normal que o produto alcançaria em venda em condições de livre concorrência. Contribuinte: exportador ou equiparado.</li></ul>` },
      { h: "3. Imposto de renda", html: `
<p>Renda = produto do capital, do trabalho ou de ambos; proventos = demais <b>acréscimos patrimoniais</b>. Disponibilidade econômica ou jurídica. Critérios: <b>generalidade, universalidade e progressividade</b>. Base: montante real, arbitrado ou presumido.</p>
<table class="rt"><tr><th>Incide</th><th>Não incide</th></tr>
<tr><td>Horas extras, ainda que por acordo coletivo (Súmula STJ 463); aplicações financeiras de cooperativas (Súmula STJ 262)</td><td>Dano moral (Súmula STJ 498); férias proporcionais indenizadas e terço (Súmula 386); <b>pensão alimentícia</b> (ADI 5.422); <b>Selic</b> na repetição de indébito, para IRPJ e CSLL (Tema 962)</td></tr></table>
<div class="call tip"><span class="ic">Guarde</span><span>Isenção por doença grave dispensa laudo oficial em juízo (Súmula STJ 598) e não exige sintomas atuais. Estados e DF são parte legítima na restituição do IR retido de seus servidores (Súmula STJ 447), pois o produto é deles.</span></div>` },
      { h: "4. IPI", html: `
<p>Fato gerador: <b>desembaraço aduaneiro</b> do importado; <b>saída</b> do estabelecimento; <b>arrematação</b> de produto apreendido ou abandonado. Seletivo em função da <b>essencialidade</b> (obrigatório), <b>não cumulativo</b>, não incide sobre exportação, impacto reduzido na aquisição de bens de capital.</p>
<div class="call trap"><span class="ic">Créditos</span><span>Insumo isento, com alíquota zero ou não tributado <b>não gera crédito</b> (SV 58). Bens do ativo permanente não geram crédito (Súmula STJ 495).</span></div>
<div class="call hot"><span class="ic">Reforma</span><span>A partir de <b>2027</b>, alíquotas do IPI zeradas como regra, exceto para produtos com industrialização incentivada na Zona Franca de Manaus (ADCT, art. 126).</span></div>` },
      { h: "5. IOF, ITR, IGF e Imposto Seletivo", html: `
<ul><li><b>IOF</b>: crédito, câmbio, seguro, títulos e valores mobiliários. Ouro como <b>ativo financeiro</b>: só IOF, alíquota mínima de 1%, 100% repassado (30% Estado, 70% Município de origem). Saque da poupança: inconstitucional (Súmula STF 664). Mútuo entre não financeiras: constitucional (Tema 104).</li>
<li><b>ITR</b>: propriedade, domínio útil ou posse de imóvel rural. Progressivo, desestimula propriedade improdutiva; não incide sobre <b>pequenas glebas</b> exploradas por proprietário sem outro imóvel. Município pode optar por fiscalizar e cobrar, ficando com 100%, sem reduzir o imposto.</li>
<li><b>IGF</b>: por <b>lei complementar</b>, nunca instituído.</li>
<li><b>Imposto Seletivo</b> (EC 132/2023): sobre bens e serviços prejudiciais à saúde ou ao meio ambiente. <b>Não incide</b> sobre exportações nem sobre energia elétrica e telecomunicações; incide uma única vez; não integra a própria base; pode ter o mesmo FG e base de outros tributos; não incide sobre bens com alíquota reduzida do IBS/CBS (EC 132, art. 9º, §9º). Na extração, incide independentemente da destinação, com alíquota máxima de 0,25% do valor de mercado.</li></ul>` }
    ]
  });
  const Q = [
    ["É exceção tanto à anterioridade anual quanto à nonagesimal:", ["IR.", "IPI.", "IOF.", "ITR.", "IGF."], 2, "II, IE, IOF e IEG são exceções às duas. IR só à noventena; IPI só à anual.", "Quadro-resumo"],
    ["O IPI, quanto à anterioridade:", ["é exceção às duas anterioridades.", "é exceção à anual, mas respeita a noventena.", "é exceção à noventena, mas respeita a anual.", "respeita as duas.", "não se sujeita à legalidade."], 1, "Alterações de alíquota do IPI aguardam 90 dias.", "Quadro-resumo"],
    ["O fato gerador do imposto de importação é:", ["a saída do produto do país de origem.", "a entrada de produtos estrangeiros no território nacional.", "o pagamento ao exportador estrangeiro.", "a venda do produto no mercado interno.", "o desembaraço do produto nacional."], 1, "CTN, art. 19.", "II e IE"],
    ["Segundo o STJ, não incide imposto de renda sobre:", ["horas extras pagas por acordo coletivo.", "indenização por danos morais.", "resultado de aplicações financeiras de cooperativas.", "salário.", "aluguéis recebidos."], 1, "Súmula STJ 498.", "Imposto de renda"],
    ["Segundo o STF, a pensão alimentícia recebida pelo alimentando:", ["sofre incidência de IR.", "não sofre incidência de IR.", "só é tributada acima de 10 salários mínimos.", "é tributada pelo ITCMD.", "é tributada pelo ISS."], 1, "ADI 5.422.", "Imposto de renda"],
    ["São critérios constitucionais do imposto de renda:", ["seletividade e não cumulatividade.", "generalidade, universalidade e progressividade.", "essencialidade e progressividade.", "neutralidade e uniformidade.", "proporcionalidade e capacidade contributiva apenas."], 1, "CF, art. 153, §2º, I.", "Imposto de renda"],
    ["Sobre créditos de IPI, segundo o STF:", ["há crédito presumido na entrada de insumos isentos.", "inexiste direito a crédito presumido na entrada de insumos isentos, com alíquota zero ou não tributáveis.", "todo bem do ativo gera crédito.", "o crédito é vedado em qualquer hipótese.", "só há crédito na importação."], 1, "Súmula Vinculante 58.", "IPI"],
    ["É característica constitucional obrigatória do IPI:", ["ser progressivo.", "ser seletivo em função da essencialidade do produto.", "incidir sobre exportações.", "ser cumulativo.", "ter alíquota fixada pelo Senado."], 1, "Art. 153, §3º, I. Também não cumulativo e não incide sobre exportação.", "IPI"],
    ["O ouro, quando definido como ativo financeiro, sujeita-se:", ["ao ICMS.", "exclusivamente ao IOF, com alíquota mínima de 1%.", "ao IPI e ao IOF.", "ao IR apenas.", "a nenhum imposto."], 1, "Art. 153, §5º. Repasse: 30% Estado, 70% Município de origem.", "IOF, ITR, IGF e IS"],
    ["Sobre o ITR, é correto afirmar:", ["não pode ser progressivo.", "não incide sobre pequenas glebas rurais exploradas pelo proprietário que não possua outro imóvel.", "é de competência dos Municípios.", "é fiscalizado sempre pela União, sem exceção.", "incide sobre imóveis urbanos."], 1, "Art. 153, §4º, II. O Município pode optar por fiscalizar e cobrar.", "IOF, ITR, IGF e IS"],
    ["O imposto sobre grandes fortunas:", ["pode ser instituído por medida provisória.", "depende de lei complementar e ainda não foi instituído.", "é de competência dos Estados.", "é exceção à anterioridade.", "já é cobrado desde 1988."], 1, "Art. 153, VII.", "IOF, ITR, IGF e IS"],
    ["O Imposto Seletivo:", ["incide sobre exportações.", "não incide sobre exportações nem sobre energia elétrica e telecomunicações.", "integra a sua própria base de cálculo.", "é de competência dos Estados.", "incide várias vezes ao longo da cadeia."], 1, "Art. 153, §6º. Incide uma única vez.", "IOF, ITR, IGF e IS"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: "TRIB13-" + String(i + 1).padStart(2, "0"), disc: "TRIB", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · Aula 13" }));
  [
    ["Exceções às duas anterioridades", "II, IE, IOF, IEG (e empréstimo compulsório de guerra/calamidade)"],
    ["IR e IPI na anterioridade", "IR: exceção à noventena. IPI: exceção à anual"],
    ["Alíquotas por ato do Executivo", "II, IE, IPI, IOF (e CIDE-combustíveis, ICMS-combustíveis)"],
    ["Critérios do IR", "Generalidade, universalidade, progressividade"],
    ["IR não incide", "Dano moral, férias indenizadas, pensão alimentícia, Selic na repetição"],
    ["IPI", "Seletivo, não cumulativo, não incide na exportação; zerado a partir de 2027 (salvo ZFM)"],
    ["SV 58", "Sem crédito de IPI na entrada isenta, alíquota zero ou NT"],
    ["Ouro ativo financeiro", "Só IOF, mínimo 1%; 30% Estado, 70% Município"],
    ["ITR", "Progressivo; imune pequena gleba; Município pode cobrar e ficar com 100%"],
    ["Imposto Seletivo", "Prejudicial à saúde/ambiente; não incide em exportação, energia e telecom; monofásico"]
  ].forEach((f, i) => C.flashcards.push({ id: "FTRIB13-" + (i + 1), disc: "TRIB", f: f[0], b: f[1] }));
})(window.CONTEUDO);
