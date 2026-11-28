/* Direito Tributário · Aula 00 · Conceito e classificação dos tributos.
   Resumo e questões escritos a partir do PDF do Estratégia (Prof. Fábio Dutra), em texto próprio. */
(function (C) {
  C.resumos.push({
    id: "TRIB-A00", disc: "TRIB", titulo: "Aula 00 · Conceito e espécies de tributos", fonte: "Estratégia · Direito Tributário · Aula 00",
    secoes: [
      { h: "1. Ponto de partida", html: `
<p>Direito Tributário é ramo do <b>direito público</b> (supremacia e indisponibilidade do interesse público) e é <b>autônomo</b> (tem princípios próprios, como o não confisco). A divisão em ramos é só didática.</p>
<table class="rt"><tr><th>Receita originária</th><th>Receita derivada</th></tr>
<tr><td>Vem do patrimônio do próprio Estado (aluguel, preço público, tarifa, multa contratual)</td><td>Vem do patrimônio do particular, por coação (tributos, multas, reparações de guerra)</td></tr>
<tr><td>Regime de direito privado, fonte = contrato</td><td>Regime de direito público, fonte = lei</td></tr></table>
<div class="call tip"><span class="ic">Guarde</span><span>Tributo é receita <b>derivada</b>. Perdão de dívida tributária (remissão), anistia, isenção etc. só por <b>lei específica</b> (CF, art. 150, §6º).</span></div>` },

      { h: "2. Conceito de tributo (CTN, art. 3º)", html: `
<p>Tributo é toda <b>prestação pecuniária</b> · <b>compulsória</b> · em moeda ou cujo valor nela se possa exprimir · que <b>não constitua sanção de ato ilícito</b> · <b>instituída em lei</b> · cobrada por <b>atividade administrativa plenamente vinculada</b>.</p>
<ul>
<li><b>Pecuniária:</b> paga em dinheiro. Não existe tributo <i>in natura</i> (em bens) nem <i>in labore</i> (em serviço).</li>
<li><b>Dação em pagamento:</b> só em bens <b>imóveis</b>, na forma da lei de cada ente (CTN, art. 156, XI). Na União, Lei 13.259/2016.</li>
<li><b>Instituída em lei:</b> lei ordinária, lei complementar ou medida provisória. Ato infralegal nunca cria tributo. A legalidade é requisito de <b>validade</b>, e a compulsoriedade é requisito de <b>existência</b>.</li>
<li><b>Não é sanção:</b> por isso <b>multa não é tributo</b>, nem entra na carga tributária.</li>
<li><b>Cobrança vinculada:</b> o servidor não escolhe se cobra. Todo tributo tem cobrança vinculada.</li>
</ul>
<div class="call trap"><span class="ic">Pegadinha</span><span>Bens <b>móveis</b>: o STF derrubou lei distrital que aceitava dação em bens móveis por ferir a <b>licitação</b> (ADI 1.917). Depois decidiu que o ente pode criar formas próprias de extinção do seu crédito (ADI 2.405). Se a questão fala em bem móvel <b>enquadrado em dispensa de licitação</b>, tende a estar certa.</span></div>
<div class="call hot"><span class="ic">Cai muito</span><span><b>Pecunia non olet</b>: a renda de atividade ilícita (ex.: tráfico) é tributada, porque o ilícito é acidental ao fato gerador (CTN, arts. 43 e 118). O que não pode é o próprio ilícito ser o fato gerador.</span></div>
<p class="note">O CTN tem status de <b>lei complementar</b> (foi recepcionado assim). Para alterá-lo, só lei complementar.</p>` },

      { h: "3. Natureza jurídica e teoria pentapartida", html: `
<p><b>CTN, art. 4º:</b> a natureza jurídica do tributo é dada pelo <b>fato gerador</b>. São irrelevantes o <b>nome</b> e a <b>destinação</b> da arrecadação.</p>
<p><b>CTN, art. 5º</b> (1966) adota a teoria <b>tripartida</b>: impostos, taxas e contribuições de melhoria. Pelo <b>STF e pela CF/88</b> vale a <b>pentapartida</b>: somam-se <b>empréstimos compulsórios</b> e <b>contribuições especiais</b>.</p>
<div class="call trap"><span class="ic">Pegadinha</span><span>Nos empréstimos compulsórios e nas contribuições especiais (tributos <b>finalísticos</b>), a destinação <b>importa</b>. O art. 4º, II, não se aplica a eles. Também o cotejo <b>fato gerador × base de cálculo</b> revela a natureza (taxa não pode ter base de imposto, art. 145, §2º).</span></div>
<table class="rt"><tr><th>Expressão</th><th>Significa</th><th>Exemplo</th></tr>
<tr><td>Tributo vinculado</td><td>FG ligado a atividade do Estado relativa ao contribuinte</td><td>Taxa, contribuição de melhoria</td></tr>
<tr><td>Arrecadação vinculada</td><td>O dinheiro tem destino obrigatório</td><td>Empréstimo compulsório</td></tr>
<tr><td>Cobrança vinculada</td><td>Ato administrativo sem margem de escolha</td><td>Todos os tributos</td></tr></table>` },

      { h: "4. Impostos", html: `
<p><b>CTN, art. 16:</b> FG é situação <b>independente de qualquer atividade estatal</b> específica relativa ao contribuinte. São tributos <b>não vinculados</b>, não contraprestacionais, e a receita em regra <b>não</b> tem destino específico (paga serviços gerais, <i>uti universi</i>).</p>
<ul>
<li>A CF não cria tributos: só dá <b>competência</b>. Prova disso é o IGF, previsto e nunca criado.</li>
<li><b>União:</b> II, IE, IR, IPI, IOF, ITR, IGF, <b>IS (Imposto Seletivo)</b>, IEG e residuais. <b>Estados/DF:</b> ITCMD, ICMS, IPVA. <b>Municípios/DF:</b> ISS, IPTU, ITBI. <b>IBS</b>: competência <b>compartilhada</b> entre Estados, DF e Municípios (art. 156-A).</li>
<li>O DF cobra impostos estaduais e municipais (<b>competência cumulativa</b>).</li>
<li>Só a União tem <b>competência residual</b> (novos impostos e novas contribuições de seguridade) e pode criar <b>IEG</b>, mesmo sobre fatos de outros entes.</li>
<li>Lei complementar define <b>fato gerador, base de cálculo e contribuintes</b> dos impostos da CF (art. 146, III, a). <b>Alíquota não</b> está nessa lista.</li>
</ul>
<div class="call tip"><span class="ic">Capacidade contributiva</span><span>"Sempre que possível" os impostos terão caráter pessoal e serão graduados pela capacidade econômica (art. 145, §1º). O STF admite aplicar o princípio também às <b>taxas</b>.</span></div>` },

      { h: "5. Taxas", html: `
<p>FG é um <b>fato do Estado</b>: <b>exercício regular do poder de polícia</b> ou <b>utilização, efetiva ou potencial, de serviço público específico e divisível</b>, prestado ou posto à disposição (CTN, art. 77). Competência <b>comum</b>, mas cada taxa cabe ao ente com a atribuição (art. 80).</p>
<p><b>Serviço:</b> <i>específico</i> = destacável em unidades autônomas. <i>Divisível</i> = utilizável separadamente por cada usuário. A <b>disponibilização</b> tem que ser efetiva, e só a <b>utilização</b> pode ser potencial (ex.: viajou um mês e paga a taxa de lixo).</p>
<table class="rt"><tr><th>Inconstitucionais</th><th>Constitucionais</th></tr>
<tr><td>Iluminação pública (SV 41)<br>Segurança pública<br>Limpeza de logradouros (varrição, capina)<br>Emissão de carnê/guia de outro tributo<br>Licença de funcionamento com base no nº de empregados</td>
<td>Coleta domiciliar de lixo (SV 19)<br>Custas judiciais, taxa judiciária e emolumentos<br>Perícia/diligência no processo fiscal a pedido do contribuinte<br>Taxa de incêndio, busca e salvamento <b>estadual</b> (Tema 1282, 2025)<br>Fiscalização da CVM (Súmula 665)</td></tr></table>
<div class="call hot"><span class="ic">Atenção</span><span>Taxa de incêndio mudou! Em 2020 (ADI 2.908) foi derrubada. Em 2025 (RE 1.417.155, Tema 1282) o STF admitiu a taxa estadual de prevenção e combate a incêndio, busca e salvamento. A FGV gosta de repercussão geral recente.</span></div>
<p><b>Taxa de polícia</b> (CTN, art. 78): fiscalização que limita direitos em nome do interesse público. O poder de polícia deve ser <b>regular</b> (órgão competente, nos limites da lei, sem abuso). Não precisa de visita do fiscal: basta <b>órgão e estrutura</b> em funcionamento (RE 588.322). Exemplos: alvará, TCFA do IBAMA, CVM e anúncios. A taxa estadual sobre mineração vale, mas não pode exceder de forma desproporcional o custo da fiscalização (ADI 7.400).</p>
<p><b>Base de cálculo:</b> deve ter <b>razoável equivalência</b> com o custo da atividade. Base própria de imposto é proibida (art. 145, §2º; CTN, art. 77, par. único), mas o STF aceita usar <b>um</b> elemento da base de imposto sem identidade total (SV 29).</p>` },

      { h: "6. Taxa × preço público (tarifa)", html: `
<table class="rt"><tr><th>Taxa</th><th>Preço público / tarifa</th></tr>
<tr><td>Tributo, compulsória, criada por lei</td><td>Não é tributo, facultativa, nasce de contrato</td></tr>
<tr><td>Regime de direito público</td><td>Regime de direito privado</td></tr>
<tr><td>Cabe cobrança pela utilização potencial</td><td>Só pela utilização efetiva</td></tr>
<tr><td>Receita derivada</td><td>Receita originária</td></tr></table>
<div class="call tip"><span class="ic">Súmula 545 STF</span><span>"Preços de serviços públicos e taxas não se confundem, porque estas, diferentemente daqueles, são compulsórias."</span></div>` },

      { h: "7. Contribuição de melhoria", html: `
<p>Competência <b>comum</b> (art. 145, III). O <b>fato gerador é a valorização imobiliária</b> decorrente de obra pública, e não a obra em si (CTN, art. 81; DL 195/67, art. 1º). É tributo <b>vinculado</b>.</p>
<ul>
<li><b>Limite total:</b> custo da obra. <b>Limite individual:</b> acréscimo de valor de cada imóvel. A CF é <b>omissa</b> sobre esses limites: eles estão no CTN.</li>
<li>A lei deve publicar antes: memorial descritivo, orçamento, parcela do custo a ser financiada, zona beneficiada e fator de absorção. Prazo de impugnação <b>não inferior a 30 dias</b> (art. 82).</li>
<li>Não se cobra antes da obra. Pode cobrar após parte da obra, se ela já valorizou o imóvel.</li>
</ul>` },

      { h: "8. Empréstimos compulsórios (CF, art. 148)", html: `
<ul>
<li>São <b>tributos</b>, mesmo sendo restituíveis. A Súmula 418 do STF está superada.</li>
<li>Competência <b>exclusiva da União</b>, por <b>lei complementar</b>. Nunca por lei ordinária ou medida provisória.</li>
<li>Hipóteses: (I) despesas extraordinárias de <b>calamidade pública</b> ou <b>guerra externa</b> (ou sua iminência); (II) <b>investimento público urgente e de relevante interesse nacional</b>, que respeita a anterioridade anual.</li>
<li>A "absorção temporária de poder aquisitivo" (CTN, art. 15, III) <b>não foi recepcionada</b>.</li>
<li>A arrecadação é <b>vinculada</b> à despesa que o justificou. A lei fixa prazo e condições de resgate, e a devolução é <b>em dinheiro</b>.</li>
</ul>` },

      { h: "9. Contribuições especiais (CF, art. 149)", html: `
<table class="rt"><tr><th>Contribuição</th><th>Quem institui</th></tr>
<tr><td>Sociais</td><td>União (todos os entes cobram a do RPPS dos próprios servidores)</td></tr>
<tr><td>CIDE (intervenção no domínio econômico)</td><td>Só a União</td></tr>
<tr><td>Corporativas (categorias profissionais/econômicas)</td><td>Só a União</td></tr>
<tr><td>COSIP (iluminação pública e monitoramento de logradouros)</td><td>DF e Municípios (art. 149-A)</td></tr></table>
<p>Sociais e CIDE: <b>não</b> incidem sobre receitas de <b>exportação</b>, <b>incidem</b> sobre importação e podem ter alíquota <i>ad valorem</i> ou específica. Pode haver incidência <b>monofásica</b>.</p>
<p><b>Seguridade social</b> = saúde + previdência + assistência (art. 194). Bases do art. 195: folha (empregador), trabalhador (não incide sobre aposentadoria e pensão do RGPS), receita/faturamento (COFINS), lucro (CSLL), concursos de prognósticos, importação (PIS/COFINS-Importação) e <b>bens e serviços (CBS, EC 132/2023)</b>. O PIS (art. 239) é <i>bis in idem</i> autorizado com a COFINS.</p>
<p><b>RPPS:</b> cobra de ativos, aposentados e pensionistas, com alíquotas que podem ser progressivas. Aposentados pagam sobre o que passa do teto do RGPS. Com <b>déficit atuarial</b>, sobre o que passa do salário-mínimo. A União pode criar contribuição <b>extraordinária</b> temporária. Estados, DF e Municípios não podem ter alíquota menor que a da União, salvo sem déficit.</p>
<p><b>Residuais</b> (art. 195, §4º, com art. 154, I): só a União, por <b>lei complementar</b>, <b>não cumulativas</b>, sem FG ou base de outra contribuição já existente. As contribuições com base prevista na CF são criadas por <b>lei ordinária</b>.</p>
<div class="call trap"><span class="ic">Pegadinha</span><span>"Contribuições" (especiais) ≠ "contribuição de melhoria". São espécies diferentes.</span></div>` },

      { h: "10. Classificações da doutrina (as que mais caem)", html: `
<ul>
<li><b>Fiscal</b> (arrecadar, ex.: IR), <b>extrafiscal</b> (intervir, ex.: II, IE, IPI, IOF) e <b>parafiscal</b> (instituído por um ente e arrecadado por outra pessoa, que fica com o dinheiro, ex.: contribuições a conselhos profissionais).</li>
<li><b>Direto</b> (quem paga suporta, ex.: IR) × <b>indireto</b> (repercute no preço, ex.: ICMS, IPI).</li>
<li><b>Pessoal</b> (considera a pessoa, ex.: IR) × <b>real</b> (incide sobre a coisa, ex.: IPTU, IPVA).</li>
<li><b>Progressivo</b> (alíquota sobe com a base), <b>proporcional</b> (alíquota fixa) e <b>regressivo</b>.</li>
<li><b>Vinculado</b> (taxa, contribuição de melhoria) × <b>não vinculado</b> (imposto).</li>
</ul>` }
    ]
  });

  const Q = [
    ["Segundo o art. 3º do CTN, tributo é prestação pecuniária compulsória que NÃO pode:", ["ser cobrada por atividade vinculada", "ser instituída por medida provisória", "constituir sanção de ato ilícito", "ser paga em moeda", "incidir sobre renda de origem ilícita"], 2, "Tributo não pode ser sanção de ato ilícito: por isso multa não é tributo. MP pode instituir tributo (exceto os que exigem LC), e a renda ilícita é tributável (pecunia non olet).", "Conceito de tributo"],
    ["Um município aprovou lei permitindo quitar o IPTU com entrega de computadores (bens móveis), sem qualquer ressalva. À luz da jurisprudência do STF (ADI 1.917), essa lei:", ["é válida, pois o CTN admite dação em qualquer bem", "é inválida, por violar o princípio da licitação", "é válida, pois o município é autônomo", "é inválida, porque só a União pode prever dação", "é válida, desde que haja lei complementar municipal"], 1, "O STF entendeu que receber bens móveis como pagamento equivale a comprar sem licitação (art. 37, XXI). O CTN prevê dação só em bens imóveis.", "Conceito de tributo"],
    ["A natureza jurídica específica de uma taxa é determinada:", ["pelo nome dado pela lei", "pela destinação do produto da arrecadação", "pelo fato gerador da obrigação", "pelo sujeito ativo", "pela alíquota fixada"], 2, "CTN, art. 4º: o fato gerador define a natureza, sendo irrelevantes nome e destino. Essa regra não vale para empréstimos compulsórios e contribuições especiais.", "Natureza jurídica"],
    ["Para o STF, o sistema tributário brasileiro adota a teoria:", ["bipartida", "tripartida", "quadripartida", "pentapartida", "dualista"], 3, "São 5 espécies: impostos, taxas, contribuições de melhoria, empréstimos compulsórios e contribuições especiais. O CTN (art. 5º) ficou na tripartida.", "Espécies tributárias"],
    ["Sobre os impostos, assinale a correta.", ["A lei complementar deve definir fato gerador, base de cálculo, contribuintes e alíquotas.", "Estados podem criar impostos residuais.", "O IBS é de competência compartilhada entre Estados, DF e Municípios.", "O IGF já foi instituído pela União.", "O fato gerador depende de atividade estatal específica."], 2, "IBS: art. 156-A (EC 132/2023). A LC define FG, base e contribuintes, mas não alíquotas. Residual é só da União. O IGF nunca foi criado. Imposto é não vinculado.", "Impostos"],
    ["Pode ser remunerado por taxa, segundo o STF:", ["iluminação pública", "segurança pública", "limpeza de ruas e praças", "coleta domiciliar de lixo", "emissão de carnê do IPTU"], 3, "SV 19: a coleta, remoção e tratamento de lixo de imóveis pode ser cobrada por taxa. As outras são indivisíveis (ou não são serviço ao contribuinte, no caso do carnê).", "Taxas"],
    ["O Estado X instituiu taxa anual de prevenção e combate a incêndios, busca e salvamento, cobrada dos imóveis conforme a área construída. De acordo com o entendimento mais recente do STF (Tema 1282), a taxa é:", ["inconstitucional, pois incêndio é serviço uti universi", "inconstitucional, pois só municípios cobram taxa de incêndio", "constitucional, pois o serviço pode ser específico e divisível e está na competência estadual", "constitucional apenas se cobrada como imposto", "inconstitucional, por usar base de cálculo de imposto"], 2, "Em 2025 (RE 1.417.155), o STF admitiu a taxa estadual de incêndio, busca e salvamento. Atenção: em 2020 a ADI 2.908 tinha derrubado taxa semelhante.", "Taxas"],
    ["Sobre a taxa de polícia, é correto afirmar:", ["exige visita do fiscal ao estabelecimento", "pode ter como base o número de empregados", "basta a existência de órgão e estrutura competentes em funcionamento", "pode ser cobrada por poder de polícia irregular", "é de competência exclusiva da União"], 2, "RE 588.322: comprovada a estrutura de fiscalização, presume-se o efetivo exercício do poder de polícia. A base pelo nº de empregados foi considerada inconstitucional.", "Taxas"],
    ["Distingue a taxa do preço público:", ["a taxa é facultativa", "o preço público é compulsório e criado por lei", "a taxa é compulsória e pode ser cobrada pela utilização potencial", "ambos são receitas derivadas", "o preço público submete-se ao regime de direito público"], 2, "Súmula 545 do STF: taxas são compulsórias. O preço público é contratual, facultativo e receita originária.", "Taxa x preço público"],
    ["O fato gerador da contribuição de melhoria é:", ["a realização da obra pública", "o custo total da obra", "a valorização do imóvel decorrente de obra pública", "a propriedade do imóvel", "a publicação do edital da obra"], 2, "CTN, art. 81, e DL 195/67: o FG é a valorização. Limites: total = custo da obra, individual = acréscimo de valor do imóvel.", "Contribuição de melhoria"],
    ["Os empréstimos compulsórios:", ["podem ser instituídos por medida provisória", "podem ser criados por qualquer ente em caso de calamidade", "exigem lei complementar da União", "podem ser cobrados para absorver temporariamente poder aquisitivo", "têm arrecadação livre"], 2, "Art. 148: só a União, só por LC. A hipótese de absorção de poder aquisitivo (CTN, art. 15, III) não foi recepcionada, e a arrecadação é vinculada à despesa que o justificou.", "Empréstimos compulsórios"],
    ["As contribuições sociais e de intervenção no domínio econômico (art. 149, §2º, CF):", ["incidem sobre receitas de exportação", "não incidem sobre importação", "só admitem alíquota ad valorem", "não incidem sobre receitas de exportação e incidem sobre importação", "são de competência comum"], 3, "Não incidem sobre exportação, incidem sobre importação e podem ter alíquota ad valorem ou específica. A competência é da União.", "Contribuições especiais"],
    ["A contribuição para custeio da iluminação pública (COSIP) pode ser instituída por:", ["União", "Estados", "Municípios e Distrito Federal", "qualquer ente", "União e Estados"], 2, "Art. 149-A da CF (EC 39/2002): Municípios e DF. A taxa de iluminação é inconstitucional (SV 41).", "Contribuições especiais"],
    ["Uma nova contribuição de seguridade social sobre base não prevista na CF (residual) deve ser:", ["instituída por lei ordinária, podendo ser cumulativa", "instituída por lei complementar, não cumulativa e sem FG ou base de contribuição existente", "instituída por medida provisória", "criada por Estados e Municípios", "instituída por resolução do Senado"], 1, "Art. 195, §4º, com art. 154, I: competência residual da União, por LC, não cumulativa e inédita.", "Contribuições especiais"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: "TRIB00-" + String(i + 1).padStart(2, "0"), disc: "TRIB", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · Aula 00" }));

  [
    ["Tributo: 5 elementos do art. 3º do CTN", "Pecuniário · compulsório · não é sanção de ato ilícito · instituído em lei · cobrança plenamente vinculada"],
    ["Dação em pagamento no CTN", "Só bens IMÓVEIS, na forma da lei de cada ente (art. 156, XI)"],
    ["Pecunia non olet", "Renda de atividade ilícita é tributada (ilícito acidental ao FG)"],
    ["O que define a natureza do tributo (art. 4º CTN)?", "O fato gerador. Nome e destino são irrelevantes (exceto empréstimo compulsório e contribuições especiais)"],
    ["SV 41", "Iluminação pública NÃO pode ser remunerada por taxa"],
    ["SV 19", "Taxa de coleta/remoção/tratamento de lixo de imóveis é constitucional"],
    ["Súmula 545 STF", "Taxa é compulsória; preço público não"],
    ["Contribuição de melhoria: limites", "Total = custo da obra · Individual = valorização do imóvel"],
    ["Empréstimo compulsório: quem e como?", "Só a União, por lei complementar. Calamidade, guerra externa ou investimento urgente"],
    ["COSIP", "Municípios e DF (art. 149-A)"],
    ["Contribuição residual de seguridade", "União · LC · não cumulativa · FG/base inéditos"],
    ["Taxa de incêndio estadual (2025)", "Constitucional (Tema 1282). Em 2020 a ADI 2.908 tinha derrubado"]
  ].forEach((f, i) => C.flashcards.push({ id: "FTRIB00-" + (i + 1), disc: "TRIB", f: f[0], b: f[1] }));
})(window.CONTEUDO);
