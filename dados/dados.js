/* Fluência em Dados (texto próprio, sem cópia do material do curso). */
ADD("DADOS", "Fluência em Dados", [
 [0, "Computação em nuvem", [
  ["Modelos", `<table class="rt"><tr><th>Serviço</th><th>O provedor entrega</th><th>Exemplo</th></tr>
<tr><td><b>IaaS</b></td><td>Infraestrutura (máquinas virtuais, rede, armazenamento)</td><td>VM na AWS EC2</td></tr>
<tr><td><b>PaaS</b></td><td>Plataforma para desenvolver e implantar</td><td>Ambiente gerenciado de aplicação/banco</td></tr>
<tr><td><b>SaaS</b></td><td>Software pronto</td><td>E-mail web, suíte de escritório online</td></tr></table>
<p>Implantação: pública, privada, comunitária, híbrida. Características essenciais (NIST): autoatendimento sob demanda, amplo acesso à rede, pool de recursos, <b>elasticidade rápida</b> e serviço medido (pay-per-use).</p>
<p>Responsabilidade compartilhada: quanto mais "alto" o serviço (SaaS), mais o provedor gerencia.</p>`]],
  [["Um órgão contrata máquinas virtuais e gerencia o sistema operacional e as aplicações. Esse modelo é:", ["SaaS.", "PaaS.", "IaaS.", "DaaS.", "on-premises."], 2, "Infraestrutura como serviço."],
   ["A capacidade de aumentar ou reduzir recursos automaticamente conforme a demanda é a:", ["portabilidade.", "elasticidade.", "redundância.", "virtualização.", "latência."], 1, "Característica essencial da nuvem."],
   ["Nuvem que combina infraestrutura privada com recursos de nuvem pública é a:", ["comunitária.", "híbrida.", "distribuída.", "privada.", "edge."], 1, "Modelo híbrido."]],
  [["IaaS / PaaS / SaaS", "Infraestrutura / plataforma / software pronto"], ["Elasticidade", "Escala recursos conforme demanda"], ["Serviço medido", "Paga pelo uso"]]],

 [1, "Lógica de programação e Python", [
  ["Python essencial", `<ul><li>Tipagem <b>dinâmica</b> e forte; indentação define blocos.</li><li>Tipos: int, float, str, bool, <b>list</b> (mutável, [ ]), <b>tuple</b> (imutável, ( )), <b>dict</b> (chave: valor, { }), <b>set</b> (sem repetição).</li><li>Operadores: // (divisão inteira), % (resto), ** (potência), == (igualdade), and/or/not.</li><li>Controle: if/elif/else, for (em iteráveis, range), while, break, continue.</li><li>Funções com def; comentários com #. Índices começam em 0; fatiamento lista[início:fim] exclui o fim.</li><li>Orientação a objetos: class, __init__, self, herança.</li></ul>`]],
  [["Em Python, o resultado de 17 // 5 é:", ["3,4", "3", "2", "85", "4"], 1, "Divisão inteira."],
   ["Qual estrutura em Python é imutável?", ["list", "dict", "set", "tuple", "bytearray"], 3, "Tupla não pode ser alterada após criada."],
   ["Dado x = [10, 20, 30, 40], x[1:3] retorna:", ["[10, 20]", "[20, 30]", "[20, 30, 40]", "[10, 20, 30]", "[30, 40]"], 1, "Índices 1 e 2."],
   ["O valor de 2 ** 3 % 3 em Python é:", ["2", "0", "1", "8", "6"], 0, "2**3 = 8; 8 % 3 = 2."]],
  [["//", "Divisão inteira"], ["%", "Resto da divisão"], ["Tupla", "Imutável"], ["Fatiamento", "x[a:b] exclui o índice b"]]],

 [2, "Linguagem R", [
  ["Básico de R", `<ul><li>Atribuição com <b>&lt;-</b> (ou =). Índices começam em <b>1</b>.</li><li>Vetor: c(1, 2, 3); operações são vetorizadas. Fator: variáveis categóricas. Lista: elementos de tipos diferentes. <b>data.frame</b>: tabela (colunas de tipos diferentes). Matriz: um único tipo.</li><li>Funções úteis: mean, median, sd, summary, length, str, head, seq, rep, apply/lapply/sapply.</li><li>Pacotes: install.packages("x") e library(x). NA representa ausente.</li></ul>`]],
  [["Em R, o primeiro elemento de um vetor v é acessado por:", ["v[0]", "v[1]", "v(1)", "v.first", "v{1}"], 1, "R indexa a partir de 1."],
   ["Estrutura de R que armazena dados tabulares com colunas de tipos diferentes:", ["vector", "matrix", "data.frame", "factor", "array"], 2, "Matriz exige tipo único."],
   ["O comando c(1, 2, 3) * 2 em R retorna:", ["erro", "c(1, 2, 3, 1, 2, 3)", "c(2, 4, 6)", "12", "c(3, 4, 5)"], 2, "Operações vetorizadas."]],
  [["Atribuição em R", "<-"], ["Índice em R", "Começa em 1"], ["data.frame", "Tabela com colunas de tipos distintos"]]],

 [3, "Fluência, governança e métricas de dados", [
  ["Conceitos", `<ul><li><b>Dado</b> (fato bruto) → <b>informação</b> (dado contextualizado) → <b>conhecimento</b> → sabedoria.</li><li>Dados estruturados (tabelas), semiestruturados (JSON, XML) e não estruturados (texto, imagem).</li><li><b>Governança de dados</b>: políticas, papéis (owner, steward/curador), qualidade, metadados, segurança e ciclo de vida. Referência: DAMA-DMBOK.</li><li>Dimensões de qualidade: exatidão, completude, consistência, atualidade (tempestividade), unicidade, validade.</li><li>Métricas e KPIs: indicador ligado a objetivo; atributo é característica de uma entidade.</li></ul>`]],
  [["Um arquivo JSON é exemplo de dado:", ["estruturado relacional.", "semiestruturado.", "não estruturado.", "binário puro.", "metadado apenas."], 1, "Tem marcação flexível."],
   ["A dimensão de qualidade que avalia se não há registros duplicados é a:", ["completude.", "unicidade.", "atualidade.", "validade.", "exatidão."], 1, "Unicidade."],
   ["O papel responsável pelo cuidado diário com a qualidade e o significado dos dados de um domínio é o:", ["DBA.", "data steward (curador).", "usuário final.", "desenvolvedor front-end.", "auditor externo."], 1, "Governança de dados."]],
  [["Dado → informação", "Informação é dado com contexto"], ["Semiestruturado", "JSON, XML"], ["Data steward", "Curador da qualidade dos dados"]]],

 [4, "Banco de dados: conceitos e arquitetura", [
  ["Fundamentos", `<ul><li>SGBD: software que gerencia o banco. Vantagens: controle de redundância, integridade, concorrência, segurança, backup.</li><li>Transações <b>ACID</b>: Atomicidade (tudo ou nada), Consistência, Isolamento, Durabilidade.</li><li><b>ANSI/SPARC</b> em três níveis: externo (visões), conceitual (lógico) e interno (físico). <b>Independência lógica</b>: mudar o conceitual sem afetar o externo; <b>física</b>: mudar o interno sem afetar o conceitual.</li><li>Projeto: conceitual (modelo ER) → lógico (relacional) → físico.</li></ul>`]],
  [["A propriedade que garante que uma transação ocorre por completo ou não ocorre é a:", ["consistência.", "atomicidade.", "isolamento.", "durabilidade.", "disponibilidade."], 1, "Tudo ou nada."],
   ["Alterar a estrutura de armazenamento sem afetar o esquema conceitual caracteriza a independência:", ["lógica.", "física.", "externa.", "transacional.", "semântica."], 1, "Nível interno x conceitual."],
   ["O modelo entidade-relacionamento é usado na fase de projeto:", ["físico.", "conceitual.", "de implantação.", "de backup.", "de tuning."], 1, "Modelo de alto nível."]],
  [["ACID", "Atomicidade, Consistência, Isolamento, Durabilidade"], ["ANSI/SPARC", "Externo, conceitual, interno"], ["Independência física", "Mudar armazenamento sem afetar o conceitual"]]],

 [5, "Modelo relacional, chaves e SQL", [
  ["Relacional e SQL", `<ul><li>Relação = tabela; tupla = linha; atributo = coluna; domínio = valores possíveis.</li><li><b>Chave primária</b>: única e não nula. <b>Chave estrangeira</b>: referencia a PK de outra tabela (integridade referencial). Chave candidata; superchave.</li><li>Normalização: 1FN (atributos atômicos), 2FN (sem dependência parcial da chave), 3FN (sem dependência transitiva).</li><li>Álgebra relacional: seleção σ (linhas), projeção π (colunas), junção ⋈, união, diferença.</li></ul>
<p>SQL: <code>SELECT colunas FROM tabela WHERE condição GROUP BY coluna HAVING condição_agregada ORDER BY coluna</code>. WHERE filtra linhas antes do agrupamento; HAVING filtra grupos. Funções: COUNT, SUM, AVG, MIN, MAX. INNER JOIN (só correspondentes) x LEFT JOIN (todos da esquerda). DDL: CREATE, ALTER, DROP. DML: SELECT, INSERT, UPDATE, DELETE.</p>`]],
  [["Para filtrar grupos após um GROUP BY, usa-se:", ["WHERE", "HAVING", "ORDER BY", "LIMIT", "DISTINCT"], 1, "HAVING atua sobre agregações."],
   ["A operação da álgebra relacional que seleciona colunas é a:", ["seleção (σ).", "projeção (π).", "junção.", "união.", "diferença."], 1, "Seleção pega linhas."],
   ["Uma tabela está na 3FN quando, além de estar na 2FN:", ["não há atributos multivalorados.", "não há dependências transitivas.", "toda coluna é chave.", "não há chave estrangeira.", "há redundância controlada."], 1, "Atributo não chave depende só da chave."],
   ["Um LEFT JOIN entre Contribuintes e Declarações retorna:", ["apenas contribuintes com declaração.", "todos os contribuintes, com ou sem declaração.", "apenas declarações sem contribuinte.", "o produto cartesiano.", "nada se não houver correspondência."], 1, "Mantém todas as linhas da tabela à esquerda."],
   ["São comandos DML:", ["CREATE e DROP.", "INSERT e UPDATE.", "GRANT e REVOKE.", "ALTER e TRUNCATE.", "COMMIT e ROLLBACK."], 1, "Manipulação de dados."]],
  [["WHERE x HAVING", "Filtra linhas x filtra grupos"], ["σ x π", "Seleção (linhas) x projeção (colunas)"], ["3FN", "Sem dependência transitiva"], ["PK", "Única e não nula"]]],

 [6, "BI e Data Warehouse", [
  ["Conceitos", `<ul><li><b>OLTP</b>: transacional, operações do dia a dia, normalizado. <b>OLAP</b>: analítico, consultas complexas, histórico.</li><li><b>Data Warehouse</b> (Inmon): orientado a assunto, integrado, <b>não volátil</b> e variante no tempo. Data Mart: subconjunto departamental.</li><li><b>ETL</b>: extração, transformação, carga. ELT: transforma depois de carregar (comum em lakes).</li><li>Modelagem dimensional (Kimball): <b>fato</b> (medidas numéricas) e <b>dimensões</b> (contexto: tempo, produto, local). Esquema estrela (dimensões desnormalizadas) x floco de neve (normalizadas).</li><li>Operações OLAP: drill-down (detalhar), roll-up (resumir), slice, dice, pivot.</li></ul>`]],
  [["A característica do DW segundo a qual os dados não são alterados após carregados, apenas consultados e acrescidos, é ser:", ["volátil.", "não volátil.", "normalizado.", "transacional.", "orientado a processos."], 1, "Inmon."],
   ["Na modelagem dimensional, a tabela que guarda as medidas numéricas (ex.: valor arrecadado) é a tabela:", ["dimensão.", "fato.", "staging.", "de log.", "agregada de metadados."], 1, "Fato = métricas."],
   ["Passar da visão de arrecadação anual para a mensal é a operação:", ["roll-up.", "drill-down.", "slice.", "pivot.", "ETL."], 1, "Aumenta o detalhe."]],
  [["OLTP x OLAP", "Transacional x analítico"], ["DW (Inmon)", "Orientado a assunto, integrado, não volátil, variante no tempo"], ["Estrela x floco", "Dimensões desnormalizadas x normalizadas"]]],

 [7, "Mineração de dados", [
  ["Tarefas e processo", `<ul><li><b>KDD</b>: seleção → pré-processamento → transformação → mineração → interpretação. <b>CRISP-DM</b>: entendimento do negócio, dos dados, preparação, modelagem, avaliação, implantação.</li><li>Tarefas <b>preditivas</b>: classificação (rótulo categórico) e regressão (valor numérico). <b>Descritivas</b>: agrupamento (clustering), regras de associação (suporte e confiança, ex.: Apriori), detecção de anomalias.</li><li>Exemplo fiscal: agrupar contribuintes por perfil; detectar notas fiscais atípicas.</li></ul>`]],
  [["Identificar grupos de contribuintes com comportamento semelhante, sem rótulos prévios, é tarefa de:", ["classificação.", "regressão.", "agrupamento (clustering).", "sumarização SQL.", "ETL."], 2, "Não supervisionada."],
   ["Na regra \"quem compra X também compra Y\", a medida que indica a proporção de transações com X em que Y também aparece é a:", ["suporte.", "confiança.", "lift negativo.", "acurácia.", "recall."], 1, "Confiança = P(Y|X)."],
   ["A primeira fase do CRISP-DM é:", ["modelagem.", "preparação dos dados.", "entendimento do negócio.", "implantação.", "avaliação."], 2, "Começa pelo problema de negócio."]],
  [["CRISP-DM", "Negócio, dados, preparação, modelagem, avaliação, implantação"], ["Suporte x confiança", "Frequência de X e Y juntos x P(Y|X)"], ["Clustering", "Agrupamento sem rótulos"]]],

 [8, "Machine learning", [
  ["Fundamentos", `<ul><li><b>Supervisionado</b> (dados rotulados): classificação, regressão. Ex.: árvores de decisão, random forest, SVM, regressão logística, k-NN.</li><li><b>Não supervisionado</b>: k-means, PCA (redução de dimensionalidade). <b>Por reforço</b>: agente aprende com recompensas.</li><li><b>Overfitting</b>: decora o treino e generaliza mal (alta variância). Underfitting: modelo simples demais (alto viés). Remédios: validação cruzada, regularização, mais dados.</li><li>Métricas: acurácia; <b>precisão</b> = VP/(VP + FP); <b>recall</b> = VP/(VP + FN); F1 = média harmônica das duas. Matriz de confusão.</li><li>Redes neurais e deep learning: camadas, funções de ativação, backpropagation.</li></ul>`]],
  [["Um modelo com 99% de acerto no treino e 60% nos dados novos sofre de:", ["underfitting.", "overfitting.", "viés alto.", "baixa variância.", "vazamento de rótulo necessariamente."], 1, "Generaliza mal."],
   ["Num modelo para detectar sonegação, a métrica que mede quantos sonegadores reais foram identificados é o:", ["precisão.", "recall (sensibilidade).", "acurácia.", "especificidade.", "suporte."], 1, "VP/(VP + FN)."],
   ["O algoritmo k-means é de aprendizado:", ["supervisionado.", "não supervisionado.", "por reforço.", "semissupervisionado obrigatório.", "simbólico."], 1, "Agrupamento."],
   ["PCA é usado principalmente para:", ["classificação binária.", "redução de dimensionalidade.", "regras de associação.", "aprendizado por reforço.", "criptografia."], 1, "Componentes principais."]],
  [["Overfitting", "Ótimo no treino, ruim em dados novos"], ["Precisão", "VP/(VP+FP)"], ["Recall", "VP/(VP+FN)"], ["k-means", "Não supervisionado"]]],

 [9, "Processamento de linguagem natural e IA generativa", [
  ["PLN e LLMs", `<ul><li>Etapas clássicas: <b>tokenização</b>, remoção de stopwords, <b>stemming</b> (corta ao radical) x <b>lematização</b> (forma canônica do dicionário), POS tagging, reconhecimento de entidades (NER).</li><li>Representações: bag-of-words, TF-IDF, <b>embeddings</b> (vetores densos de significado).</li><li><b>Transformers</b> e mecanismo de <b>atenção</b>: base dos LLMs (modelos de linguagem de grande escala).</li><li>IA generativa: gera texto/imagem; risco de <b>alucinação</b> (resposta plausível e falsa). Técnicas: engenharia de prompt (contexto, papel, exemplos — few-shot), RAG (recuperação de documentos para fundamentar a resposta).</li><li>Cuidados no setor público: sigilo fiscal, dados pessoais (LGPD), revisão humana e transparência.</li></ul>`]],
  [["Reduzir \"declarações\", \"declarando\" e \"declarou\" à forma \"declarar\" é:", ["tokenização.", "lematização.", "stopword.", "NER.", "TF-IDF."], 1, "Stemming apenas cortaria (\"declar\")."],
   ["Quando um LLM produz informação falsa com aparência convincente, ocorre:", ["overfitting.", "alucinação.", "tokenização.", "embedding.", "atenção."], 1, "Risco típico da IA generativa."],
   ["A técnica que busca documentos relevantes e os fornece ao modelo para fundamentar a resposta chama-se:", ["fine-tuning.", "RAG.", "PCA.", "k-NN.", "OCR."], 1, "Retrieval-Augmented Generation."],
   ["A arquitetura que fundamenta os LLMs modernos baseia-se em:", ["árvores de decisão.", "transformers com mecanismo de atenção.", "regras de associação.", "k-means.", "redes bayesianas simples."], 1, "Atenção."]],
  [["Stemming x lematização", "Corta radical x forma do dicionário"], ["Alucinação", "Resposta falsa e convincente"], ["RAG", "Recuperação de documentos + geração"], ["Few-shot", "Exemplos dentro do prompt"]]],

 [10, "Big Data: conceitos", [
  ["Os Vs e a análise", `<ul><li><b>Volume, Velocidade, Variedade</b> (os 3 Vs originais) + <b>Veracidade</b> e <b>Valor</b>.</li><li>Tipos de análise: descritiva (o que aconteceu), diagnóstica (por quê), preditiva (o que vai acontecer), prescritiva (o que fazer).</li><li><b>Data Lake</b>: armazena dados brutos em formato nativo (schema-on-read). DW: dados tratados (schema-on-write).</li><li>NoSQL: chave-valor, documento (MongoDB), colunar (Cassandra), grafo (Neo4j). Teorema CAP: em partição de rede, escolhe-se entre consistência e disponibilidade.</li></ul>`]],
  [["O V do Big Data relacionado à confiabilidade e qualidade dos dados é a:", ["velocidade.", "variedade.", "veracidade.", "volume.", "visualização."], 2, "Veracidade."],
   ["A análise que recomenda a ação a ser tomada é a:", ["descritiva.", "diagnóstica.", "preditiva.", "prescritiva.", "exploratória."], 3, "Indica o que fazer."],
   ["Data Lake caracteriza-se por:", ["schema-on-write e dados só estruturados.", "armazenar dados brutos em formato nativo, com schema-on-read.", "ser um banco relacional normalizado.", "não admitir dados não estruturados.", "ser sinônimo de data mart."], 1, "O esquema é aplicado na leitura."]],
  [["5 Vs", "Volume, velocidade, variedade, veracidade, valor"], ["Prescritiva", "Diz o que fazer"], ["Data Lake", "Bruto, schema-on-read"]]],

 [11, "Hadoop, Spark e ecossistema", [
  ["Ferramentas", `<ul><li><b>Hadoop</b>: HDFS (armazenamento distribuído, blocos replicados; NameNode guarda metadados, DataNodes guardam blocos), <b>MapReduce</b> (processamento em lote: map → shuffle → reduce) e YARN (gerência de recursos).</li><li><b>Spark</b>: processamento <b>em memória</b>, bem mais rápido em tarefas iterativas; RDDs e DataFrames; avaliação preguiçosa (lazy) — transformações só executam quando há uma ação. Módulos: Spark SQL, MLlib, Streaming, GraphX.</li><li>Outros: Hive (SQL sobre Hadoop), Kafka (streaming de eventos), HBase (NoSQL colunar).</li></ul>`]],
  [["No HDFS, o componente que mantém os metadados do sistema de arquivos é o:", ["DataNode.", "NameNode.", "ResourceManager.", "Mapper.", "Reducer."], 1, "DataNodes guardam os blocos."],
   ["A principal vantagem do Spark sobre o MapReduce é:", ["usar apenas disco.", "processar em memória, acelerando tarefas iterativas.", "não suportar SQL.", "dispensar cluster.", "ser exclusivo para grafos."], 1, "Em memória."],
   ["Ferramenta voltada a streaming distribuído de eventos (mensageria):", ["Hive.", "Kafka.", "HDFS.", "Pig.", "Sqoop."], 1, "Kafka."]],
  [["NameNode x DataNode", "Metadados x blocos"], ["Spark", "Em memória; avaliação lazy"], ["MapReduce", "Map → shuffle → reduce"]]],

 [12, "Principais SGBDs", [
  ["Panorama", `<ul><li>Relacionais: Oracle, PostgreSQL (open source, objeto-relacional), MySQL/MariaDB, SQL Server.</li><li>NoSQL: MongoDB (documentos JSON/BSON), Redis (chave-valor em memória), Cassandra (colunar distribuído), Neo4j (grafos).</li><li>Escolha: relacional para transações e integridade; NoSQL para escala horizontal e esquemas flexíveis.</li></ul>`]],
  [["Banco NoSQL orientado a documentos:", ["PostgreSQL", "MongoDB", "Oracle", "Neo4j", "SQL Server"], 1, "Armazena documentos BSON."],
   ["Banco orientado a grafos:", ["Redis", "Cassandra", "Neo4j", "MySQL", "HBase"], 2, "Nós e arestas."],
   ["Redis é conhecido como banco:", ["relacional em disco.", "chave-valor em memória.", "de grafos.", "colunar analítico obrigatório.", "de documentos XML."], 1, "Muito usado como cache."]],
  [["MongoDB", "Documentos"], ["Neo4j", "Grafos"], ["Redis", "Chave-valor em memória"]]]
]);
