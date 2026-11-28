/* Língua Portuguesa · aprofundamento das aulas 00 a 07 (texto próprio). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
MAIS("PT-A00", [
  ["Passo a passo para acentuar", `<p>Antes de decorar regras, descubra a <b>sílaba tônica</b> e classifique a palavra. Só depois veja a terminação.</p>
<ol><li><b>Proparoxítona</b> (tônica na antepenúltima): sempre acentua. Ex.: lâmpada, ônibus, matemática, fôlego.</li>
<li><b>Paroxítona</b> (penúltima): acentua quando <i>não</i> termina em a, e, o, em, ens. Por isso: fácil, táxi, álbum, órfã, bíceps, caráter, jóquei, e as terminadas em ditongo crescente (história, série, água, mágoa).</li>
<li><b>Oxítona</b> (última): acentua as terminadas em a, e, o, em, ens. Ex.: sofá, café, cipó, também, parabéns.</li>
<li><b>Monossílabo tônico</b>: mesma lógica da oxítona (pá, pé, nós, mês). Átonos (o, a, de, se, que) nunca levam acento.</li></ol>
<p>Repare que paroxítonas e oxítonas são "espelhos": o que uma acentua, a outra não. É por isso que <i>café</i> tem acento e <i>bife</i> não.</p>`],
  ["Hiato, ditongo e acentos que caíram", `<ul><li><b>Hiato com i/u tônico</b>: acentua quando a vogal fica sozinha na sílaba ou com s (sa-ú-de, pa-ís, ba-ú, ju-í-zes). Não acentua quando a sílaba seguinte começa com nh (ra-i-nha) ou quando a vogal forma sílaba com outra consoante (ju-iz, ra-iz, Ra-ul).</li>
<li>Depois de ditongo em paroxítona, o i/u tônico perdeu o acento: feiura, baiuca. Em oxítona continua: Piauí, tuiuiú.</li>
<li><b>Ditongos abertos</b> éi, ói: só acentuam em oxítonas e monossílabos (papéis, herói, dói). Nas paroxítonas caíram: ideia, assembleia, heroico, jiboia.</li>
<li><b>Vogais dobradas</b> ee/oo: sem acento (veem, creem, leem, deem, voo, enjoo).</li>
<li><b>Trema</b>: abolido em palavras portuguesas (linguiça, frequente, aguentar). Fica só em nomes estrangeiros e derivados (Müller, mülleriano).</li></ul>`],
  ["Acento diferencial: o que sobrou", `<table class="rt"><tr><th>Par</th><th>Uso</th></tr>
<tr><td>pôde / pode</td><td>pôde = passado; pode = presente</td></tr>
<tr><td>pôr / por</td><td>pôr = verbo; por = preposição</td></tr>
<tr><td>têm / tem, vêm / vem</td><td>com acento = plural (eles têm, eles vêm)</td></tr>
<tr><td>mantém / mantêm (derivados)</td><td>agudo no singular, circunflexo no plural</td></tr>
<tr><td>fôrma / forma</td><td>acento opcional, só para desfazer ambiguidade</td></tr></table>
<p>Caíram: para (verbo), pelo (substantivo), polo, pera, pelo.</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Ela pede a palavra acentuada \"pela mesma regra\" de outra. Não basta ter acento: confira a classificação e a terminação. <i>História</i> (paroxítona em ditongo) não segue a regra de <i>lâmpada</i> (proparoxítona).") +
   T("Dica", "tip", "Para hífen, memorize o núcleo: prefixo terminado na mesma vogal que inicia a palavra seguinte leva hífen (micro-ondas, anti-inflamatório); vogais diferentes juntam (autoescola, infraestrutura); antes de h sempre hífen (anti-higiênico); r/s depois de vogal dobram (antirracismo, ultrassom).") +
   T("Cai muito", "hot", "Porquês: <b>por que</b> (pergunta ou \"pelo qual\"), <b>por quê</b> (fim de frase), <b>porque</b> (explicação), <b>porquê</b> (substantivo, com artigo: \"o porquê\").")]
]);
MAIS("PT-A01", [
  ["Substantivo e adjetivo em detalhe", `<p><b>Substantivo</b> nomeia seres, coisas, ações, sentimentos. Pode ser concreto (casa, Deus, fada) ou abstrato (beleza, saudade, corrida). O critério é a existência independente, não a possibilidade de tocar.</p>
<p><b>Adjetivo</b> atribui qualidade ou estado ao substantivo. Locução adjetiva equivale a um adjetivo: "amor <b>de mãe</b>" = materno; "água <b>da chuva</b>" = pluvial.</p>
<ul><li>Adjetivos compostos: só o último varia (luso-brasileiros, político-econômicas). Exceção: surdo-mudos (ambos variam).</li>
<li>Cores com substantivo ficam invariáveis: camisas <b>vinho</b>, sapatos <b>cinza</b>, blusas <b>verde-água</b>.</li>
<li>Grau superlativo absoluto sintético erudito: fidelíssimo, amicíssimo, paupérrimo, celebérrimo, nobilíssimo.</li></ul>`],
  ["Advérbio, artigo e numeral", `<ul><li>O advérbio é invariável. Teste: troque por "muito". Se não puder flexionar, é advérbio ("Ela está <b>meio</b> nervosa" = um pouco). Se concordar com substantivo, é adjetivo/numeral ("comeu <b>meia</b> pizza").</li>
<li>Classificação mais cobrada: tempo, lugar, modo, intensidade, negação, afirmação e dúvida (talvez, acaso, provavelmente).</li>
<li>O artigo também substantiva: "o <b>andar</b> dela", "um <b>não</b>". A FGV pergunta a classe da palavra destacada nesse contexto: é substantivo.</li>
<li>Numerais: cardinais (dois), ordinais (segundo), multiplicativos (dobro), fracionários (metade). Para papas, reis e séculos: ordinal até décimo, cardinal depois (João Paulo II = segundo; Bento XVI = dezesseis).</li></ul>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "\"Bastante\" e \"meio\" mudam de classe conforme o termo ao lado. Junto de adjetivo ou verbo, são advérbios e não variam. Junto de substantivo, variam: \"bastantes provas\", \"meia hora\".") +
   T("Dica", "tip", "Classe de palavra é decidida pela <b>função no contexto</b>, nunca pela palavra isolada. \"O <i>jantar</i> estava ótimo\" é substantivo; \"Vamos <i>jantar</i>\" é verbo.")]
]);
MAIS("PT-A02", [
  ["Preposições que mais aparecem", `<p>Preposição liga termos e cria relação de sentido. As essenciais: a, ante, após, até, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre, trás. Acidentais são palavras de outras classes usadas como preposição: conforme, segundo, durante, mediante, como.</p>
<ul><li>"Sob" = embaixo, sujeição (sob pressão). "Sobre" = em cima, a respeito de.</li>
<li>"Entre mim e você": depois de preposição, pronome oblíquo tônico (mim, ti). Mas "para <b>eu</b> fazer": quando o pronome é sujeito do infinitivo, usa-se reto.</li></ul>`],
  ["Conjunções: o quadro que resolve", `<table class="rt"><tr><th>Valor</th><th>Exemplos</th></tr>
<tr><td>Adição</td><td>e, nem, não só… mas também</td></tr>
<tr><td>Adversidade (oposição)</td><td>mas, porém, contudo, todavia, no entanto, entretanto</td></tr>
<tr><td>Alternância</td><td>ou… ou, ora… ora, quer… quer</td></tr>
<tr><td>Conclusão</td><td>logo, portanto, por isso, pois (depois do verbo)</td></tr>
<tr><td>Explicação</td><td>porque, que, pois (antes do verbo)</td></tr>
<tr><td>Causa</td><td>porque, visto que, já que, uma vez que, como (no início)</td></tr>
<tr><td>Concessão</td><td>embora, ainda que, mesmo que, conquanto, apesar de que</td></tr>
<tr><td>Condição</td><td>se, caso, desde que (+ subjuntivo), contanto que</td></tr>
<tr><td>Finalidade</td><td>para que, a fim de que</td></tr>
<tr><td>Conformidade</td><td>conforme, segundo, consoante, como</td></tr>
<tr><td>Proporção</td><td>à medida que, à proporção que, quanto mais… mais</td></tr>
<tr><td>Tempo</td><td>quando, enquanto, assim que, logo que</td></tr></table>`],
  ["Adversativa x concessiva", `<p>As duas expressam oposição, mas mudam a estrutura e o modo verbal:</p>
<ul><li>"Estudou muito, <b>mas</b> não passou." (adversativa: oração coordenada, indicativo, o argumento forte vem depois).</li>
<li>"<b>Embora</b> tenha estudado muito, não passou." (concessiva: oração subordinada, subjuntivo).</li></ul>
<p>Na reescrita, ao trocar <i>mas</i> por <i>embora</i>, o verbo precisa ir para o subjuntivo e a oração muda de lugar.</p>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "A FGV troca um conectivo por outro e pergunta se o sentido foi mantido. Monte o quadro acima mentalmente: só valem trocas dentro da mesma linha.") +
   T("Pegadinha", "trap", "\"Desde que\" pode ser <b>tempo</b> (com indicativo: \"desde que chegou, chove\") ou <b>condição</b> (com subjuntivo: \"desde que estude, passa\"). \"Como\" pode ser causa, comparação ou conformidade.")]
]);
MAIS("PT-A03", [
  ["Pronomes por tipo", `<ul><li><b>Pessoais retos</b> (eu, tu, ele…) são sujeito. <b>Oblíquos átonos</b> (me, te, se, o, a, lhe, nos, vos) são complementos. "O/a" = objeto direto; "lhe" = objeto indireto (de pessoa).</li>
<li>Depois de verbo terminado em r, s, z: o → lo (vendê-<b>lo</b>, fi-<b>lo</b>). Depois de som nasal: o → no (dão-<b>no</b>, põe-<b>no</b>).</li>
<li><b>Demonstrativos</b>: este (perto de quem fala, ou o que ainda vai ser dito), esse (perto do ouvinte, ou o que já foi dito), aquele (distante). Em retomada de dois termos: "aquele" = o primeiro citado, "este" = o último.</li>
<li><b>Relativos</b>: que, quem, o qual, cujo, onde. "Cujo" indica posse e não admite artigo depois ("o autor <b>cujo</b> livro li"; errado: "cujo o").</li>
<li>"Onde" só para lugar físico. Para situação ou tempo, use "em que" ou "no qual".</li></ul>`],
  ["Colocação pronominal: a regra que manda", `<p>Use <b>próclise</b> (pronome antes do verbo) quando houver palavra atrativa antes:</p>
<ul><li>palavras negativas (não, nunca, ninguém);</li><li>pronomes relativos e conjunções subordinativas (que, quando, se, embora);</li><li>advérbios sem vírgula depois (aqui se trabalha);</li><li>pronomes indefinidos (tudo se resolve);</li><li>frases exclamativas, interrogativas e optativas (Deus o abençoe!).</li></ul>
<p><b>Ênclise</b> (depois do verbo): início de frase e depois de vírgula/pausa ("Disseram-me a verdade"). <b>Mesóclise</b>: futuro do presente ou do pretérito sem atrativo ("Far-se-á", "Dir-lhe-ia").</p>
<p>Nunca comece frase com pronome oblíquo átono na norma culta: errado "Me disseram".</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Com locução verbal (\"vou fazer\"), o pronome pode ficar depois do auxiliar ou depois do principal. Com particípio, só junto ao auxiliar: \"tinha-<b>se</b> feito\", nunca \"feito-se\".") +
   T("Dica", "tip", "Para substituir o complemento por pronome, ache a transitividade: \"Entreguei <b>o documento</b>\" → entreguei-o. \"Obedeço <b>ao chefe</b>\" → obedeço-lhe.")]
]);
MAIS("PT-A04", [
  ["Tempos e modos com exemplos", `<table class="rt"><tr><th>Modo/Tempo</th><th>Sentido</th><th>Exemplo</th></tr>
<tr><td>Pret. perfeito</td><td>ação concluída</td><td>Ele <b>fez</b> a prova.</td></tr>
<tr><td>Pret. imperfeito</td><td>ação habitual ou em curso no passado</td><td>Ele <b>fazia</b> provas todo mês.</td></tr>
<tr><td>Pret. mais-que-perfeito</td><td>passado anterior a outro passado</td><td>Quando cheguei, ele já <b>fizera</b> (tinha feito).</td></tr>
<tr><td>Futuro do pretérito</td><td>hipótese, polidez, incerteza</td><td>Ele <b>faria</b> se pudesse.</td></tr>
<tr><td>Subjuntivo</td><td>dúvida, desejo, hipótese</td><td>Talvez ele <b>faça</b>. Se ele <b>fizesse</b>…</td></tr>
<tr><td>Imperativo</td><td>ordem, pedido, conselho</td><td><b>Faça</b> a prova com calma.</td></tr></table>
<p>O futuro do pretérito em notícias indica informação não confirmada: "O suspeito <b>teria</b> fugido".</p>`],
  ["Verbos irregulares que caem", `<ul><li><b>Ver</b> e <b>vir</b> no futuro do subjuntivo: quando eu <b>vir</b> (ver), quando eu <b>vier</b> (vir).</li>
<li>Derivados seguem o primitivo: manter/deter/conter como ter (se ele mantiver, detiver); intervir como vir (ele interveio); prever/rever como ver (se ele previr).</li>
<li><b>Requerer</b> não segue querer: eu requeiro, ele requereu. <b>Reaver</b> só tem as formas em que "haver" tem v: nós reavemos, eu reouve.</li>
<li><b>Haver</b> no sentido de existir ou tempo decorrido é impessoal: "<b>Havia</b> muitos candidatos"; "<b>Faz</b> dez anos".</li></ul>`],
  ["Transitividade sem decoreba", `<ul><li><b>VTD</b>: complemento sem preposição (comprei <b>o livro</b>).</li><li><b>VTI</b>: com preposição obrigatória (gosto <b>de</b> música).</li><li><b>VTDI</b>: os dois (entreguei <b>o livro ao</b> aluno).</li><li><b>VI</b>: sentido completo (ele morreu).</li><li><b>VL</b>: liga sujeito a uma característica (ser, estar, parecer, ficar, permanecer).</li></ul>
<p>Um mesmo verbo muda de transitividade com o sentido: "Ela <b>ficou</b> feliz" (VL); "Ela <b>ficou</b> em casa" (VI com adjunto de lugar).</p>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "Correlação de tempos: \"Se ele <b>estudasse</b>, <b>passaria</b>\" (imperfeito do subjuntivo + futuro do pretérito); \"Se ele <b>estudar</b>, <b>passará</b>\" (futuro do subjuntivo + futuro do presente).")]
]);
MAIS("PT-A05", [
  ["Vozes verbais passo a passo", `<p><b>Ativa</b>: o sujeito pratica a ação. <b>Passiva</b>: o sujeito sofre a ação. <b>Reflexiva</b>: pratica e sofre ao mesmo tempo (ela se penteou).</p>
<p>Para passar da ativa para a passiva analítica:</p>
<ol><li>O objeto direto da ativa vira sujeito.</li><li>Usa-se ser + particípio, no <b>mesmo tempo</b> do verbo original.</li><li>O sujeito da ativa vira agente da passiva (por/pelo).</li></ol>
<p>"A Receita <b>fiscalizou</b> as empresas" → "As empresas <b>foram fiscalizadas</b> pela Receita". O tempo (pretérito perfeito) se mantém em "foram".</p>`],
  ["Passiva sintética e o \"se\"", `<ul><li>Com VTD + se, a voz é passiva sintética, e o verbo concorda com o sujeito: "<b>Vendem-se</b> casas" (casas são vendidas).</li>
<li>Com VTI, VI ou VL + se, o "se" indetermina o sujeito, e o verbo fica no singular: "<b>Precisa-se</b> de funcionários", "<b>Vive-se</b> bem aqui".</li>
<li>Só verbos transitivos diretos admitem passiva. Por isso "obedecer" e "assistir" (ver) não costumam ir para a passiva na norma.</li></ul>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Na transposição de voz, o tempo verbal muda sem você perceber. \"Tinham analisado\" vira \"tinham sido analisados\", não \"foram analisados\".") +
   T("Dica", "tip", "Para testar a passiva sintética, troque por ser + particípio. Se a frase fizer sentido (\"casas são vendidas\"), o verbo vai para o plural.")]
]);
MAIS("PT-A06", [
  ["Processos com exemplos", `<table class="rt"><tr><th>Processo</th><th>Como funciona</th><th>Exemplo</th></tr>
<tr><td>Derivação prefixal</td><td>acrescenta prefixo</td><td>infeliz, reler</td></tr>
<tr><td>Derivação sufixal</td><td>acrescenta sufixo</td><td>felizmente, papelaria</td></tr>
<tr><td>Parassintética</td><td>prefixo e sufixo ao mesmo tempo (tirando um, a palavra não existe)</td><td>entardecer, emagrecer, anoitecer</td></tr>
<tr><td>Prefixal e sufixal</td><td>tirando um afixo, a palavra continua existindo</td><td>infelizmente (infeliz / felizmente)</td></tr>
<tr><td>Regressiva</td><td>reduz a palavra, gera substantivo de ação a partir do verbo</td><td>o combate (combater), a pesca</td></tr>
<tr><td>Imprópria</td><td>muda a classe sem mudar a forma</td><td>o jantar, um sim</td></tr>
<tr><td>Composição por justaposição</td><td>junta sem perda de som</td><td>girassol, passatempo, guarda-chuva</td></tr>
<tr><td>Composição por aglutinação</td><td>junta com perda de som</td><td>planalto (plano + alto), embora (em boa hora)</td></tr>
<tr><td>Hibridismo</td><td>radicais de línguas diferentes</td><td>automóvel (grego + latim), sociologia</td></tr>
<tr><td>Abreviação e sigla</td><td>reduz a palavra</td><td>moto, foto, INSS</td></tr></table>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Parassintética x prefixal e sufixal: retire o prefixo. Se sobrar palavra existente (\"felizmente\"), não é parassintética. Em \"entristecer\", \"tristecer\" não existe: é parassintética.")]
]);
MAIS("PT-A07", [
  ["Os termos, um por um", `<ul><li><b>Sujeito</b>: simples, composto, oculto (desinencial), indeterminado (verbo na 3ª do plural sem referente, ou VTI/VI + se) e oração sem sujeito (haver = existir, fazer/ter tempo, fenômenos da natureza).</li>
<li><b>Predicado</b>: verbal (núcleo é verbo de ação), nominal (verbo de ligação + predicativo) ou verbo-nominal (ação + característica: "Ela saiu <b>feliz</b>").</li>
<li><b>Objeto direto</b> e <b>indireto</b> completam o verbo. <b>Complemento nominal</b> completa nome (substantivo abstrato, adjetivo, advérbio) com preposição: "confiança <b>em você</b>", "favorável <b>ao réu</b>".</li>
<li><b>Adjunto adnominal</b> caracteriza o substantivo; <b>adjunto adverbial</b> indica circunstância; <b>aposto</b> explica; <b>vocativo</b> chama.</li></ul>`],
  ["Complemento nominal x adjunto adnominal", `<p>Os dois podem vir com preposição depois de substantivo. Faça duas perguntas:</p>
<ol><li>O nome antes é abstrato e o termo <b>sofre</b> a ação? → complemento nominal. "A compra <b>da casa</b>" (a casa é comprada).</li>
<li>O termo <b>pratica</b> a ação ou indica posse? → adjunto adnominal. "A crítica <b>do professor</b>" (o professor critica).</li></ol>
<p>Depois de adjetivo ou advérbio, o termo preposicionado é sempre complemento nominal.</p>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "Achar o sujeito posposto: \"<b>Chegaram</b> ontem <b>os documentos</b>\". Pergunte \"o que chegou?\". O sujeito é \"os documentos\", por isso o verbo está no plural.") +
   T("Pegadinha", "trap", "Sujeito nunca vem preposicionado. Em \"É hora <b>de</b> os alunos saírem\", a preposição não se contrai com o artigo (de os), porque \"os alunos\" é sujeito do infinitivo.")]
]);
})();
