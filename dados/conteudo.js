/* Conteúdo da plataforma. Este arquivo é .js (e não .json) para o app abrir direto do computador, sem servidor.
   Fonte da estrutura: conteúdos programáticos PROVISÓRIOS divulgados pela Receita Federal em 27/11/2026.
   O edital oficial ainda não saiu (previsto para dez/2026). Quando sair, este arquivo é atualizado. */
window.CONTEUDO = {
  versao: "2026-11-27",
  concurso: {
    nome: "Receita Federal do Brasil",
    banca: "FGV",
    status: "Banca contratada em 23/11/2026. Edital previsto para dezembro de 2026. Conteúdo abaixo é provisório e pode mudar no edital.",
    provaPrevista: null,
    etapas: ["Provas objetivas e discursivas", "Pesquisa de vida pregressa", "Curso de formação (eliminatório)"],
    criterio2022: "No concurso de 2022 (FGV), era preciso fazer pelo menos 50% em Conhecimentos Básicos, 50% em Específicos e não zerar nenhuma disciplina. Confirmar no edital novo."
  },
  cargos: {
    AT: {
      nome: "Analista-Tributário",
      vagas: 116,
      remuneracao: "R$ 13.910,99 iniciais com auxílio-alimentação, sem bônus",
      disciplinas: [
        { id: "PT", nome: "Língua Portuguesa", bloco: "Básicos", topicos: ["Interpretação e estrutura do texto", "Semântica", "Morfologia", "Sintaxe", "Ortografia e acentuação", "Crase", "Pontuação", "Reescrita de frases", "Variação linguística"] },
        { id: "EN", nome: "Língua Inglesa", bloco: "Básicos", topicos: ["Leitura e interpretação", "Vocabulário", "Gramática", "Informações explícitas e implícitas", "Inferências"] },
        { id: "RLM", nome: "Raciocínio Lógico-Matemático", bloco: "Básicos", topicos: ["Lógica proposicional", "Conjuntos", "Matemática financeira", "Geometria", "Análise combinatória", "Probabilidade"] },
        { id: "EST", nome: "Estatística", bloco: "Básicos", topicos: ["Estatística descritiva", "Probabilidade", "Inferência estatística", "Regressão"] },
        { id: "CONST", nome: "Direito Constitucional", bloco: "Básicos", topicos: ["Teoria da Constituição", "Direitos e garantias fundamentais", "Organização do Estado", "Controle de constitucionalidade", "Sistema tributário na CF", "Orçamento na CF", "Ordem econômica e social"] },
        { id: "ADM", nome: "Direito Administrativo", bloco: "Básicos", topicos: ["Atos administrativos", "Organização administrativa", "Agentes públicos", "Processo administrativo", "Controle da Administração", "Responsabilidade civil do Estado", "Improbidade administrativa", "Licitações e contratos", "LGPD", "Lei de Acesso à Informação"] },
        { id: "ADMG", nome: "Administração Geral", bloco: "Básicos", topicos: [] },
        { id: "ADMP", nome: "Administração Pública", bloco: "Básicos", topicos: [] },
        { id: "ADMF", nome: "Administração Financeira", bloco: "Básicos", topicos: [] },
        { id: "ADMM", nome: "Administração de Compras e Materiais", bloco: "Básicos", topicos: [] },
        { id: "DADOS", nome: "Fluência em Dados", bloco: "Básicos", topicos: ["Análise e visualização de dados", "Governança de dados", "SQL", "Python", "R", "Bancos de dados", "Big Data", "Computação em nuvem", "Inteligência artificial (IA generativa, LLMs, prompts)", "Segurança e proteção de dados", "Política de IA da Receita (Portaria RFB 647/2026)"] },
        { id: "CONT", nome: "Contabilidade Geral", bloco: "Específicos", topicos: ["Patrimônio", "Escrituração", "SPED Contábil", "Provisões", "Depreciação", "Folha de pagamento", "Ativos intangíveis", "Demonstrações contábeis"] },
        { id: "ANDC", nome: "Análise das Demonstrações Contábeis", bloco: "Específicos", topicos: [] },
        { id: "TRIB", nome: "Direito Tributário", bloco: "Específicos", topicos: ["Competência tributária", "Limitações ao poder de tributar", "Obrigação tributária", "Crédito tributário", "Processo administrativo fiscal"] },
        { id: "TRIBJ", nome: "Direito Tributário Jurisprudencial", bloco: "Específicos", topicos: [] },
        { id: "PREV", nome: "Direito Previdenciário", bloco: "Específicos", topicos: ["Seguridade social", "RGPS", "Custeio da seguridade"] },
        { id: "REF", nome: "Reforma Tributária", bloco: "Específicos", topicos: [] },
        { id: "LEGT", nome: "Legislação Tributária", bloco: "Específicos", topicos: ["Imposto de Renda", "CSLL", "PIS/Pasep e Cofins", "IPI", "IOF", "ITR", "Cide-Combustíveis", "CBS (reforma tributária)", "Imposto Seletivo", "Simples Nacional"] },
        { id: "ADU", nome: "Legislação Aduaneira", bloco: "Específicos", topicos: ["Controle aduaneiro", "Importação", "Exportação", "Regimes aduaneiros especiais", "Tributos sobre comércio exterior", "Infrações e penalidades", "Processos administrativos aduaneiros", "Facilitação do comércio", "OEA e Remessa Conforme"] }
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
  cronograma: []
};
