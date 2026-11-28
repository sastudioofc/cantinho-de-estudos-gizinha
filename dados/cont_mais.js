/* Contabilidade Geral · aprofundamento com exemplos numéricos (texto próprio). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
MAIS("CONT-A00", [
  ["Explicação", `<p>Contabilidade é a ciência que estuda o <b>patrimônio</b> das entidades: registra, controla e informa suas variações. O <b>objeto</b> é o patrimônio; o <b>objetivo</b> é fornecer informação útil para decisões; o <b>campo de aplicação</b> são as entidades (aziendas), com ou sem fins lucrativos.</p>
<ul><li><b>Técnicas contábeis</b>: escrituração, demonstrações contábeis, auditoria e análise de balanços.</li><li><b>Usuários</b>: internos (gestores) e externos (investidores, credores, governo/fisco).</li><li><b>Exercício social</b>: período de 12 meses, que não precisa coincidir com o ano civil (exceto quando a lei exige).</li></ul>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Objeto (patrimônio) x objetivo (informação útil). A FGV troca os dois. Escrituração é técnica, não objetivo.")]
]);
MAIS("CONT-A01", [
  ["Situações líquidas com exemplos", `<p>Equação: <b>Ativo = Passivo + Patrimônio Líquido</b> (A = P + PL). Logo, PL = A − P.</p>
<table class="rt"><tr><th>Situação</th><th>Condição</th><th>Exemplo</th></tr>
<tr><td>Positiva (superavitária)</td><td>A &gt; P → PL &gt; 0</td><td>A 100, P 60, PL 40</td></tr>
<tr><td>Nula</td><td>A = P → PL = 0</td><td>A 100, P 100</td></tr>
<tr><td>Negativa (passivo a descoberto)</td><td>A &lt; P → PL &lt; 0</td><td>A 100, P 130, PL −30</td></tr>
<tr><td>Inexistência de passivo</td><td>P = 0 → A = PL</td><td>A 100, PL 100</td></tr></table>
<p><b>Origens</b> de recursos: Passivo + PL (capital de terceiros e próprio). <b>Aplicações</b>: Ativo. Por isso o total de origens é sempre igual ao de aplicações.</p>`],
  ["Como a FGV cobra", T("Dica", "tip", "Capital próprio = PL. Capital de terceiros = Passivo exigível. Capital total à disposição = Passivo + PL = Ativo. Capital investido = Ativo.")]
]);
MAIS("CONT-A02", [
  ["Débito e crédito sem decorar", `<table class="rt"><tr><th>Grupo</th><th>Aumenta com</th><th>Diminui com</th><th>Saldo normal</th></tr>
<tr><td>Ativo</td><td>débito</td><td>crédito</td><td>devedor</td></tr>
<tr><td>Passivo e PL</td><td>crédito</td><td>débito</td><td>credor</td></tr>
<tr><td>Despesa</td><td>débito</td><td>crédito (encerramento)</td><td>devedor</td></tr>
<tr><td>Receita</td><td>crédito</td><td>débito (encerramento)</td><td>credor</td></tr></table>
<p><b>Retificadoras</b> têm saldo oposto ao do grupo: depreciação acumulada e perdas estimadas com créditos (no Ativo, saldo credor); ações em tesouraria e prejuízos acumulados (no PL, saldo devedor).</p>
<p>Contas <b>patrimoniais</b> (A, P, PL) continuam de um exercício para o outro; contas de <b>resultado</b> (receitas e despesas) são zeradas no fim do exercício.</p>`]
]);
MAIS("CONT-A03", [
  ["Fatos permutativos, modificativos e mistos", `<table class="rt"><tr><th>Fato</th><th>Efeito no PL</th><th>Exemplo</th></tr>
<tr><td>Permutativo</td><td>não altera</td><td>compra de máquina à vista (D Máquinas, C Caixa)</td></tr>
<tr><td>Modificativo aumentativo</td><td>aumenta</td><td>receita de serviço recebida (D Caixa, C Receita)</td></tr>
<tr><td>Modificativo diminutivo</td><td>diminui</td><td>pagamento de aluguel (D Despesa, C Caixa)</td></tr>
<tr><td>Misto aumentativo</td><td>aumenta, junto com permuta</td><td>recebimento de duplicata com juros (D Caixa 110, C Duplicatas 100, C Juros ativos 10)</td></tr>
<tr><td>Misto diminutivo</td><td>diminui, junto com permuta</td><td>pagamento de dívida com juros (D Fornecedores 100, D Juros passivos 10, C Caixa 110)</td></tr></table>
<p><b>Ato administrativo</b> (contrato de aluguel assinado, admissão de empregado) não altera o patrimônio e, em regra, não é contabilizado, salvo os relevantes registrados em contas de compensação.</p>`]
]);
MAIS("CONT-A04", [
  ["Lançamentos e livros", `<ul><li><b>Método das partidas dobradas</b>: para cada débito, há crédito de igual valor.</li><li>Fórmulas de lançamento: 1ª (1 débito e 1 crédito), 2ª (1 débito e vários créditos), 3ª (vários débitos e 1 crédito), 4ª (vários débitos e vários créditos).</li><li>Elementos do lançamento: local e data, conta debitada, conta creditada, histórico e valor.</li><li><b>Livro Diário</b>: obrigatório pela legislação comercial, registra em ordem cronológica. <b>Razão</b>: obrigatório pela legislação fiscal (para lucro real), registra por conta.</li><li>Hoje a escrituração é digital (ECD no SPED), assinada com certificado digital.</li></ul>`],
  ["Correção de erros", `<ul><li><b>Estorno</b>: lançamento inverso do errado, seguido do correto.</li><li><b>Lançamento de transferência</b>: corrige conta errada, transferindo o valor.</li><li><b>Lançamento complementar</b>: completa valor lançado a menor (ou reduz o lançado a maior).</li></ul>
${T("Pegadinha", "trap", "Rasura e entrelinhas são proibidas no Diário. A correção sempre se faz por novo lançamento.")}`]
]);
MAIS("CONT-A05", [
  ["Grupos do Balanço (Lei 6.404, arts. 178 a 182)", `<table class="rt"><tr><th>Ativo</th><th>Passivo e PL</th></tr>
<tr><td><b>Circulante</b>: disponível, créditos, estoques, despesas antecipadas que se realizam até o fim do exercício seguinte</td><td><b>Circulante</b>: obrigações que vencem até o fim do exercício seguinte</td></tr>
<tr><td><b>Não circulante</b>: realizável a longo prazo, investimentos, imobilizado e intangível</td><td><b>Não circulante</b>: obrigações de longo prazo</td></tr>
<tr><td></td><td><b>PL</b>: capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, ações em tesouraria e prejuízos acumulados</td></tr></table>
<p>As contas do Ativo são dispostas em ordem decrescente de liquidez. Se o ciclo operacional for maior que o exercício, a classificação segue o ciclo.</p>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "Créditos com pessoas ligadas (sociedades coligadas, controladas, diretores, acionistas) que não sejam negócios usuais vão para o <b>realizável a longo prazo</b>, mesmo que vençam em curto prazo.") +
   T("Pegadinha", "trap", "\"Lucros acumulados\" não pode ter saldo positivo no Balanço das S.A. ao fim do exercício: o lucro precisa ser destinado. Só \"Prejuízos acumulados\" aparece.")]
]);
MAIS("CONT-A06", [
  ["DRE com números", `<table class="rt"><tr><th>Linha</th><th>Valor</th></tr>
<tr><td>Receita bruta de vendas</td><td>1.000</td></tr>
<tr><td>(−) Devoluções, abatimentos e tributos sobre vendas</td><td>(150)</td></tr>
<tr><td><b>= Receita líquida</b></td><td>850</td></tr>
<tr><td>(−) CMV</td><td>(500)</td></tr>
<tr><td><b>= Lucro bruto</b></td><td>350</td></tr>
<tr><td>(−) Despesas com vendas, administrativas e outras; (+/−) resultado financeiro e equivalência</td><td>(150)</td></tr>
<tr><td><b>= Resultado antes do IR e CSLL</b></td><td>200</td></tr>
<tr><td>(−) IR e CSLL</td><td>(60)</td></tr>
<tr><td>(−) Participações (debêntures, empregados, administradores, partes beneficiárias)</td><td>(14)</td></tr>
<tr><td><b>= Lucro líquido</b></td><td>126</td></tr></table>`],
  ["Participações: a ordem importa", `<p>As participações são calculadas em sequência, cada uma sobre o lucro que sobrou depois de deduzir a anterior (e os prejuízos acumulados e o IR): <b>debêntures → empregados → administradores → partes beneficiárias</b>.</p>
${T("Pegadinha", "trap", "Descontos <b>incondicionais</b> reduzem a receita bruta. Descontos <b>condicionais</b> (por pagamento antecipado) são despesa financeira.")}`]
]);
MAIS("CONT-A07", [
  ["Cálculo do CMV", `<p><b>CMV = Estoque inicial + Compras líquidas − Estoque final</b>.</p>
<p>Compras líquidas = compras + frete e seguro pagos pelo comprador − devoluções − abatimentos − tributos recuperáveis.</p>
<p>Exemplo: EI 200; compras de 1.000 com ICMS de 18% recuperável (180); frete 50; EF 300. Compras líquidas = 1.000 − 180 + 50 = 870. CMV = 200 + 870 − 300 = 770.</p>
<ul><li><b>Inventário periódico</b>: CMV apurado no fim do período, pela fórmula.</li><li><b>Inventário permanente</b>: cada venda baixa o estoque pelo custo, com ficha de controle.</li></ul>`],
  ["Tributos recuperáveis e não recuperáveis", `<ul><li>Empresa contribuinte de ICMS que revende: o ICMS da compra é recuperável e não entra no custo.</li><li>IPI só é recuperável para a indústria. No comércio, o IPI pago integra o custo da mercadoria.</li><li>PIS/Cofins não cumulativos geram crédito; cumulativos, não.</li></ul>
${T("Cai muito", "hot", "Resultado com mercadorias (RCM) = Vendas líquidas − CMV. A FGV costuma dar dados misturados de frete, devolução e tributos: monte compras líquidas primeiro.")}`]
]);
MAIS("CONT-A08", [
  ["Destinação do lucro passo a passo", `<ol><li>Lucro líquido do exercício.</li><li>(−) Prejuízos acumulados, se houver (absorção obrigatória).</li><li>(−) <b>Reserva legal</b>: 5% do lucro, até 20% do capital social (pode deixar de constituir quando reserva legal + reservas de capital passarem de 30% do capital).</li><li>(−/+) Reservas estatutárias, para contingências, de incentivos fiscais, de lucros a realizar, de retenção de lucros (orçamento de capital).</li><li><b>Dividendo mínimo obrigatório</b>: o previsto no estatuto. Se omisso, 50% do lucro líquido ajustado (lucro − reserva legal − reserva para contingências + reversão desta).</li></ol>
<p>Exemplo: LL 1.000, capital 10.000, sem reserva legal anterior. Reserva legal = 50. Lucro ajustado = 950. Estatuto omisso: dividendo mínimo = 475.</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "O saldo das reservas de lucros (exceto contingências, incentivos fiscais e lucros a realizar) não pode ultrapassar o capital social. O excesso vai para aumento de capital ou distribuição de dividendos.")]
]);
MAIS("CONT-A09", [
  ["Estrutura da DLPA", `<table class="rt"><tr><th>Linha</th></tr>
<tr><td>Saldo inicial de lucros ou prejuízos acumulados</td></tr><tr><td>(+/−) Ajustes de exercícios anteriores (mudança de prática contábil ou retificação de erro)</td></tr><tr><td>(+) Reversões de reservas</td></tr><tr><td>(+/−) Lucro ou prejuízo do exercício</td></tr><tr><td>(−) Transferências para reservas</td></tr><tr><td>(−) Dividendos e juros sobre capital próprio</td></tr><tr><td>= Saldo final</td></tr></table>
<p>A Lei 6.404 exige a DLPA, mas ela pode ser incluída na DMPL. Como a DMPL é obrigatória pelo CPC 26, na prática a DLPA aparece dentro dela.</p>`]
]);
MAIS("CONT-A10", [
  ["O que altera e o que não altera o PL", `<table class="rt"><tr><th>Altera o total do PL</th><th>Não altera (só muda dentro do PL)</th></tr>
<tr><td>lucro ou prejuízo do exercício</td><td>constituição de reservas com lucro</td></tr>
<tr><td>aumento de capital com dinheiro ou bens</td><td>aumento de capital com reservas</td></tr>
<tr><td>dividendos declarados</td><td>reversão de reservas</td></tr>
<tr><td>compra de ações em tesouraria</td><td>compensação de prejuízo com reservas</td></tr>
<tr><td>ajustes de avaliação patrimonial e outros resultados abrangentes</td><td></td></tr></table>
${T("Cai muito", "hot", "A FGV pergunta quais eventos \"afetam o total do PL\". Movimento entre contas do próprio PL não muda o total.")}`]
]);
MAIS("CONT-A11", [
  ["Conjunto completo e princípios", `<p>O conjunto completo (CPC 26) tem: balanço patrimonial, DRE, demonstração do resultado abrangente (DRA), DMPL, DFC, notas explicativas e informação comparativa. A DVA é exigida pela Lei 6.404 para companhias abertas.</p>
<ul><li><b>Continuidade</b>: presume-se que a entidade vai continuar operando.</li><li><b>Regime de competência</b>, exceto na DFC.</li><li><b>Materialidade e agregação</b>: itens relevantes são apresentados separadamente.</li><li><b>Compensação</b>: ativos e passivos, receitas e despesas não são compensados, salvo quando norma exigir ou permitir.</li><li><b>Frequência</b>: no mínimo anual.</li></ul>`],
  ["Resultado abrangente", `<p>Resultado abrangente = lucro líquido + outros resultados abrangentes (ORA). ORA são ganhos e perdas que não passam pela DRE, como ajustes de conversão de investidas no exterior e reavaliação de certos ativos financeiros a valor justo por ORA.</p>
${T("Pegadinha", "trap", "A DRA pode ser apresentada junto com a DRE em demonstração única, ou separada, começando pelo lucro líquido.")}`]
]);
MAIS("CONT-A12", [
  ["Classificação das atividades", `<table class="rt"><tr><th>Atividade</th><th>Exemplos</th></tr>
<tr><td>Operacional</td><td>recebimentos de clientes, pagamentos a fornecedores e empregados, tributos sobre o lucro (em regra)</td></tr>
<tr><td>Investimento</td><td>compra e venda de imobilizado, intangível e participações; empréstimos concedidos a terceiros</td></tr>
<tr><td>Financiamento</td><td>emissão de ações, captação e amortização de empréstimos, pagamento de dividendos (pode ser operacional)</td></tr></table>
<p>Juros pagos e recebidos e dividendos recebidos podem ser operacionais ou de financiamento/investimento, mas a escolha deve ser mantida. Pela Lei 6.404 e pelo CPC 03, não são obrigatórias para companhias fechadas com PL inferior a R$ 2 milhões.</p>`],
  ["Método indireto com números", `<p>Lucro líquido 100; depreciação 20; aumento de clientes 30; aumento de fornecedores 10.</p>
<p>Caixa operacional = 100 + 20 (não afeta caixa) − 30 (aumento de ativo consome caixa) + 10 (aumento de passivo gera caixa) = <b>100</b>.</p>
${T("Dica", "tip", "Ativo circulante operacional aumentou → subtrai. Passivo circulante operacional aumentou → soma. Despesas que não saem do caixa (depreciação, provisões, perda por equivalência) → soma.")}`]
]);
MAIS("CONT-A13", [
  ["Como a DVA se monta", `<ol><li><b>Receitas</b>: vendas, outras receitas, perdas estimadas com clientes.</li><li>(−) <b>Insumos adquiridos de terceiros</b>: CMV, materiais, energia, serviços de terceiros.</li><li>= Valor adicionado bruto.</li><li>(−) Depreciação, amortização e exaustão.</li><li>= Valor adicionado líquido produzido.</li><li>(+) <b>Valor adicionado recebido em transferência</b>: equivalência patrimonial, receitas financeiras, aluguéis, dividendos.</li><li>= <b>Valor adicionado total a distribuir</b>.</li></ol>
<p><b>Distribuição</b>: pessoal (salários, benefícios, FGTS), impostos, taxas e contribuições (incluindo INSS patronal), remuneração de capital de terceiros (juros, aluguéis) e remuneração de capital próprio (dividendos, JCP, lucros retidos).</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "O INSS sobre a folha vai para \"impostos, taxas e contribuições\", não para \"pessoal\". Já o FGTS vai para \"pessoal\".")]
]);
MAIS("CONT-A14", [
  ["Exemplo completo de PEPS e média", `<p>Estoque inicial: 10 un a R$ 10. Compra: 10 un a R$ 14. Venda: 15 un.</p>
<table class="rt"><tr><th>Critério</th><th>CMV</th><th>Estoque final (5 un)</th></tr>
<tr><td>PEPS</td><td>10 × 10 + 5 × 14 = 170</td><td>5 × 14 = 70</td></tr>
<tr><td>Média ponderada móvel</td><td>custo médio (100 + 140)/20 = 12; 15 × 12 = 180</td><td>5 × 12 = 60</td></tr>
<tr><td>UEPS (só teórico)</td><td>10 × 14 + 5 × 10 = 190</td><td>5 × 10 = 50</td></tr></table>
<p>Com preços subindo: PEPS dá o <b>menor CMV</b>, o <b>maior lucro</b> e o <b>maior estoque final</b>. UEPS faz o contrário.</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "O UEPS é proibido pelo CPC 16 e pela legislação do IR. Aparece em questões só para comparação.")]
]);
MAIS("CONT-A15", [
  ["Características qualitativas", `<p><b>Fundamentais</b>: <b>relevância</b> (valor preditivo, valor confirmatório e materialidade) e <b>representação fidedigna</b> (completa, neutra e livre de erro).</p>
<p><b>De melhoria</b>: comparabilidade, verificabilidade, tempestividade e compreensibilidade.</p>
<p>A <b>prudência</b> voltou como apoio à neutralidade: cautela em condições de incerteza, sem distorcer para baixo ou para cima. A <b>primazia da essência sobre a forma</b> faz parte da representação fidedigna.</p>`],
  ["Elementos (CPC 00 R2)", `<ul><li><b>Ativo</b>: recurso econômico presente controlado pela entidade como resultado de eventos passados. Recurso econômico é um direito com potencial de gerar benefícios.</li><li><b>Passivo</b>: obrigação presente de transferir um recurso econômico como resultado de eventos passados.</li><li><b>PL</b>: participação residual.</li><li><b>Receitas</b> e <b>despesas</b>: aumentos e reduções de ativos ou passivos que aumentam ou reduzem o PL, exceto transações com sócios.</li></ul>
${T("Cai muito", "hot", "No CPC 00 R2, a definição de ativo não fala mais em \"benefício econômico futuro esperado\" e sim em \"direito com potencial\". A FGV cobra a definição nova.")}`]
]);
MAIS("CONT-A16", [
  ["Princípios na prática", `<ul><li><b>Entidade</b>: o patrimônio da empresa não se confunde com o dos sócios.</li><li><b>Continuidade</b>: avaliação considerando que a entidade vai continuar.</li><li><b>Oportunidade</b>: registrar tempestivamente e de forma íntegra.</li><li><b>Registro pelo valor original</b>: custo histórico, com bases de mensuração posteriores (custo corrente, valor realizável, valor justo, valor presente).</li><li><b>Competência</b>: receitas e despesas no período em que ocorrem, independentemente do pagamento.</li><li><b>Prudência</b>: menor valor para ativos e maior para passivos entre alternativas igualmente válidas.</li></ul>
${T("Dica", "tip", "A Resolução CFC 750/1993, que listava os princípios, foi revogada. Hoje eles aparecem dentro da Estrutura Conceitual. A FGV ainda cobra os conceitos, então saiba aplicá-los.")}`]
]);
MAIS("CONT-A17", [
  ["Critérios de avaliação (arts. 183 e 184)", `<table class="rt"><tr><th>Item</th><th>Critério</th></tr>
<tr><td>Aplicações financeiras</td><td>valor justo (destinadas à negociação ou disponíveis para venda) ou custo atualizado</td></tr>
<tr><td>Créditos</td><td>custo, menos perdas estimadas</td></tr>
<tr><td>Estoques</td><td>custo ou valor realizável líquido, o menor</td></tr>
<tr><td>Investimentos em coligadas e controladas</td><td>equivalência patrimonial</td></tr>
<tr><td>Demais investimentos</td><td>custo menos perdas</td></tr>
<tr><td>Imobilizado</td><td>custo menos depreciação</td></tr>
<tr><td>Intangível</td><td>custo menos amortização</td></tr>
<tr><td>Passivos de longo prazo</td><td>ajustados a valor presente</td></tr></table>`],
  ["Ajuste de avaliação patrimonial", `<p>Conta do PL que recebe aumentos e reduções de ativos e passivos avaliados a valor justo, enquanto não computados no resultado. A reavaliação espontânea de bens foi proibida pela Lei 11.638/2007.</p>`]
]);
MAIS("CONT-A18", [
  ["O que entra no custo do estoque", `<ul><li><b>Entra</b>: preço de compra, tributos não recuperáveis, frete e seguro, custos de transformação (mão de obra direta, custos indiretos fixos e variáveis alocados), outros custos para trazer o estoque à condição e local atuais.</li><li><b>Não entra</b>: perdas anormais, armazenagem (salvo se necessária no processo), despesas administrativas, despesas de venda.</li><li>Custos fixos são alocados com base na capacidade normal. Em produção baixa, o custo fixo não alocado vai para o resultado.</li></ul>`],
  ["Valor realizável líquido", `<p>VRL = preço de venda estimado − custos para completar − despesas de venda.</p>
<p>Exemplo: custo 100; preço de venda 110; despesas de venda 20. VRL = 90. O estoque vai a 90 e a perda de 10 vai para o resultado. Se o VRL subir depois, a perda é revertida até o custo original.</p>`]
]);
MAIS("CONT-A19", [
  ["Custo do imobilizado e depreciação", `<ul><li>Custo inclui preço de compra, tributos não recuperáveis, custos de preparação do local, frete, instalação, honorários e a estimativa de desmontagem e remoção.</li><li><b>Valor depreciável</b> = custo − valor residual. A depreciação começa quando o ativo está disponível para uso.</li><li>Terrenos não são depreciados (salvo pedreiras e aterros).</li><li>Revisão da vida útil e do valor residual pelo menos ao fim de cada exercício, como mudança de estimativa (prospectiva).</li></ul>
<p>Exemplo: máquina de 50.000, valor residual 5.000, vida útil 5 anos, método linear. Depreciação anual = 45.000/5 = 9.000.</p>`],
  ["Métodos de depreciação", `<ul><li><b>Linear</b>: valor igual por período.</li><li><b>Soma dos dígitos</b>: decrescente. Vida 5 anos → soma 15; 1º ano = 5/15, 2º = 4/15…</li><li><b>Unidades produzidas</b>: proporcional ao uso.</li></ul>
${T("Pegadinha", "trap", "Na baixa do imobilizado, o ganho ou perda é a diferença entre o valor de venda e o valor contábil líquido, e vai para outras receitas ou despesas, não para a receita de vendas.")}`]
]);
MAIS("CONT-A20", [
  ["Reconhecimento e amortização", `<ul><li>Intangível é ativo não monetário identificável sem substância física. Identificável = separável ou resultante de direito contratual ou legal.</li><li>Pesquisa: sempre despesa. Desenvolvimento: ativo, se a entidade demonstrar viabilidade técnica, intenção, capacidade de uso ou venda, benefícios futuros, recursos e mensuração confiável.</li><li>Ágio derivado da expectativa de rentabilidade futura (goodwill) <b>gerado internamente</b> não é reconhecido. Marcas, listas de clientes e títulos de publicação gerados internamente também não.</li><li>Vida útil <b>definida</b>: amortiza. <b>Indefinida</b>: não amortiza, mas faz teste de impairment anual.</li></ul>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "Goodwill adquirido em combinação de negócios não é amortizado, só testado anualmente para impairment. E a perda de goodwill não pode ser revertida.")]
]);
MAIS("CONT-A21", [
  ["O teste em números", `<p><b>Valor recuperável</b> = o maior entre o valor justo menos despesas de venda e o valor em uso (fluxos de caixa futuros descontados).</p>
<p>Exemplo: valor contábil 1.000; valor justo menos despesas de venda 800; valor em uso 900. Recuperável = 900. Perda = 100, reconhecida no resultado.</p>
<ul><li>O teste é feito quando há <b>indício</b> de desvalorização. Para intangível de vida indefinida, goodwill e intangível ainda não disponível, é anual.</li><li>Quando não dá para testar um ativo isolado, testa-se a unidade geradora de caixa (UGC).</li><li>A perda pode ser revertida (exceto goodwill), até o valor contábil que existiria sem a perda.</li></ul>`]
]);
MAIS("CONT-A22", [
  ["Provisão, passivo contingente e ativo contingente", `<table class="rt"><tr><th>Probabilidade de saída de recursos</th><th>Tratamento</th></tr>
<tr><td>Provável (e estimável)</td><td>reconhece provisão</td></tr>
<tr><td>Possível</td><td>não reconhece; divulga em nota como passivo contingente</td></tr>
<tr><td>Remota</td><td>não reconhece nem divulga</td></tr></table>
<p><b>Ativo contingente</b>: não se reconhece. Divulga-se quando a entrada for provável. Se for <b>praticamente certa</b>, deixa de ser contingente e é reconhecida como ativo.</p>
<p>Provisão exige obrigação presente (legal ou não formalizada) resultante de evento passado. Não se provisionam perdas operacionais futuras. Contratos onerosos geram provisão.</p>`]
]);
MAIS("CONT-A23", [
  ["Propriedade para investimento", `<ul><li>Imóvel mantido para auferir aluguel ou valorização, e não para uso próprio ou venda no curso normal.</li><li>Mensuração inicial pelo custo. Depois, a entidade escolhe <b>valor justo</b> (variações no resultado, sem depreciação) ou <b>custo</b> (com depreciação e divulgação do valor justo).</li><li>Imóvel em construção para ser propriedade para investimento já segue o CPC 28.</li><li>Imóvel ocupado pelo dono vai para o imobilizado. Imóvel destinado à venda no curso normal vai para estoques.</li></ul>`]
]);
MAIS("CONT-A24", [
  ["Ativo mantido para venda", `<ul><li>Classifica-se assim quando o valor contábil será recuperado principalmente pela venda, e não pelo uso: ativo disponível para venda imediata, venda altamente provável e esperada em até 1 ano.</li><li>Mensuração: o <b>menor</b> entre o valor contábil e o valor justo menos despesas de venda.</li><li>Deixa de ser depreciado.</li><li>Apresentado separadamente no ativo circulante.</li></ul>
<p><b>Operação descontinuada</b>: componente vendido ou mantido para venda que representa uma linha de negócio ou área geográfica importante. Seu resultado aparece em linha única na DRE, após o resultado das operações continuadas.</p>`]
]);
MAIS("CONT-A25", [
  ["Equivalência patrimonial com números", `<p>A investidora tem 30% da coligada. PL da coligada no início: 1.000 → investimento 300. A coligada lucra 200 e distribui dividendos de 50.</p>
<ul><li>Equivalência: 30% × 200 = 60. D Investimento 60 / C Receita de equivalência 60.</li><li>Dividendos: 30% × 50 = 15. D Caixa (ou Dividendos a receber) 15 / C Investimento 15.</li><li>Saldo final do investimento: 300 + 60 − 15 = 345 (= 30% × 1.150).</li></ul>
<p>Dividendos recebidos de investida avaliada pela equivalência <b>não</b> são receita: reduzem o investimento.</p>`],
  ["Quando usar", `<ul><li>Coligadas: influência significativa, presumida com 20% ou mais do capital votante.</li><li>Controladas (nas demonstrações individuais) e empreendimentos controlados em conjunto (joint ventures).</li><li>Lucros não realizados em operações entre investidora e investida são eliminados.</li></ul>`]
]);
MAIS("CONT-A26", [
  ["As cinco etapas com exemplo", `<ol><li><b>Identificar o contrato</b> com o cliente.</li><li><b>Identificar as obrigações de desempenho</b> (bens ou serviços distintos).</li><li><b>Determinar o preço</b> da transação, incluindo contraprestação variável e componente de financiamento.</li><li><b>Alocar o preço</b> às obrigações com base no preço de venda individual.</li><li><b>Reconhecer a receita</b> quando (ou à medida que) a obrigação for satisfeita.</li></ol>
<p>Exemplo: venda de celular com 12 meses de assistência por 1.200. Preços individuais: celular 1.000 e assistência 500 (total 1.500). Alocação: celular 800 (reconhecido na entrega) e assistência 400 (reconhecida em 12 meses, 33,33 por mês).</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Receita reconhecida \"ao longo do tempo\" exige um dos critérios: o cliente recebe e consome os benefícios ao mesmo tempo, o desempenho cria ativo que o cliente controla, ou o ativo não tem uso alternativo e há direito a pagamento pelo que já foi feito.")]
]);
})();
