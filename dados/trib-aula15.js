/* Direito Tributário · Aula 15 · Impostos municipais (texto próprio). */
(function (C) {
  C.resumos.push({
    id: "TRIB-A15", disc: "TRIB", titulo: "Aula 15 · Impostos dos Municípios (IPTU, ITBI, ISS)", fonte: "Estratégia · Direito Tributário · Aula 15",
    secoes: [
      { h: "1. IPTU", html: `
<p>Propriedade, domínio útil ou posse de imóvel urbano. Base: <b>valor venal</b>. Lançamento <b>de ofício</b>. A fixação da base de cálculo é exceção à <b>noventena</b>.</p>
<table class="rt"><tr><th>Progressividade fiscal</th><th>Progressividade extrafiscal</th></tr>
<tr><td>Em razão do <b>valor</b> do imóvel. Só após a <b>EC 29/2000</b> (Súmula STF 668)</td><td>No <b>tempo</b>, para imóvel não edificado, subutilizado ou não utilizado (art. 182, §4º). Desde 1988</td></tr></table>
<ul><li>Pode ter alíquotas diferentes por <b>localização e uso</b>.</li>
<li>A base pode ser <b>atualizada pelo Executivo</b> conforme critérios de lei municipal (EC 132); atualização acima da inflação por decreto continua vedada sem lei (Súmula STJ 160).</li>
<li>Zona urbana (CTN, art. 32): ao menos <b>2 de 5</b> melhoramentos mantidos pelo Poder Público (meio-fio, abastecimento de água, esgoto, iluminação, escola ou posto de saúde a até 3 km). Imóvel em zona urbana usado em atividade rural paga ITR (STJ).</li></ul>` },
      { h: "2. ITBI", html: `
<p>Transmissão <b>inter vivos, onerosa</b>, de imóveis e direitos reais, exceto os de garantia, e cessão de direitos à aquisição. Município da <b>situação do bem</b>. Gratuita ou causa mortis = ITCMD.</p>
<div class="call trap"><span class="ic">Imunidades</span><span>Não incide na integralização de capital nem em fusão, incorporação, cisão ou extinção de PJ, <b>salvo</b> se a atividade preponderante do adquirente for compra e venda, locação ou arrendamento de imóveis. O STF (Tema 796) limitou a imunidade da integralização ao valor do capital integralizado.</span></div>
<div class="call tip"><span class="ic">STF e STJ</span><span>FG só com o <b>registro</b> da transmissão no cartório; promessa de compra e venda não gera ITBI (Tema 1.124). Base é o valor da transação, presumido compatível com o mercado; o Município não pode fixar valor de referência unilateral (STJ, Tema 1.113).</span></div>` },
      { h: "3. ISS", html: `
<p>Prestação de serviços da lista da <b>LC 116/2003</b> (taxativa, admite interpretação extensiva dentro de cada item), não compreendidos no ICMS. Contribuinte: prestador. Base: preço do serviço.</p>
<table class="rt"><tr><th>Lei complementar</th><th>Pontos</th></tr>
<tr><td>Alíquotas</td><td>Máxima <b>5%</b>, mínima <b>2%</b> (ADCT, art. 88; LC 157/2016)</td></tr>
<tr><td>Exportação</td><td>Não incide; incide sobre serviço vindo do exterior</td></tr>
<tr><td>Local</td><td>Regra: <b>estabelecimento prestador</b> (unidade econômica, permanente ou temporária); exceções no local da prestação (construção civil, limpeza etc.)</td></tr></table>
<div class="call hot"><span class="ic">Reforma</span><span>O ISS será substituído pelo <b>IBS</b>, em transição até 2033.</span></div>
<div class="call trap"><span class="ic">Súmulas</span><span>SV 31: não incide ISS sobre locação de bens móveis. Incide sobre leasing financeiro (RE 592.905).</span></div>` }
    ]
  });
  const Q = [
    ["A progressividade do IPTU em razão do valor do imóvel:", ["sempre foi admitida.", "é admitida após a EC 29/2000.", "é vedada.", "só vale para imóveis rurais.", "depende de lei complementar."], 1, "Súmula STF 668.", "IPTU"],
    ["A progressividade do IPTU no tempo serve para:", ["aumentar a arrecadação.", "punir o imóvel urbano não edificado, subutilizado ou não utilizado.", "beneficiar idosos.", "tributar imóveis rurais.", "cobrar taxa de lixo."], 1, "Art. 182, §4º.", "IPTU"],
    ["O IPTU é lançado, em regra:", ["por homologação.", "de ofício.", "por declaração.", "por arbitramento.", "pelo cartório."], 1, "O Município tem os dados cadastrais.", "IPTU"],
    ["Segundo o CTN, para caracterizar a zona urbana, são necessários ao menos:", ["um melhoramento.", "dois dos melhoramentos mantidos pelo Poder Público.", "três melhoramentos.", "todos os cinco.", "lei federal específica."], 1, "Art. 32, §1º.", "IPTU"],
    ["O ITBI incide sobre:", ["doação de imóvel.", "herança.", "compra e venda de imóvel.", "hipoteca.", "integralização de capital com imóvel, como regra."], 2, "Transmissão inter vivos onerosa. Doação e herança: ITCMD. Garantia excluída.", "ITBI"],
    ["A imunidade do ITBI na incorporação de imóveis ao capital de pessoa jurídica não se aplica quando:", ["a empresa é nova.", "a atividade preponderante do adquirente for compra e venda, locação ou arrendamento de imóveis.", "o imóvel é rural.", "o sócio é estrangeiro.", "o capital é pequeno."], 1, "Art. 156, §2º, I.", "ITBI"],
    ["Segundo o STF, o fato gerador do ITBI ocorre:", ["com a promessa de compra e venda.", "com o registro da transferência no cartório de imóveis.", "com o pagamento do sinal.", "com a escritura, sem registro.", "com a posse."], 1, "Tema 1.124.", "ITBI"],
    ["O ITBI compete ao Município:", ["do domicílio do comprador.", "da situação do bem.", "do domicílio do vendedor.", "da lavratura da escritura.", "escolhido pelas partes."], 1, "Art. 156, §2º, II.", "ITBI"],
    ["As alíquotas mínima e máxima do ISS são:", ["1% e 5%.", "2% e 5%.", "2% e 10%.", "3% e 7%.", "0% e 5%."], 1, "ADCT, art. 88, e LC 116/2003.", "ISS"],
    ["Em regra, o ISS é devido:", ["no local do tomador.", "no local do estabelecimento prestador.", "na capital do Estado.", "no domicílio do sócio.", "onde o contrato foi assinado."], 1, "LC 116/2003, art. 3º.", "ISS"],
    ["Segundo a Súmula Vinculante 31, é inconstitucional a incidência de ISS sobre:", ["leasing financeiro.", "locação de bens móveis.", "serviços de informática.", "serviços bancários.", "construção civil."], 1, "Locação não é prestação de serviço (obrigação de dar).", "ISS"],
    ["Quanto às exportações e importações de serviços, o ISS:", ["incide nas duas.", "não incide na exportação, mas incide sobre serviço vindo do exterior.", "incide na exportação apenas.", "não incide em nenhuma.", "depende do Senado."], 1, "LC 116/2003, art. 1º, §1º e art. 2º, I.", "ISS"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: "TRIB15-" + String(i + 1).padStart(2, "0"), disc: "TRIB", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · Aula 15" }));
  [
    ["IPTU progressivo", "Valor: após EC 29/2000. Tempo: função social (art. 182)"],
    ["IPTU", "Valor venal; lançamento de ofício; base exceção à noventena"],
    ["Zona urbana (CTN, art. 32)", "2 de 5 melhoramentos"],
    ["ITBI", "Inter vivos, onerosa, imóveis; Município da situação"],
    ["ITBI imune", "Capital e reorganização societária, salvo atividade imobiliária preponderante"],
    ["Tema 1.124", "ITBI só com o registro"],
    ["ISS alíquotas", "Mínima 2%, máxima 5%"],
    ["ISS local", "Estabelecimento prestador, salvo exceções da LC 116"],
    ["SV 31", "Sem ISS na locação de bens móveis"]
  ].forEach((f, i) => C.flashcards.push({ id: "FTRIB15-" + (i + 1), disc: "TRIB", f: f[0], b: f[1] }));
})(window.CONTEUDO);
