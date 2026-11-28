/* Reforma Tributária · aprofundamento (texto próprio, EC 132/2023 e LC 214/2025). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
MAIS("REF-A00", [
  ["O novo modelo em uma tabela", `<table class="rt"><tr><th>Tributo</th><th>Competência</th><th>Substitui</th></tr>
<tr><td><b>CBS</b> (Contribuição sobre Bens e Serviços)</td><td>União</td><td>PIS e Cofins</td></tr>
<tr><td><b>IBS</b> (Imposto sobre Bens e Serviços)</td><td>Estados, DF e Municípios, compartilhado, gerido pelo Comitê Gestor</td><td>ICMS e ISS</td></tr>
<tr><td><b>IS</b> (Imposto Seletivo)</td><td>União</td><td>parte da função extrafiscal do IPI</td></tr></table>
<p>CBS e IBS formam o <b>IVA dual</b>: mesma base, mesmas regras gerais (fato gerador, base, sujeitos passivos, imunidades, regimes), legislação única (LC 214/2025) e alíquotas próprias de cada ente.</p>`],
  ["Linha do tempo para decorar", `<table class="rt"><tr><th>Ano</th><th>Marco</th></tr>
<tr><td>2026</td><td>teste: CBS 0,9% e IBS 0,1%, compensáveis com PIS/Cofins</td></tr>
<tr><td>2027</td><td>CBS integral; PIS e Cofins extintos; IPI com alíquota zero (exceto produtos com industrialização na ZFM); início do IS</td></tr>
<tr><td>2027–2028</td><td>IBS de 0,1% (0,05% estadual e 0,05% municipal)</td></tr>
<tr><td>2029–2032</td><td>ICMS e ISS reduzidos a 90%, 80%, 70% e 60%; IBS sobe na mesma medida</td></tr>
<tr><td>2033</td><td>ICMS e ISS extintos; modelo novo completo</td></tr></table>
${T("Cai muito", "hot", "Princípios novos do sistema tributário (art. 145, § 3º, da CF): simplicidade, transparência, justiça tributária, cooperação e defesa do meio ambiente.")}`]
]);
MAIS("REF-A01", [
  ["Imunidades e não incidência", `<ul><li><b>Exportações</b>: imunes, com manutenção dos créditos. Vale para bens e serviços.</li><li>Imunidades do art. 150, VI (templos, partidos, entidades sindicais de trabalhadores, instituições de educação e assistência sem fins lucrativos, livros e jornais, fonogramas de artistas brasileiros) também se aplicam ao IBS e à CBS.</li><li>Comunicação por rádio e TV de recepção livre e gratuita: imune.</li><li>Ouro como ativo financeiro: só IOF-Ouro.</li><li>Não incidência: fornecimento de bens e serviços entre pessoas sem caráter oneroso (com exceções), transferências de bens entre estabelecimentos do mesmo contribuinte, entre outras previstas na LC 214.</li></ul>`],
  ["Fato gerador: quando se considera ocorrido", `<p>Regra geral: no momento do <b>fornecimento</b> do bem ou serviço, mesmo em operações de execução continuada (por parcela). Pagamentos antecipados geram antecipação de recolhimento conforme a lei.</p>
${T("Pegadinha", "trap", "\"Bem\" na LC 214 inclui bens materiais, imateriais e direitos. \"Serviço\" é tudo o que não for bem. Acabou a disputa entre mercadoria (ICMS) e serviço (ISS).")}`]
]);
MAIS("REF-A02", [
  ["Alíquotas: como funcionam", `<ul><li>Cada ente fixa sua alíquota por lei própria (União para a CBS; Estado e Município para suas parcelas do IBS). A alíquota é a mesma para todos os bens e serviços, salvo exceções da LC.</li><li>Na ausência de lei do ente, aplica-se a <b>alíquota de referência</b> fixada pelo Senado.</li><li>Base de cálculo: valor da operação, sem incluir IBS, CBS e IPI (cálculo "por fora"). O IS integra a base do IBS e da CBS.</li><li>Destino: a arrecadação vai para o ente do <b>local do consumo</b>, e não da produção, o que acaba com a guerra fiscal.</li></ul>`],
  ["Reduções de alíquota", `<table class="rt"><tr><th>Redução</th><th>Exemplos</th></tr>
<tr><td>Alíquota zero</td><td>Cesta Básica Nacional, certos medicamentos e dispositivos médicos, produtos hortícolas, frutas e ovos, automóveis para pessoas com deficiência e taxistas, serviços do ProUni</td></tr>
<tr><td>60%</td><td>educação, saúde, dispositivos médicos e medicamentos, alimentos fora da cesta, produtos agropecuários e insumos, higiene e limpeza para baixa renda, produções artísticas e culturais, segurança nacional</td></tr>
<tr><td>30%</td><td>profissões intelectuais de natureza científica, literária ou artística, regulamentadas e fiscalizadas por conselho (advogados, contadores, engenheiros, entre outras)</td></tr></table>
${T("Cai muito", "hot", "A redução de 30% só vale para quem exerce a profissão regulamentada e é fiscalizado por conselho profissional. A redução de 60% e a alíquota zero dependem dos anexos da LC 214.")}`]
]);
MAIS("REF-A03", [
  ["Não cumulatividade plena", `<ul><li>O contribuinte toma crédito de IBS e CBS sobre <b>todas</b> as aquisições de bens e serviços, salvo as de uso ou consumo pessoal (lista da lei).</li><li>O crédito depende, em regra, do <b>pagamento</b> do tributo na etapa anterior.</li><li>Créditos de IBS só abatem IBS, e de CBS só abatem CBS.</li><li>Saldo credor: pode ser compensado ou ressarcido nos prazos da lei.</li></ul>`],
  ["Split payment e modalidades de extinção", `<p>Modalidades de extinção dos débitos: compensação com créditos, pagamento pelo contribuinte, <b>recolhimento na liquidação financeira</b> (split payment), recolhimento pelo adquirente e pagamento por responsável.</p>
<p>No <b>split payment</b>, quando o adquirente paga por meio eletrônico (Pix, cartão, boleto), o tributo é separado e enviado direto ao fisco no momento da liquidação. Isso reduz sonegação e inadimplência.</p>
${T("Dica", "tip", "Pense no split payment como um \"desvio automático\" do imposto no meio do pagamento. O fornecedor recebe o valor líquido, e o crédito do adquirente fica garantido.")}`]
]);
MAIS("REF-A04", [
  ["Quem é contribuinte", `<ul><li>Fornecedor que realiza operações com habitualidade ou em volume que caracterize atividade econômica, inclusive quem fornece de forma eventual em certos casos.</li><li>Adquirente, na importação.</li><li><b>Nanoempreendedor</b>: pessoa física com receita bruta anual inferior a 50% do limite do MEI não é contribuinte, salvo opção.</li><li>Plataformas digitais (marketplaces) são responsáveis solidárias e podem recolher pelo fornecedor estrangeiro ou não inscrito.</li></ul>`],
  ["Simples Nacional na reforma", `<ul><li>A empresa do Simples continua recolhendo IBS e CBS dentro do DAS, com crédito limitado ao valor efetivamente pago.</li><li>Pode optar por recolher IBS e CBS <b>por fora</b> do Simples, pelo regime regular, para transferir crédito integral aos clientes.</li><li>O MEI segue com valores fixos mensais.</li></ul>
${T("Pegadinha", "trap", "A opção pelo regime regular de IBS e CBS não tira a empresa do Simples. Ela só muda o recolhimento desses dois tributos.")}`]
]);
MAIS("REF-A05", [
  ["Cashback e Cesta Básica", `<ul><li><b>Cashback</b>: devolução a famílias do CadÚnico com renda per capita de até meio salário mínimo. 100% da CBS e 20% do IBS no gás de cozinha, na energia elétrica, na água e no esgoto; 20% para CBS e IBS nos demais bens e serviços, salvo exceções. Entes podem ampliar os percentuais do IBS por lei própria.</li><li><b>Cesta Básica Nacional</b>: alíquota zero para os produtos listados (arroz, feijão, leite, carnes, ovos, entre outros).</li></ul>`],
  ["Imposto Seletivo", `<ul><li>Incide uma única vez sobre bens e serviços prejudiciais à saúde ou ao meio ambiente: veículos, embarcações e aeronaves; produtos fumígenos; bebidas alcoólicas; bebidas açucaradas; bens minerais extraídos; concursos de prognósticos e fantasy sport.</li><li>Não incide sobre exportações (exceto na extração de minerais), energia elétrica e telecomunicações.</li><li>Pode ter alíquota ad valorem ou específica. Integra a base do IBS e da CBS.</li></ul>
${T("Cai muito", "hot", "O IS tem função extrafiscal (desestimular consumo). Na extração mineral, incide mesmo na exportação. A EC 132 permite até 1% do valor de mercado, e a LC 214 fixou 0,25%.")}`]
]);
MAIS("REF-A09", [
  ["Comitê Gestor do IBS", `<ul><li>Entidade pública de regime especial, com independência técnica, administrativa e financeira.</li><li>Funções: editar o regulamento do IBS, uniformizar a interpretação, arrecadar, compensar e distribuir o produto aos entes, e decidir o contencioso administrativo.</li><li>Conselho Superior com 27 representantes dos Estados e DF e 27 dos Municípios.</li><li>A fiscalização e a cobrança continuam com as administrações tributárias de cada ente, de forma integrada.</li></ul>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "O Comitê Gestor não é autarquia federal nem órgão da União. A CBS é administrada pela RFB. As decisões do contencioso do IBS e da CBS devem ser harmonizadas.")]
]);
MAIS("REF-A14", [
  ["Fundos e compensações", `<ul><li><b>Fundo de Compensação de Benefícios Fiscais</b> (2025 a 2032): compensa empresas que tinham benefícios de ICMS concedidos até 2032.</li><li><b>Fundo Nacional de Desenvolvimento Regional</b>: aportes da União a partir de 2029, para reduzir desigualdades regionais, substituindo a guerra fiscal.</li><li><b>Transição federativa</b> da distribuição do IBS ao longo de cerca de 50 anos (de 2029 a 2077), para preservar a receita dos entes que perdem com o princípio do destino.</li></ul>`],
  ["Saldos credores antigos", `<p>Os saldos credores de ICMS existentes ao fim de 2032 poderão ser compensados com o IBS, em parcelas, ou ressarcidos, conforme a LC. Os créditos de PIS e Cofins acumulados até 2026 podem ser compensados com outros tributos federais ou com a CBS, ou ressarcidos.</p>`]
]);
})();
