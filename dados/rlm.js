/* Raciocínio Lógico-Matemático (texto próprio, sem cópia do material do curso). */
ADD("RLM", "Raciocínio Lógico-Matemático", [
 [0, "Proposições e tabela-verdade", [
  ["Conectivos", `<p><b>Proposição</b>: frase declarativa que pode ser julgada V ou F. Não são proposições: perguntas, ordens, exclamações e sentenças abertas ("x + 2 = 5").</p>
<table class="rt"><tr><th>Conectivo</th><th>Símbolo</th><th>É falso só quando...</th></tr>
<tr><td>Conjunção "e"</td><td>p ∧ q</td><td>Verdadeira só se ambas V</td></tr>
<tr><td>Disjunção "ou"</td><td>p ∨ q</td><td>Ambas F</td></tr>
<tr><td>Disjunção exclusiva "ou... ou"</td><td>p ⊻ q</td><td>Valores iguais</td></tr>
<tr><td>Condicional "se... então"</td><td>p → q</td><td><b>V → F</b> (Vera Fischer)</td></tr>
<tr><td>Bicondicional "se e somente se"</td><td>p ↔ q</td><td>Valores diferentes</td></tr></table>
<p>Número de linhas da tabela-verdade: <b>2ⁿ</b> (n = proposições simples). <b>Tautologia</b>: sempre V. <b>Contradição</b>: sempre F. <b>Contingência</b>: depende.</p>`]],
  [["A proposição \"Se Ana é auditora, então Bia é analista\" é falsa quando:", ["Ana não é auditora.", "Ana é auditora e Bia é analista.", "Ana é auditora e Bia não é analista.", "Bia é analista.", "Ana não é auditora e Bia não é analista."], 2, "Condicional só é falsa em V → F."],
   ["Uma proposição composta por 4 proposições simples distintas tem tabela-verdade com quantas linhas?", ["4", "8", "12", "16", "32"], 3, "2⁴ = 16."],
   ["É uma proposição:", ["Que horas são?", "Estude para a prova!", "x + 3 = 7", "Lisboa é a capital da Espanha.", "Que lindo dia!"], 3, "Declarativa e falsa, mas julgável."],
   ["A proposição p ∨ ~p é uma:", ["contradição.", "contingência.", "tautologia.", "sentença aberta.", "equivalência falsa."], 2, "Sempre verdadeira."]],
  [["Condicional falsa", "Só em V → F"], ["Linhas da tabela", "2 elevado ao número de proposições simples"], ["Bicondicional", "Verdadeira quando os valores são iguais"]]],

 [1, "Equivalências e negações", [
  ["Fórmulas essenciais", `<table class="rt"><tr><th>Proposição</th><th>Equivalentes</th><th>Negação</th></tr>
<tr><td>p ∧ q</td><td>—</td><td>~p ∨ ~q</td></tr>
<tr><td>p ∨ q</td><td>~p → q</td><td>~p ∧ ~q</td></tr>
<tr><td>p → q</td><td><b>~q → ~p</b> (contrapositiva) e <b>~p ∨ q</b></td><td><b>p ∧ ~q</b></td></tr>
<tr><td>p ↔ q</td><td>(p → q) ∧ (q → p)</td><td>p ⊻ q</td></tr></table>
<div class="call trap"><span class="ic">Pegadinha</span><span>"Se p então q" <b>não</b> equivale a "Se q então p" (recíproca) nem a "Se ~p então ~q" (inversa).</span></div>`]],
  [["A negação de \"Se estudo, então passo\" é:", ["Se não estudo, não passo.", "Estudo e não passo.", "Não estudo ou passo.", "Se passo, estudo.", "Não estudo e não passo."], 1, "~(p → q) ≡ p ∧ ~q."],
   ["É equivalente a \"Se é auditor, então é servidor\":", ["Se é servidor, é auditor.", "Se não é auditor, não é servidor.", "Se não é servidor, não é auditor.", "É auditor e não é servidor.", "Não é auditor e é servidor."], 2, "Contrapositiva."],
   ["A negação de \"Ana estuda e Bia trabalha\" é:", ["Ana não estuda e Bia não trabalha.", "Ana não estuda ou Bia não trabalha.", "Se Ana estuda, Bia trabalha.", "Ana estuda ou Bia trabalha.", "Ana não estuda e Bia trabalha."], 1, "Lei de De Morgan."]],
  [["~(p → q)", "p ∧ ~q"], ["Contrapositiva", "p → q ≡ ~q → ~p"], ["De Morgan", "~(p ∧ q) ≡ ~p ∨ ~q; ~(p ∨ q) ≡ ~p ∧ ~q"]]],

 [2, "Quantificadores e diagramas lógicos", [
  ["Negações de quantificadas", `<table class="rt"><tr><th>Proposição</th><th>Negação</th></tr>
<tr><td>Todo A é B</td><td>Algum A não é B</td></tr>
<tr><td>Algum A é B</td><td>Nenhum A é B</td></tr>
<tr><td>Nenhum A é B</td><td>Algum A é B</td></tr>
<tr><td>Algum A não é B</td><td>Todo A é B</td></tr></table>
<p>Nos diagramas: "Todo A é B" = A dentro de B. "Algum A é B" = interseção não vazia. "Nenhum" = conjuntos disjuntos. Um argumento é <b>válido</b> se a conclusão decorre necessariamente das premissas em <b>todos</b> os desenhos possíveis.</p>`]],
  [["A negação de \"Todo auditor é organizado\" é:", ["Nenhum auditor é organizado.", "Algum auditor não é organizado.", "Todo auditor é desorganizado.", "Algum organizado não é auditor.", "Algum auditor é organizado."], 1, "Negar \"todo\" = basta um contraexemplo."],
   ["Premissas: Todo analista é servidor. Nenhum servidor é empresário. Conclui-se que:", ["Algum analista é empresário.", "Nenhum analista é empresário.", "Todo servidor é analista.", "Algum empresário é servidor.", "Nada se pode concluir."], 1, "Analistas estão dentro de servidores, que não tocam empresários."],
   ["A negação de \"Nenhum candidato faltou\" é:", ["Todos os candidatos faltaram.", "Algum candidato faltou.", "Algum candidato não faltou.", "Nenhum candidato compareceu.", "Todo candidato compareceu."], 1, "Nenhum ↔ algum."]],
  [["~Todo A é B", "Algum A não é B"], ["~Nenhum A é B", "Algum A é B"], ["Argumento válido", "Conclusão verdadeira em todos os diagramas possíveis"]]],

 [3, "Lógica de primeira ordem", [
  ["Quantificadores formais", `<p>∀x P(x): "para todo x, P(x)". ∃x P(x): "existe x tal que P(x)".</p>
<ul><li>~∀x P(x) ≡ ∃x ~P(x)</li><li>~∃x P(x) ≡ ∀x ~P(x)</li></ul>
<p>Ordem importa: ∀x ∃y (x &lt; y) é verdadeira nos naturais; ∃y ∀x (x &lt; y) é falsa (não existe o maior natural).</p>`]],
  [["A negação de ∀x (x > 0) é:", ["∀x (x < 0)", "∃x (x ≤ 0)", "∃x (x > 0)", "∀x (x ≤ 0)", "∄x (x > 0)"], 1, "Troca o quantificador e nega o predicado."],
   ["No conjunto dos números naturais, a sentença ∃y ∀x (x < y) é:", ["verdadeira.", "falsa.", "uma contingência.", "uma tautologia.", "indeterminada."], 1, "Diria que existe um natural maior que todos."]],
  [["~∀x P(x)", "∃x ~P(x)"], ["~∃x P(x)", "∀x ~P(x)"]]],

 [4, "Argumentos dedutivos", [
  ["Formas válidas e falácias", `<table class="rt"><tr><th>Forma</th><th>Estrutura</th><th>Validade</th></tr>
<tr><td>Modus ponens</td><td>p → q; p; logo q</td><td>Válido</td></tr>
<tr><td>Modus tollens</td><td>p → q; ~q; logo ~p</td><td>Válido</td></tr>
<tr><td>Silogismo hipotético</td><td>p → q; q → r; logo p → r</td><td>Válido</td></tr>
<tr><td>Silogismo disjuntivo</td><td>p ∨ q; ~p; logo q</td><td>Válido</td></tr>
<tr><td>Afirmação do consequente</td><td>p → q; q; logo p</td><td><b>Inválido</b></td></tr>
<tr><td>Negação do antecedente</td><td>p → q; ~p; logo ~q</td><td><b>Inválido</b></td></tr></table>
<p>Técnica rápida: suponha premissas verdadeiras e conclusão falsa; se der contradição, o argumento é válido.</p>`]],
  [["\"Se chover, o jogo é adiado. O jogo foi adiado. Logo, choveu.\" Esse argumento é:", ["válido, por modus ponens.", "válido, por modus tollens.", "inválido (afirmação do consequente).", "inválido (negação do antecedente).", "válido, por silogismo disjuntivo."], 2, "O adiamento pode ter outra causa."],
   ["\"Se Rui é fiscal, Rui é servidor. Rui não é servidor.\" Conclui-se validamente que:", ["Rui é fiscal.", "Rui não é fiscal.", "Rui é servidor.", "nada.", "Rui é fiscal e não servidor."], 1, "Modus tollens."],
   ["Premissas: \"Ou Ana viaja ou Bia viaja\" e \"Ana não viaja\". Conclusão válida:", ["Bia não viaja.", "Bia viaja.", "Ninguém viaja.", "Ana e Bia viajam.", "Nada se conclui."], 1, "Silogismo disjuntivo."]],
  [["Modus tollens", "p → q; ~q ⊢ ~p"], ["Afirmação do consequente", "p → q; q ⊢ p (inválido)"], ["Teste de validade", "Premissas V + conclusão F gera contradição? Então é válido"]]],

 [5, "Verdades e mentiras; formação de conceitos", [
  ["Como resolver", `<ol><li>Procure afirmações <b>contraditórias</b> entre si: uma delas é verdadeira e a outra falsa.</li><li>Se não houver, teste hipóteses: "suponha que A diz a verdade" e veja se gera contradição.</li><li>Use a quantidade informada de mentirosos/verdadeiros para eliminar casos.</li></ol>
<p>Formação de conceitos e discriminação de elementos: identificar o critério comum de um grupo e o elemento que não pertence a ele.</p>`]],
  [["A diz: \"B mente\". B diz: \"C mente\". C diz: \"A e B mentem\". Quem diz a verdade?", ["Apenas A.", "Apenas B.", "Apenas C.", "A e C.", "Todos."], 1, "Se C fosse verdadeiro, A mentiria e B diria a verdade, contradição. Logo C mente, B diz a verdade e A mente."],
   ["Um entre A, B e C é culpado. A diz: \"B é o culpado\". B diz: \"Sou inocente\". C diz: \"Sou inocente\". Só um deles diz a verdade. O culpado é:", ["A", "B", "C", "A ou B", "impossível saber"], 2, "Se B fosse culpado, A e C diriam a verdade (2 verdades). Se A fosse, B e C diriam a verdade. Se C é culpado, só B diz a verdade."]],
  [["Contradição entre falas", "Uma é V e a outra F, necessariamente"], ["Teste de hipótese", "Suponha alguém verdadeiro e procure contradição"]]],

 [6, "Sequências", [
  ["Estratégias", `<ul><li>Diferenças sucessivas (1ª e 2ª ordem).</li><li>Razões (progressão geométrica).</li><li>Sequências intercaladas (posições ímpares e pares separadas).</li><li>Quadrados, cubos, primos, Fibonacci.</li><li>Letras: converta em posições do alfabeto (A=1, B=2, ..., Z=26; com K, W e Y).</li></ul>
<p><b>PA</b>: aₙ = a₁ + (n − 1)r; soma = (a₁ + aₙ)n/2. <b>PG</b>: aₙ = a₁·qⁿ⁻¹.</p>`]],
  [["Qual é o próximo termo de 2, 5, 10, 17, 26, ...?", ["35", "36", "37", "38", "40"], 2, "n² + 1: 6² + 1 = 37."],
   ["Qual letra continua a sequência A, C, F, J, ...?", ["M", "N", "O", "P", "L"], 2, "Saltos de 2, 3, 4, 5: posição 10 + 5 = 15 (O)."],
   ["Numa PA, a₁ = 3 e r = 4. O 10º termo é:", ["36", "39", "40", "43", "35"], 1, "3 + 9·4 = 39."]],
  [["PA termo geral", "aₙ = a₁ + (n−1)r"], ["PG termo geral", "aₙ = a₁·qⁿ⁻¹"], ["Letras", "Converta para números (A=1...Z=26)"]]],

 [7, "Orientação temporal e calendários", [
  ["Regras práticas", `<ul><li>Dias da semana repetem a cada 7: some os dias e use o <b>resto da divisão por 7</b>.</li><li>Ano comum tem 365 dias (52 semanas + 1 dia): a mesma data cai 1 dia da semana depois. Bissexto (366): 2 dias depois.</li><li>Bissexto: divisível por 4, exceto os divisíveis por 100 que não são por 400.</li><li>Do dia 3 ao dia 10, <b>inclusive</b>: 10 − 3 + 1 = 8 dias.</li></ul>`]],
  [["Se hoje é segunda-feira, daqui a 100 dias será:", ["terça-feira.", "quarta-feira.", "quinta-feira.", "sexta-feira.", "domingo."], 1, "100 = 14·7 + 2; segunda + 2 = quarta."],
   ["Quantos dias há de 5 a 20 de março, contando os dois extremos?", ["14", "15", "16", "17", "13"], 2, "20 − 5 + 1 = 16."],
   ["Qual destes anos é bissexto?", ["1900", "2100", "2000", "2023", "2026"], 2, "2000 é divisível por 400."]],
  [["Dia da semana", "Resto da divisão por 7"], ["Intervalo inclusive", "Fim − início + 1"], ["Bissexto", "÷4, exceto ÷100 sem ser ÷400"]]],

 [8, "Orientação espacial", [
  ["Rotações e direções", `<p>Gire mentalmente usando a rosa dos ventos: Norte → (90° à direita) Leste → Sul → Oeste. Direita = sentido horário. Meia-volta = 180°.</p>
<p>Em problemas de posição relativa (fila, mesa redonda), desenhe e fixe uma pessoa como referência.</p>`]],
  [["Uma pessoa olha para o Norte, gira 90° à direita e depois 180°. Para onde está olhando?", ["Norte", "Sul", "Leste", "Oeste", "Nordeste"], 3, "Norte → Leste → Oeste."],
   ["Em uma mesa redonda com 6 lugares, Ana está em frente a Bia, e Caio está à direita de Ana. Quantos lugares há entre Caio e Bia, pelo caminho mais curto?", ["0", "1", "2", "3", "4"], 1, "Com 6 lugares, entre Ana e Bia há 2 de cada lado; Caio está ao lado de Ana, então fica a 1 lugar de distância de Bia (há um assento entre eles)."]],
  [["Giro à direita", "Sentido horário: N → L → S → O"], ["Mesa redonda", "Fixe uma referência e desenhe"]]],

 [9, "Associação lógica", [
  ["Método da tabela", `<p>Monte uma tabela cruzando as categorias (pessoas × profissões × cidades...). Marque X nas impossibilidades e ✓ nas certezas; cada ✓ elimina o resto da linha e da coluna. Comece pelas pistas mais diretas.</p>`]],
  [["Ana, Bia e Carla são médica, advogada e engenheira (não necessariamente nessa ordem). Ana não é médica nem engenheira; Bia não é médica. Carla é:", ["advogada.", "engenheira.", "médica.", "advogada ou engenheira.", "impossível saber."], 2, "Ana é advogada; Bia, engenheira; Carla, médica."],
   ["Três carros (azul, preto, branco) são de Davi, Eva e Fábio. O de Eva não é azul; o de Fábio é preto. O carro azul é de:", ["Eva.", "Fábio.", "Davi.", "Ninguém.", "Não se sabe."], 2, "Fábio = preto; Eva não azul → branco; Davi = azul."]],
  [["Tabela de associação", "Cada certeza elimina o resto da linha e da coluna"]]],

 [10, "Princípio da casa dos pombos", [
  ["Ideia", `<p>Se n + 1 objetos vão para n gavetas, alguma gaveta tem pelo menos 2. Generalizado: para garantir <b>k</b> objetos numa mesma gaveta, com n gavetas, são precisos <b>n(k − 1) + 1</b> objetos.</p>
<div class="call tip"><span class="ic">Pense no pior caso</span><span>Garanta o resultado supondo o maior azar possível.</span></div>`]],
  [["Quantas pessoas são necessárias para garantir que pelo menos duas façam aniversário no mesmo mês?", ["12", "13", "24", "25", "366"], 1, "12 meses + 1."],
   ["Uma gaveta tem meias de 3 cores. Quantas meias, no mínimo, devem ser retiradas no escuro para garantir um par da mesma cor?", ["2", "3", "4", "6", "7"], 2, "Pior caso: 3 cores diferentes; a 4ª forma par."],
   ["Para garantir 3 pessoas nascidas no mesmo mês, o mínimo de pessoas é:", ["24", "25", "36", "37", "13"], 1, "12·(3 − 1) + 1 = 25."]],
  [["Casa dos pombos", "n gavetas: n + 1 objetos garantem 2 juntos"], ["Generalizado", "n(k − 1) + 1"]]],

 [11, "Teoria dos conjuntos", [
  ["Operações", `<p>União (A ∪ B), interseção (A ∩ B), diferença (A − B) e complementar. <b>Inclusão-exclusão</b>: n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Para três conjuntos: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).</p>
<p>Número de subconjuntos de um conjunto com n elementos: 2ⁿ. Dica: preencha o diagrama de Venn de <b>dentro para fora</b>.</p>`]],
  [["Numa turma de 40 alunos, 25 estudam inglês, 20 estudam espanhol e 8 estudam os dois. Quantos não estudam nenhum?", ["0", "3", "5", "8", "12"], 1, "25 + 20 − 8 = 37; 40 − 37 = 3."],
   ["Quantos subconjuntos tem o conjunto {a, b, c, d}?", ["4", "8", "12", "16", "24"], 3, "2⁴ = 16."],
   ["Se n(A) = 10, n(B) = 15 e n(A ∪ B) = 20, então n(A ∩ B) é:", ["3", "5", "10", "15", "25"], 1, "10 + 15 − 20 = 5."]],
  [["Inclusão-exclusão", "n(A∪B) = n(A) + n(B) − n(A∩B)"], ["Subconjuntos", "2ⁿ"]]],

 [12, "Conjuntos numéricos", [
  ["Classificação", `<p>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. <b>Racionais</b>: frações de inteiros, incluem decimais finitos e dízimas periódicas (0,333... = 1/3). <b>Irracionais</b>: decimais infinitos não periódicos (√2, π, e). Produto de racional não nulo por irracional é irracional; soma de dois irracionais pode ser racional (√2 + (−√2) = 0).</p>`]],
  [["É número irracional:", ["0,25", "0,333...", "√9", "π", "−7/3"], 3, "π não é dízima periódica."],
   ["A fração geratriz de 0,4444... é:", ["4/10", "4/9", "44/100", "2/5", "1/4"], 1, "Dízima simples de período 4: 4/9."]],
  [["Dízima periódica", "É racional"], ["Irracionais", "√2, √3, π, e"]]],

 [13, "Operações, potências e expressões", [
  ["Propriedades", `<ul><li>aᵐ · aⁿ = aᵐ⁺ⁿ; aᵐ / aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1; a⁻ⁿ = 1/aⁿ.</li><li>(−2)² = 4, mas −2² = −4.</li><li>Ordem: parênteses → potências e raízes → multiplicação e divisão → soma e subtração.</li><li>Produtos notáveis: (a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; (a + b)(a − b) = a² − b².</li></ul>`]],
  [["O valor de 2³ · 2⁴ é:", ["64", "128", "256", "4.096", "14"], 1, "2⁷ = 128."],
   ["O valor de −3² + (−2)³ é:", ["1", "−1", "17", "−17", "−11"], 3, "−9 + (−8) = −17."],
   ["Se a + b = 7 e ab = 10, então a² + b² vale:", ["29", "49", "39", "27", "59"], 0, "(a + b)² − 2ab = 49 − 20 = 29."]],
  [["−2² x (−2)²", "−4 x 4"], ["a² + b²", "(a+b)² − 2ab"], ["a⁻ⁿ", "1/aⁿ"]]],

 [14, "Unidades de medida e potências de dez", [
  ["Conversões", `<ul><li>Comprimento: km, hm, dam, <b>m</b>, dm, cm, mm (fator 10).</li><li>Área: fator <b>100</b> entre unidades (1 m² = 10.000 cm²; 1 km² = 1.000.000 m²; 1 ha = 10.000 m²).</li><li>Volume: fator <b>1.000</b> (1 m³ = 1.000 dm³). <b>1 dm³ = 1 L</b>; 1 m³ = 1.000 L.</li><li>Notação científica: a × 10ⁿ, com 1 ≤ a &lt; 10.</li></ul>`]],
  [["Uma caixa-d'água mede 2 m × 1,5 m × 1 m. Sua capacidade é de:", ["300 L", "1.500 L", "3.000 L", "30.000 L", "3,5 L"], 2, "3 m³ = 3.000 L."],
   ["Quantos metros quadrados tem 1 hectare?", ["100", "1.000", "10.000", "100.000", "1.000.000"], 2, "1 ha = 100 m × 100 m."],
   ["0,00052 em notação científica é:", ["5,2 × 10⁻⁴", "52 × 10⁻⁵", "5,2 × 10⁴", "0,52 × 10⁻³", "5,2 × 10⁻³"], 0, "Desloca a vírgula 4 casas."]],
  [["1 dm³", "1 litro"], ["Área", "Fator 100 entre unidades"], ["Volume", "Fator 1.000 entre unidades"]]],

 [15, "Múltiplos, divisores, MMC e MDC", [
  ["Quando usar", `<ul><li><b>MMC</b>: eventos que se repetem e voltam a coincidir ("quando ocorrerão juntos de novo?").</li><li><b>MDC</b>: dividir em partes iguais do <b>maior</b> tamanho possível.</li><li>MMC(a,b) × MDC(a,b) = a × b.</li><li>Número de divisores: decomponha em primos e multiplique (expoentes + 1). Ex.: 12 = 2²·3 → (2+1)(1+1) = 6 divisores.</li></ul>`]],
  [["Dois ônibus partem juntos às 8h; um sai a cada 12 min e outro a cada 18 min. Quando partirão juntos novamente?", ["8h24", "8h30", "8h36", "8h48", "9h00"], 2, "MMC(12, 18) = 36."],
   ["Duas cordas de 48 m e 60 m serão cortadas em pedaços iguais, do maior tamanho possível, sem sobras. Quantos pedaços serão obtidos?", ["6", "8", "9", "12", "20"], 2, "MDC = 12; 4 + 5 = 9 pedaços."],
   ["Quantos divisores positivos tem o número 72?", ["6", "8", "10", "12", "9"], 3, "72 = 2³·3² → 4·3 = 12."]],
  [["MMC", "Coincidência de eventos periódicos"], ["MDC", "Maior parte igual possível"], ["Nº de divisores", "Produto de (expoente + 1)"]]],

 [16, "Frações, razão e proporção", [
  ["Divisão proporcional", `<ul><li>Razão a/b; proporção a/b = c/d ⇔ ad = bc.</li><li><b>Diretamente proporcional</b>: divida o total pela soma das partes e multiplique.</li><li><b>Inversamente proporcional</b>: use os inversos (1/a, 1/b) e proceda como direta.</li><li>Escala = medida no desenho / medida real.</li></ul>`]],
  [["R$ 1.200 serão divididos em partes diretamente proporcionais a 3 e 5. A maior parte é:", ["R$ 450", "R$ 600", "R$ 720", "R$ 750", "R$ 800"], 3, "1.200/8 = 150; 5·150 = 750."],
   ["Em um mapa de escala 1:100.000, 3 cm correspondem a:", ["300 m", "3 km", "30 km", "300 km", "30 m"], 1, "300.000 cm = 3 km."],
   ["Se 2/5 de um valor são 80, o valor é:", ["32", "160", "200", "400", "120"], 2, "80 ÷ 2 × 5 = 200."]],
  [["Divisão direta", "Total ÷ soma das partes × cada parte"], ["Divisão inversa", "Use os inversos das grandezas"], ["Escala", "Desenho / real"]]],

 [17, "Regra de três", [
  ["Direta, inversa e composta", `<p>Monte a tabela e compare cada grandeza com a incógnita: se aumentam juntas, <b>direta</b>; se uma aumenta e a outra diminui, <b>inversa</b> (inverta a razão). Na composta, faça a comparação de cada grandeza com a coluna da incógnita, isoladamente.</p>`]],
  [["6 operários fazem uma obra em 10 dias. Em quantos dias 4 operários fariam a mesma obra?", ["6,7", "12", "15", "20", "8"], 2, "Inversa: 6·10 = 4·x → x = 15."],
   ["4 máquinas, trabalhando 6 h/dia, produzem 480 peças em 5 dias. Quantas peças 6 máquinas produzem em 5 dias trabalhando 8 h/dia?", ["720", "800", "960", "1.080", "640"], 2, "480 × (6/4) × (8/6) = 960."],
   ["Um carro a 80 km/h faz um percurso em 3 h. A 120 km/h, levaria:", ["1h30", "2h", "2h15", "4h30", "2h30"], 1, "Inversa: 80·3/120 = 2 h."]],
  [["Inversa", "Uma sobe, outra desce: inverte a razão"], ["Composta", "Compare cada grandeza com a da incógnita, isoladamente"]]],

 [18, "Equações do 1º e 2º graus", [
  ["Fórmulas", `<p>1º grau: isole x. 2º grau ax² + bx + c = 0: Δ = b² − 4ac; x = (−b ± √Δ)/2a. Δ &gt; 0: duas raízes reais distintas; Δ = 0: uma raiz dupla; Δ &lt; 0: nenhuma raiz real.</p>
<p><b>Soma e produto</b>: S = −b/a; P = c/a. Vértice da parábola: x = −b/2a (máximo se a &lt; 0, mínimo se a &gt; 0).</p>`]],
  [["A solução de 3x + 5 = 20 é:", ["3", "5", "15", "25/3", "6"], 1, "3x = 15."],
   ["As raízes de x² − 5x + 6 = 0 são:", ["1 e 6", "2 e 3", "−2 e −3", "−1 e 6", "5 e 6"], 1, "Soma 5, produto 6."],
   ["Um terreno retangular tem perímetro 30 m e área 56 m². Seus lados medem:", ["6 e 9", "7 e 8", "4 e 14", "5 e 10", "3 e 12"], 1, "x + y = 15 e xy = 56 → 7 e 8."]],
  [["Δ", "b² − 4ac"], ["Soma e produto", "S = −b/a; P = c/a"], ["Vértice", "x = −b/2a"]]],

 [19, "Porcentagem", [
  ["Aumentos e descontos", `<ul><li>Aumento de i%: multiplique por (1 + i). Desconto de i%: multiplique por (1 − i).</li><li>Sucessivos: <b>multiplique os fatores</b>. Aumento de 20% seguido de desconto de 20%: 1,2 × 0,8 = 0,96 → perda de 4%.</li><li>Variação percentual = (final − inicial) / inicial.</li></ul>`]],
  [["Um produto sobe 20% e depois cai 20%. Em relação ao preço inicial:", ["fica igual.", "cai 4%.", "sobe 4%.", "cai 2%.", "sobe 2%."], 1, "1,2 × 0,8 = 0,96."],
   ["Dois aumentos sucessivos de 10% equivalem a um aumento de:", ["20%", "21%", "11%", "19%", "22%"], 1, "1,1² = 1,21."],
   ["Um preço passou de R$ 80 para R$ 100. A variação percentual foi:", ["20%", "25%", "80%", "15%", "125%"], 1, "20/80 = 25%."]],
  [["Sucessivos", "Multiplique os fatores"], ["Variação", "(final − inicial)/inicial"]]],

 [20, "Juros simples", [
  ["Fórmulas", `<p>J = C · i · t; M = C(1 + i·t). Taxa e tempo na <b>mesma unidade</b>. <b>Taxas proporcionais</b> (simples): 24% a.a. = 2% a.m. Juro comercial: ano de 360 dias; juro exato: 365 dias.</p>`]],
  [["Um capital de R$ 2.000 aplicado a juros simples de 3% a.m. por 6 meses rende juros de:", ["R$ 180", "R$ 300", "R$ 360", "R$ 388", "R$ 600"], 2, "2.000 × 0,03 × 6 = 360."],
   ["A taxa de 24% ao ano, em juros simples, é proporcional a:", ["1% a.m.", "2% a.m.", "2,4% a.m.", "12% a.m.", "4% a.m."], 1, "24/12 = 2."],
   ["Em quanto tempo um capital dobra a juros simples de 5% a.m.?", ["10 meses", "15 meses", "20 meses", "24 meses", "25 meses"], 2, "Juros = C → 0,05t = 1 → t = 20."]],
  [["Juros simples", "J = C·i·t"], ["Taxas proporcionais", "Divide ou multiplica linearmente"]]],

 [21, "Juros compostos e taxas", [
  ["Fórmulas", `<p>M = C(1 + i)ᵗ. <b>Taxas equivalentes</b>: (1 + iₐ) = (1 + iₘ)¹². <b>Taxa nominal</b> (ex.: 12% a.a. capitalizada mensalmente) → efetiva de 1% a.m. → efetiva anual (1,01)¹² − 1 ≈ 12,68%.</p>
<p>Convenção exponencial (juros compostos em todo o prazo) x convenção linear (simples na parte fracionária).</p>`]],
  [["R$ 1.000 aplicados a 10% a.m., juros compostos, por 2 meses, geram montante de:", ["R$ 1.200", "R$ 1.210", "R$ 1.100", "R$ 1.221", "R$ 1.020"], 1, "1.000 × 1,1² = 1.210."],
   ["A taxa nominal de 12% a.a. com capitalização mensal corresponde a uma taxa efetiva mensal de:", ["0,95%", "1%", "1,2%", "12%", "12,68%"], 1, "12/12 = 1% a.m. (efetiva)."],
   ["Uma taxa de 21% ao bimestre equivale, em juros compostos, a:", ["10,5% a.m.", "10% a.m.", "11% a.m.", "20% a.m.", "9,5% a.m."], 1, "1,1² = 1,21."]],
  [["Composto", "M = C(1+i)ᵗ"], ["Nominal → efetiva", "Divide a nominal pelo nº de períodos e compõe"]]],

 [22, "Geometria plana", [
  ["Fórmulas", `<table class="rt"><tr><th>Figura</th><th>Área</th></tr>
<tr><td>Retângulo</td><td>b · h</td></tr>
<tr><td>Triângulo</td><td>b · h / 2</td></tr>
<tr><td>Trapézio</td><td>(B + b) · h / 2</td></tr>
<tr><td>Losango</td><td>D · d / 2</td></tr>
<tr><td>Círculo</td><td>π r² (comprimento 2πr)</td></tr></table>
<p>Soma dos ângulos internos de um polígono: (n − 2)·180°. Pitágoras: a² = b² + c². Triângulo equilátero: área l²√3/4.</p>`]],
  [["A área de um triângulo de base 10 cm e altura 6 cm é:", ["16 cm²", "30 cm²", "60 cm²", "36 cm²", "20 cm²"], 1, "10 · 6 / 2."],
   ["A soma dos ângulos internos de um hexágono é:", ["540°", "720°", "900°", "360°", "1.080°"], 1, "(6 − 2) · 180."],
   ["Um triângulo retângulo tem catetos 6 e 8. A hipotenusa mede:", ["10", "12", "14", "9", "7"], 0, "36 + 64 = 100."]],
  [["Ângulos internos", "(n − 2)·180°"], ["Círculo", "Área πr²; comprimento 2πr"], ["Trapézio", "(B + b)h/2"]]],

 [23, "Matrizes e determinantes", [
  ["Propriedades", `<ul><li>Determinante 2×2: ad − bc. 3×3: regra de Sarrus.</li><li>det(Aᵀ) = det A; det(AB) = det A · det B; det(A⁻¹) = 1/det A.</li><li>det(kA) = kⁿ · det A (n = ordem).</li><li>Linha ou coluna nula, ou duas filas iguais/proporcionais → det = 0. Trocar duas filas troca o sinal.</li><li>A é inversível ⇔ det A ≠ 0. Produto de matrizes Am×n · Bn×p = Cm×p.</li></ul>`]],
  [["O determinante da matriz [[2, 3], [1, 4]] é:", ["5", "11", "8", "−5", "3"], 0, "2·4 − 3·1."],
   ["Se A é 3×3 e det A = 2, então det(2A) é:", ["4", "6", "8", "16", "12"], 3, "2³ · 2 = 16."],
   ["O produto de uma matriz 2×3 por uma 3×4 resulta em matriz:", ["3×3", "2×4", "4×2", "2×3", "não é possível"], 1, "Linhas da 1ª × colunas da 2ª."]],
  [["det(kA)", "kⁿ · det A"], ["Inversível", "det ≠ 0"], ["Produto possível", "Colunas de A = linhas de B"]]],

 [24, "Sistemas lineares", [
  ["Classificação", `<ul><li><b>SPD</b> (possível determinado): solução única; det da matriz incompleta ≠ 0.</li><li><b>SPI</b>: infinitas soluções. <b>SI</b>: nenhuma solução.</li><li>Sistema <b>homogêneo</b> (termos independentes nulos) é sempre possível (solução trivial).</li><li>Métodos: substituição, adição, Cramer (x = Dx/D).</li></ul>`]],
  [["Resolvendo x + y = 10 e x − y = 2, obtém-se:", ["x = 6, y = 4", "x = 4, y = 6", "x = 5, y = 5", "x = 7, y = 3", "x = 8, y = 2"], 0, "Somando: 2x = 12."],
   ["Um sistema linear homogêneo:", ["pode ser impossível.", "é sempre possível.", "nunca tem solução única.", "tem sempre infinitas soluções.", "não admite a solução nula."], 1, "A solução trivial (0, 0, ...) sempre existe."],
   ["Num estacionamento há carros e motos, 20 veículos e 64 rodas. Quantas motos há?", ["6", "8", "10", "12", "14"], 1, "c + m = 20; 4c + 2m = 64 → c = 12, m = 8."]],
  [["SPD", "Solução única; det ≠ 0"], ["Homogêneo", "Sempre possível"], ["Cramer", "x = Dx / D"]]],

 [25, "Geometria analítica", [
  ["Fórmulas", `<ul><li>Distância: d = √((x₂ − x₁)² + (y₂ − y₁)²).</li><li>Ponto médio: ((x₁ + x₂)/2, (y₁ + y₂)/2).</li><li>Coeficiente angular: m = (y₂ − y₁)/(x₂ − x₁). Reta: y − y₀ = m(x − x₀).</li><li>Retas paralelas: mesmo m; perpendiculares: m₁ · m₂ = −1.</li><li>Circunferência: (x − a)² + (y − b)² = r².</li></ul>`]],
  [["A distância entre os pontos (0, 0) e (3, 4) é:", ["5", "7", "25", "√7", "12"], 0, "√(9 + 16)."],
   ["O coeficiente angular da reta que passa por (1, 2) e (3, 6) é:", ["1", "2", "3", "4", "1/2"], 1, "(6 − 2)/(3 − 1)."],
   ["Uma reta perpendicular a outra de coeficiente angular 2 tem coeficiente angular:", ["2", "−2", "1/2", "−1/2", "0"], 3, "m₁ · m₂ = −1."]],
  [["Distância", "√(Δx² + Δy²)"], ["Perpendiculares", "m₁·m₂ = −1"], ["Circunferência", "(x−a)² + (y−b)² = r²"]]]
]);
