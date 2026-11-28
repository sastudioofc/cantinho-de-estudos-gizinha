/* Legislação Tributária · IRPJ, ITR, IOF, CIDE, CSLL, PIS/COFINS (texto próprio). */
(function (C) {
  const R = (id, titulo, fonte, secoes) => C.resumos.push({ id, disc: "LEGT", titulo, fonte, secoes });
  R("LEGT-A07", "Aulas 07 e 08 · IRPJ: contribuintes, fato gerador e lucro real", "Estratégia · Legislação Tributária · Aulas 07 e 08", [
    { h: "1. Contribuintes", html: `
<p>Pessoas jurídicas de direito privado domiciliadas no país e as <b>equiparadas</b>: empresas individuais (firma individual e pessoa física que explora atividade econômica habitual em nome próprio com fim de lucro), <b>sociedades em conta de participação</b> (SCP), entre outras. Imunes e isentas continuam com obrigações acessórias.</p>` },
    { h: "2. Fato gerador, alíquotas e períodos", html: `
<ul><li>Fato gerador: aquisição de disponibilidade econômica ou jurídica de renda e proventos.</li>
<li>Período de apuração <b>trimestral</b> (31/3, 30/6, 30/9, 31/12). No lucro real, opção pelo <b>anual</b> com estimativas mensais.</li>
<li>Alíquota de <b>15%</b> sobre o lucro (real, presumido ou arbitrado) + <b>adicional de 10%</b> sobre a parcela que exceder <b>R$ 20.000 × número de meses</b> do período (R$ 60 mil no trimestre, R$ 240 mil no ano). O adicional vai inteiro para a União, sem deduções.</li></ul>` },
    { h: "3. Lucro real", html: `
<p>Lucro líquido contábil ajustado por <b>adições</b>, <b>exclusões</b> e <b>compensações</b> (escrituração no LALUR / e-Lalur).</p>
<div class="call trap"><span class="ic">Compensação de prejuízo</span><span>Limitada a <b>30%</b> do lucro líquido ajustado, sem prazo para usar o saldo, desde que mantidos os livros e documentos.</span></div>
<p>Obrigados ao lucro real (exemplos): receita bruta do ano anterior acima de <b>R$ 78 milhões</b>; instituições financeiras e equiparadas; quem tem lucros do exterior; quem usufrui benefícios fiscais de isenção ou redução; factoring; quem pagou por estimativa mensal.</p>` }
  ]);
  R("LEGT-A09", "Aulas 09 e 10 · Lucro presumido, arbitrado e outros temas do IR", "Estratégia · Legislação Tributária · Aulas 09 e 10", [
    { h: "1. Lucro presumido", html: `
<p>Opcional para PJ com receita bruta no ano anterior de até <b>R$ 78 milhões</b> (ou R$ 6,5 milhões × meses, se menos de 12), não obrigada ao real. Opção irretratável para o ano, pelo pagamento da primeira quota.</p>
<table class="rt"><tr><th>Percentual sobre a receita bruta</th><th>Atividade</th></tr>
<tr><td>1,6%</td><td>Revenda de combustíveis</td></tr>
<tr><td><b>8%</b> (regra geral)</td><td>Comércio, indústria, transporte de carga, serviços hospitalares</td></tr>
<tr><td>16%</td><td>Transporte que não seja de carga</td></tr>
<tr><td>32%</td><td>Serviços em geral, intermediação, administração e locação de bens, construção por empreitada só de mão de obra</td></tr></table>` },
    { h: "2. Lucro arbitrado e omissão de receitas", html: `
<p>Arbitrado quando a escrituração é imprestável, não há livros, o contribuinte opta indevidamente pelo presumido etc. Com receita conhecida: percentuais do presumido <b>acrescidos de 20%</b> (1,92%; 9,6%; 19,2%; 38,4%). O próprio contribuinte pode arbitrar quando conhecida a receita.</p>
<p>Presunções de <b>omissão de receita</b>: saldo credor de caixa, passivo fictício (obrigações já pagas ou inexistentes), suprimentos de caixa não comprovados, depósitos bancários de origem não comprovada.</p>` },
    { h: "3. Outros temas", html: `
<ul><li><b>Ganho de capital</b> da pessoa física: tributação definitiva, alíquotas progressivas de 15% a 22,5%.</li>
<li>Fundos de investimento: tabela regressiva de 22,5% a 15% conforme o prazo.</li>
<li>Atividade rural da PJ: mesmo IRPJ com 15% + adicional, com regras próprias de depreciação acelerada e compensação de prejuízos sem limite de 30%.</li></ul>` }
  ]);
  R("LEGT-A11", "Aulas 11 a 13 · ITR, IOF, CIDE, CSLL, PIS e COFINS", "Estratégia · Legislação Tributária · Aulas 11, 12 e 13", [
    { h: "1. ITR e IOF", html: `
<ul><li><b>ITR</b> (Lei 9.393/96): propriedade, domínio útil ou posse de imóvel rural em 1º de janeiro. Base: valor da terra nua tributável (VTNt). Alíquota pela área total e pelo <b>grau de utilização</b>. Áreas de preservação permanente e reserva legal são excluídas da área tributável. Declaração anual (DITR).</li>
<li><b>IOF</b>: crédito, câmbio, seguro, títulos e valores mobiliários, ouro ativo financeiro. Alíquotas alteráveis pelo Executivo dentro dos limites legais, sem anterioridade.</li></ul>` },
    { h: "2. CIDE e CSLL", html: `
<ul><li><b>CIDE-combustíveis</b>: importação e comercialização de petróleo, gás e derivados e álcool. Alíquota pode ser reduzida e restabelecida pelo Executivo, sem anterioridade anual. 29% repassados aos Estados (que repassam 25% aos Municípios).</li>
<li><b>CIDE-remessas</b> (Lei 10.168/2000): 10% sobre valores pagos ao exterior por royalties, assistência técnica e transferência de tecnologia.</li>
<li><b>CSLL</b>: contribuição sobre o lucro, mesmas regras de apuração do IRPJ. Alíquota geral de <b>9%</b> (instituições financeiras têm alíquotas maiores). Respeita a noventena.</li></ul>` },
    { h: "3. PIS e COFINS", html: `
<table class="rt"><tr><th>Regime</th><th>Quem</th><th>PIS</th><th>COFINS</th></tr>
<tr><td><b>Cumulativo</b></td><td>Em regra, lucro presumido e arbitrado</td><td>0,65%</td><td>3%</td></tr>
<tr><td><b>Não cumulativo</b></td><td>Em regra, lucro real (com créditos)</td><td>1,65%</td><td>7,6%</td></tr></table>
<p>Incidem sobre a receita (faturamento). Também na importação (PIS/COFINS-Importação). ICMS não integra a base (STF, Tema 69). <b>Extinção em 2027</b>, substituídos pela CBS.</p>` }
  ]);
  const Q = [
    ["São equiparadas a pessoa jurídica para fins do IRPJ:", ["as associações de moradores.", "as sociedades em conta de participação.", "os condomínios residenciais.", "as pessoas físicas assalariadas.", "os espólios."], 1, "RIR: empresas individuais e SCP, entre outras.", "Contribuintes", "LEGT07"],
    ["O adicional do IRPJ incide à alíquota de 10% sobre a parcela do lucro que exceder, no trimestre:", ["R$ 20.000.", "R$ 60.000.", "R$ 120.000.", "R$ 240.000.", "R$ 78.000.000."], 1, "R$ 20 mil × 3 meses.", "Alíquotas", "LEGT07"],
    ["No lucro real, a compensação de prejuízos fiscais de períodos anteriores:", ["é ilimitada.", "é limitada a 30% do lucro líquido ajustado.", "é vedada.", "só pode ocorrer em 5 anos.", "é limitada a 50%."], 1, "RIR, art. 261, III.", "Lucro real", "LEGT08"],
    ["Está obrigada ao lucro real a pessoa jurídica:", ["com receita bruta anual de R$ 10 milhões, comercial.", "cuja receita bruta no ano anterior tenha excedido R$ 78 milhões.", "optante pelo Simples.", "prestadora de serviços com receita de R$ 1 milhão.", "com prejuízo no ano anterior."], 1, "Lei 9.718/98, art. 14.", "Lucro real", "LEGT08"],
    ["Uma indústria sem atividade específica, no lucro presumido, aplica sobre a receita bruta o percentual de:", ["1,6%.", "8%.", "16%.", "32%.", "38,4%."], 1, "Regra geral de 8%.", "Lucro presumido", "LEGT09"],
    ["Prestadora de serviços em geral, no lucro arbitrado com receita conhecida, aplica o percentual de:", ["32%.", "38,4%.", "19,2%.", "9,6%.", "40%."], 1, "32% + 20% = 38,4%.", "Lucro arbitrado", "LEGT09"],
    ["Caracteriza presunção legal de omissão de receitas:", ["prejuízo contábil.", "passivo fictício, com obrigações já pagas ou inexistentes mantidas no balanço.", "distribuição de dividendos.", "aumento de capital com lucros.", "pagamento de tributos."], 1, "Também saldo credor de caixa e depósitos de origem não comprovada.", "Lucro arbitrado", "LEGT09"],
    ["A alíquota geral da CSLL é de:", ["9%.", "15%.", "20%.", "25%.", "3%."], 0, "Instituições financeiras têm alíquotas maiores.", "CSLL", "LEGT12"],
    ["No regime não cumulativo, as alíquotas de PIS e COFINS são, respectivamente:", ["0,65% e 3%.", "1,65% e 7,6%.", "1% e 4%.", "2% e 8%.", "0,65% e 7,6%."], 1, "Cumulativo: 0,65% e 3%.", "PIS/COFINS", "LEGT13"],
    ["Em regra, submete-se ao regime cumulativo de PIS e COFINS a pessoa jurídica tributada pelo:", ["lucro real.", "lucro presumido.", "Simples Nacional, sempre com créditos.", "regime de caixa obrigatório.", "lucro real anual."], 1, "Presumido e arbitrado: cumulativo.", "PIS/COFINS", "LEGT13"],
    ["A base de cálculo do ITR é:", ["o valor venal total do imóvel.", "o valor da terra nua tributável.", "a produção anual.", "a área construída.", "o valor do contrato de arrendamento."], 1, "Lei 9.393/96.", "ITR e IOF", "LEGT11"],
    ["A CIDE-remessas incide sobre:", ["importação de combustíveis.", "valores pagos ao exterior a título de royalties e transferência de tecnologia.", "lucro das empresas.", "folha de salários.", "propriedade rural."], 1, "Lei 10.168/2000, alíquota de 10%.", "CIDE", "LEGT12"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: q[5] + "-" + String(20 + i + 1).padStart(2, "0"), res: q[5] === "LEGT08" ? "LEGT-A07" : q[5] === "LEGT10" ? "LEGT-A09" : (q[5] === "LEGT12" || q[5] === "LEGT13") ? "LEGT-A11" : undefined, disc: "LEGT", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · " + q[5].replace("LEGT", "Aula ") }));
  [
    ["Equiparadas a PJ (IRPJ)", "Empresas individuais e SCP"],
    ["IRPJ", "15% + adicional de 10% acima de R$ 20 mil × meses"],
    ["Prejuízo fiscal", "Compensação limitada a 30% do lucro ajustado"],
    ["Lucro real obrigatório", "Receita acima de R$ 78 mi, financeiras, lucro no exterior, benefícios, factoring"],
    ["Presunção (presumido)", "1,6% combustível; 8% regra; 16% transporte passageiros; 32% serviços"],
    ["Arbitrado", "Percentuais do presumido + 20%"],
    ["CSLL", "9% (geral)"],
    ["PIS/COFINS", "Cumulativo 0,65%/3%; não cumulativo 1,65%/7,6%"]
  ].forEach((f, i) => C.flashcards.push({ id: "FLEGT07-" + (i + 1), disc: "LEGT", f: f[0], b: f[1] }));
})(window.CONTEUDO);
