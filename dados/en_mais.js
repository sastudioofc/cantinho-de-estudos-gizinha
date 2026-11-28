/* Língua Inglesa · aprofundamento (texto próprio). */
(function () {
const T = (ic, cls, txt) => `<div class="call ${cls}"><span class="ic">${ic}</span><span>${txt}</span></div>`;
const M = (id, h, html, dica) => MAIS(id, [[h, html + (dica || "")]]);
M("EN-A00", "Explicação aprofundada", `<ul><li><b>Skimming</b>: leitura rápida para captar a ideia geral (título, primeiro parágrafo, primeira frase de cada parágrafo).</li><li><b>Scanning</b>: busca de informação específica (datas, nomes, números).</li><li>Leia as perguntas antes do texto.</li><li>Use cognatos e o contexto. Não traduza palavra por palavra.</li></ul>
<table class="rt"><tr><th>Falso cognato</th><th>Significa</th></tr><tr><td>actually</td><td>na verdade</td></tr><tr><td>eventually</td><td>finalmente, com o tempo</td></tr><tr><td>pretend</td><td>fingir</td></tr><tr><td>push</td><td>empurrar</td></tr><tr><td>library</td><td>biblioteca</td></tr><tr><td>assume</td><td>supor</td></tr><tr><td>policy</td><td>política (diretriz)</td></tr><tr><td>tax</td><td>imposto</td></tr></table>`);
M("EN-A01", "Explicação aprofundada", `<ul><li>Plurais irregulares: man/men, child/children, tax/taxes, analysis/analyses, criterion/criteria.</li><li>Incontáveis: information, advice, money, evidence (sem plural, com much e little).</li><li>Pronomes relativos: who (pessoas), which (coisas), that (ambos, em orações restritivas), whose (posse), where (lugar).</li><li>Preposições de tempo: at (horas), on (dias e datas), in (meses, anos, períodos).</li></ul>`);
M("EN-A02", "Explicação aprofundada", `<table class="rt"><tr><th>Valor</th><th>Conectivos</th></tr>
<tr><td>Adição</td><td>moreover, furthermore, in addition, besides</td></tr>
<tr><td>Contraste</td><td>however, nevertheless, although, though, whereas, despite, in spite of</td></tr>
<tr><td>Causa</td><td>because, since, as, due to, owing to</td></tr>
<tr><td>Consequência</td><td>therefore, thus, hence, consequently, as a result</td></tr>
<tr><td>Condição</td><td>if, unless (a menos que), provided that</td></tr>
<tr><td>Exemplo</td><td>for instance, such as, e.g.</td></tr></table>
<p>Afixos: un-, in-, dis-, mis- (negação, erro); -less (sem); -ful (cheio de); -ness e -ity (substantivos); -ly (advérbios).</p>`,
T("Pegadinha", "trap", "\"Despite\" e \"in spite of\" são seguidos de substantivo ou gerúndio, nunca de oração completa. \"Although\" é seguido de oração."));
M("EN-A03", "Explicação aprofundada", `<ul><li>Modais: can (capacidade), could (possibilidade, passado de can), may e might (possibilidade, permissão), must (obrigação forte, dedução), should (conselho), would (condicional), shall (formal).</li><li>"Must not" = proibição. "Don't have to" = não é necessário.</li><li>Phrasal verbs comuns: carry out (realizar), set up (estabelecer), look into (investigar), phase out (eliminar gradualmente), comply with (cumprir), file (entregar declaração).</li></ul>`);
M("EN-A04", "Explicação aprofundada", `<ul><li>Simple present: fatos e hábitos (3ª pessoa com -s).</li><li>Simple past: ação concluída em tempo definido (verbos regulares com -ed).</li><li>Futuro: will (decisão no momento, previsão) e going to (plano, evidência).</li></ul>`);
M("EN-A05", "Explicação aprofundada", `<ul><li>Present perfect (have + particípio): passado sem tempo definido ou que continua até agora ("The agency has issued new rules").</li><li>Past perfect: passado anterior a outro passado.</li><li>Voz passiva: be + particípio ("Taxes are collected by the government"). Comum em textos técnicos e jurídicos.</li></ul>`,
T("Cai muito", "hot", "Since + ponto no tempo (since 2020); for + duração (for five years). Os dois pedem present perfect."));
M("EN-A06", "Explicação aprofundada", `<table class="rt"><tr><th>Termo</th><th>Significado</th></tr>
<tr><td>tax return</td><td>declaração de imposto</td></tr><tr><td>revenue</td><td>receita (arrecadação)</td></tr><tr><td>customs</td><td>alfândega</td></tr><tr><td>duty / tariff</td><td>tributo aduaneiro</td></tr><tr><td>tax evasion</td><td>sonegação (ilegal)</td></tr><tr><td>tax avoidance</td><td>elisão (planejamento lícito)</td></tr><tr><td>withholding tax</td><td>imposto retido na fonte</td></tr><tr><td>audit</td><td>auditoria, fiscalização</td></tr><tr><td>taxpayer</td><td>contribuinte</td></tr><tr><td>smuggling</td><td>contrabando</td></tr></table>`,
T("Pegadinha", "trap", "Evasion é ilegal; avoidance é lícita. A FGV adora essa diferença em textos sobre tributação."));
M("EN-A07", "Explicação aprofundada", `<ol><li>Leia o enunciado e as alternativas.</li><li>Faça skimming do texto para a ideia geral.</li><li>Localize o trecho de cada pergunta (scanning).</li><li>Compare com cuidado: alternativas costumam trocar uma palavra (always x sometimes, increase x decrease).</li><li>Desconfie de alternativas que trazem informação verdadeira no mundo, mas ausente do texto.</li></ol>`);
})();
