/* Legislação Aduaneira · aprofundamento (texto próprio, com base no Regulamento Aduaneiro e leis citadas). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
MAIS("ADU-A00", [
  ["Recintos, zona de vigilância e precedência", `<ul><li><b>Recintos alfandegados</b> são locais autorizados a movimentar, armazenar e despachar mercadorias sob controle aduaneiro. Podem ficar na zona primária (portos, aeroportos) ou na secundária (portos secos, CLIA).</li>
<li><b>Zona de vigilância aduaneira</b>: faixa que pode abranger parte da zona secundária, como a faixa de fronteira, onde a fiscalização ganha poderes extras de controle de veículos e pessoas.</li>
<li>A autoridade aduaneira tem <b>precedência</b> sobre os demais órgãos que atuam em portos, aeroportos e fronteiras, no que for de sua competência (CF, art. 37, XVIII). Na prática, a fiscalização aduaneira pode ser exercida a qualquer hora, e os demais órgãos devem prestar auxílio.</li>
<li>A jurisdição dos serviços aduaneiros vai a todo o território aduaneiro, inclusive às áreas de controle integrado com países vizinhos.</li></ul>`],
  ["Controle de veículos, cargas e pessoas", `<ul><li>O transportador deve informar à RFB os dados do veículo e da carga (manifesto) antes da chegada, em sistema eletrônico. A informação fora do prazo ou incorreta gera multa.</li>
<li>Descarga só com autorização. Mercadoria descarregada fica sob guarda do depositário em recinto alfandegado até o despacho.</li>
<li>Volumes sem manifesto ou em excesso são tratados como mercadoria não declarada. Falta de volume gera responsabilidade do transportador pelos tributos (extravio).</li></ul>
${T("Cai muito", "hot", "Zona primária = áreas demarcadas em portos, aeroportos e pontos de fronteira alfandegados. Todo o resto é zona secundária, incluindo águas territoriais e espaço aéreo.")}
${T("Pegadinha", "trap", "Porto seco fica na zona <b>secundária</b>, mesmo sendo recinto alfandegado. Não confunda \"alfandegado\" com \"zona primária\".")}`]
]);
MAIS("ADU-A01", [
  ["Imposto de Importação passo a passo", `<table class="rt"><tr><th>Elemento</th><th>Regra</th></tr>
<tr><td>Fato gerador</td><td>entrada de mercadoria estrangeira no território aduaneiro. Para cálculo, data do registro da declaração de importação.</td></tr>
<tr><td>Base de cálculo</td><td>alíquota ad valorem: <b>valor aduaneiro</b> (regras do Acordo de Valoração do GATT), incluindo frete, seguro e gastos de carga e descarga até o porto ou aeroporto de destino. Alíquota específica: quantidade de mercadoria.</td></tr>
<tr><td>Alíquota</td><td>a da Tarifa Externa Comum (TEC/Mercosul), alterável pelo Executivo (Gecex/Camex) nos limites da lei, sem anterioridade.</td></tr>
<tr><td>Contribuinte</td><td>o importador; o destinatário de remessa postal internacional; o adquirente de mercadoria entrepostada.</td></tr>
<tr><td>Responsável</td><td>o transportador e o depositário, quando derem causa a extravio, por exemplo.</td></tr>
<tr><td>Solidários</td><td>o adquirente na importação por conta e ordem e o encomendante na importação por encomenda, entre outros.</td></tr></table>`],
  ["Remessas internacionais e isenções", `<ul><li><b>Regime de Tributação Simplificada</b> (remessas postais e expressas): desde a Lei 14.902/2024, II de 20% para remessas de até US$ 50 e de 60% acima disso, com dedução fixa. O ICMS estadual é cobrado à parte.</li>
<li>O programa <b>Remessa Conforme</b> dá tratamento mais rápido a empresas de comércio eletrônico que se credenciam e informam os dados antecipadamente.</li>
<li>Isenções e reduções do II são concedidas em lei (por exemplo, a Lei 8.032/1990) e ficam vinculadas à destinação do bem. Transferir o bem antes do prazo exige pagar os tributos.</li></ul>
${T("Pegadinha", "trap", "A mercadoria nacional exportada que <b>retorna</b> é considerada estrangeira para fins de II, salvo exceções: retorno por defeito técnico, por modificação na legislação do país importador, por motivos alheios à vontade do exportador, entre outras.")}`]
]);
MAIS("ADU-A02", [
  ["Os tributos na importação, lado a lado", `<table class="rt"><tr><th>Tributo</th><th>Fato gerador</th><th>Base de cálculo</th></tr>
<tr><td>II</td><td>entrada (registro da DI)</td><td>valor aduaneiro</td></tr>
<tr><td>IPI vinculado</td><td>desembaraço aduaneiro</td><td>valor aduaneiro + II</td></tr>
<tr><td>PIS/Cofins-Importação</td><td>entrada de bens (registro da DI) ou pagamento de serviços ao exterior</td><td>valor aduaneiro (bens)</td></tr>
<tr><td>ICMS-Importação</td><td>desembaraço</td><td>valor aduaneiro + II + IPI + PIS/Cofins + despesas aduaneiras + o próprio ICMS (por dentro)</td></tr>
<tr><td>AFRMM</td><td>início da descarga no porto</td><td>frete aquaviário</td></tr></table>
<p>O <b>IE</b> tem como fato gerador a saída da mercadoria, considerando-se ocorrido no registro da exportação no Siscomex. A base é o preço normal (FOB) que a mercadoria alcançaria em venda em condições de livre concorrência no mercado internacional.</p>`],
  ["Siscomex e Portal Único", `<ul><li>O Siscomex integra os órgãos de comércio exterior. O <b>Portal Único</b> substitui gradualmente a DI pela <b>Duimp</b> (Declaração Única de Importação) e a exportação passou a usar a <b>DU-E</b>.</li>
<li>O <b>Catálogo de Produtos</b> registra a descrição padronizada das mercadorias, e o <b>LPCO</b> reúne licenças, permissões, certificados e outros documentos de órgãos anuentes.</li>
<li>A habilitação no <b>Radar</b> autoriza a pessoa a operar no comércio exterior, nas modalidades expressa, limitada ou ilimitada, conforme a capacidade financeira.</li></ul>
${T("Cai muito", "hot", "Na reforma tributária, o IS e a CBS/IBS também incidirão na importação, e a CBS substituirá o PIS/Cofins-Importação. Fique de olho na integração com a matéria de Reforma.")}`]
]);
MAIS("ADU-A03", [
  ["Etapas do despacho de importação", `<ol><li><b>Registro</b> da declaração (DI ou Duimp) no Siscomex, com pagamento dos tributos por débito automático.</li><li><b>Parametrização</b>: seleção do canal de conferência por gerenciamento de risco.</li><li><b>Conferência aduaneira</b>: verificação de dados, documentos, classificação fiscal, valor e origem, e exame físico quando for o caso.</li><li><b>Desembaraço</b>: ato final que registra a conclusão da conferência e libera a mercadoria.</li><li><b>Entrega</b> da mercadoria ao importador.</li></ol>
<p>Se houver exigência fiscal (diferença de tributos ou multa), o desembaraço pode ser feito mediante garantia, salvo em casos de indício de fraude.</p>`],
  ["Revisão aduaneira e despacho de exportação", `<ul><li><b>Revisão aduaneira</b>: apuração posterior da regularidade do despacho, com possibilidade de lançamento. Pode ocorrer enquanto não decair o direito de constituir o crédito (5 anos contados do registro da declaração).</li>
<li><b>Exportação</b>: começa com a DU-E e termina com o desembaraço e a averbação do embarque.</li>
<li>Despachos especiais: antecipado (antes da chegada), sobre águas (granéis) e com entrega fracionada.</li></ul>
${T("Pegadinha", "trap", "O canal verde dispensa a conferência no momento do despacho, mas a mercadoria pode ser revista depois. Desembaraço não é homologação definitiva.")}`]
]);
MAIS("ADU-A04", [
  ["Trânsito aduaneiro", `<ul><li>Transporte de mercadoria sob controle aduaneiro de um ponto a outro do território, com suspensão dos tributos.</li><li>Modalidades: da entrada até o local de despacho, do local de despacho até a saída, entre recintos, e passagem por território nacional de mercadoria destinada a outro país.</li><li>O beneficiário assina termo de responsabilidade. Se a mercadoria não chegar, os tributos e multas são exigidos.</li></ul>`],
  ["Admissão temporária", `<ul><li><b>Suspensão total</b>: bens que voltam ao exterior sem uso econômico, como feiras, eventos esportivos, científicos e culturais, amostras e bens de turistas.</li><li><b>Utilização econômica</b> (prestação de serviços ou produção): pagamento proporcional ao tempo de permanência, de 1% ao mês sobre o tributo que seria devido.</li><li><b>Aperfeiçoamento ativo</b>: entrada para conserto, reparo ou beneficiamento e depois retorno.</li><li>Encerramento: reexportação, entrega à Fazenda, destruição, transferência para outro regime ou despacho para consumo.</li></ul>`],
  ["Drawback", `<table class="rt"><tr><th>Modalidade</th><th>Como funciona</th></tr>
<tr><td>Suspensão</td><td>insumos importados (ou comprados no mercado interno, no drawback integrado) com tributos suspensos para produzir bens a exportar. Concedido pela Secex.</td></tr>
<tr><td>Isenção</td><td>reposição de insumos já usados em produto exportado, com isenção.</td></tr>
<tr><td>Restituição</td><td>devolução dos tributos pagos na importação de insumos usados em produto exportado. Pouco usada.</td></tr></table>
${T("Cai muito", "hot", "No drawback suspensão, se o produto não for exportado no prazo, o beneficiário recolhe os tributos suspensos com juros e multa, ou reexporta, destrói ou nacionaliza os insumos.")}`]
]);
MAIS("ADU-A05", [
  ["Regimes, um por um", `<ul><li><b>Entreposto aduaneiro na importação</b>: armazena mercadoria estrangeira em recinto alfandegado com suspensão. Permite vender, expor em feiras e fazer pequenas operações (etiquetagem, acondicionamento).</li>
<li><b>Entreposto na exportação</b>: comum (armazenagem) ou extraordinário (com direito aos benefícios fiscais da exportação desde a entrada).</li>
<li><b>Recof</b> e <b>Recof-Sped</b>: empresas industriais habilitadas importam insumos com suspensão para industrializar. Exigem controle informatizado e exportação mínima.</li>
<li><b>Exportação temporária</b>: saída de bens com retorno no mesmo estado, como mostruários e feiras. Na exportação temporária para aperfeiçoamento passivo, paga-se tributo só sobre o valor agregado no exterior.</li>
<li><b>Loja franca</b> (duty free): vende mercadoria nacional ou estrangeira com isenção a viajantes. Na chegada, limite de US$ 1.000 por viajante.</li>
<li><b>Depósito afiançado</b>: materiais de manutenção de empresas de transporte internacional.</li>
<li><b>Depósito alfandegado certificado</b>: mercadoria nacional considerada exportada, aguardando embarque.</li></ul>`],
  ["Zona Franca de Manaus e áreas de livre comércio", `<ul><li>Criada pelo Decreto-Lei 288/1967. A EC 83/2014 prorrogou os benefícios até 2073.</li><li>A entrada de mercadoria estrangeira na ZFM, para consumo ou industrialização ali, tem isenção ou suspensão de II e IPI. Na saída para o restante do país, paga-se II proporcional à parcela importada.</li><li>A venda de produto nacional para a ZFM equivale a exportação para fins fiscais.</li><li>Áreas de livre comércio (ALC) seguem lógica parecida, com regras próprias.</li></ul>
${T("Pegadinha", "trap", "A reforma tributária manteve tratamento diferenciado para a ZFM, com crédito presumido de IBS/CBS e a manutenção do IPI para proteger a competitividade da região. Cuidado com afirmações de que a ZFM perdeu os benefícios.")}`]
]);
MAIS("ADU-A06", [
  ["Perdimento: hipóteses que mais caem", `<p>O Decreto-Lei 1.455/1976 (art. 23) considera <b>dano ao erário</b>, punido com perdimento da mercadoria:</p>
<ul><li>mercadoria importada clandestinamente ou sem declaração;</li><li>mercadoria com documento falso ou adulterado;</li><li><b>ocultação do sujeito passivo</b>, do real vendedor, comprador ou responsável, mediante fraude ou simulação, inclusive a interposição fraudulenta de terceiros;</li><li>mercadoria em abandono;</li><li>mercadoria estrangeira encontrada em zona secundária sem prova de importação regular.</li></ul>
<p>Se a mercadoria não for localizada ou tiver sido consumida, o perdimento é convertido em <b>multa equivalente ao valor aduaneiro</b>.</p>`],
  ["Multas e sanções administrativas", `<ul><li>Multa de 10% do valor da operação para quem <b>ceder o nome</b> para acobertar o real interveniente (não inferior a R$ 5 mil).</li><li>Multa de 1% do valor aduaneiro por classificação incorreta na NCM.</li><li>Multa de 30% por importar sem licença de importação quando exigida.</li><li>Multas por atraso na prestação de informações pelo transportador e pelo agente de carga.</li><li>Sanções a intervenientes (despachantes, transportadores, depositários): advertência, suspensão e cancelamento do credenciamento.</li></ul>
${T("Cai muito", "hot", "A responsabilidade por infração aduaneira independe da intenção do agente e da efetividade do dano (como no CTN, art. 136). Mas o perdimento exige a conduta tipificada.")}`]
]);
MAIS("ADU-A07", [
  ["Ritos e prazos", `<table class="rt"><tr><th>Processo</th><th>Rito</th></tr>
<tr><td>Perdimento</td><td>auto de infração e termo de apreensão; impugnação em 20 dias; julgamento em instância única (Decreto-Lei 1.455/1976). A Lei 14.651/2023 passou a prever julgamento em primeira instância e recurso.</td></tr>
<tr><td>Exigência de tributos e multas</td><td>Decreto 70.235/1972 (PAF): impugnação em 30 dias, DRJ, recurso ao Carf</td></tr>
<tr><td>Sanções a intervenientes</td><td>rito próprio com intimação e prazo para defesa</td></tr>
<tr><td>Consulta sobre classificação fiscal</td><td>solução de consulta pela Cosit, com efeito vinculante para a RFB</td></tr></table>`],
  ["Como a FGV cobra", T("Dica", "tip", "Leia o enunciado procurando a penalidade: se for perdimento, o rito é o especial. Se for cobrança de tributo ou multa pecuniária, vale o PAF.") +
   T("Pegadinha", "trap", "Mercadoria apreendida pode ser liberada mediante garantia em algumas situações, mas não quando há indícios de falsificação, contrafação ou risco à saúde e à segurança.")]
]);
MAIS("ADU-A08", [
  ["Bagagem em detalhe", `<ul><li><b>Bagagem</b> são bens novos ou usados que o viajante, em compatibilidade com as circunstâncias da viagem, puder destinar a uso ou consumo pessoal, ou para presentear, sem finalidade comercial.</li><li>Livros, folhetos, periódicos e bens de uso pessoal (roupas, um celular, um relógio) entram fora da cota.</li><li>Cota de isenção: US$ 1.000 por via aérea ou marítima e US$ 500 por via terrestre, fluvial ou lacustre, com limites de quantidade.</li><li>Excesso: Regime de Tributação Especial com II de 50% sobre o que passar da cota.</li><li>Declaração de Bens de Viajante (e-DBV) obrigatória quando exceder a cota ou trouxer valores acima de R$ 10 mil em espécie.</li></ul>`],
  ["Destinação de mercadorias", `<p>Mercadorias abandonadas ou apreendidas com perdimento podem ser: <b>leiloadas</b>, <b>incorporadas</b> a órgãos públicos, <b>doadas</b> a entidades sem fins lucrativos, ou <b>destruídas/inutilizadas</b> (ex.: contrafeitos, cigarros irregulares).</p>
${T("Pegadinha", "trap", "Antes de declarado o perdimento por abandono, o importador ainda pode iniciar o despacho pagando os tributos e as despesas de armazenagem.")}`]
]);
MAIS("ADU-A09", [
  ["Valor de transação e ajustes", `<p>O 1º método (valor de transação) parte do preço efetivamente pago ou a pagar e soma, quando não incluídos:</p>
<ul><li>comissões e corretagens (exceto de compra);</li><li>custo de embalagens e recipientes;</li><li>"assists": bens e serviços fornecidos pelo comprador gratuitamente para a produção;</li><li>royalties e direitos de licença ligados à mercadoria, quando condição de venda;</li><li>parcela de revenda que volte ao vendedor;</li><li>no Brasil, frete, seguro e gastos de carga e descarga até o local de importação.</li></ul>
<p>Não se incluem: custos de construção e montagem após a importação, transporte interno depois da chegada e tributos internos.</p>`],
  ["Quando o valor de transação é rejeitado", `<ul><li>Restrições à venda ou ao uso (salvo as legais ou de área geográfica).</li><li>Preço sujeito a condição cujo valor não pode ser determinado.</li><li>Vinculação entre comprador e vendedor que <b>influenciou</b> o preço. A vinculação, por si só, não basta para rejeitar.</li></ul>
${T("Cai muito", "hot", "Ordem dos métodos: transação → idênticas → similares → dedutivo → computado → razoabilidade. A única troca permitida é entre dedutivo e computado, a pedido do importador.")}`]
]);
})();
