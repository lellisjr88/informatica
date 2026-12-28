/* Módulo 1 — Fundamentos da computação
   Cada questão do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para memorizar]
   Acrescente questões novas sempre NO FIM do banco: a posição é o código usado para guardar os erros.

   Fontes conferidas em 28/12/2026. Os nomes estão em FONTES, no fim deste arquivo; os endereços, no README.
   Sem fonte oficial, mantidos por serem conhecimento básico: peopleware, thin client, analógico x digital, conversão de bases,
   complemento de 2, tabelas das portas lógicas, meio somador, NAND universal e as três análises do compilador. */
'use strict';
{
const { rnd, pick, fmt, ce, tab } = TI;

// ================= FUNDAMENTOS =================
const fundamentos = {
  id: 'fundamentos', nome: 'Como o computador funciona',
  texto: `<p>Todo computador faz a mesma coisa: <b>recebe</b> dados, <b>processa</b>, <b>guarda</b> e <b>devolve</b> um resultado.</p>
    <ul class="fluxo"><li>Entrada<small>teclado, mouse</small></li><li>Processamento<small>CPU</small></li><li>Memória<small>RAM e discos</small></li><li>Saída<small>monitor, impressora</small></li></ul>
    <h3>Três palavras que formam a base</h3>
    <ul><li><b>Hardware:</b> a parte física, que dá para tocar.</li><li><b>Software:</b> os programas, que dizem ao hardware o que fazer. O sistema operacional é software básico; o navegador e o editor de texto são aplicativos.</li><li><b>Peopleware:</b> as pessoas que usam e mantêm o sistema.</li></ul>
    <p><b>Firmware</b> fica no meio do caminho: é um software gravado em um chip do próprio equipamento, como a BIOS/UEFI da placa-mãe.</p>
    <h3>O modelo de Von Neumann</h3>
    <p>É a base dos PCs até hoje. A ideia central: <b>programas e dados ficam na mesma memória</b>. Ele tem cinco partes: entrada, memória, unidade lógica e aritmética (ULA), unidade de controle e saída.</p>
    <p class="regra">Na arquitetura <b>Harvard</b> é diferente: há uma memória para as instruções e outra para os dados.</p>
    <p>Os processadores atuais costumam misturar as duas ideias: programas e dados ficam na mesma RAM, mas a cache mais próxima do núcleo é dividida em duas, uma para instruções e outra para dados.</p>`,
  banco: [
    [1, 'Qual item é um exemplo de hardware?', 'Memória RAM', [['Windows', 'É software: um sistema operacional.'], ['Navegador', 'É software: um aplicativo.'], ['Usuário', 'É peopleware: a pessoa que usa o sistema.']], ['Hardware é a parte física: pergunte "dá para tocar?".', 'O módulo de RAM é uma peça encaixada na placa-mãe. É hardware.'], 'Hardware se toca, software se executa, peopleware usa.'],
    [1, 'O sistema operacional pertence a qual categoria?', 'Software básico', [['Hardware', 'Hardware é a parte física. O sistema operacional é um programa.'], ['Software aplicativo', 'Aplicativo serve a uma tarefa do usuário, como escrever um texto.'], ['Peopleware', 'Peopleware são as pessoas.']], ['O sistema operacional é um conjunto de programas. Então é software.', 'Ele controla o hardware e serve de base para os outros programas. Por isso é chamado de software básico.']],
    [1, 'O que é firmware?', 'Um software gravado em um chip do equipamento', [['Um cabo que liga o disco à placa-mãe', 'Isso é hardware, uma peça física.'], ['Um programa que o usuário instala para editar textos', 'Isso é um software aplicativo.'], ['Um tipo de memória que se apaga ao desligar', 'O firmware fica em memória não volátil e continua lá sem energia.']], ['Firmware é um programa, portanto é software.', 'O diferencial é o lugar: ele fica gravado no próprio equipamento, em memória não volátil.', 'Exemplos: BIOS/UEFI da placa-mãe, o programa interno do roteador e o do SSD.']],
    [2, 'Qual lista traz as cinco partes do modelo de Von Neumann?', 'Entrada, memória, ULA, unidade de controle e saída', [['Entrada, disco, monitor, teclado e saída', 'Mistura as partes do modelo com exemplos de peças.'], ['CPU, placa de vídeo, fonte, gabinete e memória', 'São componentes de um PC, não as partes do modelo.'], ['TCP, UDP, memória, ULA e unidade de controle', 'TCP e UDP são protocolos de rede.']], ['O modelo descreve funções, não peças de loja.', 'Dados entram (entrada), ficam guardados (memória), são calculados (ULA), sob comando (controle), e o resultado sai (saída).'], 'Entra, guarda, calcula, controla, sai.'],
    [2, 'No modelo de Von Neumann, onde ficam as instruções do programa e os dados?', 'Na mesma memória', [['Em memórias separadas', 'Essa é a característica da arquitetura Harvard.'], ['Somente na ULA', 'A ULA calcula; ela não armazena programas.'], ['Somente nos dispositivos de saída', 'A saída só mostra resultados.']], ['Von Neumann propôs guardar programa e dados juntos, em uma memória única.', 'O lado ruim é o "gargalo": instruções e dados disputam o mesmo caminho até a CPU.'], 'Von Neumann = uma memória. Harvard = duas.'],
    ce(2, 'Um monitor touchscreen funciona como dispositivo de entrada e de saída.', true, ['Ele mostra a imagem: isso é saída.', 'Ele também recebe o toque do dedo: isso é entrada.', 'Quem faz as duas coisas é um dispositivo de entrada e saída (E/S).']),
    ce(2, 'Thin client é um computador que faz sozinho todo o processamento, sem depender de servidor.', false, ['"Thin client" quer dizer "cliente magro".', 'O terminal é simples e o processamento pesado acontece no servidor. A frase diz o contrário.']),
    [3, 'O "gargalo de Von Neumann" acontece porque', 'instruções e dados disputam o mesmo caminho entre CPU e memória', [['a memória RAM perde os dados ao desligar', 'Isso é volatilidade, outro assunto.'], ['a CPU não tem registradores para guardar valores', 'Toda CPU tem registradores.'], ['existem duas memórias que precisam ser sincronizadas', 'Duas memórias são da arquitetura Harvard, que reduz esse problema.']], ['No modelo há uma memória e um barramento para tudo.', 'Enquanto a CPU busca uma instrução, não consegue buscar um dado pelo mesmo caminho.', 'A memória cache ajuda a diminuir essa espera.']],
    ce(3, 'Um processador atual pode ter uma cache só para instruções e outra só para dados, mesmo que os dois fiquem na mesma RAM.', true, ['Na RAM, programa e dados ficam juntos: é a ideia de Von Neumann.', 'Na cache mais próxima do núcleo, é comum haver uma parte para instruções e outra para dados: é a ideia de Harvard.', 'Assim o processador busca uma instrução e um dado ao mesmo tempo.'])
  ]
};

// ================= UNIDADES =================
const U = ['bytes', 'KB', 'MB', 'GB', 'TB'];
const NOTA = '<br><span class="dica">Considere 1 KB = 1.024 bytes, 1 MB = 1.024 KB, e assim por diante.</span>';
const unidades = {
  id: 'unidades', nome: 'Bits, bytes e unidades',
  texto: `<p>O <b>bit</b> é a menor unidade: vale 0 ou 1. Um grupo de <b>8 bits forma 1 byte</b>, que normalmente guarda um caractere simples, como a letra A.</p>
    <p class="regra"><b>b</b> minúsculo é bit. <b>B</b> maiúsculo é byte. Para passar de bit a byte, divida por 8.</p>
    <h3>A escada das unidades</h3>
    <ul class="fluxo"><li>byte</li><li>KB</li><li>MB</li><li>GB</li><li>TB</li><li>PB</li></ul>
    <p>Descendo a escada (de TB para GB), <b>multiplique</b>. Subindo (de MB para GB), <b>divida</b>. Aqui, cada degrau vale 1.024, que é a conta feita pelo Windows.</p>
    <h3>1.000 ou 1.024?</h3>
    <p>Pelo padrão internacional, "quilo" é 1.000, e os múltiplos de 1.024 têm nomes próprios: KiB, MiB, GiB (kibibyte, mebibyte, gibibyte). Pelo mesmo padrão, o símbolo de quilobyte é kB, com k minúsculo, mas a forma KB é muito comum. Na prática, o Windows mostra "GB" mas conta de 1.024 em 1.024, e o fabricante do disco conta de 1.000 em 1.000. É por isso que um disco de 500 GB aparece com cerca de 465 GB.</p>
    <h3>Tamanho e velocidade</h3>
    <p>Arquivos são medidos em <b>bytes</b> (MB, GB). Velocidade de internet é medida em <b>bits por segundo</b> (Mbps).</p>`,
  banco: [
    [1, 'Quantos bits formam 1 byte?', '8', [['2', 'Dois é a quantidade de valores que um bit pode ter (0 e 1).'], ['10', 'A informática trabalha em base 2, e o byte tem 8 bits.'], ['1.024', '1.024 é a quantidade de bytes em 1 KB.']], ['Bit é um único 0 ou 1.', 'Oito bits juntos formam 1 byte.']],
    [1, 'Qual é a ordem correta, do menor para o maior?', 'KB, MB, GB, TB', [['MB, KB, GB, TB', 'KB é menor que MB.'], ['KB, GB, MB, TB', 'MB vem antes de GB.'], ['TB, GB, MB, KB', 'Está do maior para o menor.']], ['Kilo, Mega, Giga, Tera: cada uma é cerca de mil vezes a anterior.'], 'Kilo, Mega, Giga, Tera, Peta.'],
    ce(1, 'Em "100 Mbps", o "b" minúsculo significa byte.', false, ['b minúsculo é bit; B maiúsculo é byte.', 'Então 100 Mbps são 100 megabits por segundo, ou 12,5 megabytes por segundo.'], 'b pequeno, bit. B grande, byte.'),
    [3, 'Um disco vendido como 1 TB aparece no Windows com cerca de 931 GB. Por quê?', 'O fabricante conta de 1.000 em 1.000 e o Windows, de 1.024 em 1.024', [['O disco veio com setores defeituosos', 'A diferença é a mesma em todo disco novo; não é defeito.'], ['O Windows ocupou 69 GB na instalação', 'Mesmo um disco vazio mostra esse valor.'], ['A formatação apagou parte da capacidade física', 'Formatar não diminui o tamanho físico do disco.']], ['O fabricante vende 1 TB = 1.000.000.000.000 bytes.', 'O Windows divide esse número por 1.024 três vezes.', 'O resultado é cerca de 931, que ele mostra como "GB".']]
  ],
  geradores: [
    nv => { // descer a escada
      const k = nv === 1 ? 1 : 2, i = rnd(k, 4), a = rnd(2, nv === 1 ? 9 : 5), r = a * 1024 ** k, de = U[i], pa = U[i - k];
      return { nv, q: `Quanto vale ${a} ${de} em ${pa}?${NOTA}`, certa: `${fmt(r)} ${pa}`,
        erradas: [[`${fmt(a * 1000 ** k)} ${pa}`, 'Usou 1.000 em vez de 1.024.'], [`${fmt(k === 2 ? a * 1024 : a * 8)} ${pa}`, k === 2 ? 'Andou só um degrau; são dois.' : 'Multiplicou por 8, que serve para bits e bytes.'], [`${fmt(r * 2)} ${pa}`, 'É o dobro do valor certo.']],
        passos: [`De ${de} para ${pa} estamos descendo ${k === 1 ? '1 degrau' : k + ' degraus'}: multiplicar.`, k === 1 ? `${a} × 1.024 = <mark>${fmt(r)}</mark>` : `Primeiro degrau: ${a} × 1.024 = ${fmt(a * 1024)} ${U[i - 1]}`, ...(k === 2 ? [`Segundo degrau: ${fmt(a * 1024)} × 1.024 = <mark>${fmt(r)}</mark> ${pa}`] : [])], mac: 'Desce a escada, multiplica. Sobe, divide.' };
    },
    nv => { // subir a escada
      const i = rnd(1, 3), a = pick(nv === 1 ? [2, 3, 4, 5] : [6, 8, 10, 12, 16]), x = a * 1024;
      return { nv, q: `Quanto vale ${fmt(x)} ${U[i]} em ${U[i + 1]}?${NOTA}`, certa: `${a} ${U[i + 1]}`,
        erradas: [[`${fmt(x * 1024)} ${U[i + 1]}`, 'Multiplicou, mas subindo a escada é preciso dividir.'], [`${fmt(x / 8)} ${U[i + 1]}`, 'Dividiu por 8, que serve para passar de bits a bytes.'], [`${a * 2} ${U[i + 1]}`, 'Confira a divisão: é o dobro do certo.']],
        passos: [`De ${U[i]} para ${U[i + 1]} estamos subindo 1 degrau: dividir por 1.024.`, `${fmt(x)} ÷ 1.024 = <mark>${a}</mark>`], mac: 'Desce a escada, multiplica. Sobe, divide.' };
    },
    nv => { // Mbps -> MB/s
      const m = pick(nv === 1 ? [80, 160, 400, 800] : [100, 200, 300, 500, 600, 1000]), r = m / 8;
      return { nv, q: `Uma internet de ${fmt(m)} Mbps baixa, no máximo, quantos megabytes por segundo (MB/s)?`, certa: `${fmt(r)} MB/s`,
        erradas: [[`${fmt(m)} MB/s`, 'Ignorou a diferença entre bit e byte.'], [`${fmt(m * 8)} MB/s`, 'Multiplicou por 8; de bits para bytes se divide.'], [`${fmt(m / 10)} MB/s`, 'Dividiu por 10, mas 1 byte tem 8 bits.']],
        passos: ['Mbps são megabits por segundo. MB/s são megabytes por segundo.', '1 byte = 8 bits, então divida por 8.', `${fmt(m)} ÷ 8 = <mark>${fmt(r)} MB/s</mark>`], mac: 'De bits para bytes: divida por 8.' };
    },
    nv => { // tempo de download
      const v = pick([40, 80, 160, 200, 400]), s = pick(nv === 3 ? [25, 40, 50, 75, 80] : [10, 20, 30]), mb = v / 8 * s;
      return { nv: Math.max(nv, 2), q: `Quanto tempo leva, no mínimo, para baixar um arquivo de ${fmt(mb)} MB em uma conexão de ${v} Mbps?`, certa: `${s} segundos`,
        erradas: [[`${fmt(mb / v)} segundos`, 'Dividiu megabytes por megabits, sem converter.'], [`${s * 2} segundos`, 'É o dobro do tempo certo. Refaça a divisão.'], [`${s * 8} segundos`, 'Converteu para bytes duas vezes.']],
        passos: ['O arquivo está em megabytes e a velocidade em megabits. Iguale as unidades.', `Velocidade: ${v} ÷ 8 = ${fmt(v / 8)} MB/s`, `Tempo: ${fmt(mb)} ÷ ${fmt(v / 8)} = <mark>${s} segundos</mark>`] };
    }
  ],
  extra(el) {
    el.innerHTML = `<h2>Conversor com passo a passo</h2><p class="dica">Digite um valor e veja como a conta é feita.</p><div class="form"><label>Valor<input id="cv" inputmode="decimal" value="3" maxlength="9"></label><label>De<select id="cd">${U.map((u, i) => `<option value="${i}"${i === 3 ? ' selected' : ''}>${u}</option>`).join('')}</select></label><label>Para<select id="cp">${U.map((u, i) => `<option value="${i}"${i === 1 ? ' selected' : ''}>${u}</option>`).join('')}</select></label></div><div class="saida" id="cs" aria-live="polite"></div>`;
    const g = s => el.querySelector(s);
    const conta = () => {
      const v = parseFloat(g('#cv').value.replace(/\./g, '').replace(',', '.')), d = +g('#cd').value, p = +g('#cp').value, k = Math.abs(d - p);
      if (!(v >= 0)) { g('#cs').innerHTML = '<p>Digite um número, por exemplo 3 ou 2,5.</p>'; return; }
      let x = v; const ps = [];
      for (let i = 0; i < k; i++) { const y = d > p ? x * 1024 : x / 1024; ps.push(`<li>${fmt(x, 6)} ${U[d > p ? d - i : d + i]} ${d > p ? '×' : '÷'} 1.024 = ${fmt(y, 6)} ${U[d > p ? d - i - 1 : d + i + 1]}</li>`); x = y; }
      g('#cs').innerHTML = `<b>${fmt(x, 6)} ${U[p]}</b>${k ? `<p>${d > p ? 'Descendo' : 'Subindo'} ${k} degrau${k > 1 ? 's' : ''}: ${d > p ? 'multiplicar' : 'dividir'}.</p><ol class="pp">${ps.join('')}</ol>` : '<p>As unidades são iguais.</p>'}`;
    };
    el.oninput = conta; conta();
  }
};

// ================= NUMERAÇÃO =================
const bin = (n, k = 0) => n.toString(2).padStart(k, '0'), hex = n => n.toString(16).toUpperCase();
const soma = n => [...bin(n)].map((b, i, a) => b === '1' ? 2 ** (a.length - 1 - i) : 0).filter(Boolean).join(' + ');
const perto = (n, f) => TI.embaralhar([n + 1, n - 1, n + 2, n + 4, n - 2, n + 8].filter(x => x > 0)).map(x => [f(x), 'Refaça a soma das posições: este valor não fecha com o número pedido.']);
const numeracao = {
  id: 'numeracao', nome: 'Binário e hexadecimal',
  texto: `<p>Nós contamos em base 10. O computador usa a <b>base 2</b> (0 e 1), porque um circuito só precisa distinguir ligado e desligado.</p>
    <h3>De binário para decimal</h3>
    <p>Cada posição vale o dobro da anterior, da direita para a esquerda: 1, 2, 4, 8, 16, 32, 64, 128. Some os valores onde há 1.</p>
    <p class="regra"><code>1011</code> = 8 + 2 + 1 = <b>11</b></p>
    <h3>De decimal para binário</h3>
    <p>Pegue o maior valor que cabe, marque 1 e continue com o que sobrou. 13: cabe 8 (sobra 5), cabe 4 (sobra 1), não cabe 2, cabe 1. Fica <code>1101</code>.</p>
    <h3>Hexadecimal</h3>
    <p>Usa 16 símbolos: 0 a 9 e depois A=10, B=11, C=12, D=13, E=14, F=15. Cada dígito hexadecimal equivale a <b>4 bits</b>, por isso ele serve para escrever binários longos de forma curta. Aparece em endereços MAC, IPv6 e códigos de erro.</p>
    <h3>Quantas combinações cabem?</h3>
    <p>Com <b>n bits</b> há <b>2<sup>n</sup></b> combinações. Oito bits dão 256 valores, de 0 a 255. Isso volta no estudo de IPv4.</p>`,
  banco: [
    [1, 'Quais símbolos o sistema binário usa?', '0 e 1', [['1 e 2', 'O binário começa no zero.'], ['0 a 9', 'Esse é o sistema decimal.'], ['0 a 9 e A a F', 'Esse é o sistema hexadecimal.']], ['"Bi" indica dois: são dois símbolos.', 'Eles representam os estados desligado (0) e ligado (1).']],
    [2, 'Um dígito hexadecimal equivale a quantos bits?', '4', [['2', 'Com 2 bits só há 4 combinações.'], ['8', 'Oito bits são dois dígitos hexadecimais.'], ['16', '16 é a quantidade de símbolos, não de bits.']], ['O hexadecimal tem 16 símbolos.', '16 = 2<sup>4</sup>, então cada símbolo precisa de 4 bits.']],
    ce(2, 'Com 8 bits, o maior número que dá para representar é 256.', false, ['Com 8 bits há 2<sup>8</sup> = 256 combinações.', 'Mas a contagem começa no 0, então vai de 0 a 255. O maior é 255.'], '256 valores, de 0 a 255.')
  ],
  geradores: [
    nv => { const n = nv === 1 ? rnd(4, 15) : nv === 2 ? rnd(17, 63) : rnd(65, 255);
      return { nv, q: `Quanto vale o binário <code>${bin(n)}</code> em decimal?`, certa: String(n), erradas: perto(n, String),
        passos: [`Escreva o valor de cada posição, da direita para a esquerda: ${[...bin(n)].map((_, i) => 2 ** i).join(', ')}.`, 'Some só as posições que têm 1.', `${soma(n)} = <mark>${n}</mark>`] }; },
    nv => { const n = nv === 1 ? rnd(4, 15) : nv === 2 ? rnd(17, 63) : rnd(65, 255); let s = n; const ps = [];
      for (let p = 2 ** Math.floor(Math.log2(n)); p >= 1; p /= 2) { if (s >= p) { ps.push(`${p}: cabe (1), sobra ${s - p}`); s -= p; } else ps.push(`${p}: não cabe (0)`); }
      return { nv, q: `Como se escreve ${n} em binário?`, certa: `<code>${bin(n)}</code>`, erradas: perto(n, x => `<code>${bin(x)}</code>`),
        passos: ['Comece pela maior potência de 2 que cabe no número.', ps.join('<br>'), `Lendo de cima para baixo: <mark>${bin(n)}</mark>`] }; },
    nv => { const n = nv === 1 ? rnd(10, 15) : rnd(17, 255), a = n >> 4, b = n & 15, vs = nv === 1 ? '' : `${a} × 16 + ${b} = `;
      return { nv: Math.max(nv, 2), q: `Quanto vale o hexadecimal <code>${hex(n)}</code> em decimal?`, certa: String(n), erradas: [[String(a + b + (nv === 1 ? 1 : 0)), 'Somou os dígitos sem considerar o peso de cada posição.'], ...perto(n, String)],
        passos: nv === 1 ? ['Depois do 9 vêm as letras: A=10, B=11, C=12, D=13, E=14, F=15.', `Então ${hex(n)} = <mark>${n}</mark>`] : ['Cada posição vale 16 vezes a anterior: a da direita vale 1 e a seguinte vale 16.', `${hex(a)} = ${a} e ${hex(b)} = ${b}`, `${vs}<mark>${n}</mark>`] }; },
    nv => { const n = rnd(17, 255);
      return { nv: 3, q: `Qual é o hexadecimal do binário <code>${bin(n, 8).slice(0, 4)} ${bin(n, 8).slice(4)}</code>?`, certa: `<code>${hex(n).padStart(2, '0')}</code>`, erradas: [n + 16, n - 1, n + 1, n - 16, n + 2, n - 2].filter(x => x > 0 && x < 256).map(x => [`<code>${hex(x).padStart(2, '0')}</code>`, 'Confira o valor de cada grupo de 4 bits.']),
        passos: ['Separe em grupos de 4 bits, da direita para a esquerda.', `${bin(n >> 4, 4)} = ${n >> 4} = ${hex(n >> 4)}`, `${bin(n & 15, 4)} = ${n & 15} = ${hex(n & 15)}`, `Juntando: <mark>${hex(n).padStart(2, '0')}</mark>`], mac: '4 bits = 1 dígito hexadecimal.' }; },
    nv => { const n = nv === 1 ? rnd(2, 4) : nv === 2 ? rnd(5, 8) : rnd(9, 12);
      return { nv, q: `Quantas combinações diferentes cabem em ${n} bits?`, certa: fmt(2 ** n), erradas: [[fmt(n * 2 === 2 ** n ? n * 3 : n * 2), 'Multiplicou por 2; é preciso elevar 2 ao número de bits.'], [fmt(2 ** n - 1), 'Esse é o maior número representável; o zero também conta como combinação.'], [fmt(2 ** (n + 1)), 'Esse valor é de um bit a mais.']],
        passos: ['Cada bit tem 2 possibilidades, e cada bit novo dobra o total.', `2<sup>${n}</sup> = <mark>${fmt(2 ** n)}</mark>`] }; }
  ],
  extra(el) {
    let n = 11;
    const des = foco => { el.innerHTML = `<h2>Ligue e desligue os bits</h2><p class="dica">Toque em cada bit e veja o número mudar.</p><div class="bits">${[7, 6, 5, 4, 3, 2, 1, 0].map(i => `<button type="button" data-i="${i}" aria-pressed="${!!(n >> i & 1)}" aria-label="bit de valor ${2 ** i}"><small>${2 ** i}</small>${n >> i & 1}</button>`).join('')}</div><div class="saida" aria-live="polite"><b>${n} em decimal</b><p>${n ? soma(n) + ' = ' + n : 'Nenhum bit ligado: zero.'}</p><p>Hexadecimal: <code>${hex(n >> 4)}</code> (${n >> 4}) e <code>${hex(n & 15)}</code> (${n & 15}) = <code>${hex(n).padStart(2, '0')}</code></p></div>`;
      el.querySelectorAll('.bits button').forEach(b => { b.onclick = () => { n ^= 1 << +b.dataset.i; des(b.dataset.i); }; if (b.dataset.i === foco) b.focus({ preventScroll: true }); }); };
    des();
  }
};

// ================= HISTÓRIA E TIPOS =================
const historia = {
  id: 'historia', nome: 'Gerações e tipos de computador',
  texto: `<p>A história do computador é a história de uma peça que foi <b>encolhendo</b>. A cada geração, o componente que faz o papel de chave liga/desliga ficou menor, mais rápido e mais econômico.</p>
    ${tab(['Geração', 'Peça principal', 'O que mudou'], [['1ª (anos 1940 e 50)', 'Válvula', 'Máquinas enormes, quentes e que queimavam muito. Exemplo: ENIAC, com cerca de 18 mil válvulas'], ['2ª (anos 1950 e 60)', 'Transistor', 'Menor, mais confiável e com menos calor'], ['3ª (anos 1960 e 70)', 'Circuito integrado', 'Vários transistores em um chip'], ['4ª (anos 1970 em diante)', 'Microprocessador', 'A CPU inteira em um chip, como o Intel 4004, de 1971. Abre caminho para o computador pessoal']])}
    <p><b>Analógico ou digital?</b> O analógico trabalha com valores contínuos, como o ponteiro de um relógio. O digital trabalha com valores separados, no caso 0 e 1.</p>
    <h3>Tipos de computador</h3>
    <ul><li><b>Desktop, all in one, notebook:</b> uso pessoal. No all in one, o gabinete fica dentro do monitor.</li><li><b>Servidor:</b> atende outros computadores pela rede, dia e noite.</li><li><b>Mainframe:</b> grande porte, para um volume enorme de transações, como as de um banco.</li><li><b>Supercomputador:</b> feito para cálculos gigantescos, como a previsão do tempo.</li><li><b>Embarcado:</b> fica dentro de outro aparelho e tem função própria, como na máquina de lavar.</li></ul>
    <p class="regra"><b>Arquitetura</b> é o que o programador enxerga: as instruções que a máquina entende. <b>Organização</b> é como isso foi construído por dentro; os fabricantes chamam de <b>microarquitetura</b>. Dois processadores podem ter a mesma arquitetura e desempenhos diferentes.</p>`,
  banco: [
    [1, 'Qual componente marcou a primeira geração de computadores?', 'Válvula', [['Transistor', 'Marcou a segunda geração.'], ['Circuito integrado', 'Marcou a terceira geração.'], ['Microprocessador', 'Marcou a quarta geração.']], ['Os primeiros computadores eletrônicos usavam válvulas, parecidas com lâmpadas.', 'Elas esquentavam e queimavam com frequência, e por isso foram trocadas pelo transistor.'], 'Válvula, transistor, circuito integrado, microprocessador.'],
    [1, 'Qual máquina é feita para atender outros computadores pela rede?', 'Servidor', [['All in one', 'É um computador pessoal com o gabinete dentro do monitor.'], ['Notebook', 'É um computador pessoal portátil.'], ['Embarcado', 'Fica dentro de um aparelho e cumpre uma função própria.']], ['Servir é fornecer algo: arquivos, páginas, impressão, e-mail.', 'O servidor fornece e os clientes pedem.']],
    [2, 'Um banco precisa processar milhões de transações por dia, sem parar. Qual máquina foi criada para isso?', 'Mainframe', [['Supercomputador', 'Foca em cálculos pesados, como simulações científicas.'], ['Desktop', 'Não tem a capacidade nem a tolerância a falhas necessárias.'], ['Thin client', 'É um terminal simples que depende de um servidor.']], ['A pista é "milhões de transações".', 'O mainframe é especialista em volume de operações com altíssima disponibilidade.', 'O supercomputador é especialista em cálculo.'], 'Mainframe: muitas transações. Supercomputador: muito cálculo.'],
    ce(2, 'O microprocessador reuniu em um único chip a unidade central de processamento.', true, ['Antes, a CPU era montada com muitos componentes separados.', 'O microprocessador colocou tudo em um chip, o que permitiu criar o computador pessoal.']),
    [2, 'O computador que controla uma máquina de lavar é um exemplo de', 'sistema embarcado', [['mainframe', 'É uma máquina de grande porte.'], ['servidor de arquivos', 'Fornece arquivos pela rede.'], ['estação de trabalho', 'É um computador potente para uso profissional.']], ['Ele está "embarcado", ou seja, dentro de outro aparelho.', 'Tem uma função dedicada, em vez de rodar qualquer programa.']],
    [3, 'Dois processadores executam as mesmas instruções, mas um é mais rápido por ter mais cache. O que eles têm em comum e de diferente?', 'Mesma arquitetura e organização diferente', [['Mesma organização e arquitetura diferente', 'Está invertido: as instruções definem a arquitetura.'], ['Arquitetura e organização iguais', 'A cache diferente muda a organização interna.'], ['Arquitetura e organização diferentes', 'Se entendem as mesmas instruções, a arquitetura é a mesma.']], ['Arquitetura: o que a máquina entende, ou seja, o conjunto de instruções.', 'Organização: como ela foi construída por dentro, como a quantidade de cache.']],
    ce(1, 'Um computador digital representa a informação com valores contínuos.', false, ['Valores contínuos são do analógico, como o ponteiro que desliza.', 'O digital usa valores separados: 0 e 1.'])
  ],
  extra(el) { TI.ordenar(el, 'Coloque a evolução em ordem', ['Válvula', 'Transistor', 'Circuito integrado', 'Microprocessador']); }
};

// ================= SOFTWARE =================
const software = {
  id: 'software', nome: 'Software e licenças',
  texto: `<h3>Pelo que ele faz</h3>
    <ul><li><b>Sistema operacional:</b> administra memória, processos, arquivos e dispositivos. Windows, Linux, macOS, Android.</li><li><b>Aplicativo:</b> resolve uma tarefa sua. Navegador, planilha, editor de fotos.</li><li><b>Utilitário:</b> cuida do próprio computador. Compactador, limpeza de disco, backup.</li><li><b>Driver:</b> ensina o sistema a conversar com uma peça, como a placa de vídeo.</li></ul>
    <p class="regra">Não confunda: <b>driver</b> é programa. <b>Drive</b> é a unidade física, como o drive de DVD.</p>
    <h3>Pelo que a licença permite</h3>
    ${tab(['Tipo', 'Ideia', 'Exemplo'], [['Proprietário', 'O dono define as regras. O código costuma ser fechado', 'Windows, Photoshop'], ['Freeware', 'Grátis, mas o código continua fechado', 'Adobe Acrobat Reader'], ['Shareware', 'Grátis para testar, com limite de tempo ou de recursos', 'WinRAR'], ['Software livre', 'Você pode usar, estudar, modificar e distribuir', 'Linux, LibreOffice'], ['Domínio público', 'Sem direitos reservados', 'SQLite']])}
    <h3>As quatro liberdades</h3>
    <p>Software livre garante: <b>executar</b> para qualquer fim, <b>estudar e modificar</b>, <b>redistribuir cópias</b> e <b>distribuir versões modificadas</b>. "Livre" fala de liberdade, não de preço: dá para vender software livre.</p>
    <p><b>Copyleft</b>, como na licença GPL, exige que as versões modificadas e distribuídas continuem livres. Licenças <b>permissivas</b>, como MIT e BSD, deixam usar o código até em programa fechado.</p>`,
  banco: [
    [1, 'O que faz um driver?', 'Permite que o sistema operacional use um dispositivo', [['Armazena arquivos em um disco removível', 'Isso é papel do drive, a unidade física.'], ['Protege o computador contra vírus', 'Isso é papel do antivírus.'], ['Edita textos e planilhas', 'Isso é papel de um aplicativo.']], ['Driver é um programa tradutor entre o sistema e a peça.', 'Sem o driver certo, a impressora está ligada, mas o sistema não sabe usá-la.'], 'Driver é programa; drive é peça.'],
    [1, 'Qual destes é um sistema operacional?', 'Android', [['Google Chrome', 'É um aplicativo: navegador.'], ['Microsoft Excel', 'É um aplicativo: planilha.'], ['7-Zip', 'É um utilitário: compactador.']], ['O sistema operacional controla o aparelho e serve de base para os outros programas.', 'No celular, quem faz isso é o Android ou o iOS.']],
    ce(2, 'Todo software gratuito é software livre.', false, ['Gratuito fala de preço. Livre fala de liberdade de estudar, modificar e distribuir.', 'O freeware é gratuito, mas o código é fechado. Então não é livre.'], 'Freeware é grátis. Software livre é aberto a mudanças.'),
    [2, 'Um programa funciona de graça por 30 dias e depois pede o pagamento. Que tipo é esse?', 'Shareware', [['Freeware', 'Seria grátis sem prazo.'], ['Software livre', 'Permitiria modificar e distribuir, sem prazo de teste.'], ['Domínio público', 'Não teria dono cobrando pela licença.']], ['A pista é o período de teste.', 'Shareware é "experimente antes de comprar".']],
    [2, 'O que o copyleft exige?', 'Que versões modificadas e distribuídas continuem livres', [['Que ninguém modifique o código original do programa', 'Pelo contrário: a modificação é permitida.'], ['Que o programa seja sempre distribuído de graça', 'A venda é permitida; o que se preserva é a liberdade.'], ['Que o autor abra mão de todos os direitos sobre a obra', 'Isso é domínio público.']], ['O nome brinca com copyright.', 'Em vez de restringir, a licença obriga a manter a liberdade nas próximas versões. O exemplo mais conhecido é a GPL.']],
    ce(3, 'Um código sob licença MIT pode ser usado dentro de um programa de código fechado.', true, ['A MIT é uma licença permissiva.', 'Ela pede que o aviso de direitos autorais e o texto da licença acompanhem o código, mas não obriga a abrir o resto do programa.']),
    [1, 'Um compactador de arquivos é classificado como', 'utilitário', [['sistema operacional', 'Ele roda sobre o sistema; não o substitui.'], ['firmware', 'Firmware fica gravado no chip de um equipamento.'], ['driver', 'Driver faz o sistema conversar com uma peça.']], ['Utilitários ajudam a cuidar do computador e dos arquivos.', 'Compactar, limpar, verificar e fazer backup são tarefas desse grupo.']]
  ],
  extra(el) { TI.classificar(el, 'Que software é este?', ['Sistema operacional', 'Aplicativo', 'Utilitário', 'Driver', 'Firmware'], [['Ubuntu', 0, 'É uma distribuição Linux: controla a máquina toda.'], ['Editor de planilhas', 1, 'Resolve uma tarefa do usuário.'], ['Programa que faz o Windows reconhecer a impressora', 3, 'Faz a ponte entre o sistema e a peça.'], ['UEFI da placa-mãe', 4, 'É software gravado em um chip do equipamento.'], ['Limpeza de disco', 2, 'Cuida da manutenção do computador.'], ['Navegador de internet', 1, 'É usado diretamente por você para acessar páginas.'], ['Programa interno do roteador', 4, 'Fica gravado no próprio aparelho.']]); }
};

// ================= CÓDIGOS =================
const comp2 = n => (256 - n).toString(2);
const codigos = {
  id: 'codigos', nome: 'Texto, negativos e soma binária',
  texto: `<p>O computador só guarda 0 e 1. Para guardar texto, cada caractere recebe um <b>número</b>, e esse número vai para o binário.</p>
    <ul><li><b>ASCII:</b> usa 7 bits, com 128 códigos. Cobre letras sem acento, números e sinais. O "A" é 65 e o "a" é 97.</li><li><b>Unicode:</b> dá um número a caracteres de praticamente todas as línguas, e também aos emojis.</li><li><b>UTF-8:</b> é uma forma de gravar o Unicode, e é a que o padrão da web manda usar nas páginas. Gasta de 1 a 4 bytes por caractere e é compatível com o ASCII.</li></ul>
    <p class="regra">Sabe quando "ação" vira "aÃ§Ã£o"? O texto foi gravado em UTF-8 e lido como se fosse outro código.</p>
    <h3>Somar em binário</h3>
    <p>É igual à soma comum, mas o "vai um" acontece no 2: 0+0=0, 0+1=1, <b>1+1=10</b> (fica 0, vai 1) e 1+1+1=11 (fica 1, vai 1).</p>
    <h3>Números negativos</h3>
    <p>O método mais usado é o <b>complemento de 2</b>. Para achar o negativo de um número: escreva em binário, <b>inverta</b> todos os bits e <b>some 1</b>.</p>
    <p class="regra">−5 em 8 bits: 5 é <code>00000101</code>, invertendo dá <code>11111010</code>, somando 1 dá <code>11111011</code>.</p>
    <p>Com 8 bits, o complemento de 2 vai de <b>−128 a 127</b>. Se o bit da esquerda for 1, o número é negativo.</p>`,
  banco: [
    [1, 'Para que serve a tabela ASCII?', 'Associar caracteres a números', [['Converter imagens em texto', 'Isso é OCR.'], ['Compactar arquivos grandes', 'Isso é papel de um compactador.'], ['Proteger textos com senha', 'Isso é papel da criptografia.']], ['O computador só guarda números.', 'A tabela combina qual número representa cada letra: A é 65, B é 66, e assim por diante.']],
    [2, 'Por que o Unicode foi criado?', 'Para representar os caracteres de todas as línguas', [['Para ocupar menos espaço do que o ASCII', 'Ele ocupa o mesmo ou mais; o ganho é a variedade.'], ['Para substituir o sistema binário', 'O texto em Unicode também é guardado em binário.'], ['Para criptografar mensagens de texto', 'Codificar caracteres não é esconder a mensagem.']], ['O ASCII tem só 128 códigos: não cabem acentos, japonês nem árabe.', 'O Unicode tem espaço para mais de 1 milhão de códigos.']],
    ce(2, 'Em UTF-8, todo caractere ocupa exatamente 1 byte.', false, ['UTF-8 tem tamanho variável: de 1 a 4 bytes.', 'Letras sem acento ocupam 1; "ç" ocupa 2; "€" ocupa 3; um emoji costuma ocupar 4.']),
    [2, 'Quanto é 1 + 1 em binário?', '10', [['2', 'O símbolo 2 não existe em binário.'], ['11', 'Isso é 3 em decimal.'], ['1', 'Faltou levar o "vai um".']], ['1 + 1 = 2, e 2 em binário é 10.', 'Fica 0 e vai 1 para a próxima posição.']],
    [3, 'Com 8 bits em complemento de 2, qual é a faixa de valores?', '−128 a 127', [['0 a 255', 'Essa é a faixa sem sinal, só com positivos.'], ['−127 a 127', 'O complemento de 2 tem um único zero, e sobra um negativo a mais.'], ['−255 a 255', 'Seriam 511 valores; em 8 bits cabem 256.']], ['São 256 combinações: metade fica para os negativos.', '128 negativos (−128 a −1), o zero e 127 positivos.']],
    ce(2, 'No ASCII, a letra maiúscula "A" e a minúscula "a" têm o mesmo código.', false, ['Cada uma tem o seu: "A" é 65 e "a" é 97.', 'A diferença entre a maiúscula e a minúscula é sempre 32.', 'Como os códigos são diferentes, o computador trata "A" e "a" como caracteres diferentes. É o que acontece nas senhas.'])
  ],
  geradores: [
    nv => { const m = nv === 1 ? 7 : nv === 2 ? 15 : 60, a = rnd(2, m), c = rnd(2, m), r = a + c;
      return { nv, q: `Some em binário: <code>${bin(a)} + ${bin(c)}</code>`, certa: `<code>${bin(r)}</code>`, erradas: [...((a ^ c) ? [[`<code>${bin(a ^ c)}</code>`, 'Somou sem levar o "vai um".']] : []), ...perto(r, x => `<code>${bin(x)}</code>`)],
        passos: ['Some da direita para a esquerda. Quando der 2, escreva 0 e leve 1. Quando der 3, escreva 1 e leve 1.', `Resultado: <mark>${bin(r)}</mark>`, `Conferindo em decimal: ${a} + ${c} = ${r}`], mac: '1 + 1 = 10: fica 0, vai 1.' }; },
    nv => { const n = nv === 1 ? rnd(1, 7) : nv === 2 ? rnd(8, 31) : rnd(33, 120), inv = (255 - n).toString(2);
      return { nv: Math.max(2, nv), q: `Como fica −${n} em complemento de 2, com 8 bits?`, certa: `<code>${comp2(n)}</code>`, erradas: [[`<code>${inv}</code>`, 'Inverteu os bits, mas esqueceu de somar 1.'], [`<code>${bin(n, 8)}</code>`, 'Esse é o número positivo.'], [`<code>1${bin(n, 7)}</code>`, 'Só trocou o bit de sinal; o complemento de 2 pede inverter e somar 1.'], [`<code>${(255 - n - 1).toString(2)}</code>`, 'Subtraiu 1 em vez de somar.']],
        passos: [`Escreva ${n} com 8 bits: ${bin(n, 8)}`, `Inverta todos: ${inv}`, `Some 1: <mark>${comp2(n)}</mark>`], mac: 'Inverte tudo e soma 1.' }; },
    nv => { const i = rnd(1, 25), mi = nv > 1 && Math.random() < .5, base = mi ? 97 : 65, l = String.fromCharCode(base + i);
      return { nv: Math.min(nv, 2), q: `No ASCII, "${mi ? 'a' : 'A'}" vale ${base}. Quanto vale "${l}"?`, certa: String(base + i), erradas: [[String(base + i + 1), 'Contou uma letra a mais.'], [String(base + i - 1), 'Contou uma letra a menos.'], [String(mi ? base + i - 32 : base + i + 32), `Esse é o código da letra ${mi ? 'maiúscula' : 'minúscula'}.`]],
        passos: ['As letras estão em sequência na tabela.', `"${l}" está ${i} posiç${i > 1 ? 'ões' : 'ão'} depois de "${mi ? 'a' : 'A'}".`, `${base} + ${i} = <mark>${base + i}</mark>`] }; }
  ],
  extra(el) {
    el.innerHTML = '<h2>Veja seu texto em bytes</h2><p class="dica">Digite uma palavra. Teste acentos e emojis.</p><div class="form"><label>Texto<input id="ct" value="Olá" maxlength="12"></label></div><div class="saida" id="cr" aria-live="polite"></div>';
    const des = () => {
      const s = el.querySelector('#cr'); s.textContent = ''; let tot = 0;
      const linhas = [...el.querySelector('#ct').value].map(c => { const by = [...new TextEncoder().encode(c)]; tot += by.length; return [c === ' ' ? 'espaço' : c, c.codePointAt(0), by.length, by.map(x => bin(x, 8)).join(' ')]; });
      const h = document.createElement('b'); h.textContent = `${linhas.length} caractere${linhas.length === 1 ? '' : 's'}, ${tot} byte${tot === 1 ? '' : 's'}`; s.append(h);
      const d = document.createElement('div'); d.innerHTML = tab(['Letra', 'Número', 'Bytes', 'Em binário'], linhas.map(() => ['', '', '', ''])); s.append(d);
      d.querySelectorAll('tbody tr').forEach((tr, i) => linhas[i].forEach((v, k) => { tr.cells[k].textContent = v; }));
    };
    el.oninput = des; des();
  }
};

// ================= PORTAS LÓGICAS =================
const P = {
  AND: { f: (a, b) => a & b, d: 'só dá 1 se as duas entradas forem 1' },
  OR: { f: (a, b) => a | b, d: 'dá 1 se pelo menos uma entrada for 1' },
  XOR: { f: (a, b) => a ^ b, d: 'dá 1 se as entradas forem diferentes' },
  NAND: { f: (a, b) => 1 - (a & b), d: 'é o contrário da AND: só dá 0 se as duas forem 1' },
  NOR: { f: (a, b) => 1 - (a | b), d: 'é o contrário da OR: só dá 1 se as duas forem 0' },
  XNOR: { f: (a, b) => 1 - (a ^ b), d: 'dá 1 se as entradas forem iguais' }
};
const PN = Object.keys(P);
const logica = {
  id: 'logica', nome: 'Portas lógicas',
  texto: `<p>Por dentro do processador há bilhões de <b>transistores</b>, que são chaves minúsculas de liga e desliga. Combinados, eles formam circuitos que tomam decisões simples: as <b>portas lógicas</b>. Elas recebem 0 ou 1 e devolvem 0 ou 1.</p>
    ${tab(['A', 'B', 'AND (E)', 'OR (OU)', 'XOR', 'NAND', 'NOR'], [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => [a, b, ...['AND', 'OR', 'XOR', 'NAND', 'NOR'].map(k => P[k].f(a, b))]))}
    <ul><li><b>AND:</b> as duas precisam ser 1. Como duas chaves para abrir um cofre.</li><li><b>OR:</b> basta uma ser 1. Como duas portas para a mesma sala.</li><li><b>NOT:</b> tem uma entrada só e inverte: 0 vira 1, 1 vira 0.</li><li><b>XOR:</b> dá 1 quando as entradas são diferentes. Como dois interruptores para a mesma lâmpada.</li></ul>
    <p class="regra">O "N" na frente significa <b>não</b>: NAND é a AND invertida, NOR é a OR invertida.</p>
    <p>Com XOR e AND já se faz uma soma: a XOR dá o dígito e a AND dá o "vai um". Esse circuito se chama <b>meio somador</b>. E só com portas NAND é possível montar qualquer outra porta.</p>`,
  banco: [
    [1, 'Qual porta só dá 1 quando as duas entradas são 1?', 'AND', [['OR', 'Basta uma entrada ser 1.'], ['XOR', 'Exige entradas diferentes.'], ['NOR', 'Só dá 1 quando as duas são 0.']], ['AND quer dizer "E": uma E a outra.', 'Se faltar uma, o resultado é 0.']],
    [1, 'O que a porta NOT faz?', 'Inverte a entrada', [['Soma duas entradas', 'Soma se faz combinando portas, como XOR e AND.'], ['Compara duas entradas', 'A NOT tem só uma entrada.'], ['Guarda um bit na memória', 'Isso é feito por circuitos como o flip-flop.']], ['NOT quer dizer "não".', '0 vira 1, e 1 vira 0.']],
    [2, 'Dois interruptores controlam a mesma lâmpada, que acende quando eles estão em posições diferentes. Qual porta representa isso?', 'XOR', [['AND', 'Acenderia só com os dois ligados.'], ['OR', 'Continuaria acesa também com os dois ligados.'], ['NAND', 'Acenderia também com os dois desligados.']], ['A pista é "posições diferentes".', 'XOR é o OU exclusivo: um ou outro, mas não os dois.'], 'XOR: 1 quando é diferente.'],
    ce(2, 'A porta NAND dá 0 somente quando as duas entradas são 1.', true, ['AND dá 1 somente com 1 e 1.', 'NAND é o contrário: dá 0 somente nesse caso, e 1 em todos os outros.']),
    [3, 'No meio somador, qual porta gera o "vai um"?', 'AND', [['XOR', 'Ela gera o dígito da soma.'], ['OR', 'Daria 1 também quando só uma entrada é 1.'], ['NOT', 'Tem só uma entrada.']], ['Na soma de dois bits, o "vai um" só acontece em 1 + 1.', 'Dar 1 apenas quando as duas são 1 é exatamente a AND.']],
    [2, 'Uma tabela verdade com 3 entradas tem quantas linhas?', '8', [['3', 'É o número de entradas, não de combinações.'], ['6', 'Multiplicou por 2 em vez de elevar.'], ['9', 'Elevou ao quadrado; a base é 2.']], ['Cada entrada tem 2 valores possíveis.', '2 × 2 × 2 = 2<sup>3</sup> = 8 linhas.']]
  ],
  geradores: [
    nv => { const k = pick(nv === 1 ? ['AND', 'OR'] : PN), a = rnd(0, 1), b = rnd(0, 1), r = P[k].f(a, b), qs = [[0, 0], [0, 1], [1, 0], [1, 1]];
      if (nv < 3) { // qual par de entradas dá o resultado
        const v = [0, 1].map(x => qs.filter(([c, d]) => P[k].f(c, d) === x)), raro = v[1].length === 1 ? 1 : v[0].length === 1 ? 0 : -1;
        if (raro >= 0) { const [c, d] = v[raro][0]; return { nv, q: `Qual combinação de entradas faz a porta ${k} dar ${raro}?`, certa: `A = ${c} e B = ${d}`, erradas: v[1 - raro].map(([x, y]) => [`A = ${x} e B = ${y}`, `Aqui a ${k} dá ${1 - raro}.`]), passos: [`${k} ${P[k].d}.`, `Então a única combinação que dá ${raro} é <mark>A = ${c} e B = ${d}</mark>.`] }; }
      }
      const outras = PN.filter(x => x !== k), difs = TI.embaralhar(outras).slice(0, 3);
      return { nv: 3, q: `Uma porta deu estes resultados: 0 e 0 dá ${P[k].f(0, 0)}; 0 e 1 dá ${P[k].f(0, 1)}; 1 e 0 dá ${P[k].f(1, 0)}; 1 e 1 dá ${P[k].f(1, 1)}. Qual porta é?`, certa: k, erradas: difs.map(x => [x, `A ${x} ${P[x].d}.`]), passos: ['Procure o padrão: quando a saída é 1?', `A porta que ${P[k].d} é a <mark>${k}</mark>.`] }; }
  ],
  extra(el) {
    let a = 1, b = 0, k = 'AND';
    const des = foco => { const r = P[k].f(a, b);
      el.innerHTML = `<h2>Teste as portas</h2><div class="form"><label>Porta<select id="lp">${PN.map(x => `<option${x === k ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div><div class="discos"><button type="button" class="ent" data-e="a" aria-pressed="${!!a}">Entrada A<br><b>${a}</b></button><button type="button" class="ent" data-e="b" aria-pressed="${!!b}">Entrada B<br><b>${b}</b></button><div class="lamp ${r ? 'on' : ''}" role="status">Saída<br><b>${r}</b></div></div><p>A porta ${k} ${P[k].d}.</p>`;
      el.querySelector('#lp').onchange = e => { k = e.target.value; des('#lp'); };
      el.querySelectorAll('.ent').forEach(x => x.onclick = () => { if (x.dataset.e === 'a') a = 1 - a; else b = 1 - b; des(`[data-e=${x.dataset.e}]`); });
      if (foco) el.querySelector(foco).focus({ preventScroll: true }); };
    des();
  }
};

// ================= TRADUTORES =================
const tradutores = {
  id: 'tradutores', nome: 'Do código ao programa',
  texto: `<p>O processador só entende <b>linguagem de máquina</b>: números em binário. Como ninguém quer escrever assim, usamos linguagens mais fáceis e um <b>tradutor</b>.</p>
    <ul><li><b>Alto nível:</b> perto da nossa língua e independente do processador. Python, Java, C.</li><li><b>Baixo nível:</b> perto da máquina. O <b>Assembly</b> usa apelidos como MOV e ADD, e muda conforme o processador.</li></ul>
    ${tab(['Tradutor', 'Como trabalha', 'Compare com'], [['Compilador', 'Traduz o código antes de executar e gera um arquivo', 'Traduzir um livro e entregar pronto'], ['Interpretador', 'Traduz e executa aos poucos, na hora', 'Um intérprete ao vivo'], ['Montador (assembler)', 'Traduz Assembly para linguagem de máquina', 'Trocar cada apelido pelo seu código']])}
    <h3>O caminho do programa compilado</h3>
    <ul class="fluxo"><li>Código-fonte<small>o que você escreve</small></li><li>Compilador<small>traduz</small></li><li>Código-objeto<small>.o ou .obj</small></li><li>Ligador<small>junta com as bibliotecas</small></li><li>Executável<small>.exe</small></li></ul>
    <p>Por dentro, o compilador faz três verificações: <b>léxica</b> (as palavras existem?), <b>sintática</b> (a frase está bem montada?) e <b>semântica</b> (faz sentido?). Somar um número com um texto, em muitas linguagens, é erro semântico.</p>
    <p class="regra"><b>Java</b> mistura os dois: compila para <b>bytecode</b>, que roda na máquina virtual (JVM). Por isso o mesmo programa funciona em sistemas diferentes.</p>
    <p>A divisão nem sempre é rígida. O <b>Python</b> é chamado de interpretado porque você roda o código-fonte direto, sem criar um executável. Mas, por dentro, ele também compila para um bytecode próprio antes de executar.</p>`,
  banco: [
    [1, 'Qual linguagem o processador executa diretamente?', 'Linguagem de máquina', [['Python', 'É de alto nível e precisa ser traduzida.'], ['Assembly', 'É próxima da máquina, mas ainda precisa do montador.'], ['Java', 'É compilada para bytecode, que roda na JVM.']], ['O processador só entende instruções em binário.', 'Todas as outras linguagens passam por algum tradutor.']],
    [1, 'Qual tradutor converte o programa antes da execução e gera um arquivo?', 'Compilador', [['Interpretador', 'Traduz durante a execução, sem gerar um executável.'], ['Navegador', 'É um aplicativo para acessar páginas.'], ['Depurador', 'Ajuda a encontrar erros; não traduz o programa.']], ['Compilar é traduzir tudo com antecedência.', 'O resultado fica pronto e costuma rodar mais rápido.'], 'Compilador traduz antes. Interpretador traduz durante.'],
    [2, 'O que faz o ligador (linker)?', 'Junta os códigos-objeto e as bibliotecas em um executável', [['Traduz Assembly para a linguagem de máquina', 'Isso é trabalho do montador.'], ['Executa o programa linha por linha na memória', 'Isso é trabalho do interpretador.'], ['Verifica se as palavras do código-fonte existem', 'Isso é a análise léxica, feita pelo compilador.']], ['Um programa grande tem vários arquivos, e cada um gera um código-objeto.', 'O ligador conecta todas as peças e as bibliotecas usadas.']],
    ce(2, 'Um mesmo código Assembly funciona em qualquer processador.', false, ['O Assembly representa as instruções de um processador específico.', 'O Assembly de um chip x86 é diferente do Assembly de um chip ARM.']),
    [3, 'Esquecer de fechar um parêntese é um erro de que tipo?', 'Sintático', [['Léxico', 'Seria um símbolo ou palavra que não existe na linguagem.'], ['Semântico', 'Seria algo bem escrito, mas sem sentido, como somar tipos incompatíveis.'], ['De ligação', 'Seria uma biblioteca ou função não encontrada ao juntar os arquivos.']], ['O parêntese existe na linguagem, então não é léxico.', 'O problema é a montagem da frase: é a gramática, ou sintaxe.'], 'Léxico: palavra. Sintático: frase. Semântico: sentido.'],
    [2, 'Por que um programa em Java roda em sistemas diferentes?', 'Porque o bytecode é executado pela máquina virtual (JVM)', [['Porque o Java é escrito diretamente em linguagem de máquina', 'Ele é de alto nível.'], ['Porque todos os sistemas usam o mesmo tipo de processador', 'Os processadores variam; quem se adapta é a JVM.'], ['Porque o código-fonte é recompilado pelo usuário a cada uso', 'O usuário não precisa compilar nada.']], ['O compilador Java gera bytecode, igual para todos.', 'Cada sistema tem a sua JVM, que transforma o bytecode em instruções daquela máquina.']],
    ce(1, 'Linguagem de alto nível é a que fica mais próxima do hardware.', false, ['"Alto" aqui indica distância do hardware.', 'Alto nível: perto do ser humano. Baixo nível: perto da máquina.']),
    [3, 'Por que o Python é chamado de linguagem interpretada?', 'Porque o código-fonte é executado direto, sem criar antes um executável', [['Porque o processador entende Python sem nenhuma tradução', 'O processador só entende linguagem de máquina.'], ['Porque ele nunca passa por nenhum tipo de compilação', 'Por dentro, o Python compila o código para um bytecode próprio.'], ['Porque ele só funciona em um tipo de processador', 'Quem depende do processador é o Assembly. O Python é de alto nível.']], ['Você escreve o arquivo e manda o interpretador rodar.', 'Não é preciso gerar um executável antes, como em C.', 'Por dentro há um bytecode, mas isso acontece sozinho.']]
  ],
  extra(el) { TI.ordenar(el, 'Do código ao programa', ['Escrever o código-fonte', 'O compilador analisa e traduz', 'Surge o código-objeto', 'O ligador junta as bibliotecas', 'O executável fica pronto', 'O sistema carrega o programa na RAM']); }
};

// ================= FONTES (nomes no rodapé; endereços no README) =================
const FONTES = {
  fundamentos: ['Arm, arquiteturas Harvard e Von Neumann', 'Microchip, organização da memória', 'NIST, definição de firmware'],
  historia: ['Computer History Museum, história dos computadores e do microprocessador', 'Intel, o transistor', 'IBM, mainframe', 'Arm, arquitetura e microarquitetura', 'NIST, computador embarcado'],
  software: ['Projeto GNU, definição de software livre e copyleft', 'Open Source Initiative, licenças MIT e BSD', 'SQLite, domínio público', 'WinRAR e Adobe, contratos de licença', 'Linux e LibreOffice, licenças'],
  unidades: ['NIST, prefixos binários', 'BIPM, prefixos do SI', 'Seagate e Kingston, capacidade dos discos'],
  codigos: ['RFC 20, ASCII', 'RFC 3629, UTF-8', 'WHATWG, padrão de codificação da web'],
  logica: ['Apple, número de transistores do chip M4'],
  tradutores: ['Oracle, especificação da máquina virtual Java', 'GNU, compilador GCC e montador as', 'Microsoft, ligador (linker)', 'Python, glossário oficial']
};
const comFontes = t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; return t; };
TI.modulo({ n: 1, nome: 'Fundamentos da computação', topicos: [fundamentos, historia, software, unidades, numeracao, codigos, logica, tradutores].map(comFontes) });
}
