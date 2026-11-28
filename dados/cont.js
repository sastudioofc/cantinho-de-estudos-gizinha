/* Contabilidade Geral (texto próprio, sem cópia do material do curso). */
ADD("CONT", "Contabilidade Geral", [
 [0, "Aspectos introdutórios", [
  ["Conceitos", `<ul><li><b>Objeto</b> da Contabilidade: o patrimônio. <b>Objetivo</b>: fornecer informações úteis para decisões de usuários internos (gestores) e externos (investidores, credores, fisco).</li><li>Campo de aplicação: entidades (aziendas), com ou sem fins lucrativos.</li><li>Técnicas: <b>escrituração</b>, elaboração das <b>demonstrações</b>, <b>auditoria</b> e <b>análise</b> de balanços.</li><li>Contabilidade financeira (externa, normas) x gerencial (interna, sem padrão obrigatório).</li></ul>`]],
  [["O objeto da Contabilidade é:", ["o lucro.", "o patrimônio.", "o fluxo de caixa.", "o controle tributário.", "a escrituração."], 1, "A Contabilidade estuda e controla o patrimônio."],
   ["São técnicas contábeis, EXCETO:", ["escrituração.", "auditoria.", "análise de balanços.", "elaboração de demonstrações.", "orçamento público."], 4, "Orçamento é instrumento de planejamento, não técnica contábil clássica."]],
  [["Objeto", "Patrimônio"], ["Técnicas contábeis", "Escrituração, demonstrações, auditoria, análise"]]],

 [1, "Patrimônio e situação líquida", [
  ["Equação fundamental", `<p><b>Ativo = Passivo + Patrimônio Líquido</b>. Ativo: bens e direitos (aplicação de recursos). Passivo: obrigações com terceiros (origem: capital de terceiros). PL: capital próprio.</p>
<table class="rt"><tr><th>Situação</th><th>Condição</th></tr>
<tr><td>Positiva (superavitária)</td><td>A &gt; P → PL &gt; 0</td></tr>
<tr><td>Nula</td><td>A = P → PL = 0</td></tr>
<tr><td>Negativa (passivo a descoberto)</td><td>A &lt; P → PL &lt; 0</td></tr></table>
<p>Capital total à disposição = Ativo. Capital próprio = PL. Capital de terceiros = Passivo exigível.</p>`]],
  [["Uma empresa tem ativo de R$ 500 mil e passivo exigível de R$ 300 mil. Seu PL é:", ["R$ 800 mil", "R$ 200 mil", "−R$ 200 mil", "R$ 300 mil", "R$ 500 mil"], 1, "A − P."],
   ["Situação em que o passivo exigível supera o ativo denomina-se:", ["situação nula.", "superávit.", "passivo a descoberto.", "capital circulante líquido.", "ativo fictício."], 2, "PL negativo."],
   ["O total dos recursos à disposição da entidade corresponde ao:", ["PL.", "passivo exigível.", "ativo.", "capital social.", "lucro."], 2, "Ativo = aplicações = origens totais."]],
  [["Equação", "A = P + PL"], ["Passivo a descoberto", "PL negativo"], ["Capital próprio", "PL"]]],

 [2, "Contas", [
  ["Natureza e retificadoras", `<ul><li><b>Patrimoniais</b> (ativo, passivo, PL) e de <b>resultado</b> (receitas e despesas, zeradas no encerramento).</li><li>Natureza <b>devedora</b>: ativo e despesas. <b>Credora</b>: passivo, PL e receitas.</li><li><b>Retificadoras</b> (saldo oposto ao grupo): depreciação/amortização acumulada e perdas estimadas (PECLD) retificam o ativo (credoras); ações em tesouraria e prejuízos acumulados retificam o PL (devedoras).</li><li>Teoria adotada pela Lei 6.404: <b>patrimonialista</b>.</li></ul>`]],
  [["É conta de natureza devedora:", ["Fornecedores.", "Capital social.", "Receita de vendas.", "Despesa de salários.", "Reserva legal."], 3, "Despesas são devedoras."],
   ["A conta Depreciação Acumulada é:", ["devedora, do ativo.", "credora, retificadora do ativo.", "credora, do passivo.", "devedora, retificadora do PL.", "de resultado."], 1, "Reduz o imobilizado."],
   ["Ações em Tesouraria é conta:", ["do ativo circulante.", "retificadora do PL, devedora.", "do passivo.", "de receita.", "credora do PL."], 1, "Ações da própria empresa recompradas."]],
  [["Devedoras", "Ativo e despesas"], ["Credoras", "Passivo, PL e receitas"], ["Retificadoras do ativo", "Depreciação acumulada, PECLD"]]],

 [3, "Atos e fatos contábeis", [
  ["Classificação dos fatos", `<ul><li><b>Atos administrativos</b>: não alteram o patrimônio (assinatura de contrato, admissão de empregado). Não são contabilizados (podem ir a contas de compensação).</li><li><b>Fatos permutativos</b>: trocas entre elementos, sem alterar o PL (compra de veículo à vista; pagamento de fornecedor).</li><li><b>Modificativos</b>: alteram o PL (aumentativos: receita; diminutivos: despesa).</li><li><b>Mistos</b>: permutação + modificação (recebimento de cliente com juros: misto aumentativo; pagamento de dívida com juros: misto diminutivo).</li></ul>`]],
  [["A compra de um veículo à vista é fato:", ["modificativo aumentativo.", "permutativo.", "misto diminutivo.", "modificativo diminutivo.", "ato administrativo."], 1, "Troca caixa por veículo; PL não muda."],
   ["O pagamento de salários do mês é fato:", ["permutativo.", "modificativo diminutivo.", "misto aumentativo.", "modificativo aumentativo.", "ato administrativo."], 1, "Despesa reduz o PL."],
   ["O recebimento de duplicata com juros é fato:", ["permutativo.", "misto aumentativo.", "misto diminutivo.", "modificativo diminutivo.", "ato administrativo."], 1, "Troca de ativo + receita de juros."]],
  [["Permutativo", "Não altera o PL"], ["Modificativo", "Altera o PL (receita/despesa)"], ["Misto", "Permutação + receita ou despesa"]]],

 [4, "Escrituração", [
  ["Método e livros", `<ul><li><b>Partidas dobradas</b>: a todo débito corresponde crédito de igual valor.</li><li>Fórmulas: 1ª (1 débito, 1 crédito), 2ª (1 débito, vários créditos), 3ª (vários débitos, 1 crédito), 4ª (vários e vários).</li><li><b>Livro Diário</b>: obrigatório (Código Civil), cronológico. <b>Razão</b>: sistemático, por conta; obrigatório pela legislação do IRPJ (lucro real).</li><li><b>Balancete de verificação</b>: soma dos saldos devedores = credores (não detecta erros de lançamento em conta errada com valor correto).</li><li>Regime de <b>competência</b>: receitas e despesas no período em que ocorrem, independentemente de recebimento/pagamento.</li></ul>`]],
  [["Um lançamento com uma conta debitada e duas creditadas é de:", ["1ª fórmula.", "2ª fórmula.", "3ª fórmula.", "4ª fórmula.", "estorno."], 1, "1 débito, vários créditos."],
   ["O livro contábil obrigatório pelo Código Civil é o:", ["Razão.", "Diário.", "Caixa.", "Lalur.", "Inventário de estoques."], 1, "Razão é obrigatório pela legislação fiscal."],
   ["Pelo regime de competência, o aluguel de dezembro pago em janeiro é despesa de:", ["janeiro.", "dezembro.", "fevereiro.", "nenhum mês.", "do mês do contrato."], 1, "Fato gerador da despesa ocorreu em dezembro."]],
  [["Partidas dobradas", "Débito = crédito"], ["Diário", "Obrigatório; ordem cronológica"], ["Competência", "Reconhece no período do fato, não do caixa"]]],

 [5, "Balanço Patrimonial", [
  ["Estrutura (Lei 6.404)", `<table class="rt"><tr><th>Ativo</th><th>Passivo + PL</th></tr>
<tr><td><b>Circulante</b>: realizável até o fim do exercício seguinte</td><td><b>Circulante</b></td></tr>
<tr><td><b>Não circulante</b>: realizável a longo prazo, investimentos, imobilizado, intangível</td><td><b>Não circulante</b></td></tr>
<tr><td></td><td><b>PL</b>: capital social, reservas de capital, ajustes de avaliação patrimonial, reservas de lucros, ações em tesouraria, prejuízos acumulados</td></tr></table>
<p>Ativo em ordem decrescente de liquidez. Se o ciclo operacional for maior que o exercício, usa-se o ciclo. Créditos com sociedades coligadas, controladas, diretores e acionistas (não decorrentes de negócios usuais) vão para o realizável a longo prazo.</p>
<p>Conjunto completo (CPC 26): BP, DRE, DRA, DMPL, DFC, DVA (exigida das abertas) e notas explicativas.</p>`]],
  [["Um empréstimo concedido a um diretor, fora das operações usuais, deve ser classificado no:", ["ativo circulante.", "realizável a longo prazo.", "investimentos.", "passivo.", "PL."], 1, "Regra do art. 179, II, da Lei 6.404."],
   ["Integram o ativo não circulante:", ["estoques e clientes.", "realizável a longo prazo, investimentos, imobilizado e intangível.", "capital social e reservas.", "fornecedores.", "caixa e equivalentes."], 1, "Subgrupos do ANC."],
   ["Não é conta do patrimônio líquido:", ["reservas de capital.", "ajustes de avaliação patrimonial.", "ações em tesouraria.", "provisão para contingências.", "reservas de lucros."], 3, "Provisão é passivo."]],
  [["Ativo circulante", "Realizável até o fim do exercício seguinte"], ["ANC", "RLP, investimentos, imobilizado, intangível"], ["Empréstimo a diretor", "Realizável a longo prazo"]]],

 [6, "Demonstração do Resultado do Exercício (DRE)", [
  ["Estrutura", `<p>Receita bruta<br>(−) Deduções: devoluções, abatimentos, tributos sobre vendas<br>= <b>Receita líquida</b><br>(−) CMV / CPV / CSP<br>= <b>Lucro bruto</b><br>(−) Despesas operacionais (vendas, administrativas, outras) ± resultado financeiro<br>= Resultado antes do IR/CSLL<br>(−) IR e CSLL<br>(−) Participações (debêntures, empregados, administradores, partes beneficiárias)<br>= <b>Lucro líquido</b></p>
<p>Descontos <b>incondicionais</b> concedidos reduzem a receita bruta; descontos <b>condicionais</b> (pagamento antecipado) são despesa financeira.</p>`]],
  [["Receita bruta 1.000; deduções 100; CMV 400; despesas operacionais 200. O lucro bruto e o resultado antes do IR são:", ["600 e 400", "500 e 300", "500 e 400", "600 e 300", "400 e 200"], 1, "RL 900; LB 500; 500 − 200 = 300."],
   ["Desconto condicional concedido a cliente que paga antecipadamente é registrado como:", ["dedução da receita bruta.", "despesa financeira.", "custo da mercadoria.", "redução do estoque.", "receita financeira."], 1, "Depende de evento futuro (pagamento)."],
   ["Na DRE, as participações de empregados nos lucros são deduzidas:", ["antes do lucro bruto.", "após o IR e a CSLL.", "da receita bruta.", "do CMV.", "não aparecem na DRE."], 1, "Ordem do art. 187 da Lei 6.404."]],
  [["Lucro bruto", "Receita líquida − CMV"], ["Desconto incondicional", "Dedução da receita"], ["Desconto condicional", "Despesa financeira"]]],

 [7, "Operações com mercadorias", [
  ["CMV e tributos", `<p><b>CMV = Estoque inicial + Compras líquidas − Estoque final</b>.</p>
<p>Compras líquidas = compras + fretes e seguros pagos pelo comprador − devoluções − abatimentos − descontos incondicionais − tributos recuperáveis.</p>
<p>Tributos <b>recuperáveis</b> (ICMS, IPI, PIS/COFINS não cumulativos, conforme o regime) não integram o custo do estoque; vão para o ativo como imposto a recuperar.</p>`]],
  [["EI R$ 8.000; compras R$ 30.000; EF R$ 6.000. O CMV é:", ["R$ 24.000", "R$ 32.000", "R$ 38.000", "R$ 44.000", "R$ 36.000"], 1, "8.000 + 30.000 − 6.000."],
   ["Empresa compra mercadoria por R$ 1.000 com ICMS de 18% recuperável incluso. O valor registrado em estoque é:", ["R$ 1.000", "R$ 1.180", "R$ 820", "R$ 180", "R$ 900"], 2, "1.000 − 180."],
   ["O frete pago pelo comprador na aquisição de mercadorias:", ["é despesa de vendas.", "integra o custo de aquisição.", "é receita financeira.", "reduz o CMV.", "é ignorado."], 1, "Gasto para trazer o estoque à condição de venda."]],
  [["CMV", "EI + compras líquidas − EF"], ["Tributo recuperável", "Fora do custo do estoque"], ["Frete na compra", "Integra o custo"]]],

 [8, "Dividendos e reservas", [
  ["Destinação do lucro", `<ul><li><b>Reserva legal</b>: 5% do lucro líquido, até 20% do capital social. Pode deixar de ser constituída quando reserva legal + reservas de capital excederem 30% do capital.</li><li>Outras reservas de lucros: estatutárias, para contingências, de incentivos fiscais, de lucros a realizar, de retenção de lucros (orçamento de capital), especial de dividendo não distribuído.</li><li>O saldo das reservas de lucros (exceto contingências, incentivos fiscais e lucros a realizar) não pode ultrapassar o capital social.</li><li><b>Dividendo mínimo obrigatório</b>: fixado no estatuto; se omisso, <b>metade</b> do lucro líquido ajustado (lucro − reserva legal − reserva para contingências + reversão desta).</li><li>Reservas de capital (ágio na emissão de ações, alienação de partes beneficiárias e bônus de subscrição) não transitam pelo resultado.</li></ul>`]],
  [["Lucro líquido de R$ 100.000. A reserva legal do exercício, sem atingir limites, é:", ["R$ 2.000", "R$ 5.000", "R$ 10.000", "R$ 20.000", "R$ 50.000"], 1, "5%."],
   ["Estatuto omisso; lucro líquido R$ 200.000; reserva legal R$ 10.000; sem contingências. O dividendo mínimo obrigatório é:", ["R$ 50.000", "R$ 95.000", "R$ 100.000", "R$ 105.000", "R$ 190.000"], 1, "(200.000 − 10.000)/2."],
   ["É reserva de capital:", ["reserva legal.", "ágio na emissão de ações.", "reserva estatutária.", "retenção de lucros.", "reserva para contingências."], 1, "Não decorre do resultado."]],
  [["Reserva legal", "5% do LL, até 20% do capital"], ["Dividendo mínimo omisso", "50% do lucro ajustado"], ["Reserva de capital", "Ágio na emissão de ações, bônus de subscrição"]]],

 [9, "DLPA", [
  ["Conceito", `<p>A Demonstração de Lucros ou Prejuízos Acumulados mostra a movimentação da conta de lucros acumulados: saldo inicial, ajustes de exercícios anteriores, reversões de reservas, lucro do exercício, transferências para reservas e dividendos. Prevista na Lei 6.404, pode ser incluída na <b>DMPL</b>, que é mais abrangente (o CPC 26 exige a DMPL). Nas S.A., ao final do exercício o lucro deve ser todo destinado (saldo de lucros acumulados nulo).</p>`]],
  [["A DLPA pode ser substituída pela:", ["DFC.", "DVA.", "DMPL.", "DRE.", "DRA."], 2, "A DMPL contém a movimentação de lucros acumulados."],
   ["Nas sociedades anônimas, ao final do exercício, o saldo positivo de lucros acumulados deve:", ["permanecer indefinidamente.", "ser totalmente destinado.", "ser levado ao passivo.", "virar reserva de capital.", "ser distribuído sempre como dividendo integral."], 1, "Destinação a reservas ou dividendos."]],
  [["DLPA", "Movimento de lucros acumulados; pode estar na DMPL"]]],

 [10, "DMPL", [
  ["Mutações", `<p>Evidencia a movimentação de <b>todas</b> as contas do PL. Mutações que <b>alteram</b> o PL total: lucro/prejuízo, aumento de capital com recursos externos, dividendos, compra de ações em tesouraria, ajustes de avaliação patrimonial. Mutações <b>internas</b> (não alteram o total): capitalização de reservas, constituição de reservas a partir do lucro, compensação de prejuízos com reservas.</p>`]],
  [["Não altera o valor total do PL:", ["aumento de capital em dinheiro.", "lucro do exercício.", "aumento de capital com reservas.", "distribuição de dividendos.", "compra de ações em tesouraria."], 2, "Apenas troca de contas dentro do PL."],
   ["A demonstração que evidencia a movimentação de todas as contas do PL é a:", ["DLPA.", "DMPL.", "DRA.", "DFC.", "DVA."], 1, "A DLPA cuida só de lucros acumulados."]],
  [["Mutação interna", "Não altera o PL total (ex.: capitalização de reservas)"], ["DMPL", "Todas as contas do PL"]]],

 [11, "CPC 26: apresentação das demonstrações", [
  ["Princípios de apresentação", `<ul><li>Conjunto completo: BP, DRE, <b>DRA</b> (resultado abrangente), DMPL, DFC, DVA (se exigida) e notas, com informação comparativa.</li><li>Pressuposto de <b>continuidade</b>; regime de <b>competência</b> (exceto DFC).</li><li><b>Materialidade e agregação</b>; vedada a <b>compensação</b> de ativos com passivos e receitas com despesas, salvo norma.</li><li>Frequência ao menos anual. Classificação circulante x não circulante.</li><li>DRA: lucro líquido + outros resultados abrangentes (ex.: ajustes de conversão, certos ajustes a valor justo).</li></ul>`]],
  [["Segundo o CPC 26, a compensação entre ativos e passivos:", ["é livre.", "é vedada, salvo exigência ou permissão de norma.", "é obrigatória.", "só vale para tributos.", "é vedada sempre, sem exceção."], 1, "Princípio da não compensação."],
   ["A demonstração elaborada pelo regime de caixa, exceção ao regime de competência, é a:", ["DRE.", "DFC.", "DMPL.", "DVA.", "BP."], 1, "Fluxos de caixa."],
   ["A DRA parte do:", ["lucro bruto.", "lucro líquido.", "valor adicionado.", "caixa final.", "capital social."], 1, "Soma os outros resultados abrangentes."]],
  [["Não compensação", "Vedada salvo norma"], ["DRA", "LL + outros resultados abrangentes"], ["DFC", "Exceção ao regime de competência"]]],

 [12, "Demonstração dos Fluxos de Caixa (DFC)", [
  ["Atividades", `<table class="rt"><tr><th>Atividade</th><th>Exemplos</th></tr>
<tr><td><b>Operacional</b></td><td>Recebimento de clientes, pagamento de fornecedores, salários, tributos</td></tr>
<tr><td><b>Investimento</b></td><td>Compra/venda de imobilizado, intangível, participações; empréstimos concedidos</td></tr>
<tr><td><b>Financiamento</b></td><td>Empréstimos obtidos e pagos, emissão de ações, recompra de ações</td></tr></table>
<ul><li>Juros e dividendos <b>pagos</b>: operacional ou financiamento; recebidos: operacional ou investimento (escolha consistente). O CPC 03 incentiva juros pagos na operacional.</li><li><b>Método indireto</b>: parte do lucro líquido, soma despesas sem efeito caixa (depreciação) e ajusta variações de ativos e passivos operacionais. <b>Direto</b>: mostra recebimentos e pagamentos brutos.</li><li>Dispensada para companhia fechada com PL inferior a R$ 2 milhões.</li></ul>`]],
  [["A aquisição de máquinas para a fábrica é classificada na DFC como atividade:", ["operacional.", "de investimento.", "de financiamento.", "não caixa.", "extraordinária."], 1, "Compra de imobilizado."],
   ["A captação de empréstimo bancário é atividade:", ["operacional.", "de investimento.", "de financiamento.", "de resultado.", "não caixa."], 2, "Recursos de terceiros."],
   ["No método indireto, a depreciação do período é:", ["subtraída do lucro.", "somada ao lucro líquido.", "ignorada.", "classificada como investimento.", "tratada como financiamento."], 1, "Despesa sem saída de caixa."],
   ["No método indireto, um aumento no saldo de clientes (contas a receber):", ["é somado ao lucro.", "é subtraído do lucro.", "não afeta o caixa operacional.", "é investimento.", "é financiamento."], 1, "Receita reconhecida e ainda não recebida."]],
  [["Investimento", "Imobilizado, intangível, participações"], ["Financiamento", "Empréstimos obtidos, emissão de ações"], ["Indireto", "Lucro + depreciação ± variações do capital de giro"]]],

 [13, "Demonstração do Valor Adicionado (DVA)", [
  ["Estrutura", `<p>Obrigatória para companhias <b>abertas</b>. Mostra a riqueza gerada e sua <b>distribuição</b> entre: pessoal (salários, benefícios, FGTS), impostos/taxas/contribuições, remuneração de capitais de terceiros (juros, aluguéis) e remuneração de capitais próprios (dividendos, juros sobre capital próprio, lucros retidos).</p>
<p>Receitas − insumos adquiridos de terceiros = valor adicionado bruto − depreciação/amortização (retenções) = VA líquido produzido + VA recebido em transferência (equivalência patrimonial, receitas financeiras) = VA total a distribuir.</p>`]],
  [["Na DVA, os juros pagos sobre empréstimos são classificados como distribuição para:", ["pessoal.", "impostos.", "remuneração de capitais de terceiros.", "remuneração de capitais próprios.", "retenções."], 2, "Juros e aluguéis."],
   ["A DVA é obrigatória para:", ["todas as empresas.", "companhias abertas.", "microempresas.", "sociedades limitadas.", "entidades sem fins lucrativos."], 1, "Lei 6.404, art. 176, V."],
   ["Na DVA, a receita de equivalência patrimonial aparece como:", ["insumo.", "valor adicionado recebido em transferência.", "distribuição a sócios.", "retenção.", "imposto."], 1, "Gerado por outra entidade."]],
  [["DVA", "Obrigatória para abertas"], ["Distribuição", "Pessoal, impostos, capital de terceiros, capital próprio"], ["Depreciação na DVA", "Retenção"]]],

 [14, "Controle de estoques (PEPS, UEPS, média)", [
  ["Critérios", `<ul><li><b>Inventário periódico</b>: CMV = EI + C − EF (contagem física no fim). <b>Permanente</b>: controle a cada movimentação.</li><li><b>PEPS</b> (FIFO): saem primeiro os mais antigos; em inflação, CMV menor, lucro e estoque final maiores.</li><li><b>UEPS</b> (LIFO): saem os mais recentes; <b>vedado</b> pelo CPC 16 e pelo fisco.</li><li><b>Custo médio ponderado móvel</b>: recalculado a cada entrada.</li></ul>
<div class="call tip"><span class="ic">Exemplo</span><span>EI 10 un × R$ 10; compra 10 un × R$ 12; venda 15 un. PEPS: CMV 160, EF 60. Média: custo 11, CMV 165, EF 55. UEPS: CMV 170, EF 50.</span></div>`]],
  [["Estoque inicial 10 un × R$ 10; compra de 10 un × R$ 12; venda de 15 un. Pelo PEPS, o CMV é:", ["R$ 150", "R$ 160", "R$ 165", "R$ 170", "R$ 180"], 1, "10 × 10 + 5 × 12."],
   ["Estoque inicial 10 un × R$ 10; compra de 10 un × R$ 12; venda de 15 un. Pelo custo médio ponderado móvel, o estoque final é:", ["R$ 50", "R$ 55", "R$ 60", "R$ 65", "R$ 45"], 1, "Custo médio 11 × 5 un."],
   ["Em período de preços crescentes, o critério que gera maior lucro bruto é:", ["UEPS.", "PEPS.", "custo médio.", "todos iguais.", "preço de venda."], 1, "CMV com os custos mais antigos (menores)."],
   ["O critério não aceito pelo CPC 16 é:", ["PEPS.", "custo médio ponderado.", "UEPS.", "custo específico.", "custo padrão aproximado."], 2, "LIFO vedado."]],
  [["PEPS", "Sai o mais antigo; em inflação, maior lucro"], ["UEPS", "Vedado (CPC 16 e fisco)"], ["Média móvel", "Recalcula a cada entrada"]]],

 [15, "Estrutura Conceitual (CPC 00 R2)", [
  ["Características e elementos", `<ul><li>Características qualitativas <b>fundamentais</b>: <b>relevância</b> (inclui materialidade; valor preditivo e confirmatório) e <b>representação fidedigna</b> (completa, neutra, livre de erros).</li><li>De <b>melhoria</b>: comparabilidade, verificabilidade, tempestividade, compreensibilidade.</li><li><b>Ativo</b>: recurso econômico presente controlado pela entidade como resultado de eventos passados. <b>Passivo</b>: obrigação presente de transferir recurso econômico como resultado de eventos passados.</li><li>Pressuposto: <b>continuidade</b>. Restrição: custo da informação.</li><li>Bases de mensuração: custo histórico e valor atual (valor justo, valor em uso/de cumprimento, custo corrente).</li><li>Prudência = cautela em condições de incerteza, sem justificar subavaliação ou superavaliação.</li></ul>`]],
  [["São características qualitativas fundamentais:", ["comparabilidade e tempestividade.", "relevância e representação fidedigna.", "verificabilidade e compreensibilidade.", "prudência e conservadorismo.", "materialidade e custo."], 1, "As demais são de melhoria."],
   ["Segundo o CPC 00 (R2), ativo é:", ["bem tangível de propriedade da entidade.", "recurso econômico presente controlado pela entidade como resultado de eventos passados.", "qualquer direito futuro.", "obrigação presente.", "receita a receber apenas."], 1, "Definição revisada."],
   ["A materialidade é aspecto da:", ["representação fidedigna.", "relevância.", "comparabilidade.", "verificabilidade.", "tempestividade."], 1, "Relevância específica da entidade."]],
  [["Fundamentais", "Relevância e representação fidedigna"], ["Melhoria", "Comparabilidade, verificabilidade, tempestividade, compreensibilidade"], ["Ativo (CPC 00)", "Recurso econômico presente controlado, de evento passado"]]],

 [16, "Princípios de contabilidade", [
  ["Visão de prova", `<p>A Resolução CFC 750/93 (princípios fundamentais) foi revogada com a adoção da Estrutura Conceitual, mas as bancas ainda exploram seus conceitos:</p>
<ul><li><b>Entidade</b>: patrimônio da empresa não se confunde com o dos sócios.</li><li><b>Continuidade</b>: a entidade seguirá operando.</li><li><b>Oportunidade</b>: registro tempestivo e íntegro.</li><li><b>Registro pelo valor original</b> (custo histórico, com possíveis ajustes).</li><li><b>Competência</b>: receitas e despesas no período em que ocorrem.</li><li><b>Prudência</b>: entre alternativas igualmente válidas, a de menor PL (hoje, cautela sem viés).</li></ul>`]],
  [["O registro das despesas pessoais do sócio separadamente das da empresa atende ao princípio da:", ["continuidade.", "entidade.", "competência.", "oportunidade.", "prudência."], 1, "Autonomia patrimonial."],
   ["A premissa de que a empresa continuará operando no futuro previsível é a:", ["competência.", "continuidade.", "entidade.", "prudência.", "materialidade."], 1, "Pressuposto básico."]],
  [["Entidade", "Patrimônio da empresa ≠ patrimônio dos sócios"], ["Continuidade", "Operação no futuro previsível"]]],

 [17, "Tópicos da Lei 6.404/76", [
  ["Critérios de avaliação", `<ul><li>Aplicações financeiras: valor justo (para negociação ou disponíveis para venda) ou custo amortizado.</li><li>Direitos e títulos de crédito: custo, ajustado por perdas prováveis.</li><li>Estoques: custo ou valor realizável líquido, <b>o menor</b>.</li><li>Investimentos em coligadas e controladas: <b>equivalência patrimonial</b>.</li><li>Ajuste a valor presente (AVP): obrigatório para ativos e passivos de longo prazo; no curto prazo, se relevante.</li><li><b>Ajustes de avaliação patrimonial</b> (PL): contrapartida de variações a valor justo ainda não levadas ao resultado.</li><li><b>Sociedade de grande porte</b> (Lei 11.638/07): ativo total &gt; R$ 240 milhões ou receita bruta anual &gt; R$ 300 milhões; deve seguir a Lei 6.404 na escrituração e ter auditoria independente.</li></ul>`]],
  [["É sociedade de grande porte a que, no exercício anterior, teve:", ["ativo total superior a R$ 100 milhões.", "ativo total superior a R$ 240 milhões ou receita bruta superior a R$ 300 milhões.", "receita bruta superior a R$ 78 milhões.", "mais de 500 empregados.", "capital aberto, necessariamente."], 1, "Art. 3º da Lei 11.638/07."],
   ["Os investimentos em controladas são avaliados, no balanço individual, pelo:", ["custo de aquisição.", "valor justo.", "método da equivalência patrimonial.", "valor de mercado das ações.", "valor nominal."], 2, "Art. 248."],
   ["Os estoques são avaliados pelo:", ["custo, sempre.", "valor de venda.", "menor entre custo e valor realizável líquido.", "maior entre custo e valor de mercado.", "valor justo."], 2, "Art. 183, II."]],
  [["Grande porte", "Ativo > R$ 240 mi ou receita > R$ 300 mi"], ["AVP", "Obrigatório no longo prazo"], ["Ajustes de avaliação patrimonial", "PL; valor justo ainda fora do resultado"]]],

 [18, "CPC 16: estoques", [
  ["Mensuração", `<p>Estoques são mensurados pelo <b>menor</b> entre custo e <b>valor realizável líquido</b> (preço de venda estimado − custos para completar − despesas de venda).</p>
<p>O custo inclui aquisição (preço, tributos não recuperáveis, frete, seguro), transformação e outros custos para trazer o item à condição e localização atuais. <b>Excluem-se</b>: perdas anormais, armazenamento (salvo se necessário ao processo produtivo), despesas administrativas que não contribuem para isso e despesas de venda.</p>`]],
  [["Um item custou R$ 100; preço de venda estimado R$ 110; despesas de venda R$ 15. O estoque deve ser mensurado por:", ["R$ 110", "R$ 100", "R$ 95", "R$ 85", "R$ 115"], 2, "VRL = 95 < custo 100."],
   ["Integra o custo do estoque:", ["perda anormal de materiais.", "despesas de venda.", "frete na aquisição.", "despesas administrativas gerais.", "ICMS recuperável."], 2, "Gasto para trazer à localização."]],
  [["VRL", "Preço de venda − custos para completar − despesas de venda"], ["Estoque", "Menor entre custo e VRL"]]],

 [19, "CPC 27: ativo imobilizado", [
  ["Reconhecimento e depreciação", `<ul><li>Item tangível mantido para uso na produção, aluguel ou fins administrativos, com uso esperado por mais de um período.</li><li>Custo: preço de compra, tributos não recuperáveis, custos diretamente atribuíveis (instalação, testes) e estimativa de desmontagem/restauração.</li><li>Depreciação começa quando o ativo está <b>disponível para uso</b>. Valor depreciável = custo − valor residual. <b>Terrenos não se depreciam</b>.</li><li>Vida útil, valor residual e método revisados pelo menos ao final de cada exercício (mudança é de estimativa, prospectiva).</li><li>Componentes significativos depreciados separadamente.</li></ul>`]],
  [["Máquina de custo R$ 100.000, valor residual R$ 10.000 e vida útil de 10 anos. A depreciação anual pelo método linear é:", ["R$ 10.000", "R$ 9.000", "R$ 11.000", "R$ 1.000", "R$ 9.500"], 1, "(100.000 − 10.000)/10."],
   ["A depreciação de um equipamento começa quando ele:", ["é pago.", "é adquirido.", "está disponível para uso.", "é efetivamente usado em plena capacidade.", "é segurado."], 2, "CPC 27, item 55."],
   ["Não é depreciado:", ["edifício.", "terreno.", "veículo.", "máquina.", "computador."], 1, "Vida útil indefinida."]],
  [["Valor depreciável", "Custo − valor residual"], ["Início da depreciação", "Disponível para uso"], ["Terreno", "Não deprecia"]]],

 [20, "CPC 04: ativo intangível", [
  ["Regras", `<ul><li>Ativo não monetário identificável sem substância física, controlado e gerador de benefícios futuros.</li><li><b>Pesquisa</b>: sempre despesa. <b>Desenvolvimento</b>: ativado se demonstrados viabilidade técnica, intenção e capacidade de concluir e usar/vender, benefícios prováveis, recursos e mensuração confiável.</li><li>Goodwill gerado internamente, marcas e listas de clientes geradas internamente <b>não</b> são reconhecidos.</li><li>Vida útil definida: amortiza. Indefinida: <b>não amortiza</b>, teste de impairment anual.</li></ul>`]],
  [["Gastos na fase de pesquisa de um novo produto são:", ["ativados como intangível.", "reconhecidos como despesa.", "ativados como imobilizado.", "lançados no PL.", "diferidos."], 1, "Não há certeza de benefício."],
   ["Um intangível com vida útil indefinida:", ["é amortizado em 10 anos.", "não é amortizado, mas passa por teste anual de recuperabilidade.", "é baixado imediatamente.", "é depreciado.", "não sofre nenhum teste."], 1, "CPC 04."],
   ["O ágio por expectativa de rentabilidade futura gerado internamente:", ["é reconhecido no intangível.", "não é reconhecido como ativo.", "vai para o PL.", "é amortizado.", "é receita."], 1, "Não é identificável nem mensurável com confiabilidade."]],
  [["Pesquisa x desenvolvimento", "Pesquisa: despesa. Desenvolvimento: pode ativar"], ["Vida indefinida", "Não amortiza; impairment anual"]]],

 [21, "CPC 01: redução ao valor recuperável (impairment)", [
  ["Teste", `<p><b>Valor recuperável</b> = o <b>maior</b> entre valor justo líquido de despesas de venda e <b>valor em uso</b> (valor presente dos fluxos futuros). Se o valor contábil exceder o recuperável, reconhece-se perda no resultado.</p>
<ul><li>Teste anual obrigatório: goodwill, intangível de vida indefinida e intangível ainda não disponível para uso. Demais: quando houver indício.</li><li>Perda pode ser revertida (até o valor contábil que existiria sem a perda), <b>exceto</b> a do goodwill.</li><li>Unidade geradora de caixa: menor grupo de ativos que gera entradas independentes.</li></ul>`]],
  [["Valor contábil R$ 500; valor justo líquido de despesas R$ 420; valor em uso R$ 450. A perda por impairment é:", ["R$ 0", "R$ 30", "R$ 50", "R$ 80", "R$ 130"], 2, "Recuperável = 450 (maior); 500 − 450."],
   ["Não pode ser revertida a perda por desvalorização de:", ["máquinas.", "goodwill.", "estoques.", "intangível de vida definida.", "edifícios."], 1, "CPC 01."],
   ["O valor recuperável é o:", ["menor entre valor justo e valor em uso.", "maior entre valor justo líquido de despesas de venda e valor em uso.", "valor contábil.", "custo histórico.", "valor de reposição."], 1, "Definição."]],
  [["Valor recuperável", "Maior entre VJ − despesas e valor em uso"], ["Goodwill", "Teste anual; perda não reverte"]]],

 [22, "CPC 25: provisões e contingências", [
  ["Quadro", `<table class="rt"><tr><th>Probabilidade de saída</th><th>Passivo</th></tr>
<tr><td>Provável + estimativa confiável</td><td><b>Provisão</b> (reconhece)</td></tr>
<tr><td>Possível</td><td>Passivo contingente: só divulga</td></tr>
<tr><td>Remota</td><td>Nada</td></tr></table>
<p>Provisão exige obrigação presente (legal ou não formalizada) de evento passado. <b>Ativo contingente</b>: não se reconhece; divulga-se quando a entrada é provável; se praticamente certa, deixa de ser contingente e é reconhecido. Não se provisionam perdas operacionais futuras.</p>`]],
  [["Processo trabalhista com perda provável e valor estimável com confiabilidade deve gerar:", ["apenas divulgação.", "reconhecimento de provisão.", "nada.", "reconhecimento de ativo contingente.", "reserva de lucros."], 1, "Critérios do CPC 25."],
   ["Um passivo contingente com saída possível deve ser:", ["provisionado.", "divulgado em nota explicativa.", "ignorado sempre.", "lançado no PL.", "reconhecido como despesa."], 1, "Não se reconhece; divulga-se."],
   ["Um ativo contingente cuja entrada é provável deve ser:", ["reconhecido no balanço.", "divulgado em nota explicativa.", "lançado como receita.", "ignorado.", "compensado com provisões."], 1, "Só é reconhecido se praticamente certo."]],
  [["Provável", "Provisiona"], ["Possível", "Divulga"], ["Remota", "Nada"], ["Ativo contingente", "Divulga se provável; reconhece se praticamente certo"]]],

 [23, "CPC 28: propriedade para investimento", [
  ["Conceito", `<p>Imóvel (terreno ou edifício) mantido para auferir <b>aluguel</b> ou para <b>valorização</b> do capital, e não para uso na produção/administração nem para venda no curso normal dos negócios. Reconhecido inicialmente ao custo. Mensuração subsequente: método do <b>valor justo</b> (variações no resultado, sem depreciação) ou do custo (com depreciação), aplicado a todas as propriedades para investimento.</p>
<p>Imóvel usado pela própria entidade = imobilizado (CPC 27). Imóvel em construção para venda = estoque.</p>`]],
  [["Um edifício alugado a terceiros, mantido para gerar renda, é classificado como:", ["estoque.", "imobilizado.", "propriedade para investimento.", "intangível.", "ativo circulante."], 2, "CPC 28."],
   ["No método do valor justo, as variações do valor de uma propriedade para investimento são reconhecidas:", ["no PL.", "no resultado do período.", "como depreciação.", "apenas em nota.", "como ajuste de avaliação patrimonial."], 1, "E não há depreciação."]],
  [["PPI", "Imóvel para aluguel ou valorização"], ["Valor justo na PPI", "Variação no resultado; sem depreciação"]]],

 [24, "CPC 31: mantido para venda e operação descontinuada", [
  ["Regras", `<ul><li>Ativo não circulante classificado como <b>mantido para venda</b> quando o valor contábil será recuperado principalmente pela venda: disponível para venda imediata e venda altamente provável, em regra, em até 1 ano.</li><li>Mensurado pelo <b>menor</b> entre valor contábil e valor justo menos despesas de venda. <b>Deixa de ser depreciado</b>. Apresentado separadamente no balanço.</li><li><b>Operação descontinuada</b>: componente baixado ou mantido para venda que representa linha de negócio ou área geográfica importante; resultado apresentado em linha única na DRE.</li></ul>`]],
  [["Um ativo classificado como mantido para venda:", ["continua sendo depreciado.", "deixa de ser depreciado.", "é mensurado pelo maior valor entre contábil e justo.", "vai para o PL.", "é baixado imediatamente."], 1, "CPC 31."],
   ["O ativo mantido para venda é mensurado pelo:", ["valor justo, sempre.", "menor entre valor contábil e valor justo menos despesas de venda.", "custo histórico.", "valor em uso.", "valor de reposição."], 1, "Regra de mensuração."]],
  [["Mantido para venda", "Menor entre contábil e VJ − despesas; não deprecia"], ["Descontinuada", "Linha separada na DRE"]]],

 [25, "CPC 18: coligadas e equivalência patrimonial", [
  ["MEP", `<ul><li><b>Coligada</b>: investidora tem <b>influência significativa</b>, presumida com 20% ou mais do capital votante. <b>Controlada</b>: controle.</li><li>MEP: investimento inicial ao custo; depois, ajustado pela participação no lucro ou prejuízo da investida (receita/despesa de equivalência) e por outros resultados abrangentes.</li><li><b>Dividendos recebidos reduzem o investimento</b> (não são receita no MEP).</li></ul>
<div class="call tip"><span class="ic">Exemplo</span><span>30% de coligada que lucrou R$ 100.000: receita de equivalência R$ 30.000. Se ela distribuir R$ 10.000 de dividendos, o investimento cai R$ 3.000.</span></div>`]],
  [["A influência significativa é presumida quando a investidora detém, direta ou indiretamente:", ["10% do capital total.", "20% ou mais do capital votante.", "50% ou mais do capital votante.", "qualquer participação.", "5% das ações preferenciais."], 1, "CPC 18."],
   ["Investidora com 30% de coligada que apurou lucro de R$ 100.000 reconhece receita de equivalência de:", ["R$ 10.000", "R$ 30.000", "R$ 70.000", "R$ 100.000", "R$ 3.000"], 1, "30% × 100.000."],
   ["No MEP, os dividendos recebidos da coligada são registrados como:", ["receita de dividendos.", "redução do investimento.", "aumento do PL.", "receita de equivalência.", "passivo."], 1, "O lucro já foi reconhecido pela equivalência."]],
  [["Influência significativa", "Presumida a partir de 20% do votante"], ["Dividendos no MEP", "Reduzem o investimento"]]],

 [26, "CPC 47: receita de contrato com cliente", [
  ["Cinco etapas", `<ol><li>Identificar o <b>contrato</b>.</li><li>Identificar as <b>obrigações de desempenho</b>.</li><li>Determinar o <b>preço</b> da transação (incluindo contraprestação variável, quando altamente provável que não haja reversão).</li><li><b>Alocar</b> o preço às obrigações (preço de venda individual).</li><li><b>Reconhecer</b> a receita quando (ou à medida que) a obrigação é satisfeita, isto é, quando o <b>controle</b> é transferido ao cliente (em um momento ou ao longo do tempo).</li></ol>`]],
  [["A receita, segundo o CPC 47, é reconhecida quando:", ["o contrato é assinado.", "o dinheiro é recebido.", "a obrigação de desempenho é satisfeita, com transferência do controle.", "a nota fiscal é emitida, sempre.", "o cliente é identificado."], 2, "Etapa 5."],
   ["A segunda etapa do modelo do CPC 47 é:", ["determinar o preço.", "identificar as obrigações de desempenho.", "alocar o preço.", "reconhecer a receita.", "identificar o contrato."], 1, "Ordem das cinco etapas."]],
  [["CPC 47", "Contrato, obrigações, preço, alocação, reconhecimento"], ["Reconhecimento", "Transferência do controle"]]]
]);
