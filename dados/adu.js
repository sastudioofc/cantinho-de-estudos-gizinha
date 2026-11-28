/* Legislação Aduaneira · Aulas 00 a 08 e extra (texto próprio). */
(function (C) {
  const R = (n, titulo, secoes) => C.resumos.push({ id: "ADU-A" + n, disc: "ADU", titulo: "Aula " + n + " · " + titulo, fonte: "Estratégia · Legislação Aduaneira · Aula " + n, secoes });
  R("00", "Jurisdição e administração aduaneira", [
    { h: "1. Território aduaneiro", html: `
<p>O território aduaneiro é <b>todo o território nacional</b> (Regulamento Aduaneiro, Decreto 6.759/2009).</p>
<table class="rt"><tr><th>Zona primária</th><th>Zona secundária</th></tr>
<tr><td>Área demarcada pela autoridade aduaneira em portos, aeroportos e pontos de fronteira alfandegados</td><td>O restante do território, incluídas águas territoriais e espaço aéreo</td></tr></table>
<ul><li><b>Recintos alfandegados</b>: locais sob controle aduaneiro para movimentar, armazenar e despachar mercadorias (na zona primária ou secundária, como portos secos).</li>
<li>Zona de vigilância aduaneira: faixa de fronteira e áreas onde a fiscalização é reforçada.</li>
<li>A <b>Receita Federal</b> exerce a administração aduaneira, com <b>precedência</b> sobre os demais órgãos na zona primária e nos recintos (CF, art. 37, XVIII e art. 237).</li></ul>` },
    { h: "2. Controle de veículos", html: `<p>Todo veículo procedente do exterior ou a ele destinado fica sob controle aduaneiro. O transportador presta informações sobre carga e veículo antes da chegada, em sistema próprio. Mercadoria não manifestada ou com divergência gera penalidades.</p>` }
  ]);
  R("01", "Tributação do comércio exterior e imposto de importação", [
    { h: "1. Conceitos", html: `
<p>Mercadoria <b>nacional</b> (produzida no país), <b>estrangeira</b>, <b>nacionalizada</b> (estrangeira importada a título definitivo) e <b>desnacionalizada</b> (nacional ou nacionalizada exportada definitivamente).</p>` },
    { h: "2. Imposto de importação", html: `
<ul><li>FG: <b>entrada</b> da mercadoria estrangeira no território aduaneiro. Para cálculo, considera-se ocorrido na data do <b>registro da declaração de importação</b> (regra geral).</li>
<li>Considera-se estrangeira, para incidência, a mercadoria nacional ou nacionalizada exportada que retorna, salvo exceções (consignação não vendida, defeito técnico, guerra etc.).</li>
<li>Base: <b>valor aduaneiro</b> (Acordo de Valoração Aduaneira do GATT) ou unidade de medida. Contribuinte: importador, destinatário de remessa postal, adquirente de mercadoria apreendida ou abandonada.</li>
<li>Responsáveis: transportador (mercadoria sob sua responsabilidade), depositário. Solidários: adquirente na importação por conta e ordem, encomendante.</li></ul>
<div class="call hot"><span class="ic">Regime de Tributação Simplificada (2026)</span><span>Remessas até US$ 3.000. Desde 12/05/2026 (MP 1.357/2026): até <b>US$ 50</b>, alíquota <b>zero</b>; acima de US$ 50, alíquota de <b>60%</b> com dedução fixa de US$ 30.</span></div>` }
  ]);
  R("02", "IE, IPI, PIS/COFINS-Importação, CIDE e Siscomex", [
    { h: "1. Demais tributos", html: `
<ul><li><b>IE</b>: FG é a saída do território; considera-se ocorrido no <b>registro de exportação</b>. Base: preço normal (FOB). Alíquota de 30%, que o Executivo pode reduzir ou aumentar até 150%.</li>
<li><b>IPI vinculado</b>: no desembaraço; base = valor aduaneiro + II.</li>
<li><b>PIS/COFINS-Importação</b>: base = valor aduaneiro. Incide na entrada de bens e no pagamento de serviços ao exterior.</li>
<li><b>Taxa Siscomex</b>: pela utilização do sistema, por declaração e por adição.</li>
<li>Incentivos à exportação: imunidades (IPI, ICMS, IBS/CBS), regimes como drawback e Recof, Reintegra.</li></ul>` }
  ]);
  R("03", "Despacho aduaneiro e revisão", [
    { h: "1. Despacho de importação", html: `
<ul><li>Procedimento de verificação dos dados declarados. Começa com o <b>registro da Declaração de Importação</b> (ou Duimp) e termina com o <b>desembaraço</b>.</li>
<li>Canais de conferência: <b>verde</b> (desembaraço automático), <b>amarelo</b> (exame documental), <b>vermelho</b> (documental + físico), <b>cinza</b> (documental, físico e procedimento especial contra fraude, especialmente de valor).</li>
<li>Exportação: Declaração Única de Exportação (DU-E), com averbação após o embarque.</li></ul>
<div class="call tip"><span class="ic">Revisão aduaneira</span><span>Reexame após o desembaraço para apurar regularidade do pagamento e dos benefícios. Prazo de <b>5 anos</b> do registro da declaração (decadência).</span></div>` }
  ]);
  R("04", "Regimes especiais: trânsito, admissão temporária e drawback", [
    { h: "1. Visão geral", html: `
<table class="rt"><tr><th>Regime</th><th>Ideia</th></tr>
<tr><td><b>Trânsito aduaneiro</b></td><td>Transporte de mercadoria sob controle aduaneiro entre pontos do território, com suspensão dos tributos</td></tr>
<tr><td><b>Admissão temporária</b></td><td>Entrada por prazo fixado, com retorno. Suspensão total (eventos, feiras, competições) ou <b>parcial</b> na utilização econômica: paga <b>1% ao mês</b> do imposto devido</td></tr>
<tr><td><b>Drawback</b></td><td>Insumos para industrializar produto exportado. Modalidades: <b>suspensão</b> e <b>isenção</b> (concedidas pela SECEX) e <b>restituição</b> (pela Receita Federal)</td></tr></table>` }
  ]);
  R("05", "Entreposto, Recof, loja franca, depósitos e Zona Franca", [
    { h: "1. Regimes", html: `
<ul><li><b>Entreposto aduaneiro</b>: armazenagem em recinto alfandegado com suspensão, na importação e na exportação.</li>
<li><b>Recof</b>: importação ou compra interna de insumos com suspensão para industrializar produtos a exportar ou vender no mercado interno, em entreposto industrial informatizado.</li>
<li><b>Exportação temporária</b>: saída com retorno no mesmo estado ou após conserto.</li>
<li><b>Loja franca</b>: venda a viajantes com isenção, em portos, aeroportos e cidades gêmeas de fronteira.</li>
<li><b>Depósito especial</b> (peças de reposição), <b>afiançado</b> (provisões de companhias de transporte internacional), <b>franco</b> (acordos internacionais).</li>
<li><b>Repetro</b> (petróleo e gás), <b>Recom</b> (montagem de veículos).</li>
<li><b>Zona Franca de Manaus</b>: área de livre comércio com incentivos até 2073.</li></ul>` }
  ]);
  R("06", "Infrações, perdimento e multas", [
    { h: "1. Penalidades", html: `
<ul><li>Responsabilidade por infração independe da intenção. Penalidades: <b>perdimento</b> de veículo ou mercadoria, multas e sanções administrativas.</li>
<li>Perdimento de mercadoria: clandestina, sem declaração, com documento falso, ocultação do real adquirente (interposição fraudulenta), abandono etc. Se a mercadoria não for localizada ou tiver sido consumida, converte-se em <b>multa igual ao valor aduaneiro</b>.</li>
<li>Abandonada: pode o importador pedir a conversão do perdimento em multa igual ao valor aduaneiro, antes da destinação.</li>
<li>Multas na importação: falta de licença, classificação errada (1% do valor aduaneiro), cessão de nome (10% do valor da operação), entre outras.</li></ul>` }
  ]);
  R("07", "Processos administrativos aduaneiros", [
    { h: "1. Ritos", html: `
<ul><li><b>Perdimento</b>: auto de infração, intimação para impugnar em <b>20 dias</b>, julgamento em instância única pelo Delegado.</li>
<li><b>Sanções a intervenientes</b> (advertência, suspensão, cancelamento): rito próprio.</li>
<li>Demais exigências tributárias seguem o Decreto 70.235/72 (PAF).</li>
<li><b>Consulta</b> sobre classificação fiscal de mercadorias.</li>
<li>Defesa comercial: <b>salvaguardas</b>, <b>antidumping</b> e <b>direitos compensatórios</b>, apurados pela SECEX; não são tributos.</li></ul>` }
  ]);
  R("08", "Bagagem, abandono, avaria e destinação", [
    { h: "1. Bagagem", html: `
<p>Isenção para bens de uso pessoal e para outros bens até <b>US$ 1.000</b> (via aérea ou marítima) ou <b>US$ 500</b> (terrestre, fluvial ou lacustre), observados limites quantitativos. Acima disso, Regime de Tributação Especial: só II a <b>50%</b> sobre o excedente, com isenção de IPI, PIS e COFINS.</p>` },
    { h: "2. Abandono, avaria e destinação", html: `
<ul><li><b>Abandono</b>: despacho não iniciado em <b>90 dias</b> da descarga (ou do aviso de remessa postal); em <b>45 dias</b> após fim do regime especial, em entreposto ou em depósito de recinto alfandegado em certos casos.</li>
<li><b>Avaria e extravio</b>: apurados em vistoria; responsável paga os tributos sobre o extravio (transportador ou depositário).</li>
<li><b>Destinação</b> de mercadorias apreendidas: leilão, incorporação a órgãos públicos, doação, destruição.</li>
<li>Representação fiscal para fins penais quando houver indício de crime (contrabando, descaminho).</li></ul>` }
  ]);
  R("09", "Extra · Valoração aduaneira", [
    { h: "1. Métodos do Acordo de Valoração (AVA/GATT)", html: `
<p>Aplicação <b>sequencial</b>: 1) valor de <b>transação</b> (preço efetivamente pago ou a pagar, com ajustes); 2) mercadorias <b>idênticas</b>; 3) <b>similares</b>; 4) <b>dedutivo</b>; 5) <b>computado</b>; 6) razoabilidade (último recurso). O importador pode pedir a inversão da ordem entre o 4º e o 5º.</p>
<p>No Brasil, o valor aduaneiro inclui frete e seguro até o porto ou aeroporto de descarga (base <b>CIF</b>) e os gastos de carga e manuseio até lá.</p>` }
  ]);
  const Q = [
    ["O território aduaneiro compreende:", ["somente a zona primária.", "todo o território nacional.", "apenas portos e aeroportos.", "a faixa de fronteira.", "os recintos alfandegados."], 1, "Divide-se em zona primária e zona secundária.", "Território aduaneiro", "00"],
    ["Na zona primária e nos recintos alfandegados, a autoridade aduaneira:", ["subordina-se à Polícia Federal.", "tem precedência sobre os demais órgãos que ali atuam.", "atua apenas por convênio.", "não tem competência.", "depende do Município."], 1, "Precedência da Receita Federal.", "Território aduaneiro", "00"],
    ["Para efeito de cálculo do imposto de importação, considera-se ocorrido o fato gerador, em regra:", ["na data do embarque no exterior.", "na data do registro da declaração de importação.", "na data do desembaraço.", "na data do pagamento ao exportador.", "na data da chegada do navio."], 1, "Regulamento Aduaneiro, art. 73, I.", "Imposto de importação", "01"],
    ["Pelas regras vigentes desde maio de 2026, no Regime de Tributação Simplificada, uma remessa de US$ 40:", ["paga 60% de II.", "tem alíquota zero de II.", "paga 20% de II.", "é proibida.", "paga 50% de II."], 1, "Até US$ 50, alíquota zero (MP 1.357/2026).", "Imposto de importação", "01"],
    ["A base de cálculo do PIS/COFINS-Importação na entrada de bens é:", ["o valor aduaneiro.", "o preço de revenda.", "o valor aduaneiro mais ICMS.", "o valor FOB sem frete.", "o lucro estimado."], 0, "Após o STF (RE 559.937), a base é o valor aduaneiro.", "Demais tributos", "02"],
    ["No canal vermelho de conferência aduaneira, ocorre:", ["desembaraço automático.", "exame documental e verificação física da mercadoria.", "apenas exame documental.", "procedimento especial contra fraude de valor.", "dispensa de conferência."], 1, "Cinza acrescenta o procedimento especial.", "Despacho", "03"],
    ["O drawback na modalidade restituição é concedido:", ["pela SECEX.", "pela Receita Federal.", "pelo Banco Central.", "pelo Ministério das Relações Exteriores.", "pelos Estados."], 1, "Suspensão e isenção: SECEX.", "Regimes", "04"],
    ["Na admissão temporária para utilização econômica, os tributos são pagos:", ["integralmente.", "proporcionalmente, à razão de 1% ao mês de permanência.", "à razão de 10% ao mês.", "apenas na saída.", "não são pagos."], 1, "Suspensão parcial.", "Regimes", "04"],
    ["O regime que permite a venda de mercadorias com isenção a viajantes em portos e aeroportos é:", ["o entreposto aduaneiro.", "a loja franca.", "o depósito afiançado.", "o trânsito aduaneiro.", "o Recof."], 1, "Loja franca (free shop).", "Regimes", "05"],
    ["Mercadoria sujeita a perdimento que não foi localizada:", ["fica sem penalidade.", "tem o perdimento convertido em multa igual ao seu valor aduaneiro.", "gera multa de 10%.", "gera prisão do importador.", "é cobrada em dobro de II."], 1, "Conversão em multa equivalente ao valor aduaneiro.", "Penalidades", "06"],
    ["No processo de aplicação da pena de perdimento, o autuado pode impugnar em:", ["10 dias.", "20 dias.", "30 dias.", "60 dias.", "5 dias."], 1, "Julgamento em instância única.", "Ritos", "07"],
    ["A cota de isenção de bagagem para viajante que chega por via aérea é de:", ["US$ 300.", "US$ 500.", "US$ 1.000.", "US$ 3.000.", "US$ 2.000."], 2, "Terrestre, fluvial ou lacustre: US$ 500.", "Bagagem", "08"],
    ["Considera-se abandonada a mercadoria em recinto alfandegado cujo despacho não seja iniciado em:", ["30 dias da descarga.", "90 dias da descarga.", "180 dias da descarga.", "1 ano.", "15 dias."], 1, "Regulamento Aduaneiro, art. 642, I.", "Abandono, avaria e destinação", "08"],
    ["O primeiro método de valoração aduaneira, segundo o Acordo do GATT, é:", ["o de mercadorias idênticas.", "o valor de transação.", "o dedutivo.", "o computado.", "o da razoabilidade."], 1, "Métodos aplicados em sequência.", "Valoração", "09"]
  ];
  Q.forEach((q, i) => C.questoes.push({ id: "ADU" + q[5] + "-" + String(i + 1).padStart(2, "0"), disc: "ADU", tema: q[4], s: q[0], o: q[1], a: q[2], exp: q[3], src: "Inédita · Aula " + q[5] }));
  [
    ["Território aduaneiro", "Todo o território nacional: zona primária e secundária"],
    ["FG do II (cálculo)", "Registro da declaração de importação"],
    ["RTS 2026", "Até US$ 50: zero; acima: 60% com dedução de US$ 30; teto US$ 3.000"],
    ["IE", "Registro de exportação; alíquota 30%, até 150% pelo Executivo"],
    ["Canais", "Verde, amarelo (documental), vermelho (+físico), cinza (+fraude de valor)"],
    ["Drawback", "Suspensão e isenção: SECEX. Restituição: Receita"],
    ["Admissão temporária econômica", "Paga 1% ao mês do tributo"],
    ["Bagagem", "US$ 1.000 aéreo/marítimo; US$ 500 terrestre; excedente 50% de II"],
    ["Abandono", "90 dias da descarga sem iniciar despacho"],
    ["Valoração", "Transação > idênticas > similares > dedutivo > computado > razoabilidade"]
  ].forEach((f, i) => C.flashcards.push({ id: "FADU-" + (i + 1), disc: "ADU", f: f[0], b: f[1] }));
})(window.CONTEUDO);
