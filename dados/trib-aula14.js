/* Direito Tributário · Aula 14 · Impostos estaduais (texto próprio). */
(function (C) {
  C.resumos.push({
    id: "TRIB-A14", disc: "TRIB", titulo: "Aula 14 · Impostos dos Estados e do DF (ICMS, ITCMD, IPVA)", fonte: "Estratégia · Direito Tributário · Aula 14",
    secoes: [
      { h: "1. ICMS: características", html: `
<p>Incide sobre <b>circulação de mercadorias</b>, <b>transporte interestadual e intermunicipal</b> e <b>comunicação</b>. Fiscal, real, proporcional, plurifásico. <b>Obrigatoriamente não cumulativo</b>; <b>pode</b> ser seletivo.</p>
<p>Incide na <b>importação</b> por pessoa física ou jurídica, ainda que não contribuinte habitual, qualquer que seja a finalidade. Na prestação de serviço com fornecimento de mercadoria, incide sobre o total quando o serviço não for de competência municipal.</p>
<div class="call hot"><span class="ic">Reforma</span><span>O ICMS será substituído pelo <b>IBS</b>, com transição gradual até 2033.</span></div>` },
      { h: "2. ICMS: alíquotas e operações interestaduais", html: `
<table class="rt"><tr><th>Alíquota</th><th>Quem fixa / quórum</th></tr>
<tr><td>Interestaduais e de exportação</td><td>Senado, <b>obrigatório</b>: iniciativa do Presidente ou de 1/3; aprovação por maioria absoluta</td></tr>
<tr><td>Internas mínimas</td><td>Senado, <b>facultativo</b>: iniciativa de 1/3; aprovação por maioria absoluta</td></tr>
<tr><td>Internas máximas</td><td>Senado, facultativo: iniciativa de maioria absoluta; aprovação por <b>2/3</b></td></tr>
<tr><td>Internas</td><td>Lei de cada Estado, dentro dos limites; não podem ser menores que as interestaduais, salvo deliberação dos Estados</td></tr></table>
<div class="call tip"><span class="ic">DIFAL</span><span>Operação interestadual para <b>consumidor final</b> (contribuinte ou não): origem fica com a alíquota interestadual; destino recebe a diferença entre sua alíquota interna e a interestadual. Para <b>revendedor</b>, a origem cobra a interestadual e o destino cobra na revenda.</span></div>` },
      { h: "3. ICMS: imunidades e lei complementar", html: `
<p><b>Não incide</b>: exportação de mercadorias e serviços (com manutenção dos créditos); remessa interestadual de <b>petróleo</b>, combustíveis derivados e <b>energia elétrica</b>; ouro ativo financeiro; radiodifusão de recepção livre e gratuita.</p>
<p>Sobre energia elétrica e telecomunicações só incidem <b>II, IE, ICMS e IBS</b> (e contribuições). Sobre combustíveis e minerais: II, IE, ICMS, IBS e Imposto Seletivo.</p>
<div class="call trap"><span class="ic">IPI na base do ICMS</span><span>O IPI fica <b>fora</b> da base do ICMS apenas quando, cumulativamente: operação entre <b>contribuintes</b>, produto destinado a <b>industrialização ou comercialização</b> e fato gerador dos dois impostos.</span></div>
<p><b>Lei complementar</b> define: contribuintes, substituição tributária, compensação, local das operações, manutenção de crédito, como os Estados concedem benefícios (convênios), combustíveis com incidência monofásica e base de cálculo com o imposto "por dentro".</p>` },
      { h: "4. ITCMD", html: `
<table class="rt"><tr><th>Situação</th><th>Estado competente</th></tr>
<tr><td>Imóveis e direitos</td><td>Onde está o <b>imóvel</b></td></tr>
<tr><td>Móveis, títulos e créditos, causa mortis</td><td>Domicílio do <b>de cujus</b></td></tr>
<tr><td>Móveis, doação</td><td>Domicílio do <b>doador</b></td></tr>
<tr><td>De cujus ou doador no <b>exterior</b></td><td>Domicílio do sucessor ou donatário</td></tr>
<tr><td>Transmitente e recebedor no exterior</td><td>Onde estiverem os bens no Brasil</td></tr></table>
<ul><li>Alíquota <b>máxima</b> pelo Senado. <b>Progressivo obrigatoriamente</b> conforme o valor do quinhão, legado ou doação (EC 132).</li>
<li>Imune: doações à União para projetos socioambientais, mudanças climáticas e instituições federais de ensino; transmissões a entidades sem fins lucrativos de relevância pública e social.</li>
<li>Base: valor de mercado. Dívidas só se deduzem na herança. Contribuinte: <b>sucessor</b> (causa mortis) e <b>donatário</b> (doação).</li></ul>` },
      { h: "5. IPVA", html: `
<p>Propriedade de veículos automotores <b>terrestres, aquáticos e aéreos</b> (EC 132). Alíquota <b>mínima</b> pelo Senado. Pode ter alíquotas diferenciadas por tipo, valor, utilização e <b>impacto ambiental</b>. Exceção à noventena na fixação da base de cálculo.</p>
<div class="call tip"><span class="ic">Imunidades do IPVA</span><span>Aeronaves agrícolas e de serviço aéreo a terceiros; embarcações de transporte aquaviário e de pesca; plataformas que se locomovem na água; tratores e máquinas agrícolas.</span></div>` }
    ]
  });
  const Q = [
    ["Quanto ao ICMS, a Constituição determina que ele:", ["será seletivo e poderá ser não cumulativo.", "será não cumulativo e poderá ser seletivo.", "será progressivo.", "será cumulativo.", "terá alíquotas fixadas pela União."], 1, "Art. 155, §2º, I e III.", "ICMS"],
    ["O ICMS na importação de bem por pessoa física, para uso próprio:", ["não incide, pois ela não é contribuinte habitual.", "incide, qualquer que seja a finalidade.", "incide apenas se houver revenda.", "é substituído pelo IPI.", "é de competência da União."], 1, "Art. 155, §2º, IX, a.", "ICMS"],
    ["A resolução do Senado que fixa as alíquotas interestaduais do ICMS exige:", ["iniciativa de 1/3 e aprovação por 2/3.", "iniciativa do Presidente da República ou de 1/3 dos Senadores e aprovação por maioria absoluta.", "iniciativa da maioria absoluta e aprovação por 2/3.", "lei complementar.", "convênio do Confaz."], 1, "Art. 155, §2º, IV.", "Alíquotas"],
    ["O estabelecimento de alíquotas máximas internas do ICMS pelo Senado:", ["é obrigatório.", "é facultativo, com iniciativa da maioria absoluta e aprovação de 2/3.", "exige iniciativa do Presidente.", "é feito por lei ordinária.", "é vedado."], 1, "Art. 155, §2º, V, b.", "Alíquotas"],
    ["Na venda interestadual a consumidor final não contribuinte, o ICMS:", ["fica todo para o Estado de origem.", "adota a alíquota interestadual na origem e o destino fica com a diferença para sua alíquota interna.", "fica todo para o Estado de destino.", "não incide.", "é dividido igualmente."], 1, "Art. 155, §2º, VII (DIFAL).", "Alíquotas"],
    ["Não incide ICMS sobre:", ["importação de veículo por pessoa física.", "operações que destinem petróleo e energia elétrica a outros Estados.", "transporte intermunicipal.", "serviço de comunicação pago.", "venda de mercadoria no mercado interno."], 1, "Art. 155, §2º, X, b.", "Imunidades"],
    ["O montante do IPI não integra a base de cálculo do ICMS quando:", ["a venda é para consumidor final.", "a operação é entre contribuintes, com produto para industrialização ou comercialização, e configura fato gerador dos dois impostos.", "o produto é importado.", "o IPI tem alíquota zero.", "sempre."], 1, "Art. 155, §2º, XI.", "Imunidades"],
    ["No ITCMD sobre doação de ações por doador domiciliado em São Paulo a donatário domiciliado no Rio, é competente:", ["o Rio de Janeiro.", "São Paulo.", "a União.", "o local da sede da empresa.", "os dois Estados, em partes iguais."], 1, "Bens móveis na doação: domicílio do doador.", "ITCMD"],
    ["No ITCMD causa mortis sobre imóvel localizado em Minas Gerais, de falecido domiciliado na Bahia, é competente:", ["a Bahia.", "Minas Gerais.", "o Estado do herdeiro.", "a União.", "o Município do imóvel."], 1, "Imóveis: Estado da situação do bem.", "ITCMD"],
    ["Após a EC 132/2023, o ITCMD:", ["deve ser progressivo em razão do valor do quinhão, legado ou doação.", "não pode ser progressivo.", "tem alíquota mínima fixada pelo Senado.", "passou à competência da União.", "deixou de incidir sobre doações."], 0, "Art. 155, §1º, VI.", "ITCMD"],
    ["O IPVA, após a EC 132/2023:", ["não incide sobre embarcações e aeronaves.", "incide sobre veículos terrestres, aquáticos e aéreos, com imunidades específicas.", "tem alíquota máxima fixada pelo Senado.", "é de competência municipal.", "não pode ter alíquota diferenciada."], 1, "Art. 155, III e §6º.", "IPVA"],
    ["O Senado Federal fixa, quanto ao IPVA:", ["alíquotas máximas.", "alíquotas mínimas.", "base de cálculo.", "isenções.", "nada."], 1, "Art. 155, §6º, I.", "IPVA"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: "TRIB14-" + String(i + 1).padStart(2, "0"), disc: "TRIB", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · Aula 14" }));
  [
    ["ICMS", "Obrigatoriamente não cumulativo; pode ser seletivo"],
    ["ICMS na importação", "Incide para PF ou PJ, contribuinte ou não, qualquer finalidade"],
    ["ICMS interestadual (Senado)", "Obrigatório: iniciativa Presidente ou 1/3; aprovação maioria absoluta"],
    ["ICMS máximas internas", "Facultativo: iniciativa maioria absoluta; aprovação 2/3"],
    ["DIFAL", "Consumidor final: origem com a interestadual, destino com a diferença"],
    ["ICMS imune", "Exportação, petróleo/energia interestadual, ouro ativo financeiro, rádio e TV aberta"],
    ["IPI fora da base do ICMS", "Entre contribuintes + industrialização/comercialização + FG dos dois"],
    ["ITCMD competência", "Imóvel: situação. Móvel: de cujus ou doador. Exterior: sucessor/donatário"],
    ["ITCMD", "Progressivo obrigatório; máxima pelo Senado"],
    ["IPVA", "Terrestre, aquático e aéreo; mínima pelo Senado; diferenciado por impacto ambiental"]
  ].forEach((f, i) => C.flashcards.push({ id: "FTRIB14-" + (i + 1), disc: "TRIB", f: f[0], b: f[1] }));
})(window.CONTEUDO);
