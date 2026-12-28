/* Módulo 3 — Energia e Windows
   Cada questão do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para memorizar]
   Acrescente questões novas sempre NO FIM do banco: a posição é o código usado para guardar os erros.

   Fontes conferidas em 27/12/2026 (assunto: o que foi conferido, fonte)
   - eletrica: plugues e tomadas de 10 A e 20 A (Inmetro); DR, disjuntor e fusível (Siemens, catálogo DR); DPS (Schneider Electric Brasil)
   - perturbacoes: definições, durações, causas, varistor e harmônicas (Schneider Electric, White Paper 18, com termos do IEEE 1159)
   - fonte: selo 80 Plus (CLEAResult); cores dos fios, conectores da placa-mãe, CPU e vídeo, 75 W do slot, +5 V em espera (Intel 336521)
   - nobreak: três tipos, transferência, AVR, eficiência, custo, bypass, VFD, VI e VFI (Schneider Electric, White Paper 1, versão 10)
   - instalacao: requisitos do Windows 11, Hyper-V no Pro, volta em 10 dias (Microsoft); ESU, conferida em 26/12/2026 (Microsoft)
   - atalhos: todos os da tabela, encaixar, áreas virtuais, projetar (Suporte da Microsoft); suspender e hibernar (Microsoft Learn)
   - arquivos: caracteres proibidos, nomes reservados, maiúsculas, UNC (Microsoft Learn, Naming Files); curinga ? (comando dir)
   - ntfs: comparação dos sistemas, ACL, registro de mudanças, cotas, compactação, 4 KB, ReFS, EFS x compactação, formatação rápida (Microsoft Learn)
   - usuarios: UAC, conta Convidado, Operadores de Cópia, net user (Microsoft Learn)
   - permissoes: soma, ordem Negar/Permitir, explícito x herdado, copiar e mover, siglas do icacls (Microsoft Learn)
   - protecao: BitLocker, edições, criptografia do dispositivo, EFS, Credential Guard (Microsoft Learn)
   - impressoras: drivers de fabricante e IPP; reiniciar o spooler (Microsoft Learn)
   - ferramentas: chaves do Registro, exportar antes de mexer, processo, serviços (Microsoft Learn)
   - cmd e powershell: comandos, opções, operadores e políticas de execução (Microsoft Learn)
   - recuperacao: opções do Windows e efeito nos arquivos (Suporte da Microsoft); DISM, SFC, chkdsk, Modo de Segurança, 48 dígitos (Microsoft Learn)
   Pontos soltos conferidos em 28/12/2026
   - eletrica e perturbacoes: unidades (Inmetro); 127 V, 220 V e faixa adequada (ANEEL); 60 Hz (CPFL, GED-13); fusível (ABB)
   - fonte e nobreak: SATA de 15 pinos (Seagate); PFC (Intel 336521); capacitores (Corsair); impressora a laser (Schneider Electric)
   - instalacao: domínio, Área de Trabalho Remota, partições, Sysprep (Microsoft Learn)
   - atalhos e arquivos: acessibilidade, winver, arrastar, Bibliotecas (Microsoft)
   - ntfs: convert, zeros na formatação completa, formatação rápida (Microsoft)
   - usuarios e permissoes: Administrador desativada, PIN, net localgroup, regra da mais restritiva, $ (Microsoft Learn)
   - protecao e impressoras: SmartScreen, Defender, EFS por edição, Windows Update, perfis de rede (Microsoft)
   - ferramentas e recuperacao: comandos .msc, tipos de início, WinRE, Histórico de Arquivos, troca da placa-mãe (Microsoft)
   Os endereços estão no README. */
