/* Direito Previdenciário · aprofundamento (texto próprio, Leis 8.212 e 8.213 e EC 103/2019). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
MAIS("PREV-A00", [
  ["Princípios do art. 194 explicados", `<ul><li><b>Universalidade da cobertura e do atendimento</b>: proteger todos os riscos sociais (cobertura) e todas as pessoas (atendimento).</li><li><b>Uniformidade e equivalência</b> dos benefícios para populações urbanas e rurais.</li><li><b>Seletividade e distributividade</b>: escolher os benefícios e priorizar quem mais precisa.</li><li><b>Irredutibilidade do valor</b> dos benefícios (valor nominal; na previdência, também o real).</li><li><b>Equidade na forma de participação no custeio</b>: quem pode mais, contribui mais.</li><li><b>Diversidade da base de financiamento</b>, com identificação das receitas por área.</li><li><b>Caráter democrático e descentralizado</b> da gestão, quadripartite: trabalhadores, empregadores, aposentados e governo.</li></ul>`],
  ["Financiamento da seguridade (art. 195)", `<p>Financiada por toda a sociedade, de forma direta e indireta, com recursos dos orçamentos dos entes e das contribuições sociais:</p>
<ul><li>do empregador e da empresa sobre folha, receita ou faturamento e lucro;</li><li>do trabalhador e demais segurados;</li><li>sobre receita de concursos de prognósticos;</li><li>do importador.</li></ul>
${T("Cai muito", "hot", "Contribuições para a seguridade seguem a <b>anterioridade nonagesimal</b> (90 dias), e não a anual. Novas fontes de custeio exigem lei complementar (competência residual).")}
${T("Pegadinha", "trap", "Nenhum benefício pode ser criado, majorado ou estendido sem a correspondente fonte de custeio total (regra da contrapartida).")}`]
]);
MAIS("PREV-A01", [
  ["Segurados obrigatórios, um a um", `<table class="rt"><tr><th>Categoria</th><th>Exemplo</th></tr>
<tr><td>Empregado</td><td>trabalho urbano ou rural com subordinação, não eventual e remunerado; também o diretor empregado e o servidor ocupante só de cargo em comissão</td></tr>
<tr><td>Empregado doméstico</td><td>serviço contínuo a pessoa ou família, no âmbito residencial, sem fins lucrativos, mais de 2 dias por semana</td></tr>
<tr><td>Contribuinte individual</td><td>autônomo, empresário, sócio com pró-labore, MEI, síndico remunerado, ministro de culto</td></tr>
<tr><td>Trabalhador avulso</td><td>presta serviços a várias empresas, sem vínculo, com intermediação de sindicato ou órgão gestor de mão de obra</td></tr>
<tr><td>Segurado especial</td><td>produtor rural, pescador artesanal e assemelhados em regime de economia familiar, sem empregados permanentes</td></tr></table>
<p><b>Facultativo</b>: maior de 16 anos sem atividade que o vincule obrigatoriamente, como dona de casa, estudante e síndico não remunerado. Quem participa de RPPS não pode ser facultativo do RGPS.</p>`]
]);
MAIS("PREV-A02", [
  ["Contribuições da empresa", `<ul><li><b>20%</b> sobre o total das remunerações pagas a empregados e avulsos.</li><li><b>20%</b> sobre o que for pago a contribuintes individuais que lhe prestem serviços.</li><li><b>RAT/GILRAT</b>: 1%, 2% ou 3% conforme o risco de acidente da atividade, ajustado pelo <b>FAP</b> (de 0,5 a 2). Adicional para aposentadoria especial: 6%, 9% ou 12%.</li><li>Instituições financeiras: adicional de 2,5% sobre a folha.</li><li>Contribuições a terceiros (Sistema S, salário-educação, Incra) também são arrecadadas pela RFB.</li></ul>`],
  ["Contribuições dos segurados", `<ul><li>Empregado, doméstico e avulso: 7,5%, 9%, 12% e 14%, de forma progressiva por faixa, até o teto.</li><li>Contribuinte individual e facultativo: 20% sobre o salário de contribuição; 11% no plano simplificado (sem aposentadoria por tempo); 5% para MEI e facultativo de baixa renda.</li><li>Contribuinte individual que presta serviço a empresa: a empresa desconta 11% e recolhe.</li><li>Segurado especial: 1,2% sobre a receita da comercialização da produção, mais 0,1% de RAT.</li></ul>
${T("Pegadinha", "trap", "O empregador doméstico contribui com 8% para o INSS e 0,8% de seguro acidente, e não 20% como a empresa.")}`]
]);
MAIS("PREV-A05", [
  ["Prazos e responsabilidade solidária", `<ul><li>Prazo de recolhimento das contribuições da empresa: dia 20 do mês seguinte à competência, antecipado para o dia útil anterior se não houver expediente bancário.</li><li>A empresa que desconta e não recolhe a contribuição do segurado comete apropriação indébita previdenciária.</li><li><b>Construção civil</b>: proprietário, incorporador, dono da obra e condômino respondem solidariamente com o construtor.</li><li>Empresas do mesmo grupo econômico respondem solidariamente.</li><li>Cessão de mão de obra: a contratante retém 11% do valor da nota fiscal e recolhe em nome da cedente.</li></ul>`],
  ["Decadência e prescrição", `${T("Cai muito", "hot", "As contribuições previdenciárias seguem os prazos do CTN: 5 anos de decadência e 5 de prescrição. Os arts. 45 e 46 da Lei 8.212, que previam 10 anos, foram declarados inconstitucionais (Súmula Vinculante 8).")}`]
]);
MAIS("PREV-A07", [
  ["Período de graça completo", `<table class="rt"><tr><th>Situação</th><th>Mantém a qualidade por</th></tr>
<tr><td>Em gozo de benefício (exceto auxílio-acidente)</td><td>sem limite</td></tr>
<tr><td>Deixou de contribuir</td><td>12 meses; +12 se tiver mais de 120 contribuições sem perder a qualidade; +12 se desempregado comprovado</td></tr>
<tr><td>Segurado acometido de doença de segregação compulsória</td><td>12 meses após cessar a segregação</td></tr>
<tr><td>Segurado preso</td><td>12 meses após o livramento</td></tr>
<tr><td>Incorporado às Forças Armadas</td><td>3 meses após o licenciamento</td></tr>
<tr><td>Facultativo</td><td>6 meses após cessar as contribuições</td></tr></table>
<p>A perda ocorre no dia seguinte ao do vencimento da contribuição do contribuinte individual relativa ao mês imediatamente posterior ao fim desses prazos.</p>`]
]);
MAIS("PREV-A10", [
  ["Extinção da punibilidade e perdão", `<ul><li><b>Apropriação indébita</b> (art. 168-A) e <b>sonegação</b> (art. 337-A): extingue-se a punibilidade se o agente declarar, confessar e pagar espontaneamente antes do início da ação fiscal.</li><li>O pagamento integral do débito, inclusive acessórios, extingue a punibilidade a qualquer tempo, segundo a jurisprudência e a Lei 10.684/2003.</li><li>O parcelamento suspende a pretensão punitiva se pedido antes do recebimento da denúncia.</li><li>O juiz pode deixar de aplicar a pena ou aplicar só multa se o agente for primário, de bons antecedentes, e o valor for igual ou inferior ao mínimo para ajuizamento de execução fiscal.</li></ul>
${T("Cai muito", "hot", "Crimes materiais contra a ordem tributária, como a sonegação previdenciária, só se tipificam após o lançamento definitivo (Súmula Vinculante 24). A apropriação indébita do art. 168-A, segundo o STF, também exige a constituição definitiva do crédito.")}`]
]);
})();
