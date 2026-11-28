/* Direito Administrativo · aprofundamento (texto próprio, com base nas leis citadas). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
MAIS("ADM-A00", [
  ["Princípios explicados com exemplos", `<ul><li><b>Legalidade</b>: o administrador só faz o que a lei autoriza (para o particular, pode tudo o que a lei não proíbe).</li><li><b>Impessoalidade</b>: finalidade pública, vedação de promoção pessoal (CF, art. 37, § 1º) e imputação dos atos ao órgão, não ao agente.</li><li><b>Moralidade</b>: ética e boa-fé. Ex.: nepotismo é vedado (Súmula Vinculante 13), salvo cargos políticos, segundo o STF.</li><li><b>Publicidade</b>: transparência e condição de eficácia dos atos. Exceções: segurança da sociedade e do Estado e intimidade.</li><li><b>Eficiência</b>: produtividade e economicidade (EC 19/1998).</li></ul>
<p>Implícitos: supremacia e indisponibilidade do interesse público, razoabilidade e proporcionalidade, autotutela, segurança jurídica, motivação, continuidade do serviço público.</p>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "A Súmula Vinculante 13 proíbe nomear parente até o 3º grau da autoridade nomeante ou de servidor em cargo de direção para cargo em comissão. O nepotismo cruzado (designações recíprocas) também é proibido.")]
]);
MAIS("ADM-A01", [
  ["Os poderes em detalhe", `<table class="rt"><tr><th>Poder</th><th>Ideia</th><th>Exemplo</th></tr>
<tr><td>Vinculado</td><td>sem margem de escolha</td><td>concessão de licença para construir que preenche os requisitos</td></tr>
<tr><td>Discricionário</td><td>escolha por conveniência e oportunidade, dentro da lei</td><td>autorização de uso de bem público</td></tr>
<tr><td>Hierárquico</td><td>dar ordens, fiscalizar, delegar, avocar, rever</td><td>chefe revisa ato do subordinado</td></tr>
<tr><td>Disciplinar</td><td>apurar infrações e punir servidores e particulares com vínculo especial</td><td>suspensão de servidor; multa a contratado</td></tr>
<tr><td>Regulamentar</td><td>editar atos gerais para fiel execução das leis</td><td>decreto regulamentar</td></tr>
<tr><td>De polícia</td><td>limitar direitos individuais em favor do interesse público</td><td>interdição de estabelecimento, multa de trânsito</td></tr></table>`],
  ["Poder de polícia", `<ul><li>Atributos: discricionariedade (em regra), autoexecutoriedade e coercibilidade.</li><li>Ciclo: ordem, consentimento, fiscalização e sanção. O STF admite delegação de consentimento, fiscalização e sanção a estatais de direito privado prestadoras de serviço público em regime não concorrencial, mas a <b>ordem</b> (legislar) é indelegável.</li><li>Prescreve em 5 anos a ação punitiva da Administração federal (Lei 9.873/1999).</li><li>O poder de polícia é fato gerador de <b>taxa</b> (CTN, art. 78).</li></ul>
${T("Cai muito", "hot", "Abuso de poder tem duas formas: excesso de poder (agente vai além da competência) e desvio de finalidade (age dentro da competência, mas com fim diverso do previsto).")}`]
]);
MAIS("ADM-A02", [
  ["Elementos (COFIFOMOB)", `<ul><li><b>Competência</b>: sempre vinculada; pode ser delegada ou avocada, salvo atos normativos, decisão de recursos e matérias exclusivas.</li><li><b>Finalidade</b>: vinculada; desvio de finalidade gera nulidade.</li><li><b>Forma</b>: em regra escrita; vício de forma pode ser convalidado se não for essencial.</li><li><b>Motivo</b>: situação de fato e de direito. Pela <b>teoria dos motivos determinantes</b>, o motivo declarado vincula o ato, mesmo quando a motivação não era obrigatória.</li><li><b>Objeto</b>: o conteúdo do ato.</li></ul>
<p>Motivo e objeto formam o <b>mérito</b> nos atos discricionários.</p>`],
  ["Atributos (PATI)", `<ul><li><b>Presunção</b> de legitimidade e veracidade: relativa, cabe prova em contrário.</li><li><b>Autoexecutoriedade</b>: executar sem ordem judicial, quando a lei prevê ou em urgência.</li><li><b>Tipicidade</b>: corresponde a figuras previstas em lei.</li><li><b>Imperatividade</b>: impõe obrigações independentemente da concordância do particular.</li></ul>
${T("Pegadinha", "trap", "Nem todo ato tem imperatividade e autoexecutoriedade. Atos enunciativos (certidões) e negociais (licenças) não impõem obrigações. A cobrança de multa não é autoexecutória: precisa de execução fiscal.")}`]
]);
MAIS("ADM-A03", [
  ["Anulação, revogação e convalidação", `<table class="rt"><tr><th></th><th>Anulação</th><th>Revogação</th></tr>
<tr><td>Motivo</td><td>ilegalidade</td><td>conveniência e oportunidade</td></tr>
<tr><td>Quem</td><td>Administração e Judiciário</td><td>só a Administração que praticou o ato</td></tr>
<tr><td>Efeitos</td><td>retroativos (ex tunc), resguardados terceiros de boa-fé</td><td>para frente (ex nunc)</td></tr>
<tr><td>Prazo</td><td>5 anos para atos favoráveis ao destinatário, salvo má-fé (Lei 9.784, art. 54)</td><td>sem prazo, mas há atos irrevogáveis</td></tr></table>
<p>Não podem ser revogados: atos vinculados, consumados, que geraram direito adquirido, enunciativos e atos que integram um procedimento já superado.</p>
<p><b>Convalidação</b>: correção de vício sanável (competência não exclusiva e forma não essencial), desde que não haja lesão ao interesse público nem prejuízo a terceiros.</p>`],
  ["Outras formas de extinção", `<ul><li><b>Cassação</b>: o beneficiário deixa de cumprir condições (ex.: licença cassada por uso irregular).</li><li><b>Caducidade</b>: lei nova torna o ato incompatível.</li><li><b>Contraposição</b>: novo ato com efeitos opostos (exoneração x nomeação).</li></ul>`]
]);
MAIS("ADM-A04", [
  ["Entidades da Administração indireta", `<table class="rt"><tr><th>Entidade</th><th>Personalidade</th><th>Criação</th><th>Exemplo</th></tr>
<tr><td>Autarquia</td><td>direito público</td><td>criada por lei específica</td><td>INSS, Banco Central, agências reguladoras</td></tr>
<tr><td>Fundação pública</td><td>pública ou privada</td><td>lei autoriza (ou cria, se pública)</td><td>IBGE, Funai</td></tr>
<tr><td>Empresa pública</td><td>direito privado</td><td>lei autoriza</td><td>Caixa, Correios (capital 100% público)</td></tr>
<tr><td>Sociedade de economia mista</td><td>direito privado</td><td>lei autoriza</td><td>Petrobras, Banco do Brasil (S.A., maioria votante pública)</td></tr></table>
<p>Entre a Administração direta e a indireta há <b>controle finalístico</b> (tutela ou supervisão ministerial), e não hierarquia.</p>`],
  ["Descentralização x desconcentração", `${T("Cai muito", "hot", "Desconcentração = distribuição interna, dentro da mesma pessoa jurídica (cria órgãos, há hierarquia). Descentralização = transferência para outra pessoa (por outorga, via lei, ou delegação, via contrato ou ato).")}
${T("Pegadinha", "trap", "Órgão público não tem personalidade jurídica. Alguns órgãos independentes e autônomos têm capacidade processual para defender suas prerrogativas.")}`]
]);
MAIS("ADM-A08", [
  ["Formas de provimento e vacância", `<ul><li>Provimento: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução.</li><li>Vacância: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento.</li><li>Posse em até 30 dias da publicação da nomeação; exercício em até 15 dias da posse.</li><li>Estágio probatório: o estatuto fala em 24 meses, mas, para a estabilidade, vale o prazo constitucional de 3 anos.</li></ul>`],
  ["Penalidades e PAD", `<table class="rt"><tr><th>Penalidade</th><th>Prescrição</th></tr>
<tr><td>Advertência</td><td>180 dias</td></tr><tr><td>Suspensão (até 90 dias)</td><td>2 anos</td></tr><tr><td>Demissão, cassação de aposentadoria, destituição de cargo em comissão</td><td>5 anos</td></tr></table>
<p>Sindicância: até 30 dias, prorrogáveis por mais 30; pode resultar em arquivamento, advertência ou suspensão de até 30 dias. PAD: 60 dias, prorrogáveis por igual período, com comissão de 3 servidores estáveis. A prescrição começa da data em que o fato se tornou conhecido.</p>
${T("Cai muito", "hot", "Falta de defesa técnica por advogado no PAD não ofende a Constituição (Súmula Vinculante 5).")}`]
]);
MAIS("ADM-A09", [
  ["Modalidades da Lei 14.133", `<table class="rt"><tr><th>Modalidade</th><th>Para quê</th></tr>
<tr><td>Pregão</td><td>bens e serviços comuns (inclusive serviços comuns de engenharia), com critério menor preço ou maior desconto</td></tr>
<tr><td>Concorrência</td><td>bens e serviços especiais, obras e serviços de engenharia</td></tr>
<tr><td>Concurso</td><td>trabalho técnico, científico ou artístico, com prêmio</td></tr>
<tr><td>Leilão</td><td>alienação de bens imóveis ou móveis inservíveis ou apreendidos, com maior lance</td></tr>
<tr><td>Diálogo competitivo</td><td>contratações inovadoras, em que a Administração dialoga com licitantes pré-selecionados para desenvolver soluções</td></tr></table>
<p>Tomada de preços e convite deixaram de existir. Critérios de julgamento: menor preço, maior desconto, melhor técnica ou conteúdo artístico, técnica e preço, maior lance e maior retorno econômico.</p>`],
  ["Fases na ordem", `<ol><li>Preparatória (planejamento, estudo técnico preliminar, termo de referência)</li><li>Divulgação do edital</li><li>Apresentação de propostas e lances</li><li>Julgamento</li><li>Habilitação</li><li>Recursal</li><li>Homologação</li></ol>
${T("Pegadinha", "trap", "Na regra geral da Lei 14.133, o julgamento vem <b>antes</b> da habilitação. A inversão (habilitação primeiro) é possível, mas deve ser motivada e prevista no edital.")}`]
]);
MAIS("ADM-A10", [
  ["Dispensa x inexigibilidade", `<ul><li><b>Inexigibilidade</b> (art. 74): competição inviável. Rol exemplificativo: fornecedor exclusivo, artista consagrado, serviços técnicos especializados de natureza predominantemente intelectual com notória especialização, credenciamento, aquisição ou locação de imóvel com características únicas.</li><li><b>Dispensa</b> (art. 75): a competição seria possível, mas a lei permite não licitar. Rol taxativo. Ex.: pequeno valor, emergência ou calamidade (contrato de até 1 ano, vedada a prorrogação), licitação deserta ou fracassada.</li><li><b>Licitação dispensada</b> (art. 76): alienação de bens em casos específicos.</li></ul>`],
  ["Procedimentos auxiliares", `<p>Credenciamento, pré-qualificação, procedimento de manifestação de interesse (PMI), sistema de registro de preços (SRP) e registro cadastral.</p>
${T("Cai muito", "hot", "Na emergência, o contrato dura no máximo 1 ano, sem prorrogação, e é vedada a recontratação da mesma empresa com base na mesma emergência.")}`]
]);
MAIS("ADM-A13", [
  ["Prazos e regras da Lei 9.784", `<ul><li>Prazo geral para atos de órgão ou autoridade: 5 dias, prorrogáveis até o dobro.</li><li>Decisão após a instrução: até 30 dias, prorrogáveis por mais 30.</li><li>Recurso: 10 dias, dirigido à autoridade que decidiu, que pode reconsiderar em 5 dias. Se não reconsiderar, sobe à superior. Tramita por no máximo <b>três instâncias</b>.</li><li>O recurso não tem efeito suspensivo, salvo risco de prejuízo de difícil reparação.</li><li><b>Reformatio in pejus</b>: possível no recurso, desde que o recorrente seja cientificado para alegar antes. Na revisão, é proibida.</li><li>Não podem ser objeto de delegação: atos normativos, decisão de recursos administrativos e matérias de competência exclusiva.</li></ul>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "A exigência de depósito ou arrolamento prévio de bens para recorrer administrativamente é inconstitucional (Súmula Vinculante 21).") + T("Cai muito", "hot", "Impedimento (interesse direto, participação como perito ou parente das partes) é obrigatório comunicar. Suspeição (amizade íntima ou inimizade notória) pode ser alegada pela parte.")]
]);
MAIS("ADM-A14", [
  ["Teoria do risco administrativo", `<ul><li>Responsabilidade <b>objetiva</b> (CF, art. 37, § 6º): basta conduta, dano e nexo causal, sem precisar provar culpa.</li><li>Excludentes: culpa exclusiva da vítima, caso fortuito ou força maior e fato exclusivo de terceiro. Culpa concorrente reduz a indenização.</li><li><b>Omissão</b>: para a maioria, a responsabilidade é subjetiva (falta do serviço), mas o STF a considera objetiva quando havia dever específico de agir (ex.: morte de detento).</li><li>Ação de regresso contra o agente: só se houver dolo ou culpa. A vítima deve processar o Estado, não o agente diretamente (tese da dupla garantia, adotada pelo STF).</li></ul>`],
  ["Como a FGV cobra", T("Cai muito", "hot", "Concessionárias de serviço público respondem objetivamente também perante <b>não usuários</b> do serviço (ex.: pedestre atropelado por ônibus).") + T("Pegadinha", "trap", "Atos legislativos e judiciais, em regra, não geram responsabilidade, salvo lei de efeitos concretos, lei declarada inconstitucional que causou dano e erro judiciário (CF, art. 5º, LXXV).")]
]);
MAIS("ADM-A15", [
  ["Classificações do controle", `<ul><li>Quanto ao órgão: administrativo, legislativo (com o TCU) e judicial.</li><li>Quanto ao momento: prévio, concomitante e posterior.</li><li>Quanto à posição: interno (dentro do mesmo Poder) e externo (por outro Poder).</li><li>Quanto ao aspecto: legalidade ou mérito. O Judiciário só controla a legalidade, mas isso inclui razoabilidade e proporcionalidade.</li></ul>
<p>O controle social (cidadão, ouvidorias, conselhos) também é previsto. Qualquer cidadão, partido, associação ou sindicato pode denunciar irregularidades ao TCU.</p>`]
]);
MAIS("ADM-A16", [
  ["Espécies após a Lei 14.230/2021", `<table class="rt"><tr><th>Ato</th><th>Exige</th><th>Sanções principais</th></tr>
<tr><td>Enriquecimento ilícito (art. 9º)</td><td>dolo</td><td>perda dos bens acrescidos, perda da função, suspensão dos direitos políticos até 14 anos, multa de até o valor do acréscimo, proibição de contratar até 14 anos</td></tr>
<tr><td>Lesão ao erário (art. 10)</td><td>dolo</td><td>ressarcimento, perda da função, suspensão até 12 anos, multa de até o valor do dano, proibição até 12 anos</td></tr>
<tr><td>Atentado aos princípios (art. 11)</td><td>dolo, rol taxativo</td><td>multa de até 24 vezes a remuneração e proibição de contratar até 4 anos (sem perda da função nem suspensão de direitos políticos)</td></tr></table>`],
  ["Processo e prescrição", `<ul><li>Só o Ministério Público pode propor a ação (o STF devolveu a legitimidade também à pessoa jurídica lesada).</li><li>Prescrição: 8 anos, contados do fato ou, nas infrações permanentes, do dia em que cessou a permanência. Há prescrição intercorrente.</li><li>É possível acordo de não persecução civil.</li></ul>
${T("Cai muito", "hot", "Desde a Lei 14.230, não existe mais improbidade culposa. O STF decidiu que a mudança retroage para processos sem condenação definitiva, mas não para os já transitados em julgado.")}
${T("Pegadinha", "trap", "A ação de ressarcimento ao erário por ato <b>doloso</b> de improbidade é imprescritível (STF).")}`]
]);
MAIS("ADM-A19", [
  ["Prazos e classificação", `<ul><li>Resposta ao pedido: imediata, ou em até 20 dias, prorrogáveis por mais 10 com justificativa.</li><li>Não é preciso justificar o motivo do pedido.</li><li>Recurso contra negativa: 10 dias.</li><li>Informação sigilosa: ultrassecreta (25 anos), secreta (15 anos) e reservada (5 anos).</li><li>Informações pessoais: acesso restrito por até 100 anos, salvo consentimento ou hipóteses legais.</li></ul>`],
  ["Como a FGV cobra", T("Pegadinha", "trap", "Transparência <b>ativa</b> é divulgar por iniciativa própria (sites oficiais). Transparência <b>passiva</b> é responder pedidos. Municípios de até 10 mil habitantes estão dispensados de divulgar em sites, mas não do dever de transparência.")]
]);
})();
