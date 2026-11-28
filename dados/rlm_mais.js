/* Raciocínio Lógico-Matemático · explicação e exemplos resolvidos (texto próprio). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
const M = (id, html, dica) => MAIS(id, [["Explicação e exemplo resolvido", html + (dica || "")]]);
M("RLM-A00", `<table class="rt"><tr><th>Conectivo</th><th>Símbolo</th><th>Só é falso quando</th></tr>
<tr><td>e (conjunção)</td><td>p ∧ q</td><td>pelo menos um é falso (só é V se ambos V)</td></tr>
<tr><td>ou (disjunção)</td><td>p ∨ q</td><td>ambos falsos</td></tr>
<tr><td>ou… ou (exclusiva)</td><td>p ⊻ q</td><td>ambos com o mesmo valor</td></tr>
<tr><td>se… então</td><td>p → q</td><td>V → F (vera fischer)</td></tr>
<tr><td>se e somente se</td><td>p ↔ q</td><td>valores diferentes</td></tr></table>
<p>Número de linhas da tabela-verdade: 2<sup>n</sup>, com n proposições simples. Com 3 proposições, 8 linhas.</p>
<p><b>Exemplo</b>: "Se chove, a rua molha" é falsa só se chove e a rua não molha.</p>`,
T("Pegadinha", "trap", "Perguntas, exclamações, ordens e sentenças abertas (\"x + 2 = 5\") não são proposições."));
M("RLM-A01", `<ul><li>p → q ≡ ~q → ~p (contrapositiva) ≡ ~p ∨ q.</li><li>Negação de p ∧ q: ~p ∨ ~q. Negação de p ∨ q: ~p ∧ ~q (De Morgan).</li><li>Negação de p → q: <b>p ∧ ~q</b> (mantém o primeiro e nega o segundo).</li><li>Negação de p ↔ q: p ⊻ q.</li></ul>
<p><b>Exemplo</b>: negar "Se estudo, então passo" = "Estudo e não passo".</p>`,
T("Cai muito", "hot", "A FGV adora a equivalência \"Se p, então q\" ≡ \"Não p ou q\". \"Se estudo, passo\" ≡ \"Não estudo ou passo\"."));
M("RLM-A02", `<ul><li>Negação de "Todo A é B": "Algum A não é B".</li><li>Negação de "Algum A é B": "Nenhum A é B".</li><li>Negação de "Nenhum A é B": "Algum A é B".</li></ul>
<p>Diagramas: desenhe os conjuntos e teste se a conclusão é obrigatória em todos os desenhos possíveis.</p>
<p><b>Exemplo</b>: "Todo auditor é servidor" e "Algum servidor é atleta". Não dá para concluir que algum auditor é atleta, porque os atletas podem estar fora do círculo dos auditores.</p>`);
M("RLM-A03", `<p>∀x P(x) ("para todo x") e ∃x P(x) ("existe x"). Negações: ~∀x P(x) ≡ ∃x ~P(x); ~∃x P(x) ≡ ∀x ~P(x). A ordem dos quantificadores importa: "∀x ∃y (y &gt; x)" é verdadeira nos inteiros; "∃y ∀x (y &gt; x)" é falsa.</p>`);
M("RLM-A04", `<ul><li>Argumento válido: se as premissas forem verdadeiras, a conclusão é obrigatoriamente verdadeira. Validade é sobre a forma, não sobre o conteúdo.</li><li><b>Modus ponens</b>: p → q; p; logo q. <b>Modus tollens</b>: p → q; ~q; logo ~p.</li><li>Silogismo hipotético: p → q; q → r; logo p → r. Silogismo disjuntivo: p ∨ q; ~p; logo q.</li><li>Falácias: afirmar o consequente (p → q; q; logo p) e negar o antecedente (p → q; ~p; logo ~q).</li></ul>
<p><b>Exemplo</b>: "Se é fiscal, é servidor. Ana é servidora. Logo Ana é fiscal." É inválido (afirmação do consequente).</p>`);
M("RLM-A05", `<p>Método: suponha que uma pessoa diz a verdade e veja se gera contradição. Se gerar, ela mente.</p>
<p><b>Exemplo</b>: A diz "B mente". B diz "C mente". C diz "A e B mentem". Se C dissesse a verdade, A mentiria, então B diria a verdade, contradizendo C. Logo C mente. Como C mente, B diz a verdade. Como B diz a verdade, A mente. Resultado: só B diz a verdade.</p>`);
M("RLM-A06", `<ul><li>Progressão aritmética: a<sub>n</sub> = a<sub>1</sub> + (n − 1)r; soma = (a<sub>1</sub> + a<sub>n</sub>)·n/2.</li><li>Progressão geométrica: a<sub>n</sub> = a<sub>1</sub>·q<sup>n−1</sup>.</li><li>Sequências alternadas ou com diferenças que formam outra sequência.</li></ul>
<p><b>Exemplo</b>: 2, 5, 10, 17, 26, … Diferenças 3, 5, 7, 9 → próximo = 26 + 11 = 37.</p>`);
M("RLM-A07", `<ul><li>Ano bissexto: divisível por 4, exceto os divisíveis por 100 que não são por 400 (2000 foi; 2100 não será).</li><li>365 dias = 52 semanas + 1 dia. Por isso, o mesmo dia do ano avança um dia da semana por ano (dois em ano bissexto, depois de fevereiro).</li><li>Para "daqui a N dias", divida N por 7 e use o resto.</li></ul>
<p><b>Exemplo</b>: hoje é segunda. Daqui a 100 dias: 100 = 14 × 7 + 2 → quarta-feira.</p>`);
M("RLM-A08", `<p>Desenhe sempre. Girar 90° no sentido horário a partir do norte leva ao leste. Virar à direita duas vezes inverte o sentido. Em vistas de sólidos, imagine cada face separadamente.</p>
<p><b>Exemplo</b>: andando para o norte, a pessoa vira à direita, à direita e à esquerda. Norte → leste → sul → leste. Termina virada para o leste.</p>`);
M("RLM-A09", `<p>Monte uma tabela com pessoas nas linhas e atributos nas colunas. Marque ✓ e ✗ com as pistas diretas e elimine. Quando uma coluna tiver só uma opção, ela é certa e elimina as demais na linha.</p>
<p><b>Exemplo</b>: Ana, Bia e Caio têm carro, moto e bicicleta. Ana não tem moto; Caio tem bicicleta. Logo Ana tem carro e Bia, moto.</p>`);
M("RLM-A10", `<p>Se n + 1 objetos são colocados em n caixas, pelo menos uma caixa tem dois objetos. Para garantir k de um tipo, pense no pior caso.</p>
<p><b>Exemplo</b>: gaveta com meias de 3 cores. Para garantir um par da mesma cor, tire 4 meias (pior caso: uma de cada cor nas 3 primeiras).</p>`);
M("RLM-A11", `<ul><li>n(A ∪ B) = n(A) + n(B) − n(A ∩ B).</li><li>Com três conjuntos: n(A ∪ B ∪ C) = n(A) + n(B) + n(C) − n(A∩B) − n(A∩C) − n(B∩C) + n(A∩B∩C).</li><li>Diferença A − B: elementos de A que não estão em B. Complementar: o que falta para o universo.</li><li>Número de subconjuntos de um conjunto com n elementos: 2<sup>n</sup>.</li></ul>
<p><b>Exemplo</b>: 40 gostam de café, 30 de chá, 10 dos dois. Gostam de pelo menos um: 40 + 30 − 10 = 60.</p>`,
T("Dica", "tip", "No diagrama de Venn, preencha sempre de dentro para fora: comece pela interseção de todos."));
M("RLM-A12", `<p>ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Racionais: podem ser escritos como fração (inclui dízimas periódicas). Irracionais: dízimas não periódicas (√2, π). Dízima 0,333… = 1/3; 0,1212… = 12/99.</p>`);
M("RLM-A13", `<ul><li>a<sup>m</sup>·a<sup>n</sup> = a<sup>m+n</sup>; a<sup>m</sup>/a<sup>n</sup> = a<sup>m−n</sup>; (a<sup>m</sup>)<sup>n</sup> = a<sup>m·n</sup>; a<sup>0</sup> = 1; a<sup>−n</sup> = 1/a<sup>n</sup>.</li><li>Ordem das operações: parênteses, potências e raízes, multiplicação e divisão, soma e subtração.</li></ul>
<p><b>Exemplo</b>: 2<sup>3</sup>·2<sup>5</sup>/2<sup>6</sup> = 2<sup>2</sup> = 4.</p>`);
M("RLM-A14", `<p>Comprimento: km, hm, dam, m, dm, cm, mm (× 10 a cada degrau). Área: × 100 por degrau. Volume: × 1.000. 1 dm³ = 1 litro; 1 m³ = 1.000 litros.</p>
<p><b>Exemplo</b>: 2,5 m² = 25.000 cm² (dois degraus de área: × 100 × 100).</p>`);
M("RLM-A15", `<ul><li>MMC: quando as coisas <b>se repetem e coincidem</b> (encontros periódicos).</li><li>MDC: quando é preciso <b>dividir em partes iguais, do maior tamanho possível</b>.</li><li>MMC(a, b) × MDC(a, b) = a × b.</li></ul>
<p><b>Exemplo</b>: dois ônibus saem juntos, um a cada 12 min e outro a cada 18 min. Voltam a sair juntos em MMC(12, 18) = 36 min.</p>`);
M("RLM-A16", `<p>Divisão diretamente proporcional: divida o total pela soma das partes e multiplique cada parte. Inversamente proporcional: use os inversos.</p>
<p><b>Exemplo</b>: dividir 900 em partes proporcionais a 2, 3 e 4. Soma 9 → 100 por parte → 200, 300 e 400.</p>`);
M("RLM-A17", `<p>Direta: grandezas aumentam juntas. Inversa: uma aumenta e a outra diminui (operários x dias). Na composta, compare cada grandeza com a incógnita separadamente.</p>
<p><b>Exemplo</b>: 6 servidores analisam 120 processos em 4 dias. Quantos dias 8 servidores levam para 200 processos? Dias = 4 × (6/8) × (200/120) = 5 dias.</p>`);
M("RLM-A18", `<ul><li>1º grau: isolar x.</li><li>2º grau: Δ = b² − 4ac; x = (−b ± √Δ)/2a. Soma das raízes = −b/a; produto = c/a.</li><li>Δ &gt; 0: duas raízes reais; Δ = 0: uma raiz dupla; Δ &lt; 0: nenhuma raiz real.</li></ul>
<p><b>Exemplo</b>: x² − 5x + 6 = 0 → soma 5, produto 6 → raízes 2 e 3.</p>`);
M("RLM-A19", `<ul><li>Aumento de i%: multiplica por (1 + i). Desconto: por (1 − i).</li><li>Aumentos sucessivos multiplicam os fatores, não somam.</li></ul>
<p><b>Exemplo</b>: aumento de 20% seguido de desconto de 20%: 1,2 × 0,8 = 0,96 → queda de 4%, não volta ao valor original.</p>`,
T("Pegadinha", "trap", "Se o preço subiu de 80 para 100, o aumento foi de 25% (20/80). Se caiu de 100 para 80, a queda foi de 20% (20/100)."));
M("RLM-A20", `<p>J = C·i·t; M = C(1 + i·t). Taxa e tempo na mesma unidade. Juros simples crescem de forma linear.</p>
<p><b>Exemplo</b>: R$ 2.000 a 3% ao mês por 5 meses. J = 2.000 × 0,03 × 5 = 300; M = 2.300.</p>`);
M("RLM-A21", `<ul><li>M = C(1 + i)<sup>t</sup>. Crescimento exponencial.</li><li>Taxas equivalentes: (1 + i<sub>a</sub>) = (1 + i<sub>m</sub>)<sup>12</sup>.</li><li>Taxa nominal (ex.: 12% ao ano capitalizada mensalmente) ≠ taxa efetiva (1% ao mês → 12,68% ao ano).</li><li>Taxa real: (1 + aparente) = (1 + real)(1 + inflação).</li></ul>
<p><b>Exemplo</b>: R$ 1.000 a 10% ao ano por 2 anos. M = 1.000 × 1,21 = 1.210.</p>`);
M("RLM-A22", `<ul><li>Áreas: retângulo b·h; triângulo b·h/2; trapézio (B + b)·h/2; losango D·d/2; círculo πr².</li><li>Pitágoras: a² = b² + c². Triângulos notáveis: 3, 4, 5 e 5, 12, 13.</li><li>Soma dos ângulos internos de um polígono: (n − 2)·180°.</li><li>Comprimento da circunferência: 2πr.</li></ul>
<p><b>Exemplo</b>: triângulo retângulo com catetos 6 e 8 → hipotenusa 10, área 24.</p>`);
M("RLM-A23", `<ul><li>Determinante 2×2: ad − bc. 3×3: regra de Sarrus.</li><li>Propriedades: trocar duas linhas troca o sinal; linha de zeros ou linhas proporcionais → determinante zero; det(A·B) = detA·detB; det(k·A) = k<sup>n</sup>·detA (n = ordem).</li><li>Matriz inversível: det ≠ 0.</li></ul>`);
M("RLM-A24", `<p>Sistema possível e determinado (solução única, det ≠ 0), possível e indeterminado (infinitas soluções) ou impossível (nenhuma solução). Métodos: substituição, adição e Cramer.</p>
<p><b>Exemplo</b>: x + y = 10 e x − y = 4 → somando: 2x = 14 → x = 7 e y = 3.</p>`);
M("RLM-A25", `<ul><li>Distância entre pontos: √[(x₂ − x₁)² + (y₂ − y₁)²].</li><li>Ponto médio: ((x₁ + x₂)/2, (y₁ + y₂)/2).</li><li>Reta: y = mx + n, com m = (y₂ − y₁)/(x₂ − x₁). Retas paralelas têm o mesmo m; perpendiculares, m₁·m₂ = −1.</li><li>Circunferência: (x − a)² + (y − b)² = r².</li></ul>
<p><b>Exemplo</b>: distância entre (1, 2) e (4, 6) = √(9 + 16) = 5.</p>`);
})();
