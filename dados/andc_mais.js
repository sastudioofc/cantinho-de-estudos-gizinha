/* Análise das Demonstrações Contábeis · aprofundamento com exemplos (texto próprio). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
const M = (id, h, html, dica) => MAIS(id, [[h, html + (dica || "")]]);
M("ANDC-A00", "Explicação e exemplos", `<p>Antes de analisar, padronize: reclassifique contas (duplicatas descontadas para o passivo, por exemplo), separe itens operacionais e financeiros e ajuste valores a uma mesma data.</p>
<ul><li><b>Análise vertical</b>: cada conta como % de um total (ativo total ou receita líquida). Mostra a estrutura.</li><li><b>Análise horizontal</b>: evolução de cada conta ao longo do tempo, com base 100. Mostra tendências.</li></ul>
<p>Exemplo: receita 1.000 em X1 e 1.200 em X2 → AH = 120 (crescimento de 20%). Se o CMV foi 600 em X2, AV do CMV = 50%.</p>`);
M("ANDC-A01", "Explicação e exemplos", `<p>Balanço (posição em uma data), DRE (desempenho no período), DFC (geração e uso de caixa), DMPL (mudanças no PL), DVA (riqueza gerada e distribuída) e notas explicativas. Para análise, use as demonstrações de pelo menos 3 exercícios e compare com o setor.</p>`);
M("ANDC-A02", "Explicação e exemplos", `<ul><li>ROA = lucro líquido / ativo (ou lucro operacional / ativo, conforme o autor).</li><li>ROE = lucro líquido / PL.</li><li><b>Grau de alavancagem financeira (GAF)</b> = ROE / ROA. Se maior que 1, a dívida está aumentando o retorno do sócio.</li><li>Du Pont: ROA = margem × giro. ROE = margem × giro × (ativo/PL).</li><li>EBITDA = lucro operacional + depreciação e amortização. Margem EBITDA = EBITDA / receita líquida.</li></ul>
<p>Exemplo: lucro 100, ativo 1.000, PL 500. ROA = 10%; ROE = 20%; GAF = 2.</p>`,
T("Cai muito", "hot", "Alavancagem financeira favorável ocorre quando o retorno sobre o ativo supera o custo da dívida."));
M("ANDC-A03", "Explicação e exemplos", `<p>Exemplo: AC 500 (estoques 200, disponível 50), RLP 100, PC 400, PNC 200.</p>
<ul><li>Corrente = 500/400 = 1,25.</li><li>Seca = (500 − 200)/400 = 0,75.</li><li>Imediata = 50/400 = 0,125.</li><li>Geral = (500 + 100)/(400 + 200) = 1,0.</li></ul>`,
T("Pegadinha", "trap", "Liquidez corrente alta pode esconder estoques encalhados. Por isso a seca exclui os estoques, que são o item menos líquido do circulante."));
M("ANDC-A04", "Explicação e exemplos", `<ul><li><b>Margem de contribuição unitária</b> = preço − custos e despesas variáveis unitários.</li><li><b>Ponto de equilíbrio contábil</b> (em unidades) = custos e despesas fixos / MC unitária.</li><li>PE econômico = (fixos + lucro desejado ou custo de oportunidade) / MCu. PE financeiro = (fixos − depreciação) / MCu.</li><li>Margem de segurança = (vendas atuais − vendas no PE) / vendas atuais.</li></ul>
<p>Exemplo: preço 50, variável 30, fixos 40.000. MCu = 20; PE = 2.000 unidades. Vendendo 2.500, margem de segurança = 20%.</p>`,
T("Dica", "tip", "Ordem dos pontos de equilíbrio: financeiro ≤ contábil ≤ econômico."));
M("ANDC-A05", "Explicação e exemplos", `<p>Sequência: orçamento de vendas → produção → matéria-prima, mão de obra e custos indiretos → custo dos produtos vendidos → despesas operacionais → orçamento de caixa → DRE e balanço projetados. O orçamento de vendas é o ponto de partida porque todos os outros dependem do volume previsto.</p>`);
M("ANDC-A06", "Explicação e exemplos", `<ul><li>PME (prazo médio de estocagem) = estoque médio / CMV × 360.</li><li>PMR (recebimento) = clientes médios / vendas brutas × 360.</li><li>PMP (pagamento) = fornecedores médios / compras × 360.</li><li>Ciclo operacional = PME + PMR. Ciclo financeiro = PME + PMR − PMP.</li></ul>
<p>Exemplo: estoque médio 100, CMV 600 → PME = 60 dias. Clientes 150, vendas 1.800 → PMR = 30. Fornecedores 80, compras 720 → PMP = 40. Ciclo financeiro = 50 dias.</p>`);
M("ANDC-A07", "Explicação e exemplos", `<ul><li>Reclassifica o balanço em contas <b>erráticas</b> (financeiras de curto prazo), <b>cíclicas</b> (operacionais) e <b>permanentes</b> (longo prazo e PL).</li><li><b>CDG</b> (capital de giro) = passivo permanente − ativo permanente.</li><li><b>NCG</b> (necessidade de capital de giro) = ativo cíclico − passivo cíclico.</li><li><b>T</b> (saldo de tesouraria) = ativo errático − passivo errático = CDG − NCG.</li></ul>
<p>Situação sólida: CDG &gt; 0, NCG &gt; 0 e T &gt; 0. Efeito tesoura: a NCG cresce mais rápido que o CDG e o T fica cada vez mais negativo.</p>`,
T("Cai muito", "hot", "T negativo indica dependência de empréstimos de curto prazo para financiar a operação."));
})();
