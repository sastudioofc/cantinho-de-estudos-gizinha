/* Língua Portuguesa · aprofundamento das aulas 08 a 15 (texto próprio). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
MAIS("PT-A08", [
  ["Coordenadas: as cinco", `<p>Orações coordenadas são independentes na estrutura. As sindéticas têm conectivo; as assindéticas, só vírgula ("Cheguei, vi, venci").</p>
<ul><li><b>Aditivas</b>: e, nem, não só… mas também.</li><li><b>Adversativas</b>: mas, porém, contudo, todavia, entretanto.</li><li><b>Alternativas</b>: ou, ora… ora, quer… quer.</li><li><b>Conclusivas</b>: logo, portanto, pois (deslocado).</li><li><b>Explicativas</b>: porque, que, pois (antes do verbo), geralmente depois de imperativo ("Saia, <b>que</b> vai chover").</li></ul>`],
  ["Subordinadas: substantivas, adjetivas e adverbiais", `<p><b>Substantivas</b> fazem papel de substantivo e podem ser trocadas por "isso": "É necessário <b>que estudes</b>" → "Isso é necessário" (subjetiva). Tipos: subjetiva, objetiva direta, objetiva indireta, completiva nominal, predicativa e apositiva.</p>
<p><b>Adjetivas</b> começam com pronome relativo e caracterizam um nome:</p>
<ul><li><b>Restritiva</b> (sem vírgula) limita o grupo: "Os alunos <b>que estudaram</b> passaram" (só alguns).</li>
<li><b>Explicativa</b> (entre vírgulas) fala do grupo todo: "Os alunos, <b>que estudaram</b>, passaram" (todos estudaram).</li></ul>
<p><b>Adverbiais</b> indicam circunstância: causa, consequência, condição, concessão, comparação, conformidade, finalidade, proporção, tempo.</p>`],
  ["Orações reduzidas", `<p>Não têm conectivo e trazem o verbo no infinitivo, gerúndio ou particípio. Para classificar, desenvolva:</p>
<ul><li>"<b>Terminada a prova</b>, saímos" → Quando a prova terminou (temporal).</li><li>"<b>Estudando</b>, você passa" → Se estudar (condicional).</li><li>"É bom <b>estudar cedo</b>" → É bom que se estude cedo (subjetiva).</li></ul>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "Tirar ou colocar vírgulas antes de oração adjetiva muda o sentido. A FGV pergunta se a reescrita \"mantém o sentido original\". Se a vírgula entrou ou saiu antes do \"que\" relativo, a resposta costuma ser não.") +
   T("Pegadinha", "trap", "\"Que\" depois de verbo e sem antecedente nominal é conjunção integrante (substantiva), não pronome relativo. Teste: troque por \"o qual\". Se não couber, não é relativo.")]
]);
MAIS("PT-A09", [
  ["Vírgula: quando é obrigatória", `<ul><li>Para isolar <b>aposto explicativo</b> e <b>vocativo</b>: "Brasília, <b>capital do país</b>, …"; "<b>Maria</b>, venha cá".</li>
<li>Para separar <b>adjunto adverbial deslocado</b>, principalmente quando longo: "No último concurso da Receita, a FGV…". Se curto, a vírgula é facultativa.</li>
<li>Antes de <b>conjunções adversativas</b> e entre orações coordenadas assindéticas.</li>
<li>Para isolar <b>orações adjetivas explicativas</b> e orações adverbiais antepostas.</li>
<li>Para marcar <b>elipse do verbo</b>: "Eu fiquei com o carro; ela, com a casa".</li>
<li>Para isolar expressões explicativas: isto é, ou seja, por exemplo, aliás.</li></ul>`],
  ["Vírgula: quando é proibida", `<p>Não se separa por vírgula termos que estão ligados diretamente na ordem direta:</p>
<ul><li>sujeito e verbo: "<s>Os candidatos aprovados,</s> serão convocados" (errado);</li><li>verbo e complemento: "<s>Entregou, o documento</s>" (errado);</li><li>nome e complemento nominal ou adjunto adnominal.</li></ul>
<p>Mas pode haver um par de vírgulas intercalando algo entre eles: "Os candidatos, <b>segundo o edital</b>, serão convocados".</p>`],
  ["Outros sinais", `<ul><li><b>Ponto e vírgula</b>: separa itens de enumeração longa, orações coordenadas que já têm vírgula, e conjunção adversativa ou conclusiva deslocada ("Estudou; não passou, porém").</li>
<li><b>Dois-pontos</b>: anunciam enumeração, explicação, citação ou conclusão.</li>
<li><b>Travessão</b> duplo: pode substituir vírgulas ou parênteses para dar destaque.</li>
<li><b>Aspas</b>: citação, ironia, estrangeirismo, palavra fora do sentido usual.</li></ul>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Vírgula antes de \"e\": é aceita quando os sujeitos são diferentes (\"Ele estudou, e ela trabalhou\"), quando o \"e\" tem valor adversativo (\"Estudou muito, e não passou\") ou com polissíndeto (\"e chora, e ri, e grita\").")]
]);
MAIS("PT-A10", [
  ["Concordância verbal: os casos que caem", `<ul><li><b>Sujeito posposto</b>: o verbo concorda normalmente ("<b>Faltam</b> dois dias").</li>
<li><b>Sujeito composto antes do verbo</b>: plural. Depois do verbo: plural ou concordância com o mais próximo.</li>
<li><b>Núcleos ligados por "ou"</b>: singular se houver exclusão ("João ou Pedro será o síndico"); plural se não houver.</li>
<li><b>Expressões partitivas</b> (a maioria de, grande parte de) + plural: singular ou plural ("A maioria dos alunos <b>passou/passaram</b>").</li>
<li><b>Um dos que</b>: plural é o preferido ("um dos que <b>mais estudaram</b>").</li>
<li><b>Porcentagem</b>: concorda com o número ou com o termo especificado ("1% dos alunos faltou"; "30% da turma faltou/faltaram").</li>
<li><b>Haver</b> = existir e <b>fazer</b> = tempo: impessoais, sempre no singular, inclusive o auxiliar ("<b>Deve haver</b> erros"; "<b>Vai fazer</b> dois anos").</li>
<li><b>Verbo ser</b>: concorda com o predicativo quando este é pessoa ou plural ("Tudo <b>são</b> flores"; "O problema <b>são</b> os prazos"). Com horas e datas, concorda com o número ("<b>São</b> dez horas").</li></ul>`],
  ["Concordância nominal", `<ul><li>Adjetivo depois de dois substantivos: concorda com o mais próximo ou vai para o plural ("língua e literatura <b>portuguesa/portuguesas</b>"). Antes dos substantivos: concorda com o mais próximo.</li>
<li><b>Anexo, incluso, obrigado, mesmo, próprio, quite</b>: variam ("Seguem <b>anexas</b> as planilhas"; "Elas <b>mesmas</b>"). "Em anexo" não varia.</li>
<li><b>Menos</b> e <b>alerta</b>: invariáveis.</li>
<li><b>É proibido, é necessário, é bom</b>: invariáveis sem determinante ("É proibido entrada"), variáveis com determinante ("É proibida <b>a</b> entrada").</li>
<li><b>Meio</b> e <b>bastante</b>: variam como numeral/adjetivo, não variam como advérbio.</li></ul>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "\"Haver\" em locução: \"Devem haver problemas\" está errado. O auxiliar fica no singular porque herda a impessoalidade: \"<b>Deve haver</b> problemas\".") +
   T("Pegadinha", "trap", "Sujeito oracional deixa o verbo no singular: \"<b>Falta</b> resolver três questões\" (o que falta é resolver).")]
]);
MAIS("PT-A11", [
  ["Regência dos verbos mais cobrados", `<table class="rt"><tr><th>Verbo</th><th>Regência</th></tr>
<tr><td>Assistir</td><td>ver: VTI (a) → assisti <b>ao</b> filme; ajudar: VTD → assistiu o paciente; morar: VI (em)</td></tr>
<tr><td>Aspirar</td><td>desejar: VTI (a) → aspira <b>ao</b> cargo; respirar: VTD</td></tr>
<tr><td>Visar</td><td>objetivar: VTI (a) → visa <b>ao</b> lucro (aceita-se VTD); mirar ou rubricar: VTD</td></tr>
<tr><td>Obedecer / desobedecer</td><td>VTI (a) → obedecer <b>às</b> normas</td></tr>
<tr><td>Preferir</td><td>VTDI (a) → prefiro estudar <b>a</b> sair (errado: "mais do que", "do que")</td></tr>
<tr><td>Implicar</td><td>acarretar: VTD → implica <b>prejuízo</b> (sem "em")</td></tr>
<tr><td>Chegar / ir</td><td>preposição "a" → chegou <b>ao</b> trabalho (não "no")</td></tr>
<tr><td>Pagar / perdoar</td><td>coisa: VTD; pessoa: VTI (a) → paguei <b>ao</b> fornecedor</td></tr>
<tr><td>Informar / avisar</td><td>alguém de algo ou algo a alguém</td></tr>
<tr><td>Esquecer / lembrar</td><td>sem pronome: VTD (esqueci o nome); pronominal: VTI (esqueci-<b>me do</b> nome)</td></tr></table>`],
  ["Crase em três perguntas", `<ol><li>A palavra antes exige a preposição <b>a</b>?</li><li>A palavra depois aceita o artigo <b>a</b> (é feminina e determinada)?</li><li>Se as duas respostas forem sim, há crase.</li></ol>
<p>Truque: troque por uma palavra masculina. Se aparecer "ao", há crase ("Fui <b>à</b> praia" → "Fui <b>ao</b> clube").</p>
<p><b>Sempre</b>: horas exatas ("às 10h"), locuções femininas (à medida que, às pressas, à noite), "à moda de" ("bife à milanesa").</p>
<p><b>Nunca</b>: antes de palavra masculina, verbo, pronomes pessoais e a maioria dos indefinidos, "a" no singular antes de plural ("a pessoas"), entre palavras repetidas ("cara a cara").</p>
<p><b>Facultativa</b>: antes de pronome possessivo feminino singular ("à/a sua casa"), de nome de mulher e depois de "até".</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Casa e terra: sem determinante, não há crase (\"voltei a casa\", \"desceram a terra\" no sentido de chão firme). Com determinante, há (\"voltei à casa dos meus pais\").") +
   T("Dica", "tip", "Lugar: \"Vou a Roma, volto de Roma\" (sem crase); \"Vou à Bahia, volto da Bahia\" (com crase). Se volta \"da\", vai \"à\".")]
]);
MAIS("PT-A12", [
  ["Mecanismos de coesão", `<ul><li><b>Referencial</b>: retomar ou antecipar termos com pronomes, sinônimos, hiperônimos ("o felino" retomando "o gato"), expressões nominais ("o episódio") e elipse.</li>
<li><b>Anáfora</b> retoma algo já dito; <b>catáfora</b> anuncia algo que vem depois ("Disse apenas <b>isto</b>: volto amanhã").</li>
<li><b>Sequencial</b>: conectivos que encadeiam ideias (além disso, por outro lado, portanto, em suma).</li></ul>
<p>Coerência é a lógica do sentido: as ideias não podem se contradizer e devem fazer sentido para o leitor. Um texto pode ter coesão e ser incoerente.</p>`],
  ["Como resolver questões de reescrita", `<ol><li>Leia o trecho original e identifique a ideia principal e o conectivo.</li><li>Na reescrita, confira se o <b>valor do conectivo</b> foi mantido (causa continua causa).</li><li>Confira a <b>correção gramatical</b>: concordância, regência, crase, pontuação, modo verbal.</li><li>Confira se nada foi <b>acrescentado ou retirado</b>: palavras como "apenas", "todos", "sempre" mudam o sentido.</li></ol>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "\"O termo X retoma…\" Volte ao texto e procure o referente mais próximo que concorde em gênero e número e faça sentido. Desconfie da alternativa que aponta o termo imediatamente anterior sem checar o sentido.")]
]);
MAIS("PT-A13", [
  ["Relações de sentido", `<ul><li><b>Sinônimos</b> e <b>antônimos</b>: dependem do contexto. "Grave" pode ser sério ou som baixo.</li>
<li><b>Homônimos</b>: mesma pronúncia ou grafia, sentidos diferentes (cela/sela, concerto/conserto, sessão/seção/cessão).</li>
<li><b>Parônimos</b>: parecidos, mas diferentes (eminente/iminente, ratificar/retificar, descrição/discrição, infringir/infligir, tráfego/tráfico).</li>
<li><b>Polissemia</b>: uma palavra com vários sentidos relacionados (a manga da camisa x a fruta é homonímia; "pé" da mesa e do morro é polissemia).</li>
<li><b>Denotação</b> (sentido literal) x <b>conotação</b> (sentido figurado).</li></ul>`],
  ["Figuras de linguagem mais cobradas", `<table class="rt"><tr><th>Figura</th><th>O que é</th><th>Exemplo</th></tr>
<tr><td>Metáfora</td><td>comparação sem conectivo</td><td>Ela é uma flor.</td></tr>
<tr><td>Comparação</td><td>com conectivo (como, tal qual)</td><td>Forte como um touro.</td></tr>
<tr><td>Metonímia</td><td>troca por relação real (autor/obra, parte/todo, marca/produto)</td><td>Li Machado. Tomei um copo.</td></tr>
<tr><td>Hipérbole</td><td>exagero</td><td>Já falei mil vezes.</td></tr>
<tr><td>Eufemismo</td><td>suaviza</td><td>Ele partiu (morreu).</td></tr>
<tr><td>Ironia</td><td>diz o contrário do que pensa</td><td>Que belo serviço! (estragado)</td></tr>
<tr><td>Antítese / paradoxo</td><td>ideias opostas / opostas que se fundem</td><td>Amor e ódio. / Silêncio ensurdecedor.</td></tr>
<tr><td>Prosopopeia</td><td>dá ações humanas a seres não humanos</td><td>O vento sussurrava.</td></tr></table>`],
  ["Como a FGV cobra", T("Dica", "tip", "Quando a FGV pede um substituto para uma palavra \"sem alteração de sentido\", releia a frase inteira com a substituição. O significado do dicionário não basta, vale o sentido no contexto.")]
]);
MAIS("PT-A14", [
  ["Tipos textuais", `<ul><li><b>Narrativo</b>: fatos em sequência, com personagens, tempo e espaço. Verbos de ação no passado.</li><li><b>Descritivo</b>: caracteriza seres e ambientes. Muitos adjetivos, verbos de estado.</li><li><b>Dissertativo-argumentativo</b>: defende ponto de vista com argumentos. Estrutura: tese, argumentos, conclusão.</li><li><b>Expositivo</b>: informa e explica sem tentar convencer.</li><li><b>Injuntivo</b>: instrui ou ordena. Verbos no imperativo (manuais, receitas, editais).</li></ul>
<p>Gênero é a forma concreta (notícia, editorial, crônica, artigo de opinião, ofício). Um gênero pode misturar vários tipos.</p>`],
  ["Tipos de argumento", `<ul><li><b>Autoridade</b>: cita especialista ou instituição.</li><li><b>Exemplificação</b>: usa caso concreto.</li><li><b>Dados e provas</b>: estatísticas e pesquisas.</li><li><b>Causa e consequência</b>: mostra efeitos.</li><li><b>Comparação</b> ou <b>analogia</b>.</li><li><b>Senso comum</b>: apela a crenças gerais (mais fraco).</li></ul>`],
  ["Método para interpretação", `<ol><li>Leia primeiro o enunciado, para saber o que procurar.</li><li>Leia o texto todo, marcando a tese e os conectivos de oposição e conclusão.</li><li>Volte ao trecho citado na questão e leia a frase anterior e a posterior.</li><li>Elimine alternativas que <b>extrapolam</b> (dizem mais que o texto), <b>reduzem</b> (dizem menos) ou <b>contradizem</b>.</li></ol>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Palavras absolutas (sempre, nunca, todos, somente, exclusivamente) nas alternativas costumam indicar extrapolação. O texto raramente é tão categórico.") +
   T("Cai muito", "hot", "\"Infere-se do texto\" pede uma conclusão implícita, mas apoiada no texto. \"Segundo o texto\" pede o que está escrito.")]
]);
MAIS("PT-A15", [
  ["Tipos de variação", `<ul><li><b>Diatópica</b> (geográfica): sotaques e vocabulário regionais (mandioca, aipim, macaxeira).</li><li><b>Diastrática</b> (social): grupo social, idade, profissão (gírias, jargões).</li><li><b>Diafásica</b> (situacional): grau de formalidade conforme a situação (conversa com amigos x reunião de trabalho).</li><li><b>Diacrônica</b> (histórica): mudanças com o tempo (vossa mercê → você).</li></ul>`],
  ["Norma culta, adequação e preconceito", `<p>Não existe "certo" ou "errado" absoluto na língua, e sim <b>adequado</b> ou <b>inadequado</b> à situação. A norma-padrão é a referência para textos formais, como documentos oficiais e provas.</p>
<p>Preconceito linguístico é discriminar alguém pela forma de falar. A FGV costuma cobrar esse conceito em textos que defendem a diversidade linguística.</p>
<p>Na <b>oralidade</b> são comuns marcas como "né", "tipo", repetições e frases cortadas. Em textos formais, elas são inadequadas.</p>`],
  ["Como a FGV cobra", T("Dica", "tip", "Quando a questão pergunta qual trecho tem \"marca de linguagem coloquial\", procure contrações (pra, tá), gírias, \"a gente\" no lugar de \"nós\", pronome oblíquo no início da frase e \"ter\" no sentido de \"existir\".")]
]);
})();
