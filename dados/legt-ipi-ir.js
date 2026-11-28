/* Legislação Tributária · IPI, IRPF, IRRF (texto próprio). */
(function (C) {
  const R = (id, titulo, fonte, secoes) => C.resumos.push({ id, disc: "LEGT", titulo, fonte, secoes });
  R("LEGT-A01", "Aula 01 · IPI: contribuintes e equiparados", "Estratégia · Legislação Tributária · Aula 01", [
    { h: "1. Contribuintes do IPI (RIPI, art. 24)", html: `
<ul><li><b>Importador</b>, pessoa física ou jurídica, no desembaraço aduaneiro.</li>
<li><b>Industrial</b>, em relação ao fato gerador decorrente de operação que praticar.</li>
<li><b>Estabelecimento equiparado a industrial</b>, quanto ao fato gerador relativo aos produtos que dele saírem.</li>
<li>Quem consumir ou utilizar em outra finalidade, ou remeter a quem não seja empresa jornalística ou editora, o <b>papel imune</b>.</li></ul>
<div class="call tip"><span class="ic">Guarde</span><span>O importador pratica <b>dois fatos geradores</b>: o desembaraço (como importador) e a saída do seu estabelecimento (como equiparado a industrial). A não cumulatividade evita dupla oneração.</span></div>` },
    { h: "2. Equiparados a industrial", html: `
<table class="rt"><tr><th>Por determinação legal (exemplos)</th><th>Por opção</th></tr>
<tr><td>Estabelecimento importador que dá saída ao produto estrangeiro; filial que recebe do importador; quem manda industrializar por encomenda com marca própria; comerciante de bens de produção que vende a industrial; atacadista de produtos listados (Lei 7.798/89, como cosméticos), que podem ser alterados por decreto se a alíquota for de 15% ou mais; quem encomenda bebidas alcoólicas</td><td>Cooperativas de produtores que dão saída a bens de produção de associados; estabelecimentos comerciais de bens de produção que vendem a outros (opção). A equiparação por opção é feita para aproveitar créditos</td></tr></table>
<div class="call trap"><span class="ic">Pegadinha</span><span>Exportador não é contribuinte, pois a exportação de industrializados é <b>imune</b>.</span></div>` }
  ]);
  R("LEGT-A02", "Aula 02 · IPI: fato gerador e base de cálculo", "Estratégia · Legislação Tributária · Aula 02", [
    { h: "1. Fato gerador (RIPI, arts. 35 a 38)", html: `
<p>O <b>desembaraço aduaneiro</b> do produto estrangeiro (independentemente do destino) e a <b>saída</b> do produto do estabelecimento industrial ou equiparado.</p>
<table class="rt"><tr><th>Não há FG (exemplos)</th></tr>
<tr><td>Desembaraço de produto nacional exportado que retorna por consignação não vendida, defeito técnico, guerra ou calamidade; saída para conserto ou reparo e retorno; a partir da <b>segunda saída</b> de bem destinado a locação ou ativo do próprio estabelecimento, sem nova industrialização</td></tr></table>
<p>Momentos especiais: produto consumido no próprio estabelecimento industrial (na venda ou consumo); industrialização no local de consumo, fora do estabelecimento (na entrega); produtos remetidos sem nota (na saída).</p>` },
    { h: "2. Base de cálculo (valor tributável)", html: `
<ul><li>Na importação: <b>valor aduaneiro</b> + II + encargos cambiais.</li>
<li>Na saída: <b>valor total da operação</b>, incluindo frete e demais despesas acessórias cobradas ou debitadas ao destinatário. O STF considerou inconstitucional a lei ordinária que impedia excluir da base os <b>descontos incondicionais</b> (RE 567.935).</li>
<li>Valor tributável mínimo em operações entre interdependentes e com atacadista: não pode ser inferior ao preço corrente no mercado atacadista.</li>
<li><b>Arbitramento</b>: documentos sem fé ou omissos; operações gratuitas de difícil apuração.</li>
<li>Alíquotas <b>específicas</b> (por unidade) para alguns produtos, como cigarros; cigarros têm incidência única na saída do fabricante ou no desembaraço.</li></ul>` }
  ]);
  R("LEGT-A04", "Aulas 04 a 06 e Extra · Imposto de renda da pessoa física e IRRF", "Estratégia · Legislação Tributária · Aulas 04, 05, 06 e Extra", [
    { h: "1. Contribuintes e responsáveis", html: `
<ul><li>Contribuinte: pessoa física <b>residente ou domiciliada no Brasil</b> titular de renda ou proventos, sem distinção de nacionalidade, sexo, idade ou estado civil. Rendimentos de menores e incapazes são tributados em nome deles.</li>
<li>Não residente: tributado sobre rendimentos de fonte no Brasil, em geral exclusivamente na fonte.</li>
<li>Espólio: contribuinte desde a abertura da sucessão até a partilha. Herdeiros respondem até o quinhão.</li>
<li>Fonte pagadora: responsável pela retenção. Se não retém, responde pelo imposto; após o prazo da declaração do beneficiário, a fonte responde pela multa e juros e o beneficiário pelo imposto.</li></ul>` },
    { h: "2. Rendimentos", html: `
<p>Rendimento bruto: todo o produto do capital, do trabalho ou de ambos e os proventos de qualquer natureza.</p>
<table class="rt"><tr><th>Isentos ou não tributáveis (exemplos)</th><th>Tributação exclusiva ou definitiva</th></tr>
<tr><td>Indenização por dano moral; FGTS; lucros e dividendos (regra geral, com as regras de altas rendas); doações e heranças; aposentadoria por moléstia grave; parcela isenta de aposentadoria a maiores de 65 anos; ganho na venda do único imóvel até R$ 440 mil (sem outra venda em 5 anos)</td><td>13º salário; ganhos de capital; aplicações financeiras; prêmios de loterias; PLR (tabela própria)</td></tr></table>` },
    { h: "3. Apuração e números de 2026", html: `
<ul><li>Tabela progressiva com alíquotas de 0 a <b>27,5%</b>. Limite do desconto simplificado: R$ 17.640,00 por ano. Dedução por dependente: R$ 2.275,08 por ano. Instrução: R$ 3.561,50 por pessoa.</li>
<li><b>Lei 15.270/2025 (redução)</b>: imposto mensal zerado para rendimentos até <b>R$ 5.000,00</b>, com redução decrescente até R$ 7.350,00.</li>
<li><b>Altas rendas</b>: lucros e dividendos de uma mesma PJ a uma mesma PF acima de <b>R$ 50.000,00 no mês</b> sofrem retenção de <b>10% sobre o total</b>. No ajuste, quem recebe mais de <b>R$ 600 mil</b> no ano tem tributação mínima, crescendo linearmente até <b>10%</b> a partir de R$ 1,2 milhão.</li>
<li>Deduções: dependentes, previdência oficial, previdência privada até 12% da renda tributável, pensão judicial, instrução (limitada), saúde (sem limite).</li></ul>
<div class="call tip"><span class="ic">IRRF</span><span>Retenção é antecipação, compensável no ajuste, exceto quando a tributação é exclusiva na fonte. Rendimentos do trabalho assalariado sofrem retenção mensal pela tabela progressiva.</span></div>` }
  ]);
  const Q = [
    ["É contribuinte do IPI:", ["o exportador de produtos industrializados.", "o importador, pessoa física ou jurídica, em relação ao desembaraço aduaneiro.", "o consumidor final de qualquer produto.", "apenas o importador pessoa jurídica.", "o transportador."], 1, "RIPI, art. 24, I.", "Contribuintes", "LEGT01"],
    ["O estabelecimento importador que revende o produto estrangeiro:", ["só paga IPI no desembaraço.", "é equiparado a industrial e paga IPI também na saída, com crédito do imposto pago na importação.", "não paga IPI.", "paga IPI apenas se industrializar.", "paga ICMS no lugar do IPI."], 1, "Dois fatos geradores, compensados pela não cumulatividade.", "Contribuintes", "LEGT01"],
    ["A equiparação a industrial por opção existe principalmente para:", ["aumentar a carga tributária.", "permitir o aproveitamento de créditos do IPI.", "evitar o ICMS.", "dispensar obrigações acessórias.", "transferir a competência."], 1, "Ao se tornar contribuinte, o estabelecimento passa a ter créditos.", "Equiparados", "LEGT01"],
    ["É fato gerador do IPI o desembaraço aduaneiro de produto estrangeiro:", ["apenas se destinado a revenda.", "independentemente da destinação, inclusive uso próprio.", "apenas para pessoas jurídicas.", "somente se o produto for industrializado no Brasil.", "nunca."], 1, "RIPI, art. 35, I.", "Fato gerador", "LEGT02"],
    ["Não constitui fato gerador do IPI:", ["a saída de produto do estabelecimento industrial.", "o desembaraço de produto nacional exportado que retorna por defeito técnico para reparo.", "o desembaraço de produto estrangeiro.", "o consumo do produto dentro do próprio estabelecimento industrial, que a lei equipara à saída.", "a saída de produto do equiparado."], 1, "Retorno de produto nacional exportado por defeito técnico não é FG.", "Fato gerador", "LEGT02"],
    ["Na importação, a base de cálculo do IPI compreende:", ["só o valor aduaneiro.", "o valor aduaneiro acrescido do II e dos encargos cambiais.", "o preço de venda no mercado interno.", "o valor do frete apenas.", "o valor do ICMS."], 1, "CTN, art. 47, I.", "Base de cálculo", "LEGT02"],
    ["É contribuinte do IRPF:", ["apenas o brasileiro nato.", "a pessoa física residente ou domiciliada no Brasil titular de renda, sem distinção de nacionalidade ou idade.", "somente maiores de 18 anos.", "apenas quem tem carteira assinada.", "o estrangeiro não residente sobre rendimentos do exterior."], 1, "RIR, art. 1º e seguintes.", "IRPF", "LEGT04"],
    ["Pela Lei 15.270/2025, a redução do imposto mensal zera o IRPF para rendimentos tributáveis de até:", ["R$ 2.428,80.", "R$ 3.036,00.", "R$ 5.000,00.", "R$ 7.350,00.", "R$ 10.000,00."], 2, "Redução decrescente entre R$ 5.000,01 e R$ 7.350,00.", "IRPF", "LEGT04"],
    ["Uma PJ distribuiu R$ 60.000,00 de dividendos no mês à mesma pessoa física residente. Pela Lei 15.270/2025, há retenção de:", ["10% sobre R$ 10.000,00.", "10% sobre R$ 60.000,00.", "15% sobre o total.", "27,5% sobre o total.", "nada, pois dividendos são isentos."], 1, "Ultrapassado R$ 50 mil no mês, retém-se 10% sobre o total.", "IRPF", "LEGT04"],
    ["A tributação mínima do IRPF da Lei 15.270/2025 atinge a alíquota de 10% para quem recebe no ano:", ["mais de R$ 600 mil.", "R$ 1,2 milhão ou mais.", "mais de R$ 240 mil.", "mais de R$ 50 mil.", "qualquer valor."], 1, "Entre R$ 600 mil e R$ 1,2 milhão a alíquota cresce linearmente de 0 a 10%.", "IRPF", "LEGT04"],
    ["Está sujeito à tributação exclusiva na fonte:", ["salário mensal.", "13º salário.", "aluguel recebido de pessoa física.", "pensão alimentícia.", "honorários de autônomo."], 1, "O 13º tem tributação exclusiva e separada.", "IRPF", "LEGT04"],
    ["A fonte pagadora que deixou de reter o IR devido pelo beneficiário, após o prazo para a declaração deste:", ["responde sozinha pelo imposto.", "responde pela multa e pelos juros, e o beneficiário pelo imposto.", "fica isenta de tudo.", "responde apenas pela correção.", "transfere tudo ao Estado."], 1, "Entendimento da Receita (PN Cosit 1/2002) e STJ.", "IRPF", "LEGT04"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: q[5] + "-" + String(i + 1).padStart(2, "0"), disc: "LEGT", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · " + q[5].replace("LEGT", "Aula ") }));
  [
    ["Contribuintes do IPI", "Importador, industrial, equiparado, quem desvia papel imune"],
    ["Importador e IPI", "Dois FG: desembaraço e saída (como equiparado)"],
    ["FG do IPI", "Desembaraço aduaneiro e saída do estabelecimento"],
    ["BC do IPI na importação", "Valor aduaneiro + II + encargos cambiais"],
    ["Lei 15.270/2025", "IRPF zerado até R$ 5.000/mês; redução até R$ 7.350"],
    ["Dividendos (altas rendas)", "Acima de R$ 50 mil/mês da mesma PJ: retém 10% sobre o total"],
    ["Tributação mínima IRPF", "Acima de R$ 600 mil/ano, até 10% a partir de R$ 1,2 mi"],
    ["Tabela IRPF", "0% a 27,5%; desconto simplificado anual até R$ 17.640"]
  ].forEach((f, i) => C.flashcards.push({ id: "FLEGT01-" + (i + 1), disc: "LEGT", f: f[0], b: f[1] }));
})(window.CONTEUDO);