'use strict';
{
const { rnd, pick, fmt, ce, tab } = TI;
const cod = s => `<code>${s}</code>`;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// ================= ENERGIA ELÉTRICA =================
const eletrica = {
  id: 'eletrica', nome: 'Energia elétrica',
  texto: `<p>Todo equipamento de informática começa na tomada. Pense na eletricidade como água em um cano:</p>
    ${tab(['Grandeza', 'Unidade', 'Na comparação com a água'], [['Tensão', 'Volt (V)', 'A pressão que empurra'], ['Corrente', 'Ampere (A)', 'A quantidade que passa'], ['Potência', 'Watt (W)', 'O trabalho que ela realiza'], ['Energia', 'Quilowatt-hora (kWh)', 'O total usado no mês: é o que vem na conta']])}
    <p class="regra"><b>Potência = tensão × corrente</b> (W = V × A). Um aparelho de 1.270 W em 127 V puxa 10 A.</p>
    <h3>Alternada e contínua</h3>
    <p>A tomada entrega corrente <b>alternada (CA)</b>. Os circuitos do computador e as baterias usam corrente <b>contínua (CC)</b>. Quem faz a conversão no PC é a fonte.</p>
    <h3>Quem protege o quê</h3>
    <ul><li><b>Disjuntor:</b> desarma quando a corrente passa do limite. Protege a fiação e pode ser rearmado.</li><li><b>Fusível:</b> faz o mesmo papel, mas queima e precisa ser trocado.</li><li><b>DR:</b> desliga quando a corrente "foge" do circuito. Protege pessoas contra choque.</li><li><b>DPS:</b> desvia surtos, como os causados por raios.</li><li><b>Aterramento:</b> dá um caminho seguro para a corrente de fuga. É o pino do meio da tomada.</li></ul>
    <p>No padrão brasileiro, a tomada de <b>10 A</b> tem furos mais finos que a de <b>20 A</b>. Por isso o plugue de 20 A não entra na tomada de 10 A. A de 20 A aceita os dois plugues.</p>`,
  banco: [
    [1, 'Qual é a unidade de medida da tensão elétrica?', 'Volt', [['Ampere', 'Mede a corrente.'], ['Watt', 'Mede a potência.'], ['Hertz', 'Mede a frequência.']], ['Tensão é a "pressão" que empurra a corrente.', 'Ela é medida em volts: 127 V ou 220 V na tomada.']],
    [1, 'Que tipo de corrente sai da tomada de casa?', 'Alternada (CA)', [['Contínua (CC)', 'É a das baterias e dos circuitos internos do PC.'], ['Estática', 'É a carga parada, que causa pequenos choques.'], ['Digital', 'Não é um tipo de corrente elétrica.']], ['A rede elétrica muda de sentido 60 vezes por segundo no Brasil: 60 Hz.', 'Por isso se chama alternada.'], 'Tomada: alternada. Bateria: contínua.'],
    [2, 'Qual dispositivo protege as pessoas contra choque ao perceber fuga de corrente?', 'DR', [['Disjuntor comum', 'Reage ao excesso de corrente e protege a fiação.'], ['DPS', 'Desvia surtos de tensão.'], ['Filtro de linha', 'Protege aparelhos contra surtos e ruídos.']], ['DR significa diferencial residual.', 'Ele compara a corrente que vai com a que volta. Se falta uma parte, ela está escapando, talvez por uma pessoa, e o DR desliga.']],
    [2, 'Qual é a diferença entre fusível e disjuntor?', 'O fusível queima e é trocado; o disjuntor pode ser rearmado', [['O fusível protege contra raios; o disjuntor, contra choques', 'Raio é papel do DPS, e choque é papel do DR.'], ['O fusível funciona em CC; o disjuntor só funciona em CA', 'Os dois existem para os dois tipos de corrente.'], ['O fusível aumenta a tensão; o disjuntor diminui a tensão', 'Nenhum dos dois altera a tensão.']], ['Os dois interrompem o circuito quando a corrente passa do limite.', 'O fusível tem um filamento que derrete: uso único.', 'O disjuntor desarma, e basta religar depois de resolver a causa.']],
    ce(2, 'O pino do meio do plugue de três pinos é o do aterramento.', true, ['Os dois pinos externos são os que alimentam o aparelho.', 'O do meio é o terra: leva a corrente de fuga para o solo, e não para quem toca no gabinete.', 'Cortar esse pino elimina a proteção.']),
    ce(2, 'Um aparelho com plugue de 20 A encaixa em uma tomada comum de 10 A.', false, ['O pino do plugue de 20 A é mais grosso.', 'Isso é de propósito: impede ligar um aparelho potente em uma tomada que não aguenta a corrente dele.']),
    [3, 'O mesmo computador é ligado em 127 V e depois em 220 V, consumindo a mesma potência. O que acontece com a corrente em 220 V?', 'Fica menor', [['Fica maior', 'Com mais tensão, é preciso menos corrente para a mesma potência.'], ['Fica igual', 'O que ficou igual foi a potência.'], ['Passa a ser contínua', 'A tomada continua fornecendo corrente alternada.']], ['Use a fórmula: corrente = potência ÷ tensão.', 'A potência não mudou e a tensão aumentou.', 'Dividindo por um número maior, a corrente diminui.']],
    [3, 'Qual dispositivo do quadro elétrico é feito para desviar surtos, como os causados por raios?', 'DPS', [['DR', 'Detecta fuga de corrente.'], ['Disjuntor', 'Detecta excesso de corrente.'], ['Contador de energia', 'Só mede o consumo.']], ['DPS significa dispositivo de proteção contra surtos.', 'Ele fica no quadro e desvia o pico de tensão para o aterramento.'], 'DR: pessoa. DPS: surto. Disjuntor: fio.']
  ],
  geradores: [
    nv => { const v = pick([127, 220]), a = nv === 1 ? pick([2, 10]) : rnd(3, 9), p = v * a, inv = nv > 1 && Math.random() < .5;
      return inv ? { nv, q: `Um aparelho de ${fmt(p)} W está ligado em ${v} V. Qual é a corrente?`, certa: `${a} A`, erradas: [[`${a + 1} A`, 'Confira a divisão.'], [`${a * 2} A`, 'É o dobro do valor correto.'], [`${fmt(p - v)} A`, 'Subtraiu, mas a fórmula pede divisão.'], [`${a + 2} A`, 'Confira a divisão.']], passos: ['Potência = tensão × corrente. Então, corrente = potência ÷ tensão.', `${fmt(p)} ÷ ${v} = <mark>${a} A</mark>`] }
        : { nv, q: `Um aparelho ligado em ${v} V puxa ${a} A. Qual é a potência?`, certa: `${fmt(p)} W`, erradas: [[`${v + a} W`, 'Somou, mas a fórmula pede multiplicação.'], [`${fmt(v / a, 1)} W`, 'Dividiu, mas a fórmula pede multiplicação.'], [`${fmt(p + v)} W`, 'Contou 1 A a mais.'], [`${fmt(p * 2)} W`, 'É o dobro do valor correto.']], passos: ['Potência = tensão × corrente.', `${v} × ${a} = <mark>${fmt(p)} W</mark>`], mac: 'W = V × A.' }; },
    nv => { const w = pick([100, 200, 250, 300, 400, 500]), h = pick([2, 4, 5, 8, 10]), d = pick([10, 20, 30]), k = w * h * d / 1000;
      return { nv: 3, q: `Um PC consome ${w} W e fica ligado ${h} horas por dia. Quantos kWh ele gasta em ${d} dias?`, certa: `${fmt(k)} kWh`, erradas: [[`${fmt(w * h * d)} kWh`, 'Faltou dividir por 1.000: esse valor está em Wh.'], [`${fmt(w * h / 1000)} kWh`, 'É o gasto de um dia só.'], [`${fmt(k * 10)} kWh`, 'A vírgula ficou uma casa fora do lugar.'], [`${fmt(k * 2)} kWh`, 'É o dobro do valor correto.']],
        passos: [`Gasto por dia: ${w} W × ${h} h = ${fmt(w * h)} Wh.`, `Em ${d} dias: ${fmt(w * h)} × ${d} = ${fmt(w * h * d)} Wh.`, `Em kWh, divida por 1.000: <mark>${fmt(k)} kWh</mark>`] }; }
  ],
  extra(el) {
    el.innerHTML = `<h2>Calculadora de consumo</h2><p class="dica">Mude os valores e veja a conta sendo feita.</p><div class="form"><label>Potência (W)<input type="number" id="ew" min="1" value="300"></label><label>Tensão<select id="ev"><option>127</option><option>220</option></select></label><label>Horas por dia<input type="number" id="eh" min="0" max="24" value="8"></label><label>Preço do kWh (R$)<input type="number" id="ep" min="0" step="0.01" value="1"></label></div><div class="saida" aria-live="polite"></div>`;
    const v = id => Math.max(0, +el.querySelector('#' + id).value || 0);
    const des = () => { const w = v('ew'), k = w * Math.min(24, v('eh')) * 30 / 1000; el.querySelector('.saida').innerHTML = `<b>${fmt(k, 1)} kWh em 30 dias</b><p>${fmt(w)} W × ${fmt(Math.min(24, v('eh')))} h × 30 dias ÷ 1.000</p><p>Corrente: ${fmt(w)} ÷ ${v('ev')} = ${fmt(w / v('ev'))} A</p><p>Custo: ${fmt(k, 1)} × R$ ${fmt(v('ep'))} = <b>${(k * v('ep')).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</b>. Troque o preço pelo que está na sua conta de luz.</p>`; };
    el.oninput = des; des();
  }
};

// ================= PROBLEMAS DA REDE ELÉTRICA =================
const PERT = [['Blackout', 'a energia acaba por completo'], ['Sag (afundamento)', 'a tensão cai por pouco tempo, no máximo 1 minuto'], ['Subtensão (brownout)', 'a tensão fica baixa por muito tempo'], ['Swell (elevação)', 'a tensão sobe por pouco tempo, no máximo 1 minuto'], ['Surto (spike)', 'a tensão dispara em um pico curtíssimo'], ['Ruído (EMI/RFI)', 'interferências pequenas se misturam à onda']];
const perturbacoes = {
  id: 'perturbacoes', nome: 'Problemas da rede elétrica',
  texto: `<p>No Brasil, a tomada entrega em geral 127 V ou 220 V, conforme a cidade, a 60 Hz. A tensão pode oscilar um pouco, dentro da faixa que a ANEEL considera adequada. Fora dela, há problema. Para dar nome ao problema, faça duas perguntas: a tensão <b>subiu ou caiu</b>? Foi <b>rápido ou demorado</b>?</p>
    ${tab(['Problema', 'O que ocorre', 'Efeito no computador'], [['Blackout', 'A energia acaba', 'Desliga na hora; perde o que não foi salvo'], ['Sag (afundamento)', 'Tensão cai por até 1 minuto', 'Reinicia ou trava'], ['Subtensão (brownout)', 'Tensão baixa por muito tempo', 'Instabilidade e esforço da fonte'], ['Swell (elevação)', 'Tensão sobe por até 1 minuto', 'Aquece e desgasta'], ['Surto (spike)', 'Tensão dispara em um pico curtíssimo', 'Queima fonte, placa-mãe e modem'], ['Ruído (EMI/RFI)', 'Interferência sobre a onda', 'Falhas aleatórias'], ['Harmônicas', 'A onda perde o formato', 'Aquece transformadores e o fio neutro']])}
    <p class="regra"><b>Raio</b> causa surto. <b>Motor grande ligando</b> causa afundamento. <b>Rede sobrecarregada</b> causa subtensão.</p>
    <p><b>Brownout</b> é o nome antigo da subtensão. O termo técnico atual é <b>subtensão</b>, mas os dois ainda aparecem.</p>
    <h3>Proteção em camadas</h3>
    <ul class="fluxo"><li>DPS<small>no quadro, segura o surto maior</small></li><li>Filtro ou nobreak<small>perto do aparelho</small></li><li>Backup<small>protege os dados</small></li></ul>
    <p>Nem toda régua de tomadas é filtro de linha: muitas são só extensões. O filtro de verdade tem <b>varistor</b>, que absorve surtos e se desgasta com o tempo.</p>`,
  banco: [
    [1, 'Como se chama a falta total de energia?', 'Blackout', [['Brownout', 'É tensão baixa por muito tempo; a energia não acaba.'], ['Swell', 'É uma elevação da tensão.'], ['Ruído', 'É interferência sobre a onda.']], ['Black lembra tudo apagado: a energia sumiu.', 'Brown é a meia-luz: a tensão está baixa, mas existe.'], 'Black: apagou. Brown: enfraqueceu.'],
    [1, 'Qual fenômeno é o mais comum na queima de equipamentos durante tempestades com raios?', 'Surto de tensão', [['Subtensão', 'É tensão baixa, e raio causa o contrário.'], ['Variação de frequência', 'É mais ligada a geradores.'], ['Afundamento', 'É uma queda rápida, não uma elevação.']], ['O raio injeta muita energia em pouquíssimo tempo.', 'A tensão dispara em um pico curtíssimo e queima os componentes.']],
    ce(2, 'Brownout é uma elevação muito rápida de tensão causada por raios.', false, ['Brownout é tensão baixa por um período longo.', 'A elevação rápida causada por raios é o surto.']),
    [2, 'A luz pisca e o PC reinicia sempre que o elevador do prédio parte. Qual é o problema mais provável?', 'Afundamento de tensão (sag)', [['Surto causado por raio', 'Não há tempestade, e o sintoma acompanha o motor.'], ['Distorção harmônica', 'Ela é contínua, não ligada à partida do motor.'], ['Blackout prolongado', 'A energia não acabou; só oscilou.']], ['Um motor grande puxa muita corrente ao partir.', 'A tensão da rede cai por instantes, e a fonte do PC não sustenta.']],
    [2, 'Qual componente do filtro de linha absorve os surtos?', 'Varistor', [['Inversor', 'Faz parte do nobreak e converte CC em CA.'], ['Bateria', 'O filtro de linha não tem bateria.'], ['Transformador', 'É usado em estabilizadores para ajustar a tensão.']], ['O varistor muda de comportamento quando a tensão passa do limite e desvia o excesso.', 'Cada surto o desgasta. Depois de um surto forte, troque o filtro.']],
    ce(2, 'Toda régua de tomadas funciona como filtro de linha.', false, ['Muitas são apenas extensões, às vezes com fusível.', 'Filtro de verdade tem varistor e, nos melhores, circuito contra ruído. Confira na especificação.']),
    [3, 'Os PCs funcionam mal no fim da tarde, quando o bairro todo usa energia, e a tensão medida fica baixa por horas. Qual equipamento corrige isso sem gastar bateria?', 'Nobreak line-interactive', [['Filtro de linha', 'Não regula a tensão.'], ['DPS no quadro', 'Só desvia surtos.'], ['Nobreak offline', 'Não regula: recorreria à bateria.']], ['Tensão baixa por horas é subtensão (brownout).', 'É preciso um regulador. O interativo tem o AVR, que eleva a tensão sem usar a bateria.']],
    [3, 'O que costuma causar distorção harmônica na rede de um escritório?', 'Muitas fontes chaveadas ligadas ao mesmo tempo', [['Um raio próximo ao prédio', 'O raio causa surto, que dura muito pouco.'], ['A falta de energia no bairro', 'Isso é blackout.'], ['O uso de lâmpadas apagadas', 'Lâmpada apagada não consome.']], ['Fontes chaveadas puxam corrente em pulsos, e não de modo suave.', 'Somadas, elas deformam a onda da rede. O PFC ativo reduz esse efeito.']]
  ],
  geradores: [
    nv => { const [n, d] = pick(PERT), out = TI.embaralhar(PERT.filter(x => x[0] !== n)).slice(0, 3);
      return nv < 3 ? { nv, q: `Qual é o nome do problema em que ${d}?`, certa: n, erradas: out.map(x => [x[0], `Nesse, ${x[1]}.`]), passos: ['Pergunte: subiu ou caiu? Rápido ou demorado?', `Resposta: <mark>${n}</mark>.`] }
        : { nv, q: `O que acontece em um evento do tipo ${n}?`, certa: d[0].toUpperCase() + d.slice(1), erradas: out.map(x => [x[1][0].toUpperCase() + x[1].slice(1), `Isso é ${x[0]}.`]), passos: [`${n}: <mark>${d}</mark>.`] }; }
  ],
  extra(el) {
    // desenha 6 ciclos da onda; cada problema altera a amplitude (ou soma algo) em função de t (0 a 1)
    const P = [['Normal', () => 1, 'A onda ideal: sempre com a mesma altura e o mesmo ritmo.'], ['Blackout', t => t < .4 ? 1 : 0, 'A onda some: não há energia.'], ['Sag', t => t > .35 && t < .6 ? .45 : 1, 'A altura cai por instantes e volta ao normal.'], ['Subtensão', () => .6, 'A altura fica baixa o tempo todo.'], ['Swell', t => t > .35 && t < .6 ? 1.45 : 1, 'A altura sobe por um curto período.'], ['Surto', () => 1, 'Um pico altíssimo e finíssimo aparece sobre a onda.'], ['Ruído', () => 1, 'Pequenas oscilações rápidas se misturam à onda.']];
    let k = 0;
    const des = f => { const pts = []; for (let i = 0; i <= 600; i++) { const t = i / 600; let y = Math.sin(t * 12 * Math.PI) * P[k][1](t); if (k === 5 && Math.abs(t - .54) < .006) y = 2.1; if (k === 6) y += Math.sin(t * 470) * .13 + Math.sin(t * 910) * .08; pts.push(`${i},${(75 - y * 32).toFixed(1)}`); }
      el.innerHTML = `<h2>Veja o problema na onda</h2><p class="dica">Toque em cada nome e compare com a onda normal.</p><div class="chips">${P.map((x, i) => `<button type="button" aria-pressed="${i === k}">${x[0]}</button>`).join('')}</div><svg class="onda" viewBox="0 0 600 150" role="img" aria-label="Onda da rede: ${P[k][0]}"><path d="M0 43H600M0 107H600" class="lim"/><path d="M0 75H600" class="eixo"/><polyline points="${pts.join(' ')}"/></svg><div class="saida" aria-live="polite"><b>${P[k][0]}</b><p>${P[k][2]} As linhas tracejadas marcam a altura normal.</p></div>`;
      el.querySelectorAll('.chips button').forEach((b, i) => { b.onclick = () => { k = i; des(1); }; if (f && i === k) b.focus({ preventScroll: true }); }); };
    des();
  }
};

// ================= DRIVERS E IMPRESSORAS =================
const impressoras = {
  id: 'impressoras', nome: 'Drivers e impressoras',
  texto: `<p><b>Driver</b> é o programa que ensina o Windows a conversar com um aparelho. <b>Drive</b>, sem o segundo R, é uma unidade de armazenamento.</p>
    <ul class="fluxo"><li>Programa<small>pede para imprimir</small></li><li>Windows<small>recebe o pedido</small></li><li>Driver<small>traduz</small></li><li>Impressora<small>executa</small></li></ul>
    <h3>Plug and Play</h3>
    <p>O Windows reconhece o aparelho e procura um driver sozinho. Muitas vezes usa um <b>genérico</b>, que funciona com menos recursos. Para ter todos, instale o do <b>fabricante</b>.</p>
    <p><b>Nas impressoras, isso está mudando.</b> Desde julho de 2026, o Windows dá preferência ao driver próprio dele, chamado <b>IPP</b>. O do fabricante continua podendo ser instalado pelo pacote que ele oferece.</p>
    <h3>Driver com problema</h3>
    <p>No Gerenciador de Dispositivos, abra as propriedades do aparelho e a guia Driver:</p>
    <ul><li><b>Atualizar:</b> procura um driver mais novo ou usa uma pasta que você indicar.</li><li><b>Reverter:</b> volta ao driver anterior. É a saída quando o defeito começou após uma atualização.</li><li><b>Desinstalar:</b> remove, e o Windows instala de novo ao reiniciar.</li></ul>
    <p class="regra">Sem driver de rede, o PC não baixa o próprio driver. Use outro computador e um <b>pendrive</b>.</p>
    <h3>Impressora compartilhada</h3>
    <ol><li>No PC que tem a impressora, use o perfil de rede <b>Privada</b>, só se você confia em quem está na rede.</li><li>Ative a <b>descoberta de rede</b> e o <b>compartilhamento de arquivos e impressoras</b>.</li><li>Nas propriedades da impressora, marque <b>Compartilhar esta impressora</b>.</li><li>No outro PC, adicione por <code>\\\\computador\\impressora</code>.</li></ol>
    <p>Impressora ligada direto na rede é adicionada pelo <b>endereço IP</b>. O PC que compartilha uma impressora USB precisa ficar <b>ligado</b>.</p>
    <p class="regra">O Windows 11 começa com o perfil <b>Pública</b>, que esconde o PC. A Microsoft o recomenda até em casa. Mude para <b>Privada</b> só quando precisar compartilhar.</p>`,
  banco: [
    [1, 'O que é um driver?', 'O programa que permite ao Windows usar um aparelho', [['Uma unidade de armazenamento, como o HD', 'Essa é a palavra drive, sem o segundo R.'], ['O cabo que liga o aparelho ao computador', 'Driver é software, não hardware.'], ['A garantia oferecida pelo fabricante', 'Não tem relação com driver.']], ['O Windows não conhece todos os aparelhos do mundo.', 'O driver traduz as ordens do sistema para a linguagem daquele aparelho.'], 'Driver dirige. Drive guarda.'],
    [1, 'Você manda imprimir, mas sai um PDF em vez do papel. O que verificar primeiro?', 'Qual é a impressora padrão', [['A quantidade de tinta', 'Faltar tinta não gera um PDF.'], ['O endereço IP do computador', 'O pedido nem saiu para a impressora física.'], ['O espaço livre no disco', 'Não muda o destino da impressão.']], ['O Windows tem uma impressora virtual chamada Microsoft Print to PDF.', 'Se ela for a padrão, a impressão vira arquivo. Escolha a impressora física.']],
    [2, 'Depois de atualizar o driver de vídeo, a tela passou a piscar. Qual é a ação mais direta?', 'Reverter o driver', [['Formatar o computador', 'É radical demais para um problema de driver.'], ['Trocar o monitor', 'O defeito começou com a atualização, não com o monitor.'], ['Desativar o firewall', 'Ele cuida da rede.']], ['O que mudou? O driver.', 'A opção Reverter Driver, na guia Driver, traz de volta a versão anterior.']],
    [2, 'O PC foi formatado e está sem rede, porque falta o driver da placa. O que fazer?', 'Baixar o driver em outro PC e levar em um pendrive', [['Esperar o Windows Update baixar o driver', 'Sem rede, ele não consegue baixar nada.'], ['Trocar o cabo de rede por um maior', 'O problema é de software.'], ['Limpar a fila de impressão', 'Não tem relação com a placa de rede.']], ['Para baixar, é preciso rede; para ter rede, é preciso o driver.', 'O pendrive resolve o impasse. Baixe do site do fabricante, no modelo certo.']],
    [2, 'Uma impressora USB é compartilhada pelo PC da Ana. Por que ninguém imprime quando ela desliga o computador?', 'Porque o PC dela é o caminho até a impressora', [['Porque a impressora perde o driver', 'O driver continua instalado.'], ['Porque o spooler apaga a impressora da rede', 'O spooler só cuida da fila.'], ['Porque a rede passa a ser pública', 'Desligar o PC não muda o perfil dos outros.']], ['A impressora está ligada por USB só no PC da Ana.', 'Sem ele, não há caminho. A solução é uma impressora com rede própria ou um servidor de impressão.']],
    ce(2, 'Trocar a impressora de rede por outro modelo, mantendo o mesmo IP, dispensa a instalação de um novo driver.', false, ['O IP só diz onde a impressora está.', 'O driver diz como falar com ela, e muda conforme o modelo. Às vezes o antigo imprime, mas sem todos os recursos.']),
    [3, 'Em qual perfil de rede o Windows é mais fechado, sem mostrar o PC aos outros?', 'Pública', [['Privada', 'É o perfil em que o PC aparece na rede e pode compartilhar.'], ['Doméstica com senha', 'Não é um dos perfis atuais.'], ['Corporativa aberta', 'Não é um perfil do Windows.']], ['Em um café ou aeroporto, você não conhece quem está na rede.', 'O perfil Pública esconde o PC. Use Privada só para compartilhar, e onde confia.'], 'Pública: escondido. Privada: compartilhando.'],
    [3, 'O compartilhamento está ativo no Windows, mas a impressora não aparece para os outros PCs. O que provavelmente faltou?', 'Marcar o compartilhamento na própria impressora', [['Aumentar a memória RAM do computador', 'A memória não interfere no compartilhamento.'], ['Definir a rede como Pública', 'Isso fecharia ainda mais o acesso.'], ['Converter o disco para FAT32', 'O sistema de arquivos não interfere.']], ['São dois níveis: o do Windows e o da impressora.', 'Além da descoberta de rede, é preciso marcar "Compartilhar esta impressora" nas propriedades dela.']],
    [2, 'Você conecta o Windows 11 a uma rede nova e não muda nada. Qual perfil de rede ele usa?', 'Pública', [['Privada', 'É preciso escolher esse perfil. Ele serve para compartilhar.'], ['Domínio', 'É para PCs ligados ao domínio de uma empresa.'], ['Nenhum, até você escolher', 'O Windows já começa com um perfil definido.']], ['O Windows 11 começa pelo mais fechado: o PC fica escondido dos outros.', 'A Microsoft recomenda manter assim, até em casa, se você não precisa compartilhar arquivos ou impressoras.']]
  ],
  extra(el) { TI.ordenar(el, 'A impressora parou: siga a ordem', ['Ver se está ligada, com papel e sem aviso no painel', 'Conferir o cabo ou a rede', 'Verificar se é a impressora padrão', 'Limpar a fila de impressão', 'Reiniciar o serviço de spooler', 'Reinstalar o driver do fabricante']); }
};

// ================= PROTEÇÃO DO WINDOWS =================
const protecao = {
  id: 'protecao', nome: 'Proteção do Windows',
  texto: `<p>O app <b>Segurança do Windows</b> reúne as proteções que já vêm no sistema:</p>
    ${tab(['Recurso', 'Protege contra'], [['Microsoft Defender Antivírus', 'Vírus e outros programas maliciosos'], ['Firewall', 'Conexões de rede não autorizadas'], ['SmartScreen', 'Sites falsos e arquivos suspeitos baixados da internet'], ['BitLocker', 'Leitura dos dados se o PC ou o disco for roubado'], ['UAC', 'Mudanças no sistema sem confirmação'], ['Credential Guard', 'Roubo de credenciais, que ficam isoladas por virtualização']])}
    <p class="regra">Se você instala outro antivírus, o Defender normalmente <b>se desativa</b> para os dois não brigarem. Nunca use dois antivírus ativos.</p>
    <h3>BitLocker ou EFS?</h3>
    ${tab(['', 'BitLocker', 'EFS'], [['Protege', 'A unidade inteira', 'Arquivos e pastas escolhidos'], ['Ligado a', 'TPM, senha ou chave', 'Conta do usuário'], ['Ideal contra', 'Roubo do notebook', 'Leitura dos arquivos escolhidos']])}
    <p>Os dois são das edições Pro e superiores. A <b>Criptografia do dispositivo</b>, mais simples e automática, existe em todas as edições, inclusive a Home, se o aparelho for compatível.</p>
    <h3>Windows Update</h3>
    <ul><li><b>Atualizações de qualidade:</b> mensais, com correções de segurança.</li><li><b>Atualizações de recursos:</b> trazem a nova versão do Windows, em geral uma vez por ano.</li></ul>
    <p>Dá para <b>pausar</b> por um tempo e definir o <b>horário ativo</b>, de até 18 horas, em que o Windows evita reiniciar sozinho.</p>`,
  banco: [
    [1, 'Qual recurso do Windows controla as conexões que entram e saem pela rede?', 'Firewall', [['Defender Antivírus', 'Procura programas maliciosos.'], ['BitLocker', 'Criptografa a unidade.'], ['UAC', 'Pede confirmação para mudar o sistema.']], ['Pense em um porteiro: ele olha quem quer entrar e sair.', 'O firewall aplica regras por programa, porta e tipo de rede.']],
    [1, 'O que o BitLocker faz?', 'Criptografa a unidade inteira', [['Remove vírus dos arquivos', 'Isso é papel do antivírus.'], ['Bloqueia sites perigosos', 'Isso é papel do SmartScreen.'], ['Faz cópias de segurança', 'Criptografia não é backup.']], ['Criptografar é embaralhar os dados com uma chave.', 'Quem retira o disco e liga em outro PC não consegue ler nada.']],
    [2, 'Um notebook com dados da empresa foi furtado, desligado. Qual recurso impede a leitura do disco?', 'BitLocker', [['Firewall', 'Protege a rede, não o disco retirado.'], ['UAC', 'Só atua com o Windows em execução.'], ['Senha de login do Windows, sozinha', 'O ladrão pode ligar o disco em outro computador.']], ['O risco é ler o disco fora do Windows original.', 'Só a criptografia da unidade protege tudo, porque os dados estão embaralhados no próprio disco.']],
    [2, 'Qual é a diferença entre EFS e BitLocker?', 'O EFS protege arquivos; o BitLocker protege a unidade', [['O EFS protege a unidade; o BitLocker protege arquivos', 'Está invertido.'], ['O EFS é um antivírus; o BitLocker é um firewall', 'Os dois são recursos de criptografia.'], ['O EFS usa a nuvem; o BitLocker usa o pendrive', 'Nenhum depende da nuvem para criptografar.']], ['EFS vem de Encrypting File System e atua em arquivos e pastas, ligado à conta do usuário.', 'BitLocker atua no volume inteiro.'], 'EFS: arquivo. BitLocker: bloco inteiro.'],
    ce(2, 'Manter dois antivírus ativos ao mesmo tempo dobra a proteção.', false, ['Os dois vigiam os mesmos arquivos e podem atrapalhar um ao outro.', 'O resultado costuma ser lentidão e falsos alarmes. Por isso o Defender normalmente se desativa quando outro assume.']),
    [2, 'Você baixa um programa pouco conhecido e o Windows mostra "O Windows protegeu o computador". Qual recurso agiu?', 'SmartScreen', [['Restauração do Sistema', 'Volta o sistema a um ponto anterior.'], ['Windows Update', 'Baixa atualizações.'], ['Credential Guard', 'Protege credenciais na memória.']], ['O SmartScreen avalia a reputação de sites e arquivos.', 'Programa sem reputação gera o aviso. Só continue se confiar na origem.']],
    ce(3, 'O Credential Guard criptografa o disco inteiro do computador.', false, ['Quem criptografa o disco é o BitLocker.', 'O Credential Guard isola credenciais, usando virtualização, para que não sejam roubadas da memória.']),
    [3, 'Como evitar que o PC reinicie para atualizar no meio do expediente, sem deixar de receber as correções?', 'Ajustar o horário ativo no Windows Update', [['Desativar o Windows Update para sempre', 'O PC ficaria sem correções de segurança.'], ['Desligar o firewall durante o dia', 'O firewall não controla as reinicializações.'], ['Remover a senha do usuário', 'Isso só enfraquece a segurança.']], ['O horário ativo diz ao Windows quando você costuma usar o PC.', 'As atualizações continuam, mas a reinicialização automática fica para outro momento.']]
  ],
  extra(el) { TI.classificar(el, 'Qual proteção resolve?', ['Antivírus', 'Firewall', 'BitLocker', 'UAC', 'Atualização'], [
    ['Um pendrive trouxe um arquivo infectado.', 0, 'O antivírus detecta e coloca em quarentena.'], ['Um notebook com dados foi roubado.', 2, 'Com a unidade criptografada, os dados não podem ser lidos.'], ['Alguém na rede tenta se conectar a uma porta do seu PC.', 1, 'O firewall bloqueia a conexão não autorizada.'], ['Um programa tenta mudar o sistema sem avisar.', 3, 'O UAC pede confirmação antes.'], ['Foi descoberta uma falha no próprio Windows.', 4, 'Só a correção da Microsoft fecha a falha.'], ['O disco de um PC descartado foi ligado em outro computador.', 2, 'Sem a chave, o conteúdo continua embaralhado.']]); }
};

// ================= FONTE =================
const fonte = {
  id: 'fonte', nome: 'Fonte de alimentação',
  texto: `<p>A fonte recebe corrente <b>alternada</b> da tomada e entrega corrente <b>contínua</b>, em tensões baixas, para as peças do PC.</p>
    ${tab(['Tensão', 'Cor do fio', 'Quem usa mais'], [['+12 V', 'Amarelo', 'Processador, placa de vídeo, motores'], ['+5 V', 'Vermelho', 'USB e parte dos circuitos'], ['+3,3 V', 'Laranja', 'Chips e SSD M.2'], ['0 V (terra)', 'Preto', 'Todos: é o retorno'], ['+5 V em espera', 'Roxo', 'Fica ativo com o PC desligado']])}
    <p>As cores são as tradicionais do padrão ATX. Muitas fontes modernas usam todos os fios pretos: guie-se pelo <b>conector</b>.</p>
    <h3>Conectores</h3>
    <ul><li><b>24 pinos:</b> placa-mãe.</li><li><b>4+4 pinos (EPS):</b> processador.</li><li><b>6+2 pinos (PCIe)</b> ou <b>12V-2x6</b>: placa de vídeo.</li><li><b>SATA de 15 pinos:</b> HD e SSD de 2,5".</li><li><b>Molex de 4 pinos:</b> aparelhos antigos e alguns acessórios.</li></ul>
    <h3>Como escolher</h3>
    <ul><li><b>Potência real:</b> some o consumo das peças e deixe folga. Fuja da "potência de pico" anunciada.</li><li><b>Eficiência:</b> quanto da energia da tomada chega às peças. O resto vira calor. O selo <b>80 Plus</b> tem sete níveis: Standard, Bronze, Silver, Gold, Platinum, Titanium e Ruby. O Ruby, o mais alto, é voltado a data centers.</li><li><b>PFC ativo:</b> corrige o fator de potência e aproveita melhor a rede.</li></ul>
    <p class="regra">Uma fonte de 600 W <b>não puxa 600 W o tempo todo</b>. Ela fornece o que as peças pedem; 600 W é o limite.</p>
    <p><b>Segurança:</b> nunca abra a fonte. Os capacitores podem guardar carga perigosa mesmo fora da tomada.</p>`,
  banco: [
    [1, 'Qual é a função principal da fonte do computador?', 'Converter a corrente alternada da tomada em contínua', [['Guardar energia para quando a luz acabar', 'Quem tem bateria para isso é o nobreak.'], ['Aumentar a tensão de 127 V para 220 V', 'A fonte reduz a tensão para 12 V, 5 V e 3,3 V.'], ['Converter a corrente contínua da tomada em alternada', 'A tomada já é alternada; está invertido.']], ['A tomada entrega CA em 127 V ou 220 V.', 'As peças usam CC em 12 V, 5 V e 3,3 V.', 'A fonte faz as duas coisas: converte e reduz.']],
    [1, 'O conector de 24 pinos da fonte alimenta qual peça?', 'Placa-mãe', [['Processador', 'Usa o conector EPS de 4 ou 8 pinos.'], ['Placa de vídeo', 'Usa conectores PCIe ou 12V-2x6.'], ['SSD de 2,5"', 'Usa o conector SATA de 15 pinos.']], ['É o maior conector da fonte.', 'Ele leva todas as tensões para a placa-mãe, que distribui para memórias, chipset e slots.']],
    [2, 'No padrão ATX tradicional, qual tensão corresponde ao fio amarelo?', '+12 V', [['+5 V', 'É o fio vermelho.'], ['+3,3 V', 'É o fio laranja.'], ['0 V', 'É o fio preto, o terra.']], ['Amarelo: 12 V. Vermelho: 5 V. Laranja: 3,3 V. Preto: terra.', 'Os 12 V alimentam as peças que mais consomem.'], 'Amarelo 12, vermelho 5, laranja 3,3, preto 0.'],
    ce(2, 'Uma fonte de 750 W gasta sempre 750 W quando o PC está ligado.', false, ['750 W é o máximo que ela consegue entregar.', 'O consumo depende do que as peças estão pedindo: navegar gasta pouco, jogar gasta bem mais.']),
    [2, 'O que o selo 80 Plus certifica?', 'A eficiência da fonte', [['A quantidade de conectores da fonte', 'O selo não trata de conectores.'], ['A resistência a raios e surtos', 'Isso é papel de DPS, filtro ou nobreak.'], ['A duração mínima da fonte em anos', 'O selo não mede vida útil.']], ['Eficiência é a parte da energia da tomada que chega às peças.', 'O 80 Plus exige pelo menos 80% em condições de teste. Bronze, Silver, Gold, Platinum, Titanium e Ruby exigem mais.']],
    [2, 'Quais conectores alimentam uma placa de vídeo dedicada de alto consumo?', 'PCIe de 6+2 pinos ou 12V-2x6', [['EPS de 4+4 pinos', 'Alimenta o processador. É parecido, mas os encaixes são diferentes.'], ['SATA de 15 pinos', 'Alimenta HDs e SSDs.'], ['ATX de 24 pinos', 'Alimenta a placa-mãe.']], ['O slot PCI Express fornece até 75 W.', 'Placas que pedem mais precisam de um cabo próprio vindo da fonte.']],
    ce(3, 'Com o PC desligado, mas na tomada, a fonte não entrega nenhuma tensão.', false, ['A fonte ATX mantém +5 V em espera (fio roxo).', 'É o que permite ligar pelo botão ou pela rede.', 'Por isso, desligue da tomada antes de mexer nas peças.']),
    [3, 'O PC reinicia sozinho só quando a placa de vídeo é exigida ao máximo, e as temperaturas estão normais. Qual peça é a principal suspeita?', 'A fonte, sem potência suficiente', [['A bateria da placa-mãe', 'Ela só mantém a hora e as configurações.'], ['O cabo do monitor', 'Causaria falha na imagem, não reinício.'], ['O disco, com pouco espaço livre', 'Traria lentidão, não reinício sob carga de vídeo.']], ['O problema aparece quando o consumo sobe.', 'A temperatura está normal, então superaquecimento perde força.', 'Fonte fraca ou desgastada não sustenta o pico, e o PC reinicia.']]
  ],
  geradores: [
    nv => { const ef = pick([80, 90]), n = rnd(2, 6), s = ef === 80 ? n * 80 : n * 90, e = n * 100;
      return { nv: Math.max(2, nv), q: `As peças de um PC consomem ${s} W, e a fonte tem eficiência de ${ef}%. Quanto ela puxa da tomada?`, certa: `${e} W`, erradas: [[`${s} W`, 'É o que as peças recebem. Faltou contar a perda em calor.'], [`${fmt(s * ef / 100)} W`, 'Multiplicou. A tomada precisa fornecer mais que as peças, não menos.'], [`${s + ef} W`, 'Somou a porcentagem como se fosse potência.'], [`${e + 100} W`, 'Confira a divisão.']],
        passos: ['O que chega às peças é só uma parte do que sai da tomada.', `Potência da tomada = ${s} ÷ ${fmt(ef / 100)} = <mark>${e} W</mark>`, `A diferença, ${e - s} W, vira calor.`] }; },
    nv => { const cpu = pick([65, 95, 125]), gpu = pick([115, 160, 200, 250]), o = pick([50, 60, 75]), t = cpu + gpu + o, f = nv === 3 ? 50 : 30, m = t * (1 + f / 100), opc = [250, 300, 400, 450, 500, 550, 600, 650, 700, 750, 850], i = opc.findIndex(x => x >= m);
      const op = opc[i], menores = opc.filter(x => x < m && x !== op).slice(-2), er = [...menores.map(x => [`${x} W`, `Não alcança os ${fmt(m, 0)} W com a folga.`]), [`${opc[i + 1]} W`, 'Serve, mas não é a menor que atende.'], [`${opc[i + 2]} W`, 'Serve, mas não é a menor que atende.']];
      return { nv, q: `CPU de ${cpu} W, placa de vídeo de ${gpu} W e ${o} W para o resto. Com ${f}% de folga, qual é a menor fonte que atende?`, certa: `${op} W`, erradas: er, passos: [`Some: ${cpu} + ${gpu} + ${o} = ${t} W.`, `Com ${f}% de folga: ${t} × ${fmt(1 + f / 100)} = ${fmt(m, 1)} W.`, `A primeira opção acima disso é <mark>${op} W</mark>.`] }; }
  ],
  extra(el) { TI.classificar(el, 'Qual conector vai em cada peça?', ['24 pinos', 'EPS 4+4', 'PCIe 6+2', 'SATA'], [
    ['Placa-mãe', 0, 'É o conector principal, o maior de todos.'], ['Processador', 1, 'Fica perto do soquete, no alto da placa-mãe.'], ['Placa de vídeo dedicada', 2, 'Entra direto na placa de vídeo, além do slot.'], ['SSD de 2,5"', 3, 'O de energia tem 15 pinos; o de dados, 7.'], ['HD de 3,5"', 3, 'Usa o mesmo conector SATA do SSD de 2,5".'], ['Slots de memória RAM', 0, 'A RAM recebe energia pela placa-mãe.']]); }
};

// ================= NOBREAK =================
const TIPOS = {
  off: ['Offline (standby)', 'a rede, passando direto', 'Até cerca de 10 milissegundos', 'Não corrige: a variação chega ao PC, ou o nobreak passa para a bateria.'],
  int: ['Line-interactive', 'a rede, ajustada pelo regulador (AVR)', 'Até cerca de 10 milissegundos', 'O AVR corrige sem gastar a bateria.'],
  on: ['Online (dupla conversão)', 'o inversor, o tempo todo', 'Zero', 'A saída é refeita pelo inversor e fica estável.']
};
const nobreak = {
  id: 'nobreak', nome: 'Nobreak, estabilizador e filtro',
  texto: `${tab(['Equipamento', 'Segura a falta de energia?', 'Corrige a tensão?', 'Ajuda contra surtos?'], [['Filtro de linha', 'Não', 'Não', 'Sim, se tiver varistor'], ['Estabilizador', 'Não', 'Sim', 'Em parte'], ['Nobreak (UPS)', '<b>Sim, tem bateria</b>', 'Depende do tipo', 'Sim']])}
    <p class="regra">"Continuar funcionando sem luz" só tem uma resposta: <b>nobreak</b>.</p>
    <h3>Por dentro</h3>
    <ul class="fluxo"><li>Retificador<small>CA → CC, carrega</small></li><li>Bateria<small>guarda em CC</small></li><li>Inversor<small>CC → CA, entrega</small></li></ul>
    <h3>Os três tipos</h3>
    ${tab(['', 'Offline', 'Line-interactive', 'Online'], [['No dia a dia, usa', 'Rede', 'Rede com AVR', 'Inversor'], ['Transferência', 'Até cerca de 10 ms', 'Até cerca de 10 ms', 'Zero'], ['Corrige tensão sem bateria', 'Não', 'Sim', 'Sim'], ['Custo', 'Baixo', 'Médio', 'Alto'], ['Uso típico', 'PC individual', 'Poucos servidores e rede', 'Centros de dados']])}
    <p><b>Forma de onda</b> é outro assunto: a <b>senoidal</b> imita a rede e é a indicada para fontes com PFC ativo e servidores. A semissenoidal atende a maioria dos aparelhos simples.</p>
    <h3>VA e W</h3>
    <p class="regra"><b>W = VA × fator de potência.</b> Um nobreak de 1.200 VA com fator 0,6 entrega 720 W.</p>
    <p>Autonomia é o tempo que a bateria segura. Quanto mais carga, menor a autonomia. Não ligue <b>impressora a laser</b> em nobreak comum: ela puxa muita energia, faz a tensão cair, e o nobreak aciona a bateria várias vezes sem necessidade.</p>
    <h3>Para ir além</h3>
    <ul><li><b>Bypass:</b> caminho que liga a carga direto na rede, usado em manutenção ou falha do inversor.</li><li><b>Norma IEC 62040-3:</b> <b>VFD</b> é o offline (saída depende da tensão e da frequência da rede), <b>VI</b> é o interativo (corrige a tensão) e <b>VFI</b> é o online (independe das duas).</li><li>Ligue o nobreak direto em uma <b>tomada aterrada</b>.</li></ul>`,
  banco: [
    [1, 'Qual equipamento mantém o computador ligado quando falta luz?', 'Nobreak', [['Estabilizador', 'Corrige a tensão, mas não tem bateria.'], ['Filtro de linha', 'Só ajuda contra surtos e ruídos.'], ['Disjuntor', 'Desliga o circuito quando há corrente demais.']], ['Sem energia na rede, alguém precisa ter energia guardada.', 'Só o nobreak tem bateria.']],
    [1, 'Qual parte do nobreak transforma a corrente contínua da bateria em alternada?', 'Inversor', [['Retificador', 'Faz o contrário: de CA para CC.'], ['Varistor', 'Absorve surtos.'], ['Bypass', 'Liga a carga direto na rede.']], ['A bateria só guarda corrente contínua.', 'Os aparelhos esperam a alternada, como na tomada.', 'O inversor faz essa conversão.'], 'Retificador na entrada (CA → CC). Inversor na saída (CC → CA).'],
    [2, 'Qual tipo de nobreak tem tempo de transferência zero?', 'Online de dupla conversão', [['Offline', 'Precisa chavear para a bateria: leva até cerca de 10 milissegundos.'], ['Line-interactive', 'Também precisa chavear: leva até cerca de 10 milissegundos.'], ['Todos os tipos', 'Só um deles alimenta pelo inversor o tempo todo.']], ['No online, a carga já recebe energia do inversor o tempo todo.', 'Quando a rede cai, não há o que trocar: a bateria apenas continua alimentando o inversor.']],
    ce(2, 'O nobreak line-interactive precisa usar a bateria toda vez que a tensão da rede cai um pouco.', false, ['Ele tem um regulador (AVR) que corrige variações sem usar a bateria.', 'A bateria só entra quando a queda é grande ou a energia acaba.']),
    [2, 'Qual aparelho não deve ser ligado em um nobreak comum de escritório?', 'Impressora a laser', [['Roteador', 'Consome pouco e é ótimo candidato ao nobreak.'], ['Monitor', 'Consumo baixo e estável.'], ['Switch', 'Consumo baixo; mantém a rede no ar.']], ['A impressora a laser aquece uma peça chamada fusor.', 'Esse aquecimento puxa muita corrente: pode sobrecarregar o nobreak ou fazê-lo acionar a bateria à toa.']],
    ce(3, 'O nobreak online é o mais eficiente dos três, porque a energia passa por duas conversões.', false, ['Cada conversão perde um pouco de energia em forma de calor.', 'Com duas conversões o tempo todo, o online tende a ser o menos eficiente.', 'A vantagem dele é a proteção, não a economia.']),
    [3, 'Uma sala com servidores não pode ter interrupção, e a rede elétrica é instável. Qual é a melhor escolha?', 'Nobreak online senoidal', [['Nobreak offline semissenoidal', 'Tem tempo de transferência e não corrige a tensão.'], ['Estabilizador de alta potência', 'Não segura a falta de energia.'], ['Nobreak line-interactive semissenoidal', 'Tem transferência, e a onda não é a ideal para servidores.']], ['"Sem interrupção" pede transferência zero: online.', '"Rede instável" pede isolamento da rede: online de novo.', 'Servidores costumam ter PFC ativo, que combina com onda senoidal.']],
    [3, 'O nobreak apita e desliga segundos depois de a luz cair, com a carga de sempre. Qual é a causa mais provável?', 'Bateria no fim da vida', [['Excesso de memória RAM no computador', 'A RAM quase não muda o consumo.'], ['Tomada de 20 A em vez de 10 A', 'O padrão da tomada não reduz a autonomia.'], ['Falta de driver do monitor', 'Driver não interfere na bateria.']], ['A carga é a mesma, mas a autonomia despencou.', 'Toda bateria perde capacidade com o tempo e o uso.', 'Troque a bateria e descarte a antiga em ponto de coleta.']],
    [3, 'Na classificação IEC 62040-3, o que significa um nobreak VFI?', 'A saída não depende da tensão nem da frequência da rede', [['A saída acompanha a tensão e a frequência da rede', 'Essa é a classe VFD, típica do offline.'], ['Só a tensão é corrigida; a frequência é a da rede', 'Essa é a classe VI, típica do interativo.'], ['O nobreak não usa bateria em nenhuma situação', 'A sigla não trata disso, e todo nobreak tem bateria.']], ['V é voltage (tensão), F é frequency (frequência) e I é independent.', 'Só o online refaz a energia por completo: ele é VFI.'], 'VFD: depende. VI: corrige a tensão. VFI: independe.'],
    [2, 'Para que serve o bypass de um nobreak online?', 'Alimentar a carga direto pela rede em manutenção ou falha', [['Carregar a bateria mais rápido que o normal', 'Quem carrega é o retificador ou carregador.'], ['Aumentar a autonomia quando a energia acaba', 'O bypass usa a rede; sem rede, ele não ajuda.'], ['Transformar a corrente contínua em alternada', 'Esse é o papel do inversor.']], ['Bypass quer dizer desvio.', 'Se o inversor falhar ou precisar de manutenção, a carga continua ligada, mas sem a proteção da bateria.']]
  ],
  geradores: [
    nv => { const va = pick([600, 700, 1000, 1200, 1500, 2000, 3000]), fp = pick([.5, .6, .7, .8]), w = Math.round(va * fp);
      return { nv, q: `Um nobreak de ${fmt(va)} VA tem fator de potência ${fmt(fp)}. Quantos watts ele entrega?`, certa: `${fmt(w)} W`, erradas: [[`${fmt(va)} W`, 'VA só é igual a W quando o fator é 1.'], [`${fmt(Math.round(va / fp))} W`, 'Dividiu. O valor em W nunca passa do valor em VA.'], [`${fmt(Math.round(va * (1 - fp)))} W`, 'Usou a parte que falta para completar 1.'], [`${fmt(w + 100)} W`, 'Confira a multiplicação.'], [`${fmt(w + 200)} W`, 'Confira a multiplicação.']],
        passos: ['W = VA × fator de potência.', `${fmt(va)} × ${fmt(fp)} = <mark>${fmt(w)} W</mark>`], mac: 'O número em W é sempre menor ou igual ao número em VA.' }; },
    nv => { const fp = pick([.5, .6, .7, .8]), va = rnd(4, 15) * 100, w = Math.round(va * fp);
      return { nv: 3, q: `Os aparelhos somam ${fmt(w)} W. Com fator de potência ${fmt(fp)} e sem margem, qual é o mínimo em VA?`, certa: `${fmt(va)} VA`, erradas: [[`${fmt(w)} VA`, 'Esse é o valor em watts.'], [`${fmt(Math.round(w * fp))} VA`, 'Multiplicou. Para achar VA, divida.'], [`${fmt(va + 100)} VA`, 'Atende, mas não é o mínimo.'], [`${fmt(va + 200)} VA`, 'Atende, mas não é o mínimo.']],
        passos: ['Se W = VA × fator, então VA = W ÷ fator.', `${fmt(w)} ÷ ${fmt(fp)} = <mark>${fmt(va)} VA</mark>`, 'Na prática, escolha um modelo com folga.'] }; }
  ],
  extra(el) {
    let t = 'off', r = 0; const R = ['Rede normal', 'Tensão baixa', 'Sem energia'];
    const des = () => { const [nome, uso, transf, baixa] = TIPOS[t], x = [`O PC recebe energia de: <b>${uso}</b>.`, baixa, `A bateria assume pelo inversor. Tempo de transferência: <b>${transf.toLowerCase()}</b>.`][r];
      const on = i => (r === 2 ? i > 0 : t === 'on' ? i !== 1 : i === 0) ? 'on' : '';
      el.innerHTML = `<h2>Simule uma queda de energia</h2><p class="dica">Escolha o tipo e a situação da rede. O caminho da energia fica destacado.</p><div class="chips tp">${Object.keys(TIPOS).map(k => `<button type="button" data-k="${k}" aria-pressed="${k === t}">${TIPOS[k][0]}</button>`).join('')}</div><div class="chips rd" style="margin-top:8px">${R.map((n, i) => `<button type="button" data-i="${i}" aria-pressed="${i === r}">${n}</button>`).join('')}</div>
        <ul class="fluxo"><li class="${on(0)}">Rede<small>${R[r].toLowerCase()}</small></li><li class="${on(1)}">Bateria<small>${r === 2 ? 'descarregando' : 'carregada'}</small></li><li class="${on(2)}">Inversor<small>${on(2) ? 'trabalhando' : 'em espera'}</small></li><li class="on">Computador<small>ligado</small></li></ul><div class="saida" aria-live="polite"><b>${nome}</b><p>${x}</p></div>`;
      el.querySelector('.tp').onclick = e => { const b = e.target.closest('button'); if (b) { t = b.dataset.k; des(); el.querySelector(`.tp [data-k=${t}]`).focus({ preventScroll: true }); } };
      el.querySelector('.rd').onclick = e => { const b = e.target.closest('button'); if (b) { r = +b.dataset.i; des(); el.querySelector(`.rd [data-i="${r}"]`).focus({ preventScroll: true }); } }; };
    des();
  }
};

// ================= INSTALAÇÃO =================
const instalacao = {
  id: 'instalacao', nome: 'Versões e instalação',
  texto: `<p>O <b>Windows</b> é o sistema operacional da Microsoft: controla o hardware e serve de base para os programas. O <b>kernel</b> é o núcleo, a parte que conversa com o hardware.</p>
    <p><b>Situação em dezembro de 2026:</b> o Windows 11 é a versão atual. O Windows 10 saiu do suporte normal em 14/10/2025; quem se inscreve no programa de atualizações estendidas (ESU) para uso pessoal recebe correções de segurança até 12/10/2027.</p>
    <h3>Requisitos mínimos do Windows 11</h3>
    ${tab(['Item', 'Mínimo'], [['Processador', '64 bits, 1 GHz, 2 núcleos, em modelo compatível'], ['RAM', '4 GB'], ['Armazenamento', '64 GB'], ['Firmware', 'UEFI compatível com Secure Boot'], ['TPM', 'Versão 2.0'], ['Vídeo', 'DirectX 12 com driver WDDM 2.0']])}
    <h3>Home ou Pro?</h3>
    <p>A edição <b>Pro</b> acrescenta recursos de empresa: entrar em domínio, Política de Grupo, gerenciamento do BitLocker, Hyper-V e <b>receber</b> conexões da Área de Trabalho Remota.</p>
    <h3>Tipos de instalação</h3>
    <ul><li><b>Atualização (upgrade):</b> mantém arquivos, programas e configurações.</li><li><b>Instalação limpa:</b> começa do zero. Se a partição for formatada, apaga tudo.</li></ul>
    <p class="regra"><b>Backup antes de instalar</b>, sempre. Depois de instalar: atualizações, drivers, programas e um ponto de restauração.</p>
    <h3>O que o instalador cria</h3>
    <p>Em um disco GPT com UEFI, a instalação limpa cria a partição <b>EFI</b> (pequena, em FAT32, com os arquivos de boot), a <b>MSR</b> (reservada), a do <b>Windows</b> (NTFS) e a de <b>recuperação</b>.</p>
    <p>Depois de um upgrade, a versão antiga fica na pasta <code>Windows.old</code>. Na maioria dos casos, dá para voltar atrás em até <b>10 dias</b>.</p>
    <p><b>Muitos PCs iguais?</b> O <code>Sysprep</code> prepara uma instalação para virar imagem, retirando o que é só daquela máquina, como o identificador de segurança (SID) e os drivers instalados.</p>`,
  banco: [
    [1, 'O que é o kernel?', 'O núcleo do sistema operacional', [['O programa que navega na internet', 'Esse é o navegador.'], ['O autoteste da placa-mãe', 'Esse é o POST.'], ['A tela de configuração do firmware', 'Essa é o setup.']], ['Kernel significa núcleo.', 'Ele controla processador, memória e dispositivos, e atende aos pedidos dos programas.']],
    [1, 'Qual é a quantidade mínima de RAM exigida pelo Windows 11?', '4 GB', [['1 GB', 'Era o mínimo do Windows 10 de 32 bits.'], ['2 GB', 'Era o mínimo do Windows 10 de 64 bits.'], ['16 GB', 'É confortável, mas não é o mínimo.']], ['A lista oficial pede 4 GB de RAM e 64 GB de armazenamento.', 'Esse é o mínimo para instalar. Para trabalhar bem, use mais.'], '4 de RAM, 64 de disco, TPM 2.0.'],
    [2, 'Qual tipo de instalação mantém os programas e os arquivos do usuário?', 'Atualização (upgrade)', [['Instalação limpa com formatação', 'Apaga o conteúdo da partição.'], ['Instalação em disco novo', 'O disco novo começa vazio.'], ['Instalação em máquina virtual', 'Cria um sistema separado, sem os seus programas.']], ['Upgrade é instalar por cima da versão anterior.', 'Ele preserva o que existe, mas o backup continua indispensável.']],
    [2, 'Uma empresa precisa colocar os PCs em um domínio. Qual edição do Windows 11 não permite isso?', 'Home', [['Pro', 'Permite entrar em domínio.'], ['Enterprise', 'É feita para empresas e permite.'], ['Pro Education', 'Também permite.']], ['Domínio é uma rede administrada de forma central.', 'A edição Home é para uso doméstico e não traz esse recurso.']],
    ce(2, 'O Windows 11 tem versão de 32 bits para computadores antigos.', false, ['O Windows 11 exige processador de 64 bits.', 'O último Windows para PCs com edição de 32 bits foi o 10.', 'Programas de 32 bits ainda funcionam no Windows 11.']),
    ce(2, 'Com o Windows 10 fora do suporte, os computadores que o usam param de ligar.', false, ['Fim do suporte significa fim das correções normais, não do funcionamento.', 'O risco cresce com o tempo: falhas novas ficam sem conserto, a não ser no programa de atualizações estendidas.']),
    [3, 'O instalador do Windows não mostra nenhum disco, mas o disco aparece no setup da UEFI. Qual é a solução mais provável?', 'Carregar o driver da controladora de armazenamento', [['Trocar o monitor por um compatível', 'O monitor não afeta a detecção do disco.'], ['Ativar a cópia do Windows com a chave', 'A ativação não depende disso e vem depois.'], ['Desfragmentar o disco antes de instalar', 'Não resolve a falta de reconhecimento.']], ['O setup enxerga o disco: ele está ligado e funcionando.', 'O instalador não enxerga: falta a ele o "tradutor" para a controladora.', 'Baixe o driver do fabricante, coloque no pendrive e use a opção de carregar driver.']],
    [3, 'Qual recurso existe no Windows 11 Pro e não no Home?', 'Receber conexões da Área de Trabalho Remota', [['Usar o Explorador de Arquivos', 'Existe em todas as edições.'], ['Conectar-se à rede Wi-Fi', 'Existe em todas as edições.'], ['Instalar programas da Microsoft Store', 'Existe em todas as edições.']], ['O Home consegue acessar outro PC pela Área de Trabalho Remota.', 'Mas para ser acessado é preciso ter a edição Pro ou superior.']],
    [2, 'Para que serve a pasta <code>Windows.old</code>?', 'Permitir a volta à versão anterior por um tempo limitado', [['Guardar os programas de 32 bits', 'Eles ficam em Program Files (x86).'], ['Armazenar os pontos de restauração', 'Eles ficam em outra área, oculta, do sistema.'], ['Manter uma cópia de segurança permanente', 'O Windows apaga essa pasta depois de um tempo.']], ['Ela aparece depois de um upgrade ou de instalar por cima sem formatar.', 'Na maioria dos casos, o prazo para voltar é de 10 dias.']],
    [3, 'Em um PC com UEFI, qual partição guarda os arquivos de boot, e em qual sistema de arquivos?', 'EFI, em FAT32', [['Recuperação, em NTFS', 'Ela guarda o ambiente de recuperação (WinRE).'], ['MSR, em exFAT', 'A MSR é um espaço reservado, sem sistema de arquivos comum.'], ['Windows (C:), em NTFS', 'Ali ficam o sistema, os programas e os dados.']], ['O firmware UEFI precisa ler essa partição antes de o Windows existir na memória.', 'Por isso ela usa FAT32, que a UEFI sabe ler.']],
    [3, 'Uma equipe vai instalar a mesma imagem do Windows em 50 PCs. Qual ferramenta prepara a instalação modelo?', cod('sysprep'), [[cod('chkdsk'), 'Verifica o disco.'], [cod('msconfig'), 'Ajusta a inicialização de um PC.'], [cod('winver'), 'Mostra a versão do Windows.']], ['Cada Windows tem identificadores próprios, que não devem ser clonados.', 'O Sysprep generaliza a instalação: remove esses dados antes de capturar a imagem.']]
  ],
  extra(el) { TI.ordenar(el, 'Instalação limpa, na ordem', ['Fazer backup dos arquivos', 'Criar o pendrive de instalação', 'Dar boot pelo pendrive', 'Escolher ou criar a partição', 'Copiar os arquivos e reiniciar', 'Criar a conta de usuário', 'Instalar atualizações e drivers']); }
};

// ================= INTERFACE E ATALHOS =================
const TECLAS = [['Win + E', 'Abre o Explorador de Arquivos', 'E de Explorador.'], ['Win + L', 'Bloqueia o computador', 'L de lock, trancar.'], ['Win + D', 'Mostra a área de trabalho', 'D de desktop.'], ['Win + R', 'Abre a caixa Executar', 'R de run, executar.'], ['Win + I', 'Abre as Configurações', 'É o mesmo app da engrenagem do menu Iniciar.'], ['Win + V', 'Mostra o histórico da área de transferência', 'V, como em Ctrl + V.'], ['Win + Shift + S', 'Captura parte da tela', 'S de screenshot, captura.'], ['Ctrl + Shift + Esc', 'Abre o Gerenciador de Tarefas', 'Vai direto, sem passar por menu.'], ['Alt + Tab', 'Alterna entre janelas abertas', 'Segure Alt e toque Tab.'], ['Alt + F4', 'Fecha a janela ativa', 'Na área de trabalho, abre a janela de desligar.'], ['F2', 'Renomeia o item selecionado', 'Funciona em arquivos e pastas.'], ['Shift + Delete', 'Exclui sem passar pela Lixeira', 'Pede confirmação, mas não dá para restaurar pela Lixeira.'], ['Ctrl + Z', 'Desfaz a última ação', 'Vale também para arquivos movidos no Explorador.'], ['Win + X', 'Abre o menu com ferramentas do sistema', 'É o mesmo do botão direito no Iniciar.']];
const interfaceWin = {
  id: 'atalhos', nome: 'Área de trabalho e atalhos',
  texto: `<p>A <b>área de trabalho</b> é a tela principal. Embaixo fica a <b>barra de tarefas</b>, com o menu Iniciar, os programas fixados ou abertos e, à direita, a hora e os ícones de rede e som.</p>
    <h3>Janelas</h3>
    <ul><li><b>Minimizar</b> esconde a janela, mas o programa continua aberto.</li><li><b>Maximizar</b> ocupa a tela inteira.</li><li><b>Encaixar:</b> <code>Win + ←</code> ou <code>Win + →</code> coloca a janela em metade da tela.</li></ul>
    <h3>Atalhos que mais ajudam</h3>
    ${tab(['Teclas', 'O que faz'], TECLAS.map(x => [cod(x[0]), x[1]]))}
    <p class="regra"><b>Atalho (ícone com seta)</b> é só um caminho para o programa. Apagar o atalho <b>não</b> desinstala nada.</p>
    <h3>Configurações e Painel de Controle</h3>
    <p>O app <b>Configurações</b> reúne a maior parte dos ajustes atuais. O <b>Painel de Controle</b>, mais antigo, ainda existe para algumas opções.</p>
    <p><b>Suspender</b> mantém tudo na RAM, gastando pouca energia. <b>Hibernar</b> grava a RAM no disco e desliga.</p>
    <h3>Também vale conhecer</h3>
    <ul><li><b>Áreas de trabalho virtuais:</b> <code>Win + Tab</code> mostra todas e <code>Win + Ctrl + D</code> cria uma nova.</li><li><b>Projetar</b> (<code>Win + P</code>): duplicar ou estender a tela.</li><li><b>Acessibilidade:</b> Lupa amplia, Narrador lê a tela e o Teclado Virtual digita com o mouse.</li></ul>`,
  banco: [
    [1, 'Qual atalho bloqueia o computador?', cod('Win + L'), [[cod('Win + E'), 'Abre o Explorador de Arquivos.'], [cod('Win + D'), 'Mostra a área de trabalho.'], [cod('Alt + F4'), 'Fecha a janela ativa.']], ['L vem de lock, trancar.', 'Use sempre que sair da mesa: os programas continuam abertos, mas ninguém entra sem a senha.']],
    [1, 'O que acontece ao apagar um ícone de atalho da área de trabalho?', 'Só o atalho some; o programa continua instalado', [['O programa é desinstalado junto', 'Para desinstalar, use Configurações, em Aplicativos.'], ['Os arquivos criados no programa somem', 'O atalho não tem relação com os seus arquivos.'], ['O Windows impede a exclusão', 'O atalho pode ser apagado normalmente.']], ['O atalho é um arquivo pequeno que aponta para o programa.', 'É como jogar fora a placa: o prédio continua lá.']],
    [2, 'Qual atalho abre o Gerenciador de Tarefas diretamente?', cod('Ctrl + Shift + Esc'), [[cod('Ctrl + Alt + Del'), 'Abre uma tela com opções, e o Gerenciador é uma delas.'], [cod('Win + Tab'), 'Mostra as janelas e as áreas de trabalho virtuais.'], [cod('Ctrl + Esc'), 'Abre o menu Iniciar.']], ['A palavra importante é "diretamente".', 'Ctrl + Alt + Del chega lá, mas com um passo a mais.']],
    [2, 'Qual é a diferença entre suspender e hibernar?', 'Suspender mantém tudo na RAM; hibernar grava no disco', [['Suspender fecha os programas; hibernar mantém abertos', 'Os dois preservam os programas abertos.'], ['Suspender grava no disco; hibernar mantém na RAM', 'Está invertido.'], ['Suspender desliga a tela; hibernar reinicia o PC', 'Hibernar não reinicia: desliga guardando o estado.']], ['A RAM precisa de energia para guardar dados.', 'Suspenso, o PC gasta um pouco e volta rápido.', 'Hibernado, o conteúdo está no disco e o PC pode ficar sem energia.'], 'Suspender: RAM. Hibernar: HD ou SSD.'],
    ce(2, 'Minimizar uma janela encerra o programa e libera a memória dele.', false, ['Minimizar só tira a janela da vista.', 'O programa segue aberto na RAM. Para encerrar, feche a janela.']),
    [2, 'Você copiou três textos diferentes e quer colar o primeiro. Qual atalho ajuda?', cod('Win + V'), [[cod('Ctrl + V'), 'Cola só o último item copiado.'], [cod('Ctrl + Z'), 'Desfaz a última ação.'], [cod('Win + P'), 'Escolhe o modo de projeção de tela.']], ['A área de transferência guarda, por padrão, só o último item.', 'Com o histórico ativado, Win + V mostra os itens anteriores para escolher.']],
    ce(3, 'Pressionar Alt + F4 na área de trabalho, sem janela ativa, abre a opção de desligar o Windows.', true, ['Alt + F4 fecha o que está em primeiro plano.', 'Se nenhuma janela está ativa, o que resta "fechar" é o próprio Windows.']),
    [3, 'Na caixa Executar, qual comando mostra a versão e a compilação do Windows?', cod('winver'), [[cod('msconfig'), 'Abre a Configuração do Sistema.'], [cod('regedit'), 'Abre o Editor do Registro.'], [cod('control'), 'Abre o Painel de Controle.']], ['Abra com Win + R.', 'winver junta "Windows" e "version". A janela mostra a versão, como 25H2 ou 26H2.']],
    [2, 'Você vai apresentar slides no projetor e quer ver suas anotações só no notebook. Qual modo do <code>Win + P</code> escolher?', 'Estender', [['Duplicar', 'As duas telas mostrariam a mesma coisa.'], ['Somente segunda tela', 'O notebook ficaria apagado.'], ['Somente tela do computador', 'Nada apareceria no projetor.']], ['Estender transforma as duas telas em uma área contínua.', 'Assim, cada tela mostra um conteúdo diferente.']],
    [1, 'Qual recurso de acessibilidade lê em voz alta o que está na tela?', 'Narrador', [['Lupa', 'Amplia partes da tela.'], ['Teclado Virtual', 'Mostra teclas para clicar.'], ['Alto contraste', 'Muda as cores para facilitar a leitura.']], ['O Narrador é o leitor de tela do Windows.', 'Ele ajuda pessoas cegas ou com baixa visão.']]
  ],
  geradores: [
    nv => { const [t, f, d] = pick(TECLAS), out = TI.embaralhar(TECLAS.filter(x => x[0] !== t)).slice(0, 3);
      return nv < 3 ? { nv, q: `O que faz o atalho ${cod(t)}?`, certa: f, erradas: out.map(x => [x[1], `Esse é o ${cod(x[0])}.`]), passos: [`${cod(t)}: <mark>${f.toLowerCase()}</mark>.`, d] }
        : { nv, q: `Qual atalho faz isto: ${f.toLowerCase()}?`, certa: cod(t), erradas: out.map(x => [cod(x[0]), x[1] + '.']), passos: [`É o <mark>${cod(t)}</mark>.`, d] }; }
  ]
};

// ================= ARQUIVOS E PASTAS =================
const EXT = [['.docx', 'documento do Word'], ['.xlsx', 'planilha do Excel'], ['.pptx', 'apresentação do PowerPoint'], ['.exe', 'programa executável'], ['.zip', 'arquivo compactado'], ['.png', 'imagem'], ['.mp4', 'vídeo'], ['.mp3', 'áudio'], ['.txt', 'texto simples'], ['.bat', 'arquivo de comandos em lote']];
const arquivos = {
  id: 'arquivos', nome: 'Arquivos, pastas e caminhos',
  texto: `<p>O <b>Explorador de Arquivos</b> (<code>Win + E</code>) organiza tudo em unidades, pastas e arquivos. O <b>caminho</b> mostra o endereço completo:</p>
    <p class="regra"><code>C:\\Users\\Ana\\Documents\\nota.txt</code><br>unidade <b>C:</b>, pastas separadas por <b>\\</b>, nome <b>nota</b> e extensão <b>.txt</b></p>
    <h3>Nome e extensão</h3>
    <ul><li>A <b>extensão</b> diz ao Windows qual programa abre o arquivo. Trocar a extensão <b>não converte</b> o conteúdo.</li><li>Caracteres proibidos em nomes: <code>\\ / : * ? " &lt; &gt; |</code></li><li>Windows não diferencia maiúsculas de minúsculas: <code>Nota.txt</code> e <code>nota.txt</code> são o mesmo nome.</li></ul>
    <h3>Copiar, mover e arrastar</h3>
    ${tab(['Ação ao arrastar', 'Resultado'], [['Para a mesma unidade', 'Move'], ['Para outra unidade', 'Copia'], ['Segurando Ctrl', 'Sempre copia'], ['Segurando Shift', 'Sempre move'], ['Segurando Alt ou Ctrl + Shift', 'Cria um atalho']])}
    <h3>Pesquisa com curingas</h3>
    <ul><li><code>*</code> vale por qualquer quantidade de caracteres: <code>*.pdf</code> acha todos os PDFs.</li><li><code>?</code> vale por um caractere: <code>foto?.png</code> acha foto1.png, mas não foto10.png. No fim do nome, o comando <code>dir</code> também aceita nenhum: <code>foto?.png</code> acha foto.png.</li></ul>
    <h3>Lixeira</h3>
    <p>Recebe o que você apaga do disco interno. Arquivos apagados de <b>pendrive</b>, em geral, ou de <b>pasta de rede</b> não passam por ela.</p>
    <h3>Pastas do sistema</h3>
    ${tab(['Pasta', 'Guarda'], [[cod('C:\\Windows'), 'O sistema'], [cod('C:\\Program Files'), 'Programas de 64 bits'], [cod('C:\\Program Files (x86)'), 'Programas de 32 bits'], [cod('C:\\Users'), 'Os perfis dos usuários']])}
    <h3>Outros detalhes</h3>
    <ul><li><b>Selecionar:</b> <code>Ctrl</code> + clique pega itens alternados; <code>Shift</code> + clique pega um intervalo.</li><li><b>Atributos:</b> Somente leitura e Oculto. Para ver ocultos, use o menu Exibir.</li><li><b>Biblioteca:</b> reúne várias pastas em uma só visão, mas não guarda os arquivos.</li><li><b>Nomes reservados:</b> <code>CON</code>, <code>PRN</code>, <code>AUX</code>, <code>NUL</code>, <code>COM1</code> e <code>LPT1</code> não podem nomear arquivos.</li></ul>`,
  banco: [
    [1, 'Em <code>C:\\Aulas\\redes.pdf</code>, qual é a extensão?', cod('.pdf'), [[cod('C:'), 'É a unidade.'], [cod('Aulas'), 'É a pasta.'], [cod('redes'), 'É o nome do arquivo.']], ['A extensão vem depois do último ponto.', 'Ela indica o tipo do arquivo: aqui, um PDF.']],
    [1, 'Qual destes nomes o Windows não aceita?', cod('nota 1/2.txt'), [[cod('nota_final.txt'), 'O sublinhado é permitido.'], [cod('nota-final.txt'), 'O hífen é permitido.'], [cod('nota (1).txt'), 'Espaço e parênteses são permitidos.']], ['São proibidos: \\ / : * ? " &lt; &gt; |', 'A barra separa pastas em caminhos, então não pode fazer parte de um nome.']],
    [2, 'Você arrasta um arquivo de uma pasta para outra, as duas na unidade C:, sem apertar nenhuma tecla. O que acontece?', 'O arquivo é movido', [['O arquivo é copiado', 'Isso ocorre entre unidades diferentes ou com Ctrl.'], ['Um atalho é criado', 'Para isso, segure Alt.'], ['O arquivo é compactado', 'Arrastar não compacta.']], ['Origem e destino estão na mesma unidade.', 'Nesse caso, o padrão é mover.'], 'Mesma unidade move. Outra unidade copia.'],
    [2, 'Renomear <code>foto.png</code> para <code>foto.jpg</code> faz o quê?', 'Muda só o nome; o conteúdo continua PNG', [['Converte a imagem para JPG', 'Converter exige um programa que regrave a imagem.'], ['Apaga o conteúdo do arquivo', 'O conteúdo não é alterado.'], ['Reduz o tamanho da imagem', 'Nenhum dado foi modificado.']], ['A extensão é uma etiqueta.', 'Trocar a etiqueta não muda o que está dentro.', 'Alguns programas até abrem, porque leem o conteúdo; outros mostram erro.']],
    [2, 'Qual pesquisa encontra <code>prova1.docx</code> e <code>prova2.docx</code>, mas não <code>prova10.docx</code>?', cod('prova?.docx'), [[cod('prova*.docx'), 'O asterisco aceita qualquer quantidade, então traz também a prova10.'], [cod('*.docx'), 'Traz todos os documentos do Word.'], [cod('prova.docx'), 'Só acha o nome exato, sem número.']], ['Cada interrogação vale por um só caractere.', 'Em "prova10" há dois caracteres depois de "prova", então fica de fora.'], '* é muitos. ? é um só.'],
    ce(2, 'Um arquivo apagado de uma pasta de rede vai para a Lixeira do seu computador.', false, ['A Lixeira guarda itens dos discos locais.', 'Na rede, a exclusão é direta. A saída é o backup ou as versões anteriores no servidor.']),
    ce(3, 'Na mesma pasta do Windows, podem existir os arquivos Relatorio.txt e relatorio.txt.', false, ['Por padrão, o Windows guarda as maiúsculas, mas não diferencia na comparação.', 'Para ele, os dois nomes são iguais. No Linux, seriam dois arquivos.']),
    [3, 'Um arquivo se chama <code>boleto.pdf.exe</code>. O que ele é de verdade?', 'Um programa, possivelmente malicioso', [['Um PDF com nome repetido', 'Vale a última extensão, que é .exe.'], ['Um PDF compactado pelo Windows', 'Compactado seria .zip, por exemplo.'], ['Um PDF protegido por senha', 'A senha não muda a extensão.']], ['O que conta é a última extensão: .exe, um programa.', 'Se o Windows oculta extensões conhecidas, aparece só "boleto.pdf". Golpistas usam isso.', 'No Explorador, ative a exibição das extensões de nomes de arquivos.']],
    [1, 'Como selecionar três arquivos que não estão um ao lado do outro?', 'Segurar Ctrl e clicar em cada um', [['Segurar Shift e clicar no primeiro e no último', 'Isso seleciona também tudo o que está no meio.'], ['Segurar Alt e clicar em cada um', 'Alt + clique duplo abre as propriedades.'], ['Pressionar Ctrl + A', 'Isso seleciona todos os itens da pasta.']], ['Ctrl soma um item por vez à seleção.', 'Shift pega um intervalo contínuo.'], 'Ctrl: um a um. Shift: do primeiro ao último.'],
    [2, 'Em um Windows de 64 bits, onde fica, por padrão, um programa de 32 bits?', cod('C:\\Program Files (x86)'), [[cod('C:\\Program Files'), 'É a pasta dos programas de 64 bits.'], [cod('C:\\Windows\\System32'), 'Apesar do nome, guarda arquivos do sistema de 64 bits.'], [cod('C:\\Users'), 'Guarda os perfis dos usuários.']], ['x86 é o nome da arquitetura de 32 bits.', 'O Windows separa as duas famílias para não misturar os arquivos.']],
    ce(3, 'Apagar um arquivo que aparece em uma Biblioteca apaga só a visualização; o arquivo continua na pasta de origem.', false, ['A Biblioteca não guarda cópias: ela mostra os arquivos verdadeiros.', 'Apagar por ali apaga o próprio arquivo. O que não apaga nada é retirar a pasta da Biblioteca.'])
  ],
  geradores: [
    nv => { const [e, d] = pick(EXT), out = TI.embaralhar(EXT.filter(x => x[0] !== e)).slice(0, 3);
      return { nv: Math.min(nv, 2), q: `Um arquivo com extensão ${cod(e)} é, normalmente, o quê?`, certa: d[0].toUpperCase() + d.slice(1), erradas: out.map(x => [x[1][0].toUpperCase() + x[1].slice(1), `A extensão seria, por exemplo, ${x[0]}.`]), passos: [`${cod(e)} indica <mark>${d}</mark>.`, 'A extensão diz ao Windows qual programa deve abrir o arquivo.'] }; }
  ],
  extra(el) {
    let d = 0, k = 0; const K = ['Nenhuma', 'Ctrl', 'Shift', 'Alt'];
    const des = f => { const r = k === 1 ? 'Copia' : k === 2 ? 'Move' : k === 3 ? 'Cria um atalho' : d ? 'Copia' : 'Move';
      el.innerHTML = `<h2>O que acontece ao arrastar?</h2><p class="dica">Você está arrastando <code>C:\\Aulas\\nota.txt</code>. Escolha o destino e a tecla.</p><div class="chips ds">${['C:\\Provas', 'E:\\ (pendrive)'].map((x, i) => `<button type="button" aria-pressed="${i === d}">${x}</button>`).join('')}</div><div class="chips tc" style="margin-top:8px">${K.map((x, i) => `<button type="button" aria-pressed="${i === k}">${x}</button>`).join('')}</div>
        <div class="saida" aria-live="polite"><b>${r}</b><p>${k ? `Com ${K[k]}, o resultado é sempre esse, em qualquer unidade.` : d ? 'A unidade é diferente: sem tecla, o Windows copia.' : 'A unidade é a mesma: sem tecla, o Windows move.'}</p><p>Em <code>C:\\Aulas</code>: ${r === 'Move' ? 'o arquivo não está mais lá.' : 'o arquivo continua lá.'}<br>Em <code>${d ? 'E:\\' : 'C:\\Provas'}</code>: ${r === 'Cria um atalho' ? 'há um atalho.' : 'há o arquivo.'}</p></div>`;
      [['.ds', i => d = i], ['.tc', i => k = i]].forEach(([s, fn]) => el.querySelectorAll(s + ' button').forEach((b, i) => b.onclick = () => { fn(i); des([s, i]); }));
      if (f) el.querySelectorAll(f[0] + ' button')[f[1]].focus({ preventScroll: true }); };
    des();
  }
};

// ================= SISTEMAS DE ARQUIVOS =================
const sistemas = {
  id: 'ntfs', nome: 'NTFS, FAT32 e exFAT',
  texto: `<p>O <b>sistema de arquivos</b> é o jeito de organizar os dados no disco: onde cada arquivo começa, o tamanho, o nome e quem pode abrir. Ele é escolhido ao <b>formatar</b>.</p>
    ${tab(['', 'FAT32', 'exFAT', 'NTFS'], [['Maior arquivo', '4 GB', 'Enorme', 'Enorme'], ['Permissões por usuário', 'Não', 'Não', 'Sim'], ['Journaling (registro de mudanças)', 'Não', 'Não', 'Sim'], ['Funciona em outros aparelhos', 'Quase todos', 'A maioria dos atuais', 'Limitado fora do Windows'], ['Melhor para', 'Aparelhos antigos', 'Pendrive e cartão', 'Disco do Windows']])}
    <p class="regra">Pendrive com espaço livre recusou um arquivo de 5 GB? Ele está em <b>FAT32</b>.</p>
    <h3>O que o NTFS oferece</h3>
    <ul><li><b>Permissões (ACL):</b> quem lê, altera ou controla cada arquivo.</li><li><b>Journaling:</b> anota as mudanças e se recupera melhor de quedas de energia.</li><li><b>Compactação, cotas de disco e EFS</b> (criptografia por arquivo).</li><li><b>Clusters</b> de 4 KB por padrão, na maioria dos discos.</li></ul>
    <h3>Formatar e particionar</h3>
    <ul><li><b>Partição:</b> divisão do disco. Cada uma pode ter o seu sistema de arquivos.</li><li><b>Formatação rápida:</b> refaz o índice, sem verificar o disco nem apagar os dados de verdade.</li><li><b>Formatação completa:</b> também procura setores defeituosos e grava zeros no volume inteiro. Demora mais.</li></ul>
    <p>Para passar de FAT32 a NTFS sem apagar os dados, existe <code>convert E: /fs:ntfs</code>. O caminho de volta exige formatar.</p>
    <p><b>ReFS</b> é outro sistema da Microsoft, voltado a servidores e grandes volumes. No NTFS, um mesmo arquivo não pode usar <b>compactação e EFS</b> ao mesmo tempo.</p>`,
  banco: [
    [1, 'Qual é o tamanho máximo de um arquivo em FAT32?', '4 GB', [['2 GB', 'É o limite de versões mais antigas, como o FAT16 em muitos usos.'], ['32 GB', 'É um limite antigo do Windows para formatar a partição, não o arquivo.'], ['2 TB', 'Refere-se ao volume, não ao arquivo.']], ['O FAT32 anota o tamanho do arquivo em 32 bits.', '2<sup>32</sup> bytes = 4 GB. Na conta exata, 1 byte a menos.']],
    [1, 'Qual sistema de arquivos é o padrão do disco onde o Windows fica instalado?', 'NTFS', [['FAT32', 'Não tem permissões nem aceita arquivos grandes.'], ['ext4', 'É comum no Linux.'], ['APFS', 'É usado nos aparelhos da Apple.']], ['O Windows precisa de permissões e de recuperação após falhas.', 'Entre os sistemas comuns, o NTFS oferece as duas coisas.']],
    [2, 'Um pendrive de 64 GB vazio recusa um vídeo de 6 GB. Qual é a causa provável?', 'O pendrive está em FAT32', [['O pendrive está em exFAT', 'O exFAT aceita arquivos bem maiores que 6 GB.'], ['O pendrive está em NTFS', 'O NTFS também aceita.'], ['A porta USB é lenta', 'A cópia demoraria, mas não seria recusada.']], ['Há espaço livre, então o limite é por arquivo.', 'O FAT32 para em 4 GB por arquivo.', 'Solução: copiar os dados e formatar em exFAT.']],
    [2, 'Você quer usar o mesmo pendrive no Windows e no Mac, com arquivos de 10 GB. Qual escolher?', 'exFAT', [['FAT32', 'Não aceita arquivo acima de 4 GB.'], ['NTFS', 'O Mac lê, mas não grava nele por padrão.'], ['ext4', 'Nem o Windows nem o Mac abrem direto.']], ['São duas exigências: arquivo grande e leitura e gravação nos dois sistemas.', 'O exFAT atende às duas.']],
    [2, 'O que é journaling?', 'O registro das mudanças antes de concluí-las', [['A cópia automática dos arquivos para a nuvem', 'Isso é sincronização ou backup.'], ['A divisão do disco em várias partições', 'Isso é particionamento.'], ['A criptografia de cada arquivo do disco', 'Isso é o EFS, ou o BitLocker para a unidade toda.']], ['Journal quer dizer diário.', 'O sistema anota o que vai mudar na estrutura do disco.', 'Se faltar energia no meio, ele consulta o diário e volta a um estado consistente.']],
    ce(2, 'A formatação rápida verifica todo o disco em busca de setores defeituosos.', false, ['A rápida só refaz a estrutura do sistema de arquivos.', 'Quem procura setores ruins é a formatação completa, por isso ela demora.']),
    ce(3, 'O comando convert transforma NTFS em FAT32 sem perder dados.', false, ['O convert só vai em um sentido: de FAT ou FAT32 para NTFS.', 'Para voltar, é preciso copiar os dados, formatar e trazer de volta.']),
    [3, 'Qual recurso do NTFS limita quanto espaço cada usuário pode ocupar?', 'Cotas de disco', [['Journaling', 'Serve para recuperação após falhas.'], ['ACL', 'Define quem acessa, não quanto ocupa.'], ['Compactação', 'Reduz o tamanho dos arquivos, sem impor limite.']], ['Cota é uma parcela reservada.', 'O administrador define o limite e o aviso, por volume e por usuário.']],
    ce(3, 'No NTFS, um arquivo pode ficar compactado e criptografado com EFS ao mesmo tempo.', false, ['São dois atributos que se excluem.', 'Ao marcar um, o Windows desmarca o outro.']),
    [3, 'Qual sistema de arquivos da Microsoft foi criado com foco em resiliência e grandes volumes, principalmente em servidores?', 'ReFS', [['exFAT', 'É voltado a pendrives e cartões.'], ['FAT32', 'É antigo e tem limite de 4 GB por arquivo.'], ['ext4', 'É do mundo Linux, não da Microsoft.']], ['ReFS vem de Resilient File System: sistema resiliente.', 'Ele verifica a integridade dos dados e é comum em servidores.']],
    [2, 'Você vai doar um HD externo e fez só a formatação rápida. Por que alguém ainda pode recuperar os seus arquivos?', 'Porque ela refaz o índice, sem apagar os dados', [['Porque ela copia os arquivos para a Lixeira', 'Formatar não usa a Lixeira.'], ['Porque ela só funciona em discos internos', 'Ela também funciona em discos externos e pendrives.'], ['Porque ela converte o disco para FAT32', 'O sistema de arquivos é você quem escolhe ao formatar.']], ['Pense em um livro: a rápida arranca o sumário, mas as páginas continuam lá.', 'A completa grava zeros no volume inteiro, por cima do que havia.'], 'Rápida: some o índice. Completa: somem os dados.']
  ],
  geradores: [
    nv => { const cl = nv === 1 ? 4 : pick([4, 8, 16, 32]), n = rnd(2, 9), sob = rnd(1, cl - 1), tam = (n - 1) * cl + sob, oc = n * cl, perg = nv === 3;
      return { nv, q: `Um arquivo de ${tam} KB está em um disco com clusters de ${cl} KB. ${perg ? 'Quanto espaço fica sem uso no último cluster?' : 'Quanto espaço ele ocupa no disco?'}`, certa: perg ? `${oc - tam} KB` : `${oc} KB`,
        erradas: perg ? [[`${sob} KB`, 'É a parte usada do último cluster.'], [`${cl} KB`, 'É o cluster inteiro.'], ['0 KB', 'Só não sobraria se o tamanho fosse múltiplo do cluster.'], [`${oc} KB`, 'É todo o espaço ocupado no disco.']] : [[`${tam} KB`, 'É o tamanho do arquivo. O disco reserva clusters inteiros.'], [`${oc - cl} KB`, 'Falta um cluster: não cabe tudo.'], [`${oc + cl} KB`, 'Sobra um cluster inteiro.'], [`${tam + cl} KB`, 'Não se soma o arquivo ao cluster.']],
        passos: [`Divida: ${tam} ÷ ${cl} = ${fmt(tam / cl)}. Arredonde para cima: ${n} clusters.`, `Espaço ocupado: ${n} × ${cl} = ${perg ? oc + ' KB' : `<mark>${oc} KB</mark>`}.`, ...(perg ? [`Sobra: ${oc} − ${tam} = <mark>${oc - tam} KB</mark>`] : [])] }; }
  ],
  extra(el) {
    el.innerHTML = `<h2>Qual formato escolher?</h2><p class="dica">Responda e veja a recomendação.</p><div class="form"><label>Onde vai usar<select id="fu"><option value="w">Disco interno do Windows</option><option value="p">Pendrive ou HD externo</option></select></label><label>Maior arquivo (GB)<input id="fg" type="number" min="0" value="2"></label><label>Outros aparelhos<select id="fo"><option value="n">Só Windows</option><option value="m">Mac, Linux ou TV atual</option><option value="a">Aparelho antigo</option></select></label></div><div class="saida" aria-live="polite"></div>`;
    const v = i => el.querySelector('#' + i).value;
    const des = () => { const g = +v('fg') || 0, [n, p] = v('fu') === 'w' ? ['NTFS', 'O disco do Windows precisa de permissões e journaling.'] : v('fo') === 'a' ? g >= 4 ? ['Sem solução direta', 'O aparelho antigo costuma ler só FAT32, que não aceita arquivo de 4 GB ou mais. Divida o arquivo ou use outro aparelho.'] : ['FAT32', 'É o mais aceito por aparelhos antigos, e o arquivo cabe no limite.'] : ['exFAT', v('fo') === 'm' ? 'Aceita arquivos grandes e funciona em sistemas diferentes. Em TVs, confira o manual.' : 'Aceita arquivos grandes e é leve para mídia removível. Se precisar de permissões, use NTFS.'];
      el.querySelector('.saida').innerHTML = `<b>${n}</b><p>${p}</p>`; };
    el.oninput = des; des();
  }
};

// ================= USUÁRIOS =================
const usuarios = {
  id: 'usuarios', nome: 'Contas de usuário e UAC',
  texto: `<p>Cada pessoa deve ter a própria conta. Assim, cada uma tem os seus arquivos, as suas configurações e o seu registro do que fez.</p>
    ${tab(['Tipo', 'Pode', 'Não pode'], [['Usuário padrão', 'Usar programas e mudar os próprios ajustes', 'Mudar o sistema ou ver os arquivos dos outros'], ['Administrador', 'Instalar programas, criar contas, mudar o sistema', 'Quase nada é bloqueado: por isso exige cuidado']])}
    <p class="regra"><b>Privilégio mínimo:</b> use conta padrão no dia a dia e a de administrador só quando precisar. Um vírus herda o poder de quem o executou.</p>
    <h3>UAC, a janela que pergunta</h3>
    <p>O <b>Controle de Conta de Usuário</b> aparece quando um programa quer mudar o sistema. O administrador <b>confirma</b>; o usuário padrão precisa da <b>senha de um administrador</b>.</p>
    <h3>De onde vem a conta</h3>
    <ul><li><b>Local:</b> existe só naquele computador.</li><li><b>Microsoft:</b> usa e-mail e sincroniza ajustes entre aparelhos.</li><li><b>De domínio:</b> criada no servidor da empresa (Active Directory) e válida em vários PCs.</li></ul>
    <h3>Grupos e perfil</h3>
    <p>Dê permissões a <b>grupos</b>, não a cada pessoa: quando alguém muda de setor, basta trocar de grupo. O <b>perfil</b> fica em <code>C:\\Users\\nome</code>, com Documentos, Área de Trabalho e a pasta oculta <code>AppData</code>.</p>
    <p><b>Windows Hello</b> permite entrar com PIN, rosto ou digital. O PIN vale só naquele aparelho.</p>
    <h3>Contas e grupos que já vêm prontos</h3>
    <ul><li>As contas internas <b>Administrador</b> e <b>Convidado</b> vêm <b>desativadas</b>. A conta criada na instalação é outra, colocada no grupo Administradores.</li><li><b>Operadores de Cópia</b> fazem backup mesmo sem permissão nos arquivos.</li><li><b>Usuários da Área de Trabalho Remota</b> podem entrar pela rede.</li></ul>
    <p>Com o UAC ligado, até o administrador roda os programas com poder comum. A elevação só acontece depois da confirmação.</p>
    <p>Para gerenciar: <code>netplwiz</code>, <code>lusrmgr.msc</code> (não existe no Home) ou <code>net user</code>.</p>`,
  banco: [
    [1, 'Qual tipo de conta é o mais indicado para o uso diário?', 'Usuário padrão', [['Administrador', 'Dá mais poder que o necessário e aumenta o estrago de um vírus.'], ['Convidado sem senha', 'Não identifica quem usou.'], ['Uma conta única para todos', 'Mistura arquivos e impede saber quem fez o quê.']], ['Pense no princípio do privilégio mínimo.', 'Para navegar e escrever textos, a conta padrão basta.']],
    [1, 'Onde ficam, por padrão, os arquivos pessoais da usuária Ana?', cod('C:\\Users\\Ana'), [[cod('C:\\Windows\\Ana'), 'A pasta Windows guarda o sistema.'], [cod('C:\\Program Files\\Ana'), 'Essa pasta guarda programas instalados.'], [cod('C:\\Temp\\Ana'), 'Não é o local do perfil.']], ['Cada conta tem um perfil dentro de C:\\Users.', 'No Explorador em português, essa pasta aparece como "Usuários".']],
    [2, 'Um usuário padrão tenta instalar um programa que altera o sistema. O que o UAC faz?', 'Pede a senha de um administrador', [['Instala sem avisar nada', 'Isso anularia a proteção.'], ['Pede só um clique em "Sim"', 'Isso vale para quem já é administrador.'], ['Transforma a conta em administrador', 'A conta continua padrão.']], ['UAC é o Controle de Conta de Usuário.', 'O administrador só confirma. O usuário padrão precisa das credenciais de alguém autorizado.']],
    [2, 'Qual conta permite entrar em vários computadores da empresa com o mesmo usuário e senha?', 'Conta de domínio', [['Conta local', 'Só existe no computador em que foi criada.'], ['Conta de convidado', 'É limitada e local.'], ['Conta interna do sistema', 'É usada por serviços, não por pessoas.']], ['No domínio, as contas ficam em um servidor central.', 'O PC pergunta ao servidor se o usuário e a senha estão certos.']],
    ce(2, 'É melhor dar permissão a cada pessoa individualmente do que a grupos.', false, ['Com grupos, você configura uma vez e só inclui ou retira pessoas.', 'Com permissões individuais, é fácil esquecer acessos antigos.']),
    ce(2, 'O PIN do Windows Hello funciona em qualquer computador em que a conta Microsoft seja usada.', false, ['O PIN é criado em um aparelho e vale só nele.', 'Se alguém descobrir o PIN, ainda precisa do aparelho. Já a senha da conta serve em qualquer lugar.']),
    [3, 'Por que rodar um programa como administrador aumenta o risco?', 'Porque ele passa a poder alterar todo o sistema', [['Porque ele deixa de usar a memória RAM', 'O uso de memória não tem relação.'], ['Porque o antivírus é desinstalado', 'Isso não acontece ao elevar um programa.'], ['Porque o programa fica sem atualização', 'Atualização não depende desse modo.']], ['O programa recebe os mesmos poderes de quem o executa.', 'Como administrador, ele pode mexer em arquivos do Windows, serviços e outras contas.', 'Se for malicioso, o alcance é total.']],
    [3, 'Qual comando do Prompt lista as contas locais do computador?', cod('net user'), [[cod('ipconfig'), 'Mostra a configuração de rede.'], [cod('tasklist'), 'Lista os processos em execução.'], [cod('whoami'), 'Mostra só o usuário atual.']], ['O comando net administra contas, grupos e compartilhamentos.', 'net user sozinho lista as contas. net localgroup lista os grupos.']],
    ce(2, 'A conta interna chamada Convidado vem ativada por padrão no Windows 10 e no 11.', false, ['As contas internas Convidado e Administrador vêm desativadas.', 'Isso reduz a chance de alguém usá-las sem controle.']),
    [3, 'Um funcionário precisa fazer backup de todas as pastas, sem virar administrador. Em qual grupo local colocá-lo?', 'Operadores de Cópia', [['Convidados', 'Tem o acesso mais limitado.'], ['Administradores', 'Funcionaria, mas dá poder demais.'], ['Usuários da Área de Trabalho Remota', 'Só libera a entrada remota.']], ['Aplique o privilégio mínimo: só o necessário para a tarefa.', 'Esse grupo pode copiar e restaurar arquivos mesmo sem permissão direta neles.']],
    [3, 'Qual comando coloca a usuária maria no grupo Administradores?', cod('net localgroup Administradores maria /add'), [[cod('net user maria Administradores /add'), 'net user cria e altera contas, não o participante de um grupo.'], [cod('net localgroup maria Administradores /add'), 'O grupo vem antes do usuário.'], [cod('net use Administradores maria'), 'net use mapeia unidades de rede.']], ['localgroup trata de grupos locais.', 'O grupo vem antes do usuário. O /add pode vir antes ou depois do nome.', 'É preciso abrir o Prompt como administrador.']]
  ],
  extra(el) { TI.classificar(el, 'Precisa de administrador?', ['Usuário padrão consegue', 'Precisa de administrador'], [
    ['Trocar o papel de parede', 0, 'Muda só o próprio perfil.'], ['Criar outra conta de usuário', 1, 'Afeta o computador inteiro.'], ['Salvar um arquivo em Documentos', 0, 'A pasta é do próprio usuário.'], ['Apagar um arquivo em C:\\Windows', 1, 'É pasta do sistema.'], ['Instalar um driver baixado do site do fabricante', 1, 'O driver roda junto do sistema.'], ['Parar um serviço do Windows', 1, 'Serviços atendem a todos os usuários.'], ['Trocar a própria senha', 0, 'Cada um cuida da sua senha, se a empresa não impedir.'], ['Mudar o firewall do Windows', 1, 'Altera a proteção do computador todo.']]); }
};

// ================= PERMISSÕES =================
const NIV = ['Sem acesso', 'Leitura', 'Modificar', 'Controle total'], CNIV = ['Sem acesso', 'Leitura', 'Alteração', 'Controle total'];
const permissoes = {
  id: 'permissoes', nome: 'Permissões e compartilhamento',
  texto: `<p>Permissão responde a duas perguntas: <b>quem</b> acessa e <b>o que</b> pode fazer.</p>
    ${tab(['Permissão NTFS', 'Permite'], [['Leitura', 'Abrir e ver'], ['Ler e executar', 'Abrir e rodar programas'], ['Gravação', 'Criar e gravar dados'], ['Modificar', 'Ler, gravar e <b>excluir</b>'], ['Controle total', 'Tudo, inclusive <b>mudar permissões</b> e tomar posse']])}
    <h3>Três regras que resolvem quase tudo</h3>
    <ol><li><b>As permissões somam.</b> Se um grupo dá Leitura e outro dá Modificar, a pessoa pode Modificar.</li><li><b>Negar vence Permitir</b>, no mesmo nível.</li><li><b>O que é definido direto no item (explícito) vence o herdado</b> da pasta de cima.</li></ol>
    <h3>Pasta compartilhada na rede</h3>
    <p>Existem duas portas em sequência: a permissão de <b>compartilhamento</b> (Leitura, Alteração, Controle total) e a permissão <b>NTFS</b>.</p>
    <p class="regra">Pela rede, vale a <b>mais restritiva</b> das duas. Sentado no próprio PC, vale <b>só a NTFS</b>.</p>
    <p>O endereço de rede é <code>\\\\servidor\\pasta</code> (caminho UNC). Um <code>$</code> no fim do nome <b>oculta</b> o compartilhamento da lista, mas não o protege.</p>
    <h3>Copiar e mover no NTFS</h3>
    <p>A <b>cópia</b> é um arquivo novo: herda as permissões do destino. Ao <b>mover dentro do mesmo volume</b>, as permissões explícitas vão junto com o arquivo. Ao mover para <b>outro volume</b>, ele herda as do destino, como na cópia.</p>
    <h3>Por dentro</h3>
    <p>Cada arquivo tem um <b>proprietário</b> e uma lista de acesso, a <b>ACL</b>. Cada linha da lista é uma <b>ACE</b>: quem, Permitir ou Negar, e qual permissão.</p>
    <p>Negar uma permissão retira <b>só aquela</b>. Quem tem Modificar e recebe Negar Gravação ainda consegue ler.</p>
    <p>No Prompt, use <code>icacls</code>: <code>icacls D:\\Notas /grant Setor:(M)</code>. Siglas: F controle total, M modificar, RX ler e executar, R leitura, W gravação.</p>`,
  banco: [
    [1, 'Qual permissão NTFS permite mudar as permissões dos outros?', 'Controle total', [['Leitura', 'Só permite ver.'], ['Gravação', 'Permite gravar dados.'], ['Modificar', 'Permite ler, gravar e excluir, mas não mudar permissões.']], ['Modificar já inclui ler, gravar e excluir.', 'O que o Controle total acrescenta é mudar permissões e tomar posse.']],
    [1, 'Qual é o formato correto de um caminho de rede no Windows?', cod('\\\\servidor\\pasta'), [[cod('C:\\servidor\\pasta'), 'É um caminho local, na unidade C:.'], [cod('//servidor:pasta'), 'Os separadores estão errados para o Windows.'], [cod('http:\\\\servidor\\pasta'), 'Mistura endereço da web com caminho de rede.']], ['Esse formato se chama UNC.', 'Começa com duas barras invertidas, seguidas do nome do servidor e do compartilhamento.']],
    [2, 'Pela rede, Ana tem Controle total no compartilhamento e Leitura no NTFS. O que ela pode fazer?', 'Só ler', [['Tudo, pois Controle total é maior', 'As duas portas precisam permitir.'], ['Nada, pois há conflito', 'Conflito não bloqueia: vale a mais restritiva.'], ['Ler e gravar', 'O NTFS não permite gravar.']], ['Pela rede, as duas permissões são verificadas.', 'Vale a mais restritiva: entre Controle total e Leitura, é Leitura.']],
    [2, 'Rui está em dois grupos. Um permite Leitura e o outro permite Modificar. Qual é a permissão NTFS dele?', 'Modificar', [['Leitura', 'As permissões do mesmo tipo se somam; não vale a menor.'], ['Nenhuma', 'Não há Negar envolvido.'], ['Controle total', 'Nenhum grupo concede isso.']], ['Dentro do NTFS, as permissões dos grupos se somam.', 'Leitura + Modificar = Modificar, que já inclui a leitura.'], 'Grupos somam. Rede × NTFS: vale a mais restritiva.'],
    ce(2, 'Se Permitir e Negar forem definidos no mesmo nível para o mesmo usuário, vale o Negar.', true, ['O Windows avalia o Negar antes do Permitir no mesmo nível.', 'Use Negar com cuidado: em geral, basta não conceder a permissão.']),
    ce(2, 'Um compartilhamento com $ no fim do nome fica protegido contra qualquer acesso.', false, ['O cifrão só esconde o nome da lista da rede.', 'Quem souber o caminho e tiver permissão consegue entrar.']),
    [3, 'Uma pasta tem Negar herdado, mas o arquivo dentro dela tem Permitir explícito para o mesmo usuário. O que acontece?', 'O acesso é permitido', [['O acesso é negado, pois Negar sempre vence', 'Negar vence no mesmo nível. Aqui os níveis são diferentes.'], ['O Windows pede a senha do administrador', 'Isso é o UAC, outro mecanismo.'], ['O arquivo é apagado', 'Permissões não apagam arquivos.']], ['Compare os níveis: o Negar veio de cima; o Permitir está no próprio arquivo.', 'A permissão explícita tem prioridade sobre a herdada.', 'Por isso, "Negar sempre vence" é uma frase incompleta.']],
    [3, 'Uma pasta está compartilhada só com Leitura, e Bia tem Modificar no NTFS. Ela senta no próprio servidor e abre a pasta pelo disco. O que ela pode fazer?', 'Modificar', [['Só ler', 'A permissão de compartilhamento só vale pela rede.'], ['Nada', 'O NTFS concede Modificar a ela.'], ['Controle total', 'Nenhuma permissão concede isso.']], ['Ela está no local, não na rede.', 'A porta do compartilhamento não entra na conta.', 'Sobra o NTFS: Modificar.']],
    [3, 'João está em Vendas (Permitir Modificar) e em Estagiários (Negar Gravação), as duas explícitas na mesma pasta. O que ele consegue fazer?', 'Ler, mas não gravar', [['Ler e gravar', 'O Negar Gravação vence no mesmo nível.'], ['Nada', 'O Negar retira só a permissão negada.'], ['Mudar permissões', 'Isso exige Controle total ou ser o proprietário.']], ['Some o que foi permitido: Modificar inclui ler, gravar e excluir.', 'Retire o que foi negado: gravação.', 'A leitura continua.']],
    [2, 'Você copia um arquivo para outra pasta do mesmo volume NTFS. Quais permissões a cópia recebe?', 'As da pasta de destino', [['As mesmas do arquivo original', 'Isso acontece ao mover no mesmo volume.'], ['Nenhuma; ela fica sem permissões', 'No NTFS, todo arquivo recebe permissões.'], ['Controle total para todos', 'O Windows não libera tudo por causa de uma cópia.']], ['A cópia é um arquivo novo, criado na pasta de destino.', 'Todo arquivo novo herda as permissões da pasta em que nasce.'], 'Só mover no mesmo volume leva as permissões junto.'],
    [2, 'Como se chama a lista que guarda quem pode acessar um arquivo no NTFS?', 'ACL', [['EFS', 'É a criptografia de arquivos.'], ['MBR', 'É um estilo de partição.'], ['UNC', 'É o formato do caminho de rede.']], ['ACL vem de Access Control List, lista de controle de acesso.', 'Cada linha dela é uma ACE.']]
  ],
  geradores: [
    nv => { const local = nv === 3 && Math.random() < .4, c = rnd(1, 3), g1 = rnd(0, 3), g2 = nv === 1 ? 0 : rnd(1, 3), n = Math.max(g1, g2) || 1, r = local ? n : Math.min(c, n), nome = pick(['Ana', 'Rui', 'Bia', 'Leo']);
      const g = i => i ? NIV[i] : 'nenhuma permissão', partes = nv === 1 || !g1 ? `tem ${NIV[n]} no NTFS` : `está em dois grupos: um com ${g(g1)} e outro com ${g(g2)} no NTFS`, R = ['Nada', 'Só ler', 'Ler, gravar e excluir', 'Tudo, inclusive mudar permissões'];
      return { nv, q: `${nome} ${partes}. O compartilhamento dá ${CNIV[c]}. O acesso é ${local ? 'local, no próprio computador' : 'pela rede'}. O que ${nome} pode fazer?`, certa: R[r], erradas: R.map((t, i) => [t, i < r ? 'É menos do que as permissões concedem.' : local ? 'O NTFS não concede isso.' : 'Pela rede, vale a mais restritiva das duas.']).filter((_, i) => i !== r),
        passos: [`NTFS${nv > 1 && g1 ? ', somando os grupos' : ''}: ${NIV[n]}.`, local ? 'No acesso local, o compartilhamento não conta.' : `Compartilhamento: ${CNIV[c]}. Vale a mais restritiva.`, `Resultado: <mark>${R[r].toLowerCase()}</mark>.`] }; }
  ],
  extra(el) {
    const op = (l, s) => l.map((x, i) => `<option value="${i}"${i === s ? ' selected' : ''}>${x}</option>`).join('');
    el.innerHTML = `<h2>Calcule o acesso final</h2><p class="dica">Monte a situação e veja a decisão do Windows, regra por regra.</p><div class="form"><label>NTFS do grupo Setor<select id="pa">${op(NIV, 1)}</select></label><label>NTFS do grupo Chefia<select id="pb">${op(NIV, 2)}</select></label><label>Negar no mesmo nível?<select id="pn"><option value="0">Não</option><option value="1">Sim, negar tudo</option></select></label><label>Compartilhamento<select id="pc">${op(CNIV, 1)}</select></label><label>Acesso<select id="pl"><option value="1">Pela rede</option><option value="0">Local</option></select></label></div><div class="saida" aria-live="polite"></div>`;
    const v = i => +el.querySelector('#' + i).value;
    const des = () => { const n = v('pn') ? 0 : Math.max(v('pa'), v('pb')), r = v('pl') ? Math.min(n, v('pc')) : n;
      el.querySelector('.saida').innerHTML = `<b>${NIV[r]}</b><ol class="pp"><li>${v('pn') ? 'Há Negar no mesmo nível: ele vence e o NTFS fica sem acesso.' : `Os grupos somam: ${NIV[v('pa')]} + ${NIV[v('pb')]} = ${NIV[n]}.`}</li><li>${v('pl') ? `Pela rede, compare NTFS (${NIV[n]}) com o compartilhamento (${CNIV[v('pc')]}): vale a mais restritiva.` : 'No acesso local, o compartilhamento não entra na conta.'}</li></ol>`; };
    el.oninput = des; des();
  }
};

// ================= FERRAMENTAS =================
const FERR = [['devmgmt.msc', 'Gerenciador de Dispositivos', 'ver e atualizar drivers'], ['diskmgmt.msc', 'Gerenciamento de Disco', 'criar partições e trocar a letra da unidade'], ['services.msc', 'Serviços', 'iniciar, parar e configurar serviços'], ['eventvwr.msc', 'Visualizador de Eventos', 'ler os registros de erros e avisos'], ['taskschd.msc', 'Agendador de Tarefas', 'executar algo em horário marcado'], ['regedit', 'Editor do Registro', 'alterar chaves e valores do Registro'], ['msconfig', 'Configuração do Sistema', 'ajustar as opções de inicialização'], ['taskmgr', 'Gerenciador de Tarefas', 'ver o consumo e encerrar programas travados'], ['gpedit.msc', 'Editor de Política de Grupo Local', 'impor regras ao computador e aos usuários']];
const ferramentas = {
  id: 'ferramentas', nome: 'Ferramentas de administração',
  texto: `<p>Abra qualquer uma com <code>Win + R</code> e o comando:</p>
    ${tab(['Comando', 'Ferramenta', 'Serve para'], FERR.map(x => [cod(x[0]), x[1], x[2][0].toUpperCase() + x[2].slice(1)]))}
    <p>O <code>gpedit.msc</code> não faz parte da edição Home.</p>
    <h3>Programa, processo e serviço</h3>
    <ul><li><b>Programa:</b> o arquivo parado no disco.</li><li><b>Processo:</b> o programa em execução, com memória própria e um número, o <b>PID</b>.</li><li><b>Serviço:</b> roda em segundo plano, mesmo sem ninguém conectado. Exemplo: o spooler, que cuida da fila de impressão.</li></ul>
    <p>Um serviço pode iniciar de modo <b>Automático</b>, <b>Automático (atraso)</b>, <b>Manual</b> ou ficar <b>Desativado</b>.</p>
    <h3>Registro do Windows</h3>
    <p>É o banco de dados de configurações do sistema e dos programas.</p>
    ${tab(['Chave raiz', 'Guarda'], [['HKLM (LOCAL_MACHINE)', 'Ajustes do computador, para todos'], ['HKCU (CURRENT_USER)', 'Ajustes do usuário conectado'], ['HKCR (CLASSES_ROOT)', 'Associação entre extensões e programas'], ['HKU (USERS)', 'Perfis de usuários carregados'], ['HKCC (CURRENT_CONFIG)', 'Perfil de hardware atual']])}
    <p class="regra">Antes de mexer no Registro, <b>exporte a chave</b>. Um valor errado pode impedir o Windows de iniciar.</p>
    <h3>Mais três atalhos úteis</h3>
    <ul><li><code>compmgmt.msc</code> reúne discos, serviços, eventos e dispositivos em uma só janela.</li><li><code>msinfo32</code> mostra um inventário do hardware e do sistema.</li><li><code>control</code> abre o Painel de Controle.</li></ul>
    <p>Serviço <b>Manual</b> inicia quando alguém ou algum programa pede. <b>Desativado</b> não inicia de jeito nenhum, até você mudar o tipo.</p>`,
  banco: [
    [1, 'Um programa travou e não fecha. Qual ferramenta usar?', 'Gerenciador de Tarefas', [['Gerenciamento de Disco', 'Cuida de partições.'], ['Gerenciador de Dispositivos', 'Cuida de drivers e hardware.'], ['Agendador de Tarefas', 'O nome é parecido, mas ele programa execuções.']], ['O programa travado é um processo em execução.', 'Abra com Ctrl + Shift + Esc, selecione e clique em Finalizar tarefa. O que não foi salvo se perde.']],
    [1, 'O que é um processo?', 'Um programa em execução', [['Um programa guardado no disco', 'Parado no disco, é só um arquivo.'], ['Uma pasta do sistema', 'Pasta organiza arquivos.'], ['Um tipo de driver', 'Driver faz a ponte com o hardware.']], ['Ao abrir um programa, o Windows o carrega na RAM.', 'Nesse momento surge um processo, com um número de identificação: o PID.']],
    [2, 'A fila de impressão travou. Qual serviço reiniciar?', 'Spooler de impressão', [['Windows Update', 'Cuida das atualizações.'], ['Cliente DNS', 'Traduz nomes de sites em endereços.'], ['Áudio do Windows', 'Cuida do som.']], ['Spooler é quem guarda os documentos e manda para a impressora.', 'Reinicie em services.msc ou com net stop spooler e net start spooler.']],
    [2, 'O PC demora para iniciar porque muitos programas abrem sozinhos. Onde desativá-los?', 'No Gerenciador de Tarefas, em Aplicativos de inicialização', [['No Gerenciamento de Disco, em Partições', 'Ali não há programas.'], ['No Visualizador de Eventos, em Sistema', 'Ali só se consultam registros.'], ['No Gerenciador de Dispositivos, em Processadores', 'Ali se veem drivers e hardware.']], ['O Gerenciador de Tarefas mostra o que abre com o Windows e o impacto de cada item.', 'Desativar ali não desinstala: o programa só deixa de abrir sozinho.']],
    [2, 'Um aparelho aparece com um triângulo amarelo. Em qual ferramenta isso acontece e o que significa?', 'Gerenciador de Dispositivos: há problema no driver ou no aparelho', [['Gerenciador de Tarefas: o programa usa muita memória', 'Ele mostra consumo, sem esse símbolo.'], ['Gerenciamento de Disco: a partição está cheia', 'Ele não usa esse aviso para isso.'], ['Serviços: o serviço está parado', 'O estado aparece em texto, em uma coluna.']], ['O triângulo é um aviso.', 'Abra as propriedades do aparelho e veja o código do erro.', 'O caminho comum é instalar o driver correto, do site do fabricante.']],
    ce(2, 'Um serviço só funciona enquanto algum usuário está conectado.', false, ['Serviços rodam em segundo plano, ligados ao sistema.', 'Podem começar junto com o Windows, antes de qualquer login.']),
    [3, 'Qual chave raiz do Registro guarda as configurações que valem para todos os usuários do PC?', 'HKEY_LOCAL_MACHINE', [['HKEY_CURRENT_USER', 'Vale só para o usuário conectado.'], ['HKEY_CLASSES_ROOT', 'Liga extensões a programas.'], ['HKEY_USERS', 'Guarda os perfis carregados, um a um.']], ['Local machine é a máquina local, ou seja, o computador inteiro.', 'Current user é só quem está conectado.'], 'HKLM: máquina. HKCU: usuário.'],
    [3, 'O PC reiniciou sozinho de madrugada. Onde procurar o motivo?', 'Visualizador de Eventos, no registro Sistema', [['Editor do Registro, na chave HKCU', 'Guarda configurações, não o histórico de falhas.'], ['Gerenciamento de Disco, na unidade C:', 'Mostra partições.'], ['Agendador de Tarefas, na criação de tarefa', 'Criar uma tarefa não mostra o que já ocorreu.']], ['Os logs do Windows ficam no Visualizador de Eventos.', 'O registro Sistema traz desligamentos, falhas de driver e atualizações.', 'Filtre pelo horário do problema.']],
    ce(2, 'Um serviço configurado como Manual nunca inicia sozinho nem a pedido de outro programa.', false, ['Manual quer dizer sob demanda: o usuário, um programa ou outro serviço pode iniciá-lo.', 'Quem não inicia é o serviço Desativado.']),
    [2, 'Qual comando abre uma janela que reúne Gerenciamento de Disco, Serviços e Visualizador de Eventos?', cod('compmgmt.msc'), [[cod('msinfo32'), 'Mostra o inventário do sistema.'], [cod('gpedit.msc'), 'Edita as políticas de grupo locais.'], [cod('devmgmt.msc'), 'Abre só o Gerenciador de Dispositivos.']], ['O nome vem de computer management: Gerenciamento do Computador.', 'É um atalho para várias ferramentas de uma vez.']]
  ],
  geradores: [
    nv => { const x = pick(FERR), out = TI.embaralhar(FERR.filter(y => y !== x)).slice(0, 3);
      return nv === 3 ? { nv, q: `Qual comando abre isto: ${x[1]}?`, certa: cod(x[0]), erradas: out.map(y => [cod(y[0]), `Abre: ${y[1]}.`]), passos: [`Em Win + R, digite <mark>${cod(x[0])}</mark>.`, `Serve para ${x[2]}.`] }
        : { nv, q: `Qual ferramenta serve para ${x[2]}?`, certa: x[1], erradas: out.map(y => [y[1], `Serve para ${y[2]}.`]), passos: [`É esta: <mark>${x[1]}</mark>.`, `Para abrir, use Win + R e ${cod(x[0])}.`] }; }
  ],
  extra(el) { TI.classificar(el, 'Chamado recebido: qual ferramenta?', ['Tarefas', 'Dispositivos', 'Disco', 'Eventos', 'Serviços'], [
    ['"O navegador congelou."', 0, 'Finalize o processo no Gerenciador de Tarefas.'], ['"Sem som, e a placa de som tem um aviso amarelo."', 1, 'Verifique o driver no Gerenciador de Dispositivos.'], ['"Instalei um SSD novo e ele não aparece no Explorador."', 2, 'No Gerenciamento de Disco, inicialize o disco e crie um volume.'], ['"O PC desligou sozinho ontem. Por quê?"', 3, 'O Visualizador de Eventos guarda o histórico.'], ['"Nada sai na impressora e a fila não limpa."', 4, 'Reinicie o serviço de spooler.'], ['"Quero saber o que está usando tanta memória."', 0, 'O Gerenciador de Tarefas mostra o consumo por processo.']]); }
};

// ================= CMD =================
const CMDS = [['dir', 'lista arquivos e pastas'], ['cd', 'muda de pasta'], ['md', 'cria uma pasta'], ['rd', 'remove uma pasta'], ['copy', 'copia arquivos'], ['move', 'move arquivos'], ['ren', 'renomeia'], ['del', 'apaga arquivos'], ['type', 'mostra o conteúdo de um texto'], ['cls', 'limpa a tela'], ['tasklist', 'lista os processos'], ['taskkill', 'encerra um processo'], ['systeminfo', 'mostra um resumo do sistema'], ['attrib', 'mostra ou muda atributos, como oculto']];
const cmd = {
  id: 'cmd', nome: 'Prompt de Comando (CMD)',
  texto: `<p>No Prompt você digita ordens em vez de clicar. Abra com <code>Win + R</code> e <code>cmd</code>. O texto antes do cursor mostra a pasta atual:</p>
    <p class="regra"><code>C:\\Users\\Ana&gt;</code> Você está na pasta Ana.</p>
    ${tab(['Comando', 'O que faz'], CMDS.map(x => [cod(x[0]), x[1][0].toUpperCase() + x[1].slice(1)]))}
    <h3>Como andar pelas pastas</h3>
    <ul><li><code>cd Aulas</code> entra. <code>cd ..</code> volta uma. <code>cd \\</code> vai para a raiz.</li><li><code>D:</code> troca de unidade.</li><li>Nome com espaço vai entre aspas: <code>cd "Minhas Aulas"</code>.</li></ul>
    <h3>Combinar comandos</h3>
    <ul><li><code>&gt;</code> grava a saída em um arquivo e <b>substitui</b> o que havia.</li><li><code>&gt;&gt;</code> <b>acrescenta</b> no fim.</li><li><code>|</code> envia a saída de um comando para outro: <code>dir | more</code>.</li><li><code>/?</code> mostra a ajuda: <code>copy /?</code>.</li></ul>
    <h3>Para o dia a dia do suporte</h3>
    <ul><li><code>shutdown /r /t 0</code> reinicia já. <code>/s</code> desliga e <code>/a</code> cancela.</li><li><code>taskkill /IM notepad.exe /F</code> encerra à força.</li><li><code>robocopy</code> copia pastas inteiras. Atenção: a opção <code>/MIR</code> espelha e <b>apaga no destino</b> o que não existe na origem.</li></ul>
    <p>O <code>del</code> não usa a Lixeira.</p>
    <h3>Detalhes que evitam erro</h3>
    <ul><li><code>rd</code> só remove pasta vazia. <code>rd /s /q</code> remove com tudo dentro, sem perguntar.</li><li><code>copy</code> não leva subpastas. <code>xcopy /s</code> leva as que têm arquivos, e <code>/e</code> inclui as vazias.</li><li><code>cd /d D:\\Aulas</code> muda de unidade e de pasta de uma vez.</li><li><code>&amp;&amp;</code> roda o segundo comando só se o primeiro der certo. <code>||</code> roda só se ele falhar.</li><li><code>diskpart</code> gerencia partições. Confira o disco selecionado: o comando <code>clean</code> apaga tudo.</li><li>Comandos salvos em um arquivo <code>.bat</code> rodam em sequência.</li></ul>`,
  banco: [
    [1, 'Qual comando lista os arquivos da pasta atual?', cod('dir'), [[cod('cd'), 'Muda de pasta.'], [cod('md'), 'Cria uma pasta.'], [cod('cls'), 'Limpa a tela.']], ['dir vem de directory, diretório.', 'Ele mostra nomes, tamanhos e datas.']],
    [1, 'O que faz <code>cd ..</code>?', 'Volta para a pasta de cima', [['Apaga a pasta atual', 'Para remover pastas, use rd.'], ['Vai para a raiz da unidade', 'Isso é cd \\'], ['Cria duas pastas', 'Para criar, use md.']], ['cd vem de change directory, mudar de diretório.', 'Os dois pontos representam a pasta que contém a atual.']],
    [2, 'Qual é a diferença entre <code>&gt;</code> e <code>&gt;&gt;</code>?', cod('&gt;') + ' substitui o arquivo; ' + cod('&gt;&gt;') + ' acrescenta no fim', [[cod('&gt;') + ' acrescenta no fim; ' + cod('&gt;&gt;') + ' substitui o arquivo', 'Está invertido.'], [cod('&gt;') + ' copia o arquivo; ' + cod('&gt;&gt;') + ' move o arquivo', 'Para isso existem copy e move.'], [cod('&gt;') + ' mostra na tela; ' + cod('&gt;&gt;') + ' envia à impressora', 'Os dois gravam em arquivo.']], ['Os dois desviam o que apareceria na tela para um arquivo.', 'Um sinal começa do zero. Dois sinais continuam de onde parou.']],
    [2, 'Qual comando reinicia o computador imediatamente?', cod('shutdown /r /t 0'), [[cod('shutdown /s /t 0'), 'O /s desliga, sem ligar de novo.'], [cod('shutdown /a'), 'O /a cancela um desligamento agendado.'], [cod('shutdown /l'), 'O /l encerra a sessão do usuário.']], ['/r vem de restart, reiniciar.', '/t é o tempo de espera em segundos: 0 é agora.'], '/s desliga, /r reinicia, /a aborta.'],
    [2, 'Qual comando encerra à força o Bloco de Notas?', cod('taskkill /IM notepad.exe /F'), [[cod('tasklist /IM notepad.exe'), 'tasklist só lista processos.'], [cod('del notepad.exe'), 'Tentaria apagar o arquivo do programa.'], [cod('taskkill /T notepad.exe'), 'Falta o /IM para indicar o nome do processo.']], ['/IM indica o nome da imagem, isto é, do executável.', '/F força o encerramento. Também dá para usar /PID com o número do processo.']],
    ce(2, 'Arquivos apagados com del vão para a Lixeira.', false, ['A Lixeira faz parte da interface gráfica.', 'No Prompt, o del apaga direto. Confira a pasta atual antes de usar.']),
    [3, 'O que a opção <code>/MIR</code> do robocopy pode causar?', 'Apagar no destino o que não existe na origem', [['Apagar na origem o que já foi copiado', 'Isso é próximo do que faz o /MOVE.'], ['Copiar só os arquivos ocultos', 'Ela não filtra por atributo.'], ['Compactar os arquivos no destino', 'Ela não compacta.']], ['MIR vem de mirror, espelho: o destino fica igual à origem.', 'Ficar igual também significa excluir o que sobra no destino.', 'Teste antes com /L, que só lista o que seria feito.']],
    [3, 'Você está em <code>C:\\Aulas\\Redes</code> e digita <code>cd \\</code>. Onde vai parar?', cod('C:\\'), [[cod('C:\\Aulas'), 'Isso seria com cd ..'], [cod('C:\\Users'), 'O comando não leva ao perfil.'], [cod('C:\\Aulas\\Redes'), 'O comando muda de pasta.']], ['A barra invertida sozinha representa a raiz da unidade.', 'Não importa a profundidade: você volta ao começo de C:.']],
    [2, 'Qual comando remove a pasta Antigos com tudo o que há dentro, sem pedir confirmação?', cod('rd /s /q Antigos'), [[cod('rd Antigos'), 'Só funciona se a pasta estiver vazia.'], [cod('del Antigos'), 'Apaga os arquivos, mas não remove a pasta.'], [cod('md /s /q Antigos'), 'md cria pastas.']], ['/s inclui todo o conteúdo e /q vem de quiet, sem perguntas.', 'Não há Lixeira aqui: confira o nome antes de apertar Enter.']],
    [3, 'O que acontece em <code>md Aulas &amp;&amp; cd Aulas</code>?', 'Entra na pasta só se ela for criada com sucesso', [['Entra na pasta só se a criação falhar', 'Isso seria com ||'], ['Cria duas pastas chamadas Aulas', 'O segundo comando é cd, que entra na pasta.'], ['Grava a saída de md em um arquivo', 'Para isso existe o sinal &gt;']], ['O sinal &amp;&amp; significa: siga em frente se deu certo.', 'Se a pasta já existir, md dá erro e o cd não é executado.']],
    [3, 'Qual opção do xcopy copia também as subpastas vazias?', cod('/e'), [[cod('/s'), 'Copia as subpastas, mas pula as vazias.'], [cod('/q'), 'Só reduz as mensagens na tela.'], [cod('/p'), 'Pergunta antes de criar cada arquivo.']], ['/s copia subpastas com conteúdo.', '/e vem de empty, vazio: inclui as vazias.']]
  ],
  geradores: [
    nv => { const x = pick(CMDS), out = TI.embaralhar(CMDS.filter(y => y !== x)).slice(0, 3), M = s => s[0].toUpperCase() + s.slice(1);
      return nv === 1 ? { nv, q: `No Prompt, o que faz o comando ${cod(x[0])}?`, certa: M(x[1]), erradas: out.map(y => [M(y[1]), `Esse é o ${y[0]}.`]), passos: [`${cod(x[0])}: <mark>${x[1]}</mark>.`, `Para ver as opções, digite ${cod(x[0] + ' /?')}.`] }
        : { nv: 2, q: `Qual comando do Prompt ${x[1]}?`, certa: cod(x[0]), erradas: out.map(y => [cod(y[0]), M(y[1]) + '.']), passos: [`É o <mark>${cod(x[0])}</mark>.`, `Para ver as opções, digite ${cod(x[0] + ' /?')}.`] }; },
    nv => { const p = TI.embaralhar(['Aulas', 'Redes', 'Provas', 'Notas', 'Fotos']).slice(0, 3), s = nv > 2 ? 2 : 1, de = ['C:', ...p], fim = de.slice(0, 4 - s), alvo = p[0] === 'Fotos' ? 'Backup' : 'Fotos', c = l => cod(l.join('\\')), fi = [...fim, alvo + '1'];
      return { nv: Math.max(2, nv), q: `Você está em ${c(de)} e digita ${cod('cd ' + Array(s).fill('..').join('\\') + '\\' + alvo + '1')}. Onde vai parar, se a pasta existir?`, certa: c(fi), erradas: [[c([...de, alvo + '1']), 'Faltou subir antes de entrar.'], [c(['C:', alvo + '1']), 'Isso seria a partir da raiz.'], [c([...de.slice(0, s === 1 ? 2 : 3), alvo + '1']), s === 1 ? 'Subiu pastas demais.' : 'Subiu uma pasta só.'], [c(fim), 'Subiu, mas não entrou na pasta.']], passos: [`Cada ${cod('..')} sobe uma pasta: de ${c(de)} para ${c(fim)}.`, `Depois entra em ${alvo}1: <mark>${c(fi)}</mark>.`] }; }
  ],
  extra(el) {
    // terminal de treino: tudo acontece em um disco de mentira, na memória da página
    const raiz = { 'Aulas': { 'redes.txt': 'Switch liga aparelhos da mesma rede.' }, 'leia.txt': 'Bem-vindo ao treino!' };
    let cam = [], log = ['Terminal de treino. Nada aqui mexe no seu computador. Digite help para ver os comandos.'], passo = 0;
    const pasta = c => c.reduce((d, n) => d && d[n], raiz), prompt = () => 'C:\\' + cam.join('\\') + '>';
    const acha = (d, n) => Object.keys(d).find(k => k.toLowerCase() === n.toLowerCase());
    const M = [['Liste o conteúdo da pasta', () => ult === 'dir'], ['Crie uma pasta chamada Provas', () => acha(raiz, 'Provas')], ['Entre na pasta Provas', () => (cam[0] || '').toLowerCase() === 'provas'], ['Grave um texto: echo Estudar NTFS > nota.txt', () => { const p = acha(raiz, 'Provas'); return p && acha(raiz[p], 'nota.txt'); }], ['Mostre o conteúdo de nota.txt', () => ult === 'type'], ['Renomeie nota.txt para plano.txt', () => { const p = acha(raiz, 'Provas'); return p && acha(raiz[p], 'plano.txt'); }], ['Volte para a pasta de cima', () => !cam.length]];
    let ult = '';
    const roda = lin => {
      ult = ''; const d = pasta(cam), eco = lin.match(/^echo\s+(.*?)\s*(>>?)\s*("?)([^">]+)\3$/i);
      if (eco) { const n = eco[4].trim(), k = acha(d, n) || n; if (typeof d[k] === 'object') return 'Acesso negado.'; d[k] = eco[2] === '>>' && k in d ? d[k] + '\n' + eco[1] : eco[1]; ult = 'echo'; return ''; }
      const a = (lin.match(/"[^"]*"|\S+/g) || []).map(x => x.replace(/"/g, '')); let c = (a.shift() || '').toLowerCase();
      const cola = c.match(/^cd([.\\].*)$/); if (cola) { a.unshift(cola[1]); c = 'cd'; }
      const falta = 'A sintaxe do comando está incorreta.', nao = 'O sistema não pode encontrar o arquivo especificado.', k = a[0] && acha(d, a[0]);
      if (a.some(x => /[<>|?*"]/.test(x))) return 'Este treino não aceita curingas nem esse tipo de combinação.';
      switch (c) {
        case '': return '';
        case 'help': return 'dir  cd  md  rd  type  copy  ren  del  echo  cls';
        case 'cls': log = []; return null;
        case 'echo': return a.join(' ');
        case 'dir': ult = 'dir'; return Object.keys(d).map(n => (typeof d[n] === 'object' ? '<DIR>  ' : '       ') + n).join('\n') || 'Arquivo não encontrado';
        case 'cd': case 'chdir': { if (!a[0]) return 'C:\\' + cam.join('\\'); let n = /^\\/.test(a[0]) ? [] : cam.slice(); for (const x of a.join(' ').split('\\').filter(Boolean)) { if (x === '..') n.pop(); else if (x !== '.') { const q = acha(pasta(n), x); if (!q || typeof pasta(n)[q] !== 'object') return 'O sistema não pode encontrar o caminho especificado.'; n.push(q); } } cam = n; return ''; }
        case 'md': case 'mkdir': if (!a[0]) return falta; if (/[\\/:]/.test(a[0])) return 'Neste treino, crie uma pasta por vez, na pasta atual.'; if (k) return `Já existe uma subpasta ou um arquivo ${a[0]}.`; a.forEach(n => { if (!acha(d, n)) d[n] = {}; }); return '';
        case 'rd': case 'rmdir': if (!k) return nao; if (typeof d[k] !== 'object') return 'O nome do diretório é inválido.'; if (Object.keys(d[k]).length) return 'A pasta não está vazia.'; delete d[k]; return '';
        case 'type': if (!a[0]) return falta; if (!k) return nao; if (typeof d[k] === 'object') return 'Acesso negado.'; ult = 'type'; return d[k];
        case 'del': case 'erase': if (!a[0]) return falta; if (!k || typeof d[k] === 'object') return nao; delete d[k]; return '';
        case 'ren': case 'rename': if (a.length < 2) return falta; if (!k) return nao; if (acha(d, a[1])) return 'Já existe um arquivo com esse nome.'; d[a[1]] = d[k]; delete d[k]; return '';
        case 'copy': if (a.length < 2) return falta; if (!k || typeof d[k] === 'object') return nao; { const q = acha(d, a[1]); if (q && typeof d[q] === 'object') d[q][k] = d[k]; else d[q || a[1]] = d[k]; } return '        1 arquivo(s) copiado(s).';
        default: return `'${c}' não é reconhecido como um comando interno ou externo.`;
      }
    };
    const des = foco => {
      el.innerHTML = `<h2>Treine no terminal</h2><p class="dica">Cumpra as missões digitando os comandos. É um disco de mentira: pode errar à vontade.</p><p class="msg${passo === M.length ? ' bom' : ''}" role="status">${passo === M.length ? 'Todas as missões cumpridas!' : `Missão ${passo + 1} de ${M.length}: ${esc(M[passo][0])}`}</p><div class="term"><pre>${esc(log.join('\n'))}</pre><form><label for="tl">${esc(prompt())}</label><input id="tl" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Comando"><button class="btn go">Enter</button></form></div>`;
      const pre = el.querySelector('pre'), inp = el.querySelector('input'); pre.scrollTop = pre.scrollHeight;
      el.querySelector('form').onsubmit = e => { e.preventDefault(); const l = inp.value.trim(), p = prompt(), r = roda(l); if (r !== null) log.push(p + l + (r ? '\n' + r : '')); if (passo < M.length && M[passo][1]()) passo++; des(1); };
      if (foco) inp.focus({ preventScroll: true });
    };
    des();
  }
};

// ================= POWERSHELL =================
const PS = [['Get-ChildItem', 'dir', 'listar o conteúdo de uma pasta'], ['Set-Location', 'cd', 'mudar de pasta'], ['Copy-Item', 'copy', 'copiar um arquivo'], ['Move-Item', 'move', 'mover um arquivo'], ['Remove-Item', 'del', 'apagar um arquivo'], ['Rename-Item', 'ren', 'renomear um arquivo'], ['Get-Content', 'type', 'ler o conteúdo de um texto'], ['Get-Process', 'tasklist', 'listar os processos'], ['Stop-Process', 'taskkill', 'encerrar um processo']];
const powershell = {
  id: 'powershell', nome: 'PowerShell',
  texto: `<p>O PowerShell também recebe comandos digitados, mas foi feito para <b>automatizar</b>. Os comandos se chamam <b>cmdlets</b> e seguem um padrão:</p>
    <ul class="fluxo"><li>Verbo<small>Get, Set, New, Remove, Stop</small></li><li>Hífen<small>sempre</small></li><li>Substantivo<small>Process, Service, Item</small></li></ul>
    ${tab(['Cmdlet', 'No CMD seria', 'Serve para'], PS.map(x => [cod(x[0]), cod(x[1]), x[2][0].toUpperCase() + x[2].slice(1)]))}
    <h3>A grande diferença: objetos</h3>
    <p>No CMD, o <code>|</code> passa <b>texto</b>. No PowerShell, passa <b>objetos</b>, com propriedades que você filtra pelo nome:</p>
    <p class="regra"><code>Get-Service | Where-Object Status -eq 'Running'</code><br>Pega os serviços e deixa só os que estão rodando.</p>
    <p>Comparações usam letras: <code>-eq</code> igual, <code>-ne</code> diferente, <code>-gt</code> maior, <code>-lt</code> menor, <code>-like</code> com curinga. Variáveis começam com <code>$</code>.</p>
    <h3>Descobrir sozinho</h3>
    <ul><li><code>Get-Command *service*</code> procura comandos.</li><li><code>Get-Help Get-Service</code> explica um comando.</li><li><code>-WhatIf</code> simula, sem executar. Ótimo antes de apagar.</li></ul>
    <h3>Scripts</h3>
    <p>São arquivos <code>.ps1</code>. No Windows para PCs, a política de execução padrão é <b>Restricted</b>: comandos digitados funcionam, scripts não. <code>Set-ExecutionPolicy RemoteSigned</code> libera os criados no PC e exige assinatura dos baixados.</p>
    <p>O <b>Windows PowerShell 5.1</b> (<code>powershell</code>) já vem instalado. O <b>PowerShell 7</b> (<code>pwsh</code>) é instalado à parte e roda também em Linux e macOS.</p>
    <h3>Mais três recursos</h3>
    <ul><li><code>Get-Service | Get-Member</code> mostra as propriedades e os métodos do objeto.</li><li><code>Get-ChildItem Env:</code> lista as variáveis de ambiente.</li><li><code>Start-Process notepad -Verb RunAs</code> abre um programa como administrador.</li></ul>`,
  banco: [
    [1, 'Qual é o padrão de nome dos comandos do PowerShell?', 'Verbo-Substantivo', [['Substantivo-Verbo', 'A ação vem primeiro.'], ['Só um verbo abreviado', 'Isso lembra mais o CMD.'], ['Sigla com três letras', 'Os nomes são por extenso.']], ['Exemplo: Get-Process. Get é o verbo (obter) e Process é o substantivo.', 'O padrão ajuda a adivinhar comandos novos.']],
    [1, 'Qual cmdlet lista os serviços do Windows?', cod('Get-Service'), [[cod('Get-Process'), 'Lista os processos.'], [cod('Stop-Service'), 'Para um serviço.'], [cod('Show-Service'), 'Não é um cmdlet padrão do Windows.']], ['Para obter informação, o verbo é Get.', 'O substantivo fica no singular: Service.']],
    [2, 'O que passa pelo pipe (<code>|</code>) no PowerShell?', 'Objetos, com propriedades', [['Só texto puro', 'Isso é no CMD.'], ['Arquivos temporários do disco', 'Nada precisa ser gravado em disco.'], ['Apenas números inteiros', 'Passa qualquer tipo de objeto.']], ['Um processo, por exemplo, chega com nome, PID e uso de memória separados.', 'Por isso dá para filtrar e ordenar sem recortar texto.']],
    [2, 'Qual parâmetro mostra o que o comando faria, sem executar?', cod('-WhatIf'), [[cod('-Force'), 'Faz o contrário: executa sem as proteções comuns.'], [cod('-Recurse'), 'Inclui as subpastas.'], [cod('-Confirm'), 'Pede confirmação, mas depois executa.']], ['What if quer dizer "e se?".', 'Use antes de comandos perigosos, como Remove-Item.']],
    [2, 'Qual operador do PowerShell significa "maior que"?', cod('-gt'), [[cod('-lt'), 'Significa menor que (less than).'], [cod('-eq'), 'Significa igual (equal).'], [cod('&gt;'), 'Grava a saída em um arquivo.']], ['gt vem de greater than.', 'O sinal &gt; já está ocupado com o redirecionamento, por isso as comparações usam letras.']],
    ce(2, 'Com a política Restricted, nenhum comando pode ser digitado no PowerShell.', false, ['A política de execução controla scripts.', 'Comandos digitados um a um continuam funcionando.']),
    [3, 'O que faz <code>Get-Process | Sort-Object CPU -Descending | Select-Object -First 5</code>?', 'Mostra os 5 processos que mais usaram CPU', [['Encerra os 5 processos que mais usaram CPU', 'Para encerrar, seria preciso Stop-Process.'], ['Mostra os 5 processos que menos usaram CPU', 'Descending ordena do maior para o menor.'], ['Mostra os processos em 5 núcleos da CPU', 'O 5 é a quantidade de linhas.']], ['Leia por partes, da esquerda para a direita.', 'Pega os processos, ordena por CPU do maior para o menor e fica com os 5 primeiros.']],
    ce(3, 'A política RemoteSigned exige assinatura digital de todos os scripts, inclusive dos criados no próprio PC.', false, ['Remote se refere ao que veio de fora, como da internet.', 'Scripts criados no próprio computador rodam sem assinatura.', 'Quem exige assinatura de todos é a AllSigned.']),
    [3, 'Qual cmdlet mostra as propriedades e os métodos de um objeto?', cod('Get-Member'), [[cod('Get-Command'), 'Procura comandos disponíveis.'], [cod('Get-Help'), 'Explica como usar um comando.'], [cod('Get-Content'), 'Lê o conteúdo de um arquivo.']], ['Ele é usado depois do pipe: Get-Process | Get-Member.', 'Assim você descobre os nomes que pode usar em Where-Object e Sort-Object.']],
    ce(2, 'No PowerShell do Windows, <code>ls</code> é um apelido de Get-ChildItem.', true, ['O PowerShell aceita apelidos, chamados aliases.', '<code>ls</code>, <code>dir</code> e <code>gci</code> levam ao mesmo cmdlet, para facilitar a vida de quem vem do Linux ou do CMD.'])
  ],
  geradores: [
    nv => { const x = pick(PS), out = TI.embaralhar(PS.filter(y => y !== x)).slice(0, 3);
      return nv === 3 ? { nv, q: `Qual cmdlet do PowerShell faz o papel do ${cod(x[1])} do CMD?`, certa: cod(x[0]), erradas: out.map(y => [cod(y[0]), `Faz o papel do ${y[1]}.`]), passos: [`${cod(x[1])} serve para ${x[2]}.`, `No PowerShell: <mark>${cod(x[0])}</mark>.`] }
        : { nv, q: `Qual cmdlet serve para ${x[2]}?`, certa: cod(x[0]), erradas: out.map(y => [cod(y[0]), `Serve para ${y[2]}.`]), passos: ['Pense no verbo da ação e depois no substantivo.', `Resposta: <mark>${cod(x[0])}</mark>.`] }; }
  ],
  extra(el) {
    const V = ['Get', 'Stop', 'Start', 'Restart'], S = [['Service', 'serviço'], ['Process', 'processo']], ac = { Get: 'Mostra', Stop: 'Para', Start: 'Inicia', Restart: 'Reinicia' };
    el.innerHTML = `<h2>Monte um comando</h2><p class="dica">Combine as partes e leia a tradução.</p><div class="form"><label>Verbo<select id="v">${V.map(x => `<option>${x}</option>`).join('')}</select></label><label>Substantivo<select id="s">${S.map(x => `<option>${x[0]}</option>`).join('')}</select></label><label>Simular?<select id="w"><option value="">Não</option><option value="1">Sim (-WhatIf)</option></select></label></div><div class="saida" aria-live="polite"></div>`;
    const v = i => el.querySelector('#' + i).value;
    const des = () => { const s = v('s'), vb = v('v'), n = s === 'Service' ? 'Spooler' : 'notepad', w = v('w') && vb !== 'Get', existe = !(vb === 'Restart' && s === 'Process'), o = s === 'Service' ? 'o serviço de impressão' : 'o Bloco de Notas';
      el.querySelector('.saida').innerHTML = existe ? `<b><code>${vb}-${s} ${s === 'Process' && vb === 'Stop' ? '-Name ' : ''}${n}${w ? ' -WhatIf' : ''}</code></b><p>${w ? `Só simula: diz o que faria com ${o}, sem executar.` : `${ac[vb]} ${o}.`}</p>${v('w') && vb === 'Get' ? '<p>O verbo Get só consulta: não há o que simular.</p>' : ''}${vb !== 'Get' && s === 'Service' ? '<p>Precisa do PowerShell aberto como administrador.</p>' : ''}` : '<b>Esse não existe</b><p>Não há Restart-Process no Windows. Para reiniciar um programa, use Stop-Process e depois Start-Process.</p>'; };
    el.oninput = des; des();
  }
};

// ================= RECUPERAÇÃO =================
const recuperacao = {
  id: 'recuperacao', nome: 'Manutenção e recuperação',
  texto: `<p>Quando o Windows dá problema, siga do <b>menos invasivo</b> para o <b>mais radical</b>. Reinstalar é o último recurso.</p>
    ${tab(['Recurso', 'O que faz', 'Seus arquivos'], [['Modo de Segurança', 'Inicia só com o essencial, para achar o culpado', 'Não mexe'], ['Restauração do Sistema', 'Volta drivers, programas e Registro a um ponto anterior', 'Não mexe'], ['Reparo de Inicialização', 'Corrige o que impede o Windows de iniciar', 'Não mexe'], ['Reinstalar pelo Windows Update', 'Reinstala a versão atual e mantém programas e ajustes (Windows 11 22H2 ou mais novo)', 'Não mexe'], ['Point-in-time restore', 'Volta o PC inteiro a um ponto automático de até 3 dias (Windows 11 24H2 ou mais novo)', '<b>Voltam junto</b>: o que mudou depois se perde'], ['Restaurar o PC', 'Reinstala o Windows e remove programas e ajustes', 'Você escolhe: manter ou remover'], ['Cloud rebuild', 'Baixa e reinstala o Windows e os drivers (Windows 11)', 'Apaga'], ['Instalação limpa', 'Formata e começa do zero', 'Apaga']])}
    <p class="regra"><b>Restauração do Sistema não é backup.</b> Ela não traz de volta um documento apagado.</p>
    <p>Não confunda com o <b>Point-in-time restore</b>, mais novo: ele volta também os arquivos pessoais. Copie antes o que você criou depois do ponto escolhido. O que está no OneDrive não é afetado.</p>
    <h3>Arquivos do sistema corrompidos</h3>
    <p>A Microsoft orienta rodar os dois, nesta ordem, como administrador:</p>
    <ol><li><code>DISM /Online /Cleanup-Image /RestoreHealth</code> conserta a imagem, isto é, o estoque de peças.</li><li><code>sfc /scannow</code> usa esse estoque para trocar os arquivos danificados.</li></ol>
    <h3>Disco</h3>
    <ul><li><code>chkdsk C: /f</code> corrige erros do sistema de arquivos.</li><li><code>chkdsk C: /r</code> faz o mesmo e procura setores defeituosos. Demora mais.</li><li><b>Limpeza de Disco</b> e <b>Sensor de Armazenamento</b> liberam espaço.</li></ul>
    <h3>Como chegar lá se o Windows não abre</h3>
    <p>Segure <b>Shift</b> e clique em Reiniciar para abrir o ambiente de recuperação (<b>WinRE</b>). Depois de duas falhas seguidas ao iniciar, ele abre sozinho.</p>
    <p>Se o disco usa <b>BitLocker</b>, tenha a <b>chave de recuperação</b>, de 48 dígitos. Sem ela, os dados ficam inacessíveis.</p>
    <p>O <b>Histórico de Arquivos</b> guarda versões dos seus arquivos em um disco externo ou na rede. Esse, sim, ajuda a recuperar um arquivo apagado ou alterado. Ele cuida das Bibliotecas (Documentos, Imagens, Músicas, Vídeos) e da Área de Trabalho, não do PC todo, e precisa ser ativado antes.</p>`,
  banco: [
    [1, 'O que é o Modo de Segurança?', 'Uma inicialização só com drivers e serviços essenciais', [['Uma tela que pede senha duas vezes', 'O nome não se refere a senhas.'], ['Um antivírus que roda ao ligar', 'Não é um antivírus, embora ajude a remover vírus.'], ['Uma cópia de segurança dos arquivos', 'Isso é backup.']], ['Ele carrega o mínimo para o Windows funcionar.', 'Se o problema some ali, a causa está em algo que não foi carregado.']],
    [1, 'A Restauração do Sistema recupera um documento do Word apagado ontem?', 'Não, ela não trata de arquivos pessoais', [['Sim, ela traz tudo de volta', 'Ela só cuida de sistema, drivers, programas e Registro.'], ['Sim, desde que esteja na área de trabalho', 'O local não muda a regra.'], ['Não, ela só funciona no Windows 7', 'Ela existe também no Windows 10 e no 11.']], ['Ela volta o sistema a um ponto anterior.', 'Documentos não são alterados: nem apagados, nem recuperados.', 'Para isso, use a Lixeira ou o backup.']],
    [2, 'Segundo a Microsoft, qual é a ordem para reparar arquivos do sistema?', 'Primeiro DISM, depois SFC', [['Primeiro SFC, depois DISM', 'Está invertido: o SFC usa as peças que o DISM conserta.'], ['Só SFC, pois os dois são iguais', 'Um repara a imagem; o outro, os arquivos em uso.'], ['Primeiro formatar, depois SFC', 'Formatar elimina o problema e também os dados.']], ['O DISM repara o estoque de peças do Windows.', 'O SFC pega peças boas desse estoque.', 'Se o estoque estiver danificado, o SFC não consegue consertar.'], 'Primeiro o estoque (DISM), depois a troca (SFC).'],
    [2, 'Qual comando procura setores defeituosos no disco?', cod('chkdsk C: /r'), [[cod('sfc /scannow'), 'Verifica arquivos do Windows.'], [cod('chkdsk C: /f'), 'Corrige o sistema de arquivos, sem procurar setores ruins.'], [cod('cleanmgr'), 'Abre a Limpeza de Disco.']], ['O /f corrige erros lógicos.', 'O /r inclui o /f e ainda localiza setores ruins, tentando recuperar o que der para ler.']],
    [2, 'Depois de instalar um driver, o Windows passou a dar tela azul. Qual é a solução menos invasiva?', 'Reverter o driver ou usar um ponto de restauração', [['Formatar o disco e reinstalar tudo', 'Resolve, mas é a medida mais radical.'], ['Trocar o disco por um SSD', 'Não há sinal de defeito no disco.'], ['Aumentar a memória RAM', 'O problema surgiu com o driver.']], ['Pergunte: o que mudou? O driver.', 'Desfaça só isso. Se o Windows não abrir, entre no Modo de Segurança.']],
    ce(2, 'Na opção Restaurar o PC, é possível reinstalar o Windows mantendo os arquivos pessoais.', true, ['Há duas escolhas: manter meus arquivos ou remover tudo.', 'Mesmo mantendo os arquivos, os programas instalados são removidos. Faça backup antes.']),
    [3, 'Depois de trocar a placa-mãe, o PC pede uma chave de 48 dígitos. O que é?', 'A chave de recuperação do BitLocker', [['A chave de ativação do Windows', 'Ela tem 25 caracteres e não bloqueia os dados.'], ['A senha da conta Microsoft', 'A senha não tem esse formato.'], ['O código do Secure Boot', 'O Secure Boot não pede código ao usuário.']], ['O BitLocker confia no TPM da placa-mãe antiga.', 'Com a troca, ele não reconhece o computador e pede a chave.', 'Ela pode estar na conta Microsoft, impressa ou com a TI da empresa. Antes de trocar a placa, suspenda o BitLocker.']],
    [3, 'O chkdsk avisa que não pode bloquear a unidade C: e oferece agendar. Por quê?', 'Porque o Windows está usando essa unidade', [['Porque a unidade está sem espaço', 'Falta de espaço não gera essa mensagem.'], ['Porque o disco é um SSD', 'O chkdsk também funciona em SSD.'], ['Porque falta um antivírus', 'Não há relação.']], ['Para corrigir, ele precisa de acesso exclusivo.', 'C: é onde o Windows está rodando.', 'Responda S e reinicie: a verificação acontece antes de o sistema carregar.']],
    [2, 'Qual recurso guarda versões dos documentos pessoais em um HD externo?', 'Histórico de Arquivos', [['Restauração do Sistema', 'Só trata de sistema, drivers, programas e Registro.'], ['Limpeza de Disco', 'Apaga arquivos temporários.'], ['Modo de Segurança', 'É uma forma de iniciar o Windows.']], ['O objetivo é proteger documentos, e não o sistema.', 'O recurso copia as versões para outra unidade, e você escolhe qual restaurar.']],
    [3, 'Ana usou o Point-in-time restore do Windows 11 para voltar a um ponto de ontem. O que acontece com o documento que ela criou hoje, só no PC?', 'Ele se perde, pois os arquivos pessoais também voltam', [['Nada, pois só o sistema é alterado', 'Isso vale para a Restauração do Sistema, que é outro recurso.'], ['Ele vai para a Lixeira', 'O recurso não usa a Lixeira.'], ['Ele é enviado ao OneDrive', 'O recurso não copia arquivos para a nuvem.']], ['Esse recurso volta o PC inteiro: programas, ajustes e arquivos pessoais.', 'Tudo o que mudou depois do ponto se perde, menos o que está na nuvem.', 'Antes de usar, copie os arquivos novos para outro lugar.'], 'Restauração do Sistema: só o sistema. Point-in-time restore: o PC inteiro.'],
    [2, 'O Windows 11 está com falhas, e você quer reinstalar a versão atual sem perder arquivos, programas nem ajustes. Qual opção usar?', 'Reinstalar pelo Windows Update', [['Restaurar o PC, mantendo os arquivos', 'Mantém os arquivos, mas remove programas e ajustes.'], ['Cloud rebuild', 'Remove arquivos, programas e ajustes.'], ['Instalação limpa', 'Formata e apaga tudo.']], ['A opção fica em Configurações, Sistema, Recuperação, no Windows 11 22H2 ou mais novo.', 'Ela troca os arquivos do Windows e preserva o resto.', 'Mesmo assim, faça backup antes.']]
  ],
  extra(el) { TI.ordenar(el, 'Do menos ao mais radical', ['Reiniciar o computador', 'Desfazer a última mudança (driver ou programa)', 'Usar um ponto de restauração', 'Restaurar o PC mantendo os arquivos', 'Formatar e fazer instalação limpa']); }
};

// Rodapé de cada assunto: nomes das fontes oficiais (os endereços estão no README)
const FONTES = {
  eletrica: ["Inmetro, plugues e tomadas", "Siemens, dispositivos DR", "Schneider Electric, DR e DPS", "Inmetro, unidades de medida", "ANEEL, tensões por município", "ABB, fusível e disjuntor"],
  perturbacoes: ["Schneider Electric, os sete problemas de energia", "ANEEL, qualidade da energia (PRODIST)", "CPFL, fornecimento de energia"],
  fonte: ["Intel, guia de fontes ATX", "CLEAResult, selo 80 PLUS", "Seagate, conector SATA", "Lenovo e Corsair, segurança da fonte"],
  nobreak: ["Schneider Electric, tipos de nobreak", "Schneider Electric, impressora a laser"],
  instalacao: ["Microsoft, requisitos do Windows 11", "Microsoft, atualizações estendidas do Windows 10", "Microsoft, opções de recuperação", "Microsoft, entrar em domínio", "Microsoft, Área de Trabalho Remota", "Microsoft, partições em UEFI", "Microsoft, Sysprep"],
  atalhos: ["Microsoft, atalhos de teclado", "Microsoft, suspender e hibernar", "Microsoft, acessibilidade", "Microsoft, versão do Windows"],
  arquivos: ["Microsoft, nomes de arquivos e caminhos", "Microsoft, comando dir", "Microsoft, arrastar arquivos", "Microsoft, Bibliotecas"],
  ntfs: ["Microsoft, comparação de sistemas de arquivos", "Microsoft, NTFS", "Microsoft, ReFS", "Microsoft, EFS", "Microsoft, convert", "Microsoft, format"],
  usuarios: ["Microsoft, UAC", "Microsoft, contas padrão", "Microsoft, grupos", "Microsoft, net user", "Microsoft, contas locais", "Microsoft, Windows Hello", "Microsoft, net localgroup"],
  permissoes: ["Microsoft, ordem das permissões", "Microsoft, copiar e mover", "Microsoft, icacls", "Microsoft, permissões de compartilhamento e NTFS", "Microsoft, compartilhamento oculto"],
  protecao: ["Microsoft, BitLocker", "Microsoft, EFS", "Microsoft, Credential Guard", "Microsoft, SmartScreen", "Microsoft, Defender com outro antivírus", "Microsoft, Windows Update"],
  impressoras: ["Microsoft, drivers de impressora", "Microsoft, spooler", "Microsoft, compartilhar impressora", "Microsoft, perfis de rede"],
  ferramentas: ["Microsoft, Registro do Windows", "Microsoft, processos", "Microsoft, serviços", "Microsoft, tipos de início dos serviços", "Microsoft, ferramentas .msc"],
  cmd: ["Microsoft, comandos do Windows"],
  powershell: ["Microsoft, políticas de execução", "Microsoft, operadores de comparação", "Microsoft, apelidos"],
  recuperacao: ["Microsoft, opções de recuperação", "Microsoft, DISM e SFC", "Microsoft, chkdsk", "Microsoft, ambiente de recuperação", "Microsoft, Histórico de Arquivos", "Microsoft, recuperação do BitLocker"]
};
const comFontes = t => { t.fontes = FONTES[t.id]; return t; };
TI.modulo({ n: 3, nome: 'Energia e Windows', topicos: [eletrica, perturbacoes, fonte, nobreak, instalacao, interfaceWin, arquivos, sistemas, usuarios, permissoes, protecao, impressoras, ferramentas, cmd, powershell, recuperacao].map(comFontes) });
}
