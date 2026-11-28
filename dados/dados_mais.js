/* Fluência em Dados · aprofundamento (texto próprio). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
const M = (id, h, html, dica) => MAIS(id, [[h, html + (dica || "")]]);
M("DADOS-A00", "Explicação aprofundada", `<ul><li>Características essenciais (NIST): autoatendimento sob demanda, amplo acesso pela rede, pool de recursos, elasticidade rápida e serviço medido.</li><li><b>IaaS</b> (infraestrutura: máquinas virtuais), <b>PaaS</b> (plataforma para desenvolver), <b>SaaS</b> (software pronto, como e-mail na web).</li><li>Implantação: pública, privada, comunitária e híbrida.</li><li>Responsabilidade compartilhada: quanto mais alto o modelo (SaaS), mais o provedor cuida.</li></ul>`,
T("Pegadinha", "trap", "Elasticidade é ajustar recursos automaticamente à demanda. Escalabilidade é a capacidade de crescer. A FGV usa os termos como se fossem iguais."));
M("DADOS-A01", "Explicação aprofundada", `<pre>idades = [30, 25, 40]
media = sum(idades) / len(idades)   # 31.67
for i in idades:
    if i &gt;= 30:
        print(i)                      # 30 e 40
d = {"cpf": "123", "uf": "SP"}       # dicionário
idades[0]   # 30 (índice começa em 0)
idades[-1]  # 40 (último)
idades[0:2] # [30, 25] (fim exclusivo)</pre>
<ul><li>Tipos: int, float, str, bool, list (mutável), tuple (imutável), dict, set.</li><li>Bibliotecas: pandas (DataFrame), NumPy (arrays), Matplotlib e Seaborn (gráficos), scikit-learn (ML).</li><li>Python usa indentação para definir blocos.</li></ul>`,
T("Cai muito", "hot", "Fatiamento lista[a:b] inclui a e exclui b. range(3) gera 0, 1 e 2."));
M("DADOS-A02", "Explicação aprofundada", `<pre>x &lt;- c(2, 4, 6)     # vetor
mean(x)            # 4
x[1]               # 2 (índice começa em 1)
df &lt;- data.frame(nome = c("A","B"), idade = c(30, 25))
summary(df)
library(dplyr)
df %&gt;% filter(idade &gt; 26)</pre>
<p>R é voltado para estatística. Estruturas: vetor, matriz, lista, data frame e fator. Pacotes do tidyverse: dplyr, ggplot2, tidyr.</p>`,
T("Pegadinha", "trap", "Em R o índice começa em 1; em Python, em 0."));
M("DADOS-A03", "Explicação aprofundada", `<ul><li>Dimensões de qualidade: acurácia, completude, consistência, tempestividade, unicidade e validade.</li><li>Governança de dados: papéis (dono, curador ou steward, custodiante), políticas, metadados, catálogo e linhagem.</li><li>DAMA-DMBOK: referência de gestão de dados.</li><li>Ciclo de vida: coleta, armazenamento, processamento, análise, compartilhamento e descarte.</li></ul>`);
M("DADOS-A04", "Explicação aprofundada", `<ul><li>SGBD garante independência dos dados, integridade, controle de concorrência e recuperação.</li><li>Arquitetura em três níveis (ANSI/SPARC): externo (visões), conceitual e interno (físico).</li><li>Propriedades <b>ACID</b>: atomicidade, consistência, isolamento e durabilidade.</li><li>NoSQL: chave-valor, documento, colunar e grafo. Teorema CAP: consistência, disponibilidade e tolerância a partição, no máximo duas plenamente.</li></ul>`);
M("DADOS-A05", "Explicação aprofundada", `<pre>SELECT uf, COUNT(*) AS qtd, AVG(valor)
FROM declaracoes
WHERE ano = 2025
GROUP BY uf
HAVING COUNT(*) &gt; 100
ORDER BY qtd DESC;</pre>
<ul><li>WHERE filtra linhas antes do agrupamento; HAVING filtra grupos depois.</li><li>JOINs: INNER (só correspondências), LEFT (todas da esquerda), RIGHT, FULL.</li><li>Chave primária (única e não nula), estrangeira (referencia outra tabela), candidata.</li><li>Normalização: 1FN (valores atômicos), 2FN (sem dependência parcial da chave), 3FN (sem dependência transitiva).</li><li>DDL (CREATE, ALTER, DROP), DML (SELECT, INSERT, UPDATE, DELETE), DCL (GRANT, REVOKE).</li></ul>`,
T("Cai muito", "hot", "Ordem lógica de execução: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY."));
M("DADOS-A06", "Explicação aprofundada", `<ul><li>Data Warehouse (Inmon): orientado por assunto, integrado, não volátil e variável no tempo.</li><li>Modelagem dimensional (Kimball): tabela fato (métricas) e dimensões (contexto). Esquema estrela (dimensões desnormalizadas) e floco de neve (normalizadas).</li><li>ETL: extrair, transformar, carregar. ELT carrega antes de transformar (comum em data lakes).</li><li>OLAP: drill down (detalhar), roll up (agregar), slice e dice (fatiar), pivot.</li><li>Data lake guarda dados brutos de qualquer formato.</li></ul>`);
M("DADOS-A07", "Explicação aprofundada", `<ul><li>Tarefas: classificação e regressão (preditivas, supervisionadas); agrupamento (clustering) e regras de associação (descritivas, não supervisionadas); detecção de anomalias.</li><li>Processo KDD: seleção, pré-processamento, transformação, mineração e interpretação.</li><li>CRISP-DM: entendimento do negócio, entendimento dos dados, preparação, modelagem, avaliação e implantação.</li><li>Regras de associação: suporte, confiança e lift.</li></ul>`);
M("DADOS-A08", "Explicação aprofundada", `<ul><li>Supervisionado (dados rotulados), não supervisionado (sem rótulos) e por reforço (recompensas).</li><li>Overfitting: modelo decora o treino e generaliza mal. Combate com validação cruzada, regularização e mais dados.</li><li>Matriz de confusão: acurácia = (VP + VN)/total; precisão = VP/(VP + FP); revocação (recall) = VP/(VP + FN); F1 = média harmônica de precisão e recall.</li><li>Algoritmos: árvore de decisão, random forest, k-NN, SVM, regressão logística, k-means, redes neurais.</li></ul>`,
T("Dica", "tip", "Para detectar fraude, o recall costuma importar mais: deixar passar uma fraude (falso negativo) é pior do que revisar uma declaração correta."));
M("DADOS-A09", "Explicação aprofundada", `<ul><li>PLN: tokenização, remoção de stopwords, stemming e lematização, embeddings.</li><li>LLMs usam a arquitetura Transformer, com mecanismo de atenção, treinados para prever o próximo token.</li><li>Riscos: alucinação, viés, vazamento de dados. RAG (recuperação aumentada) usa documentos externos para fundamentar a resposta.</li><li>Engenharia de prompt: contexto, papel, exemplos (few-shot), formato de saída e instruções claras.</li><li>Política de IA da RFB (Portaria RFB 647/2026): uso responsável, supervisão humana e proteção de dados.</li></ul>`);
M("DADOS-A10", "Explicação aprofundada", `<p>Os 5 Vs: volume, velocidade, variedade, veracidade e valor. Dados estruturados (tabelas), semiestruturados (JSON, XML) e não estruturados (texto, imagem). Processamento em lote (batch) x em fluxo (streaming).</p>`);
M("DADOS-A11", "Explicação aprofundada", `<ul><li>Hadoop: HDFS (armazenamento distribuído, com replicação), MapReduce (processamento em lote) e YARN (gerência de recursos).</li><li>Spark: processamento em memória, muito mais rápido que MapReduce, com Spark SQL, Streaming, MLlib e GraphX. Usa RDDs e DataFrames.</li><li>Kafka: mensageria para streaming. Hive: SQL sobre Hadoop.</li></ul>`);
M("DADOS-A12", "Explicação aprofundada", `<p>Relacionais: Oracle, SQL Server, PostgreSQL, MySQL. NoSQL: MongoDB (documento), Redis (chave-valor), Cassandra (colunar), Neo4j (grafo). A escolha depende do tipo de dado, da escala e da necessidade de consistência.</p>`);
})();
