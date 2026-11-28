/* Estatística (texto próprio, sem cópia do material do curso). */
ADD("EST", "Estatística", [
 [0, "Estatística descritiva: variáveis, séries e gráficos", [
  ["Variáveis e gráficos", `<table class="rt"><tr><th>Tipo</th><th>Subtipo</th><th>Exemplo</th></tr>
<tr><td>Qualitativa</td><td>Nominal (sem ordem) / Ordinal (com ordem)</td><td>Estado civil / escolaridade</td></tr>
<tr><td>Quantitativa</td><td>Discreta (contagem) / Contínua (medição)</td><td>Nº de filhos / altura, renda</td></tr></table>
<p>Gráficos: <b>histograma</b> (contínuas agrupadas em classes, barras encostadas), polígono de frequências, ogiva (frequência acumulada), setores (partes de um todo), barras (qualitativas). Frequência relativa = fᵢ/n.</p>`]],
  [["A variável \"número de dependentes declarados no IR\" é:", ["qualitativa nominal.", "qualitativa ordinal.", "quantitativa discreta.", "quantitativa contínua.", "qualitativa contínua."], 2, "Resulta de contagem."],
   ["\"Grau de escolaridade\" é uma variável:", ["quantitativa discreta.", "qualitativa ordinal.", "qualitativa nominal.", "quantitativa contínua.", "binária."], 1, "Categorias com ordem natural."],
   ["O gráfico mais adequado para dados contínuos agrupados em classes é o:", ["de setores.", "histograma.", "pictograma.", "de linhas temporal.", "cartograma."], 1, "Barras justapostas, área proporcional à frequência."]],
  [["Discreta x contínua", "Contagem x medição"], ["Ordinal", "Qualitativa com ordem"], ["Ogiva", "Gráfico das frequências acumuladas"]]],

 [1, "Médias", [
  ["Tipos e propriedades", `<ul><li>Média aritmética: soma / n. Ponderada: Σ(xᵢ·pᵢ)/Σpᵢ.</li><li>Geométrica: raiz n-ésima do produto (taxas de crescimento). Harmônica: n / Σ(1/xᵢ) (velocidades médias).</li><li><b>MA ≥ MG ≥ MH</b> (iguais só se todos os valores forem iguais).</li><li>Somar constante a todos soma à média; multiplicar multiplica a média. A soma dos desvios em relação à média é zero.</li></ul>`]],
  [["A média de 2, 4, 6, 8 e 10 é:", ["5", "6", "7", "8", "30"], 1, "30/5."],
   ["Uma prova com peso 2 teve nota 6 e outra com peso 1 teve nota 9. A média ponderada é:", ["7", "7,5", "6,5", "8", "6"], 0, "(12 + 9)/3."],
   ["A média geométrica de 2 e 8 é:", ["3,2", "4", "5", "6", "16"], 1, "√16 = 4."],
   ["Se somarmos 5 a todos os salários de um grupo cuja média é 20, a nova média será:", ["20", "25", "100", "15", "depende da variância"], 1, "Propriedade da média."]],
  [["MA ≥ MG ≥ MH", "Igualdade só com valores iguais"], ["Desvios da média", "Somam zero"], ["Harmônica", "n / Σ(1/x)"]]],

 [2, "Mediana, quartis e box plot", [
  ["Posição", `<ul><li><b>Mediana</b>: valor central do rol. n ímpar: posição (n + 1)/2; n par: média dos dois centrais. Não é afetada por valores extremos.</li><li>Quartis dividem em 4 partes (Q2 = mediana); decis em 10; percentis em 100.</li><li><b>Box plot</b>: caixa de Q1 a Q3, linha na mediana. Intervalo interquartil IQR = Q3 − Q1. Outliers fora de [Q1 − 1,5·IQR ; Q3 + 1,5·IQR].</li></ul>`]],
  [["A mediana de 3, 7, 1, 9, 5 é:", ["3", "5", "7", "5,5", "25"], 1, "Rol: 1, 3, 5, 7, 9."],
   ["A mediana de 2, 4, 6, 8 é:", ["4", "5", "6", "4,5", "20"], 1, "(4 + 6)/2."],
   ["Num box plot, Q1 = 10 e Q3 = 20. É considerado outlier superior um valor acima de:", ["25", "30", "35", "40", "20"], 2, "IQR = 10; 20 + 15 = 35."]],
  [["Mediana", "Valor central; robusta a extremos"], ["IQR", "Q3 − Q1"], ["Outlier", "Fora de Q1 − 1,5·IQR e Q3 + 1,5·IQR"]]],

 [3, "Moda", [
  ["Conceito", `<p>Valor mais frequente. Pode haver amodal, bimodal, multimodal. Em dados agrupados em classes, usa-se a classe modal (fórmulas de Czuber ou King). Relação empírica de Pearson: <b>Mo ≈ 3·Md − 2·Média</b>.</p>
<p>Assimetria: positiva (à direita) → Média &gt; Mediana &gt; Moda; negativa → Média &lt; Mediana &lt; Moda; simétrica → iguais.</p>`]],
  [["A moda de 2, 3, 3, 5, 5, 5, 7 é:", ["3", "5", "7", "4,3", "não há"], 1, "Aparece 3 vezes."],
   ["Numa distribuição com assimetria positiva, em geral:", ["média < mediana < moda.", "média > mediana > moda.", "média = moda.", "mediana > média.", "moda > média."], 1, "A cauda à direita puxa a média para cima."],
   ["Se a média é 10 e a mediana é 9, pela relação de Pearson a moda é aproximadamente:", ["7", "8", "9", "11", "12"], 0, "3·9 − 2·10 = 7."]],
  [["Pearson", "Mo ≈ 3Md − 2Média"], ["Assimetria positiva", "Média > Mediana > Moda"]]],

 [4, "Medidas de dispersão", [
  ["Variância e desvio-padrão", `<ul><li>Amplitude = máximo − mínimo.</li><li><b>Variância populacional</b>: Σ(xᵢ − μ)²/N. <b>Amostral</b>: Σ(xᵢ − x̄)²/(n − 1).</li><li>Desvio-padrão = √variância (mesma unidade dos dados).</li><li>Somar constante <b>não altera</b> variância nem DP. Multiplicar por k: variância × k², DP × |k|.</li><li><b>Coeficiente de variação</b> CV = DP/média (adimensional; compara dispersões de grupos diferentes). Variância relativa = CV².</li></ul>`]],
  [["A variância populacional de 2, 4 e 6 é aproximadamente:", ["2", "2,67", "4", "8", "1,63"], 1, "Média 4; desvios² = 4, 0, 4; soma 8; 8/3."],
   ["Se todos os valores de um conjunto forem multiplicados por 3, o desvio-padrão:", ["não se altera.", "é multiplicado por 3.", "é multiplicado por 9.", "aumenta 3 unidades.", "é dividido por 3."], 1, "A variância é multiplicada por 9."],
   ["Grupo A: média 50, DP 5. Grupo B: média 200, DP 10. Qual é relativamente mais disperso?", ["A, CV = 10%", "B, CV = 5%", "B, por ter DP maior", "são iguais", "A, CV = 5%"], 0, "CV_A = 10%; CV_B = 5%."]],
  [["Variância amostral", "Divide por n − 1"], ["Somar constante", "Não altera variância"], ["CV", "DP / média"]]],

 [5, "Análise combinatória", [
  ["Fórmulas", `<ul><li><b>Princípio multiplicativo</b>: etapas independentes multiplicam.</li><li><b>Permutação</b>: n!. Com repetição: n!/(a!b!...). Circular: (n − 1)!.</li><li><b>Arranjo</b> (ordem importa): A(n,p) = n!/(n − p)!.</li><li><b>Combinação</b> (ordem não importa): C(n,p) = n!/[p!(n − p)!].</li></ul>
<div class="call tip"><span class="ic">Teste</span><span>Troque a ordem dos escolhidos: se gerar resultado diferente (cargos, senhas), é arranjo; se for o mesmo grupo (comissão), é combinação.</span></div>`]],
  [["Quantos anagramas tem a palavra PROVA?", ["24", "60", "120", "720", "25"], 2, "5! = 120."],
   ["Quantos anagramas tem a palavra ARARA?", ["10", "20", "30", "60", "120"], 0, "5!/(3!·2!) = 10."],
   ["De 10 servidores, quantas comissões de 3 podem ser formadas?", ["30", "120", "720", "1.000", "240"], 1, "C(10,3) = 120."],
   ["De 8 candidatos, de quantas formas se escolhem presidente, vice e secretário?", ["56", "112", "336", "512", "24"], 2, "A(8,3) = 8·7·6."],
   ["De quantas formas 5 pessoas podem sentar-se em torno de uma mesa redonda?", ["24", "60", "120", "5", "20"], 0, "(5 − 1)! = 24."]],
  [["Arranjo", "Ordem importa: n!/(n−p)!"], ["Combinação", "Ordem não importa: n!/[p!(n−p)!]"], ["Circular", "(n − 1)!"]]],

 [6, "Probabilidade", [
  ["Regras", `<ul><li>P(A) = casos favoráveis / casos possíveis (equiprováveis).</li><li>P(A ∪ B) = P(A) + P(B) − P(A ∩ B).</li><li>Complementar: P(Aᶜ) = 1 − P(A) (útil para "pelo menos um").</li><li><b>Condicional</b>: P(A|B) = P(A ∩ B)/P(B).</li><li><b>Independência</b>: P(A ∩ B) = P(A)·P(B). Mutuamente exclusivos: P(A ∩ B) = 0 (não são independentes, se ambos têm probabilidade positiva).</li><li>Teorema de Bayes: P(A|B) = P(B|A)·P(A)/P(B).</li></ul>`]],
  [["Lançando-se dois dados honestos, a probabilidade de a soma ser 7 é:", ["1/12", "1/6", "7/36", "1/9", "1/36"], 1, "6 casos em 36."],
   ["Uma urna tem 3 bolas brancas e 2 pretas. Retirando 2 sem reposição, a probabilidade de ambas serem brancas é:", ["3/10", "9/25", "2/5", "3/5", "1/5"], 0, "3/5 × 2/4."],
   ["Lançando uma moeda 3 vezes, a probabilidade de sair pelo menos uma cara é:", ["1/8", "3/8", "1/2", "7/8", "3/4"], 3, "1 − (1/2)³."],
   ["Se P(A) = 0,5, P(B) = 0,4 e A e B são independentes, P(A ∩ B) vale:", ["0,9", "0,2", "0,1", "0,45", "0"], 1, "0,5 × 0,4."]],
  [["Pelo menos um", "1 − P(nenhum)"], ["Condicional", "P(A|B) = P(A∩B)/P(B)"], ["Independentes", "P(A∩B) = P(A)·P(B)"]]],

 [7, "Variáveis aleatórias discretas", [
  ["Esperança e variância", `<ul><li>E(X) = Σ xᵢ·P(xᵢ). Var(X) = E(X²) − [E(X)]².</li><li>E(aX + b) = aE(X) + b; Var(aX + b) = a²Var(X).</li><li>Var(X ± Y) = Var(X) + Var(Y) ± 2Cov(X,Y). Se independentes, Cov = 0.</li><li>Correlação ρ = Cov(X,Y)/(σₓσᵧ), entre −1 e 1.</li></ul>`]],
  [["X assume 0, 1 e 2 com probabilidades 0,2; 0,5 e 0,3. E(X) é:", ["1", "1,1", "1,2", "0,9", "1,5"], 1, "0 + 0,5 + 0,6."],
   ["Se Var(X) = 4, então Var(3X + 2) é:", ["12", "14", "36", "38", "6"], 2, "3² × 4."],
   ["Se X e Y são independentes, com Var(X) = 3 e Var(Y) = 5, então Var(X − Y) é:", ["−2", "2", "8", "15", "4"], 2, "Variâncias se somam mesmo na diferença."]],
  [["Var(aX+b)", "a²Var(X)"], ["Var(X−Y) independentes", "Var(X) + Var(Y)"], ["Var(X)", "E(X²) − [E(X)]²"]]],

 [8, "Distribuições discretas", [
  ["Principais", `<table class="rt"><tr><th>Distribuição</th><th>Uso</th><th>Média / Variância</th></tr>
<tr><td>Bernoulli</td><td>Um ensaio, sucesso ou fracasso</td><td>p / p(1 − p)</td></tr>
<tr><td>Binomial</td><td>n ensaios independentes, com reposição</td><td>np / np(1 − p)</td></tr>
<tr><td>Geométrica</td><td>Nº de ensaios até o 1º sucesso</td><td>1/p</td></tr>
<tr><td>Hipergeométrica</td><td>Sorteio <b>sem reposição</b></td><td>—</td></tr>
<tr><td>Poisson</td><td>Contagem de eventos num intervalo</td><td>λ / λ</td></tr></table>
<p>Binomial: P(X = k) = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ.</p>`]],
  [["Numa moeda honesta lançada 3 vezes, a probabilidade de exatamente 2 caras é:", ["1/8", "1/4", "3/8", "1/2", "2/3"], 2, "C(3,2)·(1/2)³ = 3/8."],
   ["Na distribuição de Poisson, média e variância são:", ["diferentes sempre.", "iguais a λ.", "λ e λ².", "np e np(1 − p).", "1/λ e 1/λ²."], 1, "Propriedade da Poisson."],
   ["Uma binomial com n = 100 e p = 0,2 tem variância:", ["20", "16", "4", "80", "0,16"], 1, "100 × 0,2 × 0,8."]],
  [["Binomial", "Média np; variância np(1−p)"], ["Poisson", "Média = variância = λ"], ["Hipergeométrica", "Sem reposição"]]],

 [9, "Variáveis aleatórias contínuas", [
  ["Conceitos", `<ul><li>Função densidade f(x) ≥ 0, com área total 1. Probabilidade = área sob a curva; <b>P(X = a) = 0</b>.</li><li>Função de distribuição acumulada F(x) = P(X ≤ x).</li><li><b>Desigualdade de Chebyshev</b>: P(|X − μ| ≥ kσ) ≤ 1/k², para qualquer distribuição.</li></ul>`]],
  [["Para uma variável aleatória contínua, P(X = 5) é:", ["sempre 1.", "igual à densidade em 5.", "zero.", "0,5.", "indeterminada."], 2, "Ponto não tem área."],
   ["Pela desigualdade de Chebyshev, a probabilidade de X se afastar da média por 2 desvios-padrão ou mais é, no máximo:", ["5%", "25%", "50%", "75%", "2,5%"], 1, "1/2² = 1/4."]],
  [["Contínua", "P(X = a) = 0; probabilidade é área"], ["Chebyshev", "P(|X−μ| ≥ kσ) ≤ 1/k²"]]],

 [10, "Distribuições contínuas e Teorema Central do Limite", [
  ["Normal e outras", `<ul><li><b>Normal</b>: simétrica, média = mediana = moda. Padronização Z = (X − μ)/σ. Regra 68–95–99,7 (1, 2 e 3 desvios).</li><li><b>Exponencial</b>: tempo entre eventos; média 1/λ; propriedade da <b>falta de memória</b>.</li><li><b>Uniforme</b> [a,b]: média (a + b)/2; variância (b − a)²/12.</li><li><b>t de Student</b>: caudas mais pesadas que a normal; tende à normal com mais graus de liberdade. Qui-quadrado e F: assimétricas, positivas.</li><li><b>TCL</b>: a média amostral de n grande tende à normal com média μ e variância σ²/n, qualquer que seja a população.</li></ul>`]],
  [["X é normal com μ = 100 e σ = 10. P(X > 120) é aproximadamente:", ["0,3%", "2,3%", "5%", "16%", "32%"], 1, "Z = 2; cauda acima de 2σ ≈ 2,3%."],
   ["A distribuição uniforme em [0, 12] tem variância:", ["1", "6", "12", "36", "144"], 2, "12²/12 = 12."],
   ["Pelo TCL, a média de amostras de tamanho 100 de uma população com σ = 20 tem desvio-padrão:", ["20", "2", "0,2", "200", "10"], 1, "20/√100."]],
  [["Z", "(X − μ)/σ"], ["68–95–99,7", "Probabilidades a 1, 2, 3 desvios da média na normal"], ["Exponencial", "Sem memória; média 1/λ"]]],

 [11, "Estimação pontual e intervalar", [
  ["Intervalos de confiança", `<ul><li>Estimador <b>não viesado</b>: E(estimador) = parâmetro (x̄ para μ; s² com n − 1 para σ²). Consistente: converge com n grande. Eficiente: menor variância.</li><li>Erro padrão da média: σ/√n.</li><li>IC para μ (σ conhecido): x̄ ± z·σ/√n. 95% → z = 1,96; 90% → 1,645; 99% → 2,576.</li><li>Maior confiança → intervalo mais amplo. Maior n → intervalo mais estreito (para reduzir o erro à metade, quadruplique n).</li><li>σ desconhecido e amostra pequena: use t de Student.</li></ul>`]],
  [["Com σ = 20 e n = 100, a margem de erro de um IC de 95% para a média é aproximadamente:", ["1,96", "2", "3,92", "39,2", "0,39"], 2, "1,96 × 20/10."],
   ["Para reduzir pela metade a margem de erro, mantida a confiança, o tamanho da amostra deve ser:", ["dobrado.", "quadruplicado.", "reduzido à metade.", "mantido.", "triplicado."], 1, "Margem ∝ 1/√n."],
   ["Ao aumentar o nível de confiança de 95% para 99%, mantida a amostra, o intervalo:", ["fica mais estreito.", "fica mais amplo.", "não muda.", "perde validade.", "passa a usar t."], 1, "z maior."]],
  [["Erro padrão", "σ/√n"], ["z 95%", "1,96"], ["Metade do erro", "Quadruplicar n"]]],

 [12, "Testes de hipóteses", [
  ["Conceitos", `<table class="rt"><tr><th></th><th>H₀ verdadeira</th><th>H₀ falsa</th></tr>
<tr><td>Rejeitar H₀</td><td><b>Erro tipo I</b> (α)</td><td>Decisão correta (poder = 1 − β)</td></tr>
<tr><td>Não rejeitar H₀</td><td>Decisão correta</td><td><b>Erro tipo II</b> (β)</td></tr></table>
<ul><li>α = nível de significância. <b>p-valor</b> &lt; α → rejeita H₀.</li><li>Teste bilateral (≠) x unilateral (&gt; ou &lt;).</li><li>Qui-quadrado: aderência e independência em tabelas de contingência.</li></ul>`]],
  [["O erro tipo I consiste em:", ["não rejeitar H₀ falsa.", "rejeitar H₀ verdadeira.", "rejeitar H₀ falsa.", "aceitar H₁ falsa sempre.", "calcular o p-valor errado."], 1, "Probabilidade α."],
   ["Num teste com α = 5%, obteve-se p-valor = 0,02. A decisão é:", ["não rejeitar H₀.", "rejeitar H₀.", "aumentar α.", "repetir o teste obrigatoriamente.", "aceitar H₀ com 98% de certeza."], 1, "0,02 < 0,05."],
   ["O poder de um teste é:", ["α", "1 − α", "β", "1 − β", "p-valor"], 3, "Probabilidade de rejeitar H₀ falsa."]],
  [["Erro tipo I", "Rejeitar H₀ verdadeira (α)"], ["Erro tipo II", "Não rejeitar H₀ falsa (β)"], ["p-valor < α", "Rejeita H₀"]]],

 [13, "Séries temporais", [
  ["Componentes e modelos", `<ul><li>Componentes: <b>tendência</b> (longo prazo), <b>sazonalidade</b> (padrão periódico fixo, ex.: arrecadação de dezembro), <b>ciclo</b> (oscilações sem período fixo) e <b>irregular</b>.</li><li>Modelo aditivo (Y = T + S + I) ou multiplicativo (Y = T × S × I).</li><li><b>Estacionariedade</b> (fraca): média e variância constantes; autocovariância depende só da defasagem.</li><li>Diferenciação remove tendência. <b>ARIMA(p, d, q)</b>: p = autorregressivo, d = nº de diferenciações, q = médias móveis.</li><li>Suavização exponencial: α próximo de 1 dá mais peso às observações recentes.</li></ul>`]],
  [["O aumento regular da arrecadação todo mês de dezembro, ano após ano, é exemplo de componente:", ["tendência.", "sazonal.", "cíclico.", "irregular.", "estacionário."], 1, "Padrão periódico de período fixo."],
   ["No modelo ARIMA(1, 1, 2), o número de diferenciações é:", ["0", "1", "2", "3", "4"], 1, "O \"d\" do meio."],
   ["Uma série fracamente estacionária tem:", ["tendência crescente.", "média e variância constantes no tempo.", "sazonalidade obrigatória.", "variância crescente.", "autocorrelação nula sempre."], 1, "Definição."]],
  [["ARIMA(p,d,q)", "AR, diferenciações, médias móveis"], ["Sazonalidade", "Padrão de período fixo"], ["Estacionária", "Média e variância constantes"]]],

 [14, "Correlação e regressão linear simples", [
  ["Fórmulas", `<ul><li>Correlação de Pearson r ∈ [−1, 1]; mede associação <b>linear</b>. Correlação não implica causalidade.</li><li>Reta ŷ = a + bx, com <b>b = Cov(X,Y)/Var(X)</b> e <b>a = ȳ − b·x̄</b> (a reta passa por (x̄, ȳ)).</li><li>Coeficiente de determinação R² = r² (na simples): proporção da variação de Y explicada.</li><li>Mínimos quadrados: minimiza a soma dos quadrados dos resíduos. ANOVA: SQT = SQR + SQE.</li></ul>`]],
  [["Se Cov(X,Y) = 12, Var(X) = 4, x̄ = 2 e ȳ = 10, a reta de regressão é:", ["ŷ = 4 + 3x", "ŷ = 3 + 4x", "ŷ = 10 + 3x", "ŷ = 6 + 2x", "ŷ = 2 + 5x"], 0, "b = 3; a = 10 − 6 = 4."],
   ["Se r = 0,8, o coeficiente de determinação é:", ["0,8", "0,64", "0,89", "0,16", "0,4"], 1, "0,8²."],
   ["Um coeficiente de correlação r = 0 indica:", ["independência total.", "ausência de relação linear.", "relação causal negativa.", "relação perfeita.", "erro de cálculo."], 1, "Pode haver relação não linear."]],
  [["Inclinação", "b = Cov(X,Y)/Var(X)"], ["Intercepto", "a = ȳ − b·x̄"], ["R² simples", "r²"]]],

 [15, "Regressão múltipla", [
  ["Pontos de prova", `<ul><li><b>R² ajustado</b> penaliza variáveis inúteis (o R² comum nunca diminui ao incluir variáveis).</li><li><b>Multicolinearidade</b>: explicativas muito correlacionadas; infla variâncias dos coeficientes.</li><li><b>Dummies</b>: para k categorias, use k − 1 variáveis (evita a armadilha da dummy).</li><li><b>Heterocedasticidade</b>: variância dos erros não constante. Autocorrelação dos resíduos: teste de Durbin-Watson.</li><li>Teste F: significância conjunta; teste t: de cada coeficiente. Box-Cox: transformação para linearizar/estabilizar variância.</li></ul>`]],
  [["Para incluir a variável \"região\" com 5 categorias num modelo com intercepto, usam-se quantas dummies?", ["1", "4", "5", "6", "10"], 1, "k − 1."],
   ["Ao incluir uma variável irrelevante no modelo, o R² comum:", ["diminui.", "não diminui.", "fica negativo.", "é igual ao ajustado.", "zera."], 1, "Por isso se usa o ajustado."],
   ["Variância dos erros que cresce com o nível de X caracteriza:", ["multicolinearidade.", "heterocedasticidade.", "autocorrelação.", "estacionariedade.", "normalidade."], 1, "Erros com variância não constante."]],
  [["Dummies", "k categorias → k − 1"], ["R² ajustado", "Penaliza variáveis extras"], ["Heterocedasticidade", "Variância dos erros não constante"]]],

 [16, "Regressão logística", [
  ["Ideia", `<p>Usada quando Y é <b>binária</b> (ex.: contribuinte sonegou ou não). Modela o logaritmo da razão de chances (logit): ln[p/(1 − p)] = β₀ + β₁x₁ + ... Estimada por <b>máxima verossimilhança</b>. <b>e^β</b> é a <b>razão de chances</b> (odds ratio) associada a +1 unidade em x. A saída prevista é uma probabilidade entre 0 e 1.</p>`]],
  [["A regressão logística é indicada quando a variável dependente é:", ["contínua e normal.", "binária.", "temporal.", "contagem com Poisson.", "ordinal com 10 níveis."], 1, "Modela probabilidade de um evento."],
   ["Na regressão logística, o termo e^β₁ representa:", ["a probabilidade do evento.", "a razão de chances para +1 unidade de x₁.", "o R².", "o erro padrão.", "a variância dos resíduos."], 1, "Odds ratio."],
   ["Os coeficientes da regressão logística são estimados, em regra, por:", ["mínimos quadrados ordinários.", "máxima verossimilhança.", "método dos momentos apenas.", "suavização exponencial.", "Box-Cox."], 1, "MQO não se aplica bem a Y binária."]],
  [["Logit", "ln[p/(1−p)] linear nas variáveis"], ["e^β", "Razão de chances"]]]
]);
