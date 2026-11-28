/* Análise das Demonstrações Contábeis (texto próprio, sem cópia do material do curso). */
ADD("ANDC", "Análise das Demonstrações Contábeis", [
 [0, "Noções de contabilidade para análise", [
  ["Base mínima", `<p>A análise parte do <b>Balanço Patrimonial</b> (posição em uma data) e da <b>DRE</b> (desempenho no período). Antes de calcular índices, o analista <b>padroniza</b> as demonstrações: reclassifica contas (ex.: duplicatas descontadas para o passivo, despesas antecipadas fora do ativo de liquidez), agrupa por natureza e confere a consistência entre exercícios.</p>
<p>Equação: Ativo = Passivo + PL. Capital de terceiros (passivo exigível) x capital próprio (PL).</p>`]],
  [["Na padronização para análise, as duplicatas descontadas costumam ser reclassificadas para:", ["o ativo circulante, somando aos clientes.", "o passivo circulante, como financiamento.", "o PL.", "o ativo não circulante.", "a DRE."], 1, "Representam obrigação com o banco."],
   ["O objetivo da padronização das demonstrações é:", ["aumentar o lucro.", "tornar as demonstrações comparáveis e adequadas à análise.", "substituir a auditoria.", "eliminar o passivo.", "atender ao fisco apenas."], 1, "Comparabilidade entre períodos e empresas."]],
  [["Padronização", "Reclassificar contas para comparar"], ["Duplicatas descontadas", "Na análise, vão para o passivo"]]],

 [1, "Noções de demonstrações contábeis", [
  ["Demonstrações e uso", `<ul><li>BP: estrutura patrimonial e liquidez.</li><li>DRE: formação do resultado (receita líquida, lucro bruto, operacional, líquido).</li><li>DFC: geração e uso de caixa (operacional, investimento, financiamento).</li><li>DVA: riqueza gerada e distribuída.</li><li>DMPL: mutações do patrimônio líquido.</li></ul>
<p>Para análise de liquidez e endividamento usa-se o BP; para rentabilidade, BP + DRE.</p>`]],
  [["Para calcular a rentabilidade do patrimônio líquido, combinam-se dados da:", ["DFC e DVA.", "DRE e BP.", "DMPL apenas.", "DVA e DRE.", "nota explicativa apenas."], 1, "Lucro (DRE) sobre PL (BP)."]],
  [["Rentabilidade", "DRE + BP"], ["Liquidez", "BP"]]],

 [2, "Rentabilidade, alavancagem e EBITDA", [
  ["Retornos", `<ul><li><b>ROA</b> (retorno sobre o ativo) = lucro operacional (ou líquido) / ativo.</li><li><b>ROE</b> (retorno sobre o PL) = lucro líquido / PL.</li><li><b>DuPont</b>: ROA = margem líquida × giro do ativo (lucro/vendas × vendas/ativo). ROE = ROA × multiplicador de alavancagem (ativo/PL).</li><li><b>Grau de alavancagem financeira</b> = ROE / ROA. Se GAF &gt; 1, o capital de terceiros custa menos do que rende: alavancagem favorável.</li><li><b>EBITDA (LAJIDA)</b>: lucro antes de juros, impostos, depreciação e amortização; aproxima a geração operacional de caixa.</li><li>Análise vertical (participação no total) e horizontal (evolução no tempo).</li></ul>`]],
  [["Margem líquida de 5% e giro do ativo de 2 resultam em ROA de:", ["2,5%", "7%", "10%", "3%", "40%"], 2, "DuPont: 5% × 2."],
   ["ROE de 18% e ROA de 12% indicam GAF de:", ["0,67", "1,5", "6", "30", "1"], 1, "18/12; alavancagem favorável."],
   ["Lucro operacional 400; depreciação 100; o EBITDA (ignorando outros ajustes) é:", ["300", "400", "500", "100", "600"], 2, "Soma-se a depreciação ao LAJIR."]],
  [["DuPont", "ROA = margem × giro"], ["GAF", "ROE / ROA; > 1 é favorável"], ["EBITDA", "LAJIR + depreciação e amortização"]]],

 [3, "Indicadores de liquidez", [
  ["Fórmulas", `<table class="rt"><tr><th>Índice</th><th>Fórmula</th></tr>
<tr><td>Imediata</td><td>Disponível / PC</td></tr>
<tr><td>Seca</td><td>(AC − estoques) / PC</td></tr>
<tr><td>Corrente</td><td>AC / PC</td></tr>
<tr><td>Geral</td><td>(AC + RLP) / (PC + PNC)</td></tr></table>
<p>Índice maior que 1 indica folga; muito alto pode significar recursos ociosos. A liquidez seca exclui estoques por serem menos líquidos (algumas bancas excluem também despesas antecipadas).</p>`]],
  [["AC 520; PC 500; estoques 120; disponível 50. A liquidez corrente é:", ["0,8", "1,04", "1,2", "0,1", "1,5"], 1, "520/500."],
   ["AC 520; PC 500; estoques 120; disponível 50. A liquidez seca é:", ["0,8", "1,04", "0,1", "1,2", "0,24"], 0, "(520 − 120)/500."],
   ["A liquidez geral considera, além dos itens circulantes:", ["o imobilizado.", "o realizável e o exigível de longo prazo.", "o PL.", "as receitas futuras.", "o intangível."], 1, "Visão de longo prazo."]],
  [["Liquidez seca", "(AC − estoques)/PC"], ["Liquidez geral", "(AC + RLP)/(PC + PNC)"]]],

 [4, "Margem de contribuição, ponto de equilíbrio e estrutura de capital", [
  ["Custos e equilíbrio", `<ul><li><b>Margem de contribuição unitária</b> = preço − custos e despesas variáveis unitários.</li><li><b>PE contábil</b> = custos e despesas fixos / MCu (lucro zero).</li><li><b>PE econômico</b> = (fixos + lucro desejado ou custo de oportunidade) / MCu.</li><li><b>PE financeiro</b> = (fixos − depreciação e outros gastos não desembolsáveis + dívidas a pagar) / MCu.</li><li>GAO = %Δ lucro operacional / %Δ vendas; GAF = %Δ lucro líquido / %Δ LAJIR; GAT = GAO × GAF.</li><li>Estrutura de capital: participação de capital de terceiros (CT/PL), composição do endividamento (PC/CT), imobilização do PL (ANC sem RLP / PL).</li></ul>`]],
  [["Preço R$ 50; custo variável R$ 30; custos fixos R$ 40.000. O ponto de equilíbrio contábil é:", ["800 un", "1.333 un", "2.000 un", "4.000 un", "1.000 un"], 2, "40.000/20."],
   ["Preço R$ 50; custo variável R$ 30; custos fixos R$ 40.000, dos quais R$ 10.000 são depreciação. O ponto de equilíbrio financeiro (sem dívidas) é:", ["1.000 un", "1.500 un", "2.000 un", "2.500 un", "500 un"], 1, "(40.000 − 10.000)/20."],
   ["O índice de composição do endividamento mede:", ["quanto do PL está imobilizado.", "a parcela das dívidas que vence no curto prazo.", "a liquidez imediata.", "o giro do ativo.", "a margem líquida."], 1, "PC / capital de terceiros."]],
  [["MCu", "Preço − variáveis"], ["PE contábil", "Fixos / MCu"], ["PE financeiro", "(Fixos − não desembolsáveis)/MCu"], ["Composição do endividamento", "PC / capital de terceiros"]]],

 [5, "Orçamento empresarial", [
  ["Sequência", `<p>Orçamento de <b>vendas</b> (ponto de partida) → produção → materiais, mão de obra e custos indiretos → despesas operacionais → orçamento de <b>caixa</b> → demonstrações projetadas (DRE e BP). Tipos: estático (um nível de atividade), flexível (vários níveis), base zero (justifica todos os gastos a cada período), contínuo (rolling).</p>`]],
  [["O orçamento que exige justificar todas as despesas desde o zero, sem partir do histórico, é o:", ["estático.", "flexível.", "base zero.", "incremental.", "contínuo."], 2, "Não parte do ano anterior."],
   ["A peça inicial do orçamento empresarial é, em regra, o orçamento de:", ["caixa.", "vendas.", "capital.", "produção.", "despesas."], 1, "Define o volume das demais."]],
  [["Base zero", "Justifica tudo do zero"], ["Primeira peça", "Orçamento de vendas"]]],

 [6, "Ciclo operacional e ciclo financeiro", [
  ["Prazos médios", `<ul><li>PME (estocagem) = estoque médio / CMV × 360.</li><li>PMR (recebimento) = clientes médios / vendas a prazo (ou brutas) × 360.</li><li>PMP (pagamento) = fornecedores médios / compras × 360.</li><li><b>Ciclo operacional</b> = PME + PMR. <b>Ciclo financeiro (de caixa)</b> = ciclo operacional − PMP.</li><li>Ciclo econômico = PME (da compra à venda).</li></ul>`]],
  [["PME 60, PMR 45, PMP 50 dias. O ciclo financeiro é:", ["55 dias", "105 dias", "155 dias", "35 dias", "65 dias"], 0, "105 − 50."],
   ["Estoque médio R$ 30.000 e CMV anual R$ 180.000. O PME (ano comercial) é:", ["30 dias", "60 dias", "90 dias", "6 dias", "120 dias"], 1, "30.000/180.000 × 360."]],
  [["Ciclo operacional", "PME + PMR"], ["Ciclo financeiro", "PME + PMR − PMP"]]],

 [7, "Análise do capital de giro (modelo Fleuriet)", [
  ["Modelo dinâmico", `<ul><li>Separa o circulante em <b>operacional (cíclico)</b> e <b>financeiro (errático)</b>.</li><li><b>NCG</b> (necessidade de capital de giro) = ativo circulante operacional − passivo circulante operacional (clientes + estoques − fornecedores − salários/tributos a pagar).</li><li><b>Saldo de tesouraria (T)</b> = ativo circulante financeiro − passivo circulante financeiro (caixa − empréstimos de curto prazo).</li><li><b>CDG</b> (capital de giro) = passivo não circulante + PL − ativo não circulante. Relação: <b>CDG = NCG + T</b>.</li><li>T negativo e crescente: <b>efeito tesoura</b> (empresa financia a operação com dívida de curto prazo).</li></ul>`]],
  [["Clientes 300, estoques 200, fornecedores 250, salários a pagar 50. A NCG é:", ["200", "500", "300", "800", "150"], 0, "500 − 300."],
   ["Se CDG = 150 e NCG = 200, o saldo de tesouraria é:", ["350", "50", "−50", "−350", "0"], 2, "T = CDG − NCG."],
   ["O efeito tesoura caracteriza-se por:", ["saldo de tesouraria positivo e crescente.", "saldo de tesouraria negativo e crescente em valor absoluto.", "NCG negativa.", "CDG igual à NCG.", "liquidez imediata alta."], 1, "Dependência de crédito de curto prazo."]],
  [["NCG", "ACO − PCO"], ["CDG = NCG + T", "T = ACF − PCF"], ["Efeito tesoura", "T cada vez mais negativo"]]]
]);
