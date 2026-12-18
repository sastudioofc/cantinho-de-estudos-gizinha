/* Conteúdo da plataforma. Este arquivo é .js (e não .json) para o app abrir direto do computador, sem servidor.
   Fonte da estrutura: edital oficial publicado no DOU de 18/12/2026 (FGV, código rfb26).
   Analista-Tributário atualizado conforme o Anexo I do edital. */
window.CONTEUDO = {
  versao: "2026-12-18",
  concurso: {
    nome: "Receita Federal do Brasil",
    banca: "FGV",
    status: "Edital publicado em 18/12/2026. Inscrições de 21/12/2026 a 04/02/2027 (taxa de R$ 130 para Analista). Prova objetiva e discursiva em 21/03/2027, em todas as capitais.",
    provaPrevista: "2027-03-21",
    etapas: ["Prova objetiva (140 questões, 5 alternativas) e prova discursiva, em 21/03/2027", "Pesquisa de vida pregressa e investigação social", "Curso de formação profissional (160 horas para Analista), eliminatório"],
    criterio2022: "Para passar na objetiva: pelo menos 50% de acertos em Conhecimentos Básicos, 50% em Específicos e nenhuma disciplina zerada. Básicos valem 1 ponto por questão (60) e Específicos 2 pontos (160), total 220. Na discursiva é preciso pelo menos 50% (15 de 30). Nota final do Analista: até 250 pontos.",
    turnos: "Manhã (8h às 12h): Conhecimentos Básicos e discursiva. Tarde (15h às 19h): Conhecimentos Específicos. Portões fecham 30 minutos antes."
  },
  cargos: {
    AT: {
      nome: "Analista-Tributário",
      vagas: 116,
      remuneracao: "R$ 12.735,99 iniciais (edital de 18/12/2026)",
      /* Distribuição oficial da prova (edital, item 9.6.4). Cada grupo pode juntar mais de uma matéria da plataforma. */
      grupos: [
        { nome: "Língua Portuguesa", bloco: "Básicos", q: 10, peso: 1, discs: ["PT"] },
        { nome: "Língua Inglesa", bloco: "Básicos", q: 8, peso: 1, discs: ["EN"] },
        { nome: "Raciocínio Lógico-Matemático e Estatística", bloco: "Básicos", q: 8, peso: 1, discs: ["RLM", "EST"] },
        { nome: "Direito Constitucional", bloco: "Básicos", q: 8, peso: 1, discs: ["CONST"] },
        { nome: "Direito Administrativo", bloco: "Básicos", q: 8, peso: 1, discs: ["ADM"] },
        { nome: "Administração Geral e Pública e Finanças Públicas", bloco: "Básicos", q: 8, peso: 1, discs: ["ADMG", "ADMP", "FINP"] },
        { nome: "Fluência em Dados", bloco: "Básicos", q: 10, peso: 1, discs: ["DADOS"] },
        { nome: "Contabilidade Geral", bloco: "Específicos", q: 16, peso: 2, discs: ["CONT"] },
        { nome: "Direito Tributário e Previdenciário", bloco: "Específicos", q: 20, peso: 2, discs: ["TRIB", "TRIBJ", "PREV"] },
        { nome: "Legislação Tributária", bloco: "Específicos", q: 22, peso: 2, discs: ["LEGT", "REF"] },
        { nome: "Legislação Aduaneira", bloco: "Específicos", q: 22, peso: 2, discs: ["ADU"] }
      ],
      discursiva: "1 questão de Direito Tributário e Previdenciário, valendo 30 pontos, com 20 a 30 linhas, no turno da manhã.",
      disciplinas: [
        { id: "PT", nome: "Língua Portuguesa", bloco: "Básicos", topicos: ["Compreensão e interpretação de textos de gêneros variados", "Tipos de texto: narração, descrição e argumentação", "Coerência e coesão: referenciação, conectores e progressão das ideias", "Semântica: sentido das palavras, sinonímia, antonímia, polissemia, sentido literal e figurado", "Morfologia: classes de palavras, formação e flexão, tempos e modos verbais", "Sintaxe: termos da oração, coordenação e subordinação", "Concordância nominal e verbal", "Regência nominal e verbal; colocação dos pronomes átonos", "Ortografia e acentuação gráfica", "Crase", "Pontuação e seus efeitos de sentido", "Reescrita de frases e parágrafos: substituição, deslocamento, paralelismo e preservação de sentido", "Variação linguística e níveis de formalidade"] },
        { id: "EN", nome: "Língua Inglesa", bloco: "Básicos", topicos: ["Compreensão e interpretação de textos", "Vocabulário e estruturas gramaticais no contexto", "Ideias principais e secundárias", "Informações explícitas e implícitas; inferências", "Relações entre ideias de um mesmo texto ou de textos distintos"] },
        { id: "RLM", nome: "Raciocínio Lógico-Matemático", bloco: "Básicos", topicos: ["Lógica: proposições, conectivos, equivalências, quantificadores e predicados", "Conjuntos, operações e diagramas", "Números inteiros, racionais e reais; porcentagem e juros", "Proporcionalidade direta e inversa", "Medidas: comprimento, área, volume, massa e tempo", "Relações arbitrárias entre pessoas, lugares, objetos ou eventos (dedução)", "Raciocínio verbal, matemático, sequencial, espacial e temporal; formação de conceitos", "Gráficos e tabelas", "Problemas aritméticos, geométricos e matriciais", "Contagem e noções de probabilidade", "Geometria básica: ângulos, triângulos, polígonos, distâncias, perímetro e área", "Plano cartesiano: coordenadas e distância"] },
        { id: "EST", nome: "Estatística", bloco: "Básicos", topicos: ["Estatística descritiva: tabelas, gráficos, tendência central, dispersão e posição", "Probabilidade condicional, independência e Teorema de Bayes", "Distribuições: binomial, Poisson, normal e exponencial", "Inferência: amostragem e estimação pontual e intervalar", "Testes de hipóteses, valor-p e poder do teste", "Correlação; regressão linear simples e múltipla; regressão logística"] },
        { id: "CONST", nome: "Direito Constitucional", bloco: "Básicos", topicos: ["Teoria Geral do Estado; Poderes e suas funções", "Teoria geral da Constituição: conceito, classificação, hermenêutica", "Supremacia da Constituição; aplicabilidade e eficácia das normas", "Poder constituinte; princípios constitucionais", "Controle de constitucionalidade", "Emenda, reforma e revisão; hierarquia das normas", "Princípios fundamentais", "Direitos e garantias fundamentais", "Organização do Estado e repartição de competências", "Administração Pública e servidores públicos", "Poder Legislativo, fiscalização, TCU e processo legislativo", "Poder Executivo", "Poder Judiciário (STF, STJ, TRFs e juízes federais)", "Funções essenciais à Justiça", "Defesa do Estado e das instituições democráticas", "Sistema Tributário Nacional e repartição de receitas", "Finanças públicas e orçamento", "Ordem econômica e financeira", "Ordem social", "Disposições constitucionais gerais e ADCT"] },
        { id: "ADM", nome: "Direito Administrativo", bloco: "Básicos", topicos: ["Princípios da Administração Pública", "Poderes administrativos e abuso de poder", "Ato administrativo: requisitos, atributos, anulação, revogação e convalidação", "Organização administrativa: direta e indireta", "Consórcios públicos (Lei 11.107/2005)", "Órgãos públicos", "Servidores públicos: cargo, emprego e função", "Lei 8.112/1990: provimento, vacância, direitos, regime disciplinar e PAD", "Processo administrativo (Lei 9.784/1999)", "Controle da Administração", "Responsabilidade civil do Estado", "Improbidade administrativa (Lei 8.429/1992)", "Licitações e contratos (Lei 14.133/2021)", "Serviços públicos e delegação", "Bens públicos e uso por terceiros", "Intervenção do Estado na propriedade", "Terceiro setor", "LGPD (Lei 13.709/2018)", "Lei de Acesso à Informação (Lei 12.527/2011)"] },
        { id: "ADMG", nome: "Administração Geral", bloco: "Básicos", topicos: ["Abordagens: clássica, burocrática, relações humanas, sistêmica e contingencial", "Funções: planejamento, organização, direção e controle", "Planejamento estratégico, tático e operacional", "Comportamento organizacional: cultura, motivação, liderança, comunicação, equipes e conflitos", "Gestão de pessoas: força de trabalho, competências e desempenho", "Gestão por resultados e indicadores", "Gestão de processos e BPM", "Gestão de projetos", "Gestão de riscos"] },
        { id: "ADMP", nome: "Administração Pública", bloco: "Básicos", topicos: ["Modelos patrimonial, burocrático e gerencial; Nova Gestão Pública", "Governança pública: avaliar, direcionar e monitorar; liderança, estratégia e controle", "Valor público, transparência, accountability, participação e controle social", "Governo digital, serviços com foco no usuário e inovação", "Ciclo de políticas públicas"] },
        { id: "FINP", nome: "Finanças Públicas", bloco: "Básicos", topicos: ["Funções econômicas do Estado: alocativa, distributiva e estabilizadora", "Ingressos e receitas públicas: conceitos e classificações", "Fontes tributárias e não tributárias de financiamento", "Tributação como instrumento de financiamento e de atuação econômica e social"] },
        { id: "DADOS", nome: "Fluência em Dados", bloco: "Básicos", topicos: ["Conceitos: atributos, métricas e transformação de dados", "Análise de dados: analytics, agrupamentos, tendências e projeções", "Visualização: Microsoft Fabric e bibliotecas em Python, R e JavaScript", "Governança de dados: papéis e tipos (centralizada, compartilhada e federada)", "Qualidade de dados e suas dimensões", "Versionamento de código: ferramentas e comandos", "Linguagens: SQL, Python e R", "Bancos de dados relacionais e não relacionais; modelagem; SGBDs", "Big Data: soluções, arquitetura e modelos de entrega", "Computação em nuvem para Big Data", "Ciência de dados: ciclo de vida e papéis", "Inteligência artificial e aprendizado de máquina", "IA generativa: LLMs, alucinação, viés e engenharia de prompts", "Ética e governança da IA; Portaria RFB 647/2026", "Processamento de linguagem natural", "Segurança da informação: CID, classificação, controle de acesso e compartilhamento seguro", "Criptografia em repouso e em trânsito; HTTPS e VPN", "Engenharia social: phishing e smishing", "Segurança de dados usados por IA e automação"] },
        { id: "CONT", nome: "Contabilidade Geral", bloco: "Específicos", topicos: ["Estrutura Conceitual: patrimônio, características da informação, ativo, passivo e PL", "Fatos contábeis e variações patrimoniais", "Contas e plano de contas", "Escrituração, livros obrigatórios e SPED Contábil", "Balancete de verificação", "Provisões, passivos e ativos contingentes (NBC TG 25)", "Depreciação, amortização e exaustão (NBC TG 27)", "Operações financeiras, empréstimos e ajuste a valor presente", "Despesas e receitas antecipadas", "Folha de pagamento e encargos", "Operações com mercadorias e custo das vendas (NBC TG 16)", "Ativo intangível (NBC TG 04)", "Apuração e destinação do resultado: dividendos, JCP e reservas", "Demonstrações: BP, DRE, DRA, DMPL, DFC e DVA"] },
        { id: "TRIB", nome: "Direito Tributário", bloco: "Específicos", topicos: ["Competência tributária", "Limitações ao poder de tributar: imunidades e princípios", "Tributo: conceito, espécies e classificação", "Tributos da União, dos Estados/DF e dos Municípios", "Legislação tributária: fontes, vigência, aplicação, interpretação e integração", "Obrigação tributária e fato gerador", "Sujeição ativa e passiva, solidariedade, capacidade e domicílio", "Responsabilidade tributária: sucessores, terceiros, infrações e substituição", "Crédito tributário e lançamento", "Suspensão, extinção e exclusão do crédito", "Pagamento indevido, repetição e compensação", "Garantias e privilégios do crédito", "Administração tributária: fiscalização, dívida ativa e certidões", "Sigilo fiscal", "Código de Defesa do Contribuinte (LC 225/2026)", "Processo Administrativo Fiscal (Decreto 70.235/1972)"] },
        { id: "TRIBJ", nome: "Direito Tributário Jurisprudencial", bloco: "Específicos", topicos: ["Súmulas e teses do STF e do STJ sobre os temas de Direito Tributário (apoio)"] },
        { id: "PREV", nome: "Direito Previdenciário", bloco: "Específicos", topicos: ["Seguridade social: origem, conceito, saúde, previdência e assistência, princípios", "Legislação previdenciária: fontes, aplicação, interpretação, direito intertemporal e jurisprudência", "Modelos: RGPS, RPPS, regimes especiais e previdência complementar", "RGPS: princípios, CNPS e Lei 8.212/1991", "Filiação, inscrição e carência", "Segurados obrigatórios e facultativo (incluindo MEI e segurado especial)", "Qualidade de segurado e período de graça", "Dependentes", "Excluídos do RGPS; empresa e empregador doméstico", "Financiamento: contribuições dos segurados, empresas, doméstico, produtor rural, clube de futebol e prognósticos", "Prescrição e decadência", "Salário de contribuição: parcelas, limites, proporcionalidade e reajuste", "Arrecadação, recolhimento e prazos", "Responsabilidade solidária: construção civil, cessão de mão de obra e grupo econômico", "Isenções e parcelamentos", "Ilícitos e crimes contra a seguridade social"] },
        { id: "LEGT", nome: "Legislação Tributária", bloco: "Específicos", topicos: ["IR das pessoas físicas: fato gerador, deduções, carnê-leão, tributação exclusiva e definitiva, ajuste anual", "IR das pessoas jurídicas: lucro real, presumido e arbitrado; despesas dedutíveis", "IRPJ: lucros no exterior, preços de transferência, MEP, reorganizações e fonte", "CSLL", "PIS/Pasep e COFINS: regimes cumulativo e não cumulativo", "IPI", "IOF", "ITR", "CIDE-Combustíveis", "Simples Nacional"] },
        { id: "REF", nome: "Reforma Tributária: CBS e Imposto Seletivo", bloco: "Específicos", topicos: ["CBS: incidência, imunidades, fato gerador e local da operação", "CBS: base de cálculo, alíquotas e sujeição passiva", "CBS: extinção dos débitos, ressarcimento e regimes de apuração", "CBS: não cumulatividade e bens de uso ou consumo pessoal", "Imposto Seletivo: fato gerador, sujeição passiva, base e apuração"] },
        { id: "ADU", nome: "Legislação Aduaneira", bloco: "Específicos", topicos: ["Jurisdição aduaneira: território, recintos e intervenientes", "Controle aduaneiro de veículos", "Despacho de importação e exportação; Portal Único", "Abandono, mercadorias idênticas, tráfego postal e importação não autorizada", "Regimes especiais: trânsito, admissão e exportação temporária", "Depósitos: entreposto, depósito especial, afiançado, franco, DAC e loja franca", "Aperfeiçoamento: drawback suspensão, Recof, aperfeiçoamento ativo e passivo; Repetro", "Áreas especiais: ZFM, áreas de livre comércio e ZPE", "Imposto de Importação e Imposto de Exportação", "IPI, Imposto Seletivo e CBS na importação; CIDE, AFRMM e taxas", "Regimes RTE, RTS e RTU; extravio e acréscimo; restituição", "Infrações e penalidades; denúncia espontânea", "Processos: salvaguardas, perdimento e sanções a intervenientes", "Facilitação do comércio (AFC/OMC e Quioto Revisada)", "Programas de conformidade: OEA e Remessa Conforme"] }
      ]
    },
    AF: {
      nome: "Auditor-Fiscal",
      vagas: 30,
      remuneracao: "R$ 24.113,71 iniciais com auxílio-alimentação, sem bônus",
      disciplinas: [
        { id: "PT", nome: "Língua Portuguesa", bloco: "Básicos", topicos: ["Interpretação e estrutura do texto", "Semântica", "Morfologia", "Sintaxe", "Ortografia e acentuação", "Crase", "Pontuação", "Reescrita de frases", "Variação linguística"] },
        { id: "EN", nome: "Língua Inglesa", bloco: "Básicos", topicos: ["Leitura e interpretação", "Vocabulário", "Gramática", "Informações explícitas e implícitas", "Inferências"] },
        { id: "EST", nome: "Estatística", bloco: "Básicos", topicos: ["Estatística descritiva", "Inferência e regressão", "Séries temporais (tendência, sazonalidade, previsão)"] },
        { id: "RLM", nome: "Raciocínio Lógico-Matemático", bloco: "Básicos", topicos: ["Lógica proposicional", "Conjuntos", "Matemática financeira", "Geometria", "Análise combinatória", "Probabilidade", "Estatística descritiva", "Inferência e regressão", "Séries temporais (tendência, sazonalidade, previsão)"] },
        { id: "CONST", nome: "Direito Constitucional", bloco: "Básicos", topicos: ["Teoria da Constituição", "Direitos e garantias fundamentais", "Organização do Estado", "Controle de constitucionalidade", "Sistema tributário na CF", "Orçamento na CF", "Ordem econômica e social"] },
        { id: "ADM", nome: "Direito Administrativo", bloco: "Básicos", topicos: ["Atos administrativos", "Organização administrativa", "Agentes públicos", "Processo administrativo", "Controle da Administração", "Responsabilidade civil do Estado", "Improbidade administrativa", "Licitações e contratos", "LGPD", "Lei de Acesso à Informação"] },
        { id: "ADMG", nome: "Administração Geral", bloco: "Básicos", topicos: [] },
        { id: "ADMP", nome: "Administração Pública", bloco: "Básicos", topicos: [] },
        { id: "DADOS", nome: "Fluência em Dados", bloco: "Básicos", topicos: ["Análise e visualização de dados", "Governança de dados", "SQL", "Python", "R", "Bancos de dados", "Big Data", "Computação em nuvem", "Inteligência artificial (IA generativa, LLMs, prompts)", "Segurança e proteção de dados", "Política de IA da Receita (Portaria RFB 647/2026)"] },
        { id: "CONTA", nome: "Contabilidade Geral e Avançada", bloco: "Específicos", topicos: ["Instrumentos financeiros", "Participações societárias", "Combinação de negócios", "Redução ao valor recuperável", "Arrendamentos", "Debêntures", "Políticas contábeis", "Análise das demonstrações"] },
        { id: "AUD", nome: "Auditoria", bloco: "Específicos", topicos: ["Normas brasileiras de auditoria", "Amostragem", "Testes e evidências", "Relatórios", "Identificação de fraudes", "Auditoria de ativos, passivos e PL", "Auditoria de resultados", "Auditoria de importação"] },
        { id: "TRIBJ", nome: "Direito Tributário Jurisprudencial", bloco: "Específicos", topicos: [] },
        { id: "REF", nome: "Reforma Tributária", bloco: "Específicos", topicos: [] },
        { id: "TRIB", nome: "Direito Tributário", bloco: "Específicos", topicos: ["Competência tributária", "Limitações constitucionais", "Obrigação tributária", "Crédito tributário", "Processo administrativo fiscal", "Ilícitos tributários", "Medida cautelar fiscal", "Tributação na falência", "Planejamento tributário"] },
        { id: "PREV", nome: "Direito Previdenciário", bloco: "Específicos", topicos: ["Seguridade social", "Regimes previdenciários", "RGPS", "Custeio", "Segurados e dependentes", "Arrecadação", "Ilícitos previdenciários"] },
        { id: "LEGT", nome: "Legislação Tributária", bloco: "Específicos", topicos: ["Tributação da renda", "Contribuições sociais", "IPI", "IOF", "ITR", "Cide-Combustíveis", "CBS (reforma tributária)", "Imposto Seletivo", "Simples Nacional"] },
        { id: "CI", nome: "Comércio Internacional", bloco: "Específicos", topicos: ["Teorias do comércio", "Balanço de pagamentos", "GATT e OMC", "OMA", "Mercosul", "Câmbio", "Seguros e logística", "Incoterms"] },
        { id: "ADU", nome: "Legislação Aduaneira", bloco: "Específicos", topicos: ["Controle de veículos e mercadorias", "Portal Único", "Auditorias posteriores", "Regimes aduaneiros", "Tributos aduaneiros", "Penalidades", "Decadência e prescrição", "Processos administrativos", "Programas de conformidade"] }
      ]
    }
  },

  /* Resumos: entram aqui conforme os PDFs do Estratégia forem processados.
     Formato: { id, disc, titulo, fonte, secoes: [{ h, html }] } */
  resumos: [],

  /* Questões: { id, disc, tema, s (enunciado), o (alternativas), a (índice da correta), exp (explicação), src } */
  questoes: [],
  flashcards: [],
  cronograma: [],
  datas: [
    ["2026-12-18", "Publicação do edital"],
    ["2026-12-21", "Abertura das inscrições (16h, site da FGV)"],
    ["2027-01-05", "Último dia para pedir isenção da taxa"],
    ["2027-02-04", "Fim das inscrições (16h)"],
    ["2027-02-05", "Último dia para pagar a taxa de inscrição"],
    ["2027-03-15", "Divulgação dos locais de prova"],
    ["2027-03-21", "Prova objetiva e discursiva"],
    ["2027-03-23", "Gabarito preliminar"],
    ["2027-04-30", "Gabarito definitivo e resultado preliminar da objetiva"],
    ["2027-06-14", "Resultado preliminar da discursiva"]
  ]
};
