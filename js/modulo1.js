/* Módulo 1 — Fundamentos e hardware
   Cada questão do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para memorizar]
   Acrescente questões novas sempre NO FIM do banco: a posição é o código usado para guardar os erros. */
'use strict';
{
const { rnd, pick, fmt } = TI;
// certo ou errado: resposta curta com o motivo da outra opção
const ce = (nv, frase, certo, passos, mac) => [nv, `Certo ou errado? ${frase}`, certo ? 'Certo' : 'Errado', [[certo ? 'Errado' : 'Certo', certo ? 'A frase está correta. Veja o raciocínio abaixo.' : 'A frase tem um erro. Veja o raciocínio abaixo.']], passos, mac];
const tab = (cab, lin) => `<div class="rola"><table><thead><tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${lin.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

// ================= 1. FUNDAMENTOS =================
const fundamentos = {
  id: 'fundamentos', nome: 'Como o computador funciona',
  texto: `<p>Todo computador faz a mesma coisa: <b>recebe</b> dados, <b>processa</b>, <b>guarda</b> e <b>devolve</b> um resultado.</p>
    <ul class="fluxo"><li>Entrada<small>teclado, mouse</small></li><li>Processamento<small>CPU</small></li><li>Memória<small>RAM e discos</small></li><li>Saída<small>monitor, impressora</small></li></ul>
    <h3>Três palavras que formam a base</h3>
    <ul><li><b>Hardware:</b> a parte física, que dá para tocar.</li><li><b>Software:</b> os programas, que dizem ao hardware o que fazer. O sistema operacional é software básico; o navegador e o editor de texto são aplicativos.</li><li><b>Peopleware:</b> as pessoas que usam e mantêm o sistema.</li></ul>
    <p><b>Firmware</b> fica no meio do caminho: é um software gravado em um chip do próprio equipamento, como a BIOS/UEFI da placa-mãe.</p>
    <h3>O modelo de Von Neumann</h3>
    <p>É o desenho usado até hoje nos PCs. A ideia central: <b>programas e dados ficam na mesma memória</b>. Ele tem cinco partes: entrada, memória, unidade lógica e aritmética (ULA), unidade de controle e saída.</p>
    <p class="regra">Na arquitetura <b>Harvard</b> é diferente: há uma memória para as instruções e outra para os dados.</p>`,
  banco: [
    [1, 'Qual item é um exemplo de hardware?', 'Memória RAM', [['Windows', 'É software: um sistema operacional.'], ['Navegador', 'É software: um aplicativo.'], ['Usuário', 'É peopleware: a pessoa que usa o sistema.']], ['Hardware é a parte física: pergunte "dá para tocar?".', 'O módulo de RAM é uma peça encaixada na placa-mãe. É hardware.'], 'Hardware se toca, software se executa, peopleware usa.'],
    [1, 'O sistema operacional pertence a qual categoria?', 'Software básico', [['Hardware', 'Hardware é a parte física. O sistema operacional é um programa.'], ['Software aplicativo', 'Aplicativo serve a uma tarefa do usuário, como escrever um texto.'], ['Peopleware', 'Peopleware são as pessoas.']], ['O sistema operacional é um conjunto de programas. Então é software.', 'Ele controla o hardware e serve de base para os outros programas. Por isso é chamado de software básico.']],
    [1, 'O que é firmware?', 'Um software gravado em um chip do equipamento', [['Um cabo que liga o disco à placa-mãe', 'Isso é hardware, uma peça física.'], ['Um programa que o usuário instala para editar textos', 'Isso é um software aplicativo.'], ['Um tipo de memória que se apaga ao desligar', 'O firmware fica em memória não volátil e continua lá sem energia.']], ['Firmware é um programa, portanto é software.', 'O diferencial é o lugar: ele fica gravado no próprio equipamento, em memória não volátil.', 'Exemplos: BIOS/UEFI da placa-mãe, o programa interno do roteador e o do SSD.']],
    [2, 'Qual lista traz as cinco partes do modelo de Von Neumann?', 'Entrada, memória, ULA, unidade de controle e saída', [['Entrada, disco, monitor, teclado e saída', 'Mistura as partes do modelo com exemplos de peças.'], ['CPU, placa de vídeo, fonte, gabinete e memória', 'São componentes de um PC, não as partes do modelo.'], ['TCP, UDP, memória, ULA e unidade de controle', 'TCP e UDP são protocolos de rede.']], ['O modelo descreve funções, não peças de loja.', 'Dados entram (entrada), ficam guardados (memória), são calculados (ULA), sob comando (controle), e o resultado sai (saída).'], 'Entra, guarda, calcula, controla, sai.'],
    [2, 'No modelo de Von Neumann, onde ficam as instruções do programa e os dados?', 'Na mesma memória', [['Em memórias separadas', 'Essa é a característica da arquitetura Harvard.'], ['Somente na ULA', 'A ULA calcula; ela não armazena programas.'], ['Somente nos dispositivos de saída', 'A saída só mostra resultados.']], ['Von Neumann propôs guardar programa e dados juntos, em uma memória única.', 'O lado ruim é o "gargalo": instruções e dados disputam o mesmo caminho até a CPU.'], 'Von Neumann = uma memória. Harvard = duas.'],
    ce(2, 'Um monitor touchscreen funciona como dispositivo de entrada e de saída.', true, ['Ele mostra a imagem: isso é saída.', 'Ele também recebe o toque do dedo: isso é entrada.', 'Quem faz as duas coisas é um dispositivo de entrada e saída (E/S).']),
    ce(2, 'Thin client é um computador que faz sozinho todo o processamento, sem depender de servidor.', false, ['"Thin client" quer dizer "cliente magro".', 'O terminal é simples e o processamento pesado acontece no servidor. A frase diz o contrário.']),
    [3, 'O "gargalo de Von Neumann" acontece porque', 'instruções e dados disputam o mesmo caminho entre CPU e memória', [['a memória RAM perde os dados ao desligar', 'Isso é volatilidade, outro assunto.'], ['a CPU não tem registradores para guardar valores', 'Toda CPU tem registradores.'], ['existem duas memórias que precisam ser sincronizadas', 'Duas memórias são da arquitetura Harvard, que reduz esse problema.']], ['No modelo há uma memória e um barramento para tudo.', 'Enquanto a CPU busca uma instrução, não consegue buscar um dado pelo mesmo caminho.', 'A memória cache ajuda a diminuir essa espera.']]
  ]
};

// ================= 2. UNIDADES =================
const U = ['bytes', 'KB', 'MB', 'GB', 'TB'];
const NOTA = '<br><span class="dica">Considere 1 KB = 1.024 bytes, 1 MB = 1.024 KB, e assim por diante.</span>';
const unidades = {
  id: 'unidades', nome: 'Bits, bytes e unidades',
  texto: `<p>O <b>bit</b> é a menor unidade: vale 0 ou 1. Um grupo de <b>8 bits forma 1 byte</b>, que normalmente guarda um caractere simples, como a letra A.</p>
    <p class="regra"><b>b</b> minúsculo é bit. <b>B</b> maiúsculo é byte. Para passar de bit a byte, divida por 8.</p>
    <h3>A escada das unidades</h3>
    <ul class="fluxo"><li>byte</li><li>KB</li><li>MB</li><li>GB</li><li>TB</li><li>PB</li></ul>
    <p>Descendo a escada (de TB para GB), <b>multiplique</b>. Subindo (de MB para GB), <b>divida</b>. Cada degrau vale 1.024 na conta usada na informática e nas provas.</p>
    <h3>1.000 ou 1.024?</h3>
    <p>Pelo padrão internacional, "quilo" é 1.000, e os múltiplos de 1.024 têm nomes próprios: KiB, MiB, GiB. Na prática, o Windows mostra "GB" mas conta de 1.024 em 1.024, e o fabricante do disco conta de 1.000 em 1.000. É por isso que um disco de 500 GB aparece com cerca de 465 GB.</p>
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

// ================= 3. NUMERAÇÃO =================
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

// ================= 4. PROCESSADOR =================
const cpu = {
  id: 'cpu', nome: 'Processador',
  texto: `<p>O processador (CPU) busca instruções na memória, entende o que pedem e executa. Dentro dele há três partes principais:</p>
    <ul><li><b>Unidade de controle (UC):</b> busca, decodifica e coordena. Ela manda fazer.</li><li><b>Unidade lógica e aritmética (ULA):</b> faz contas e comparações.</li><li><b>Registradores:</b> as menores e mais rápidas memórias do computador. O <b>PC</b> guarda o endereço da próxima instrução; o <b>IR</b> guarda a instrução atual.</li></ul>
    <h3>O que define o desempenho</h3>
    <ul><li><b>Clock:</b> ciclos por segundo. 3 GHz são 3 bilhões de ciclos por segundo.</li><li><b>Núcleos:</b> cada um executa instruções por conta própria.</li><li><b>Threads:</b> com Hyper-Threading (Intel) ou SMT (AMD), um núcleo aparece como dois processadores lógicos. Não dobra o desempenho.</li><li><b>Cache:</b> memória rápida que evita ir à RAM. A L1 é a menor e mais rápida; a L3 é a maior e mais lenta das três.</li></ul>
    <p class="regra">Clock maior não garante processador melhor. Contam também a arquitetura, os núcleos e a cache.</p>
    <h3>Arquiteturas</h3>
    ${tab(['', 'CISC', 'RISC'], [['Instruções', 'Muitas e complexas', 'Poucas e simples'], ['Tamanho', 'Variável', 'Fixo'], ['Exemplo', 'x86 e x64 (Intel e AMD)', 'ARM (celulares, Macs atuais)']])}
    <p><b>32 e 64 bits:</b> um sistema de 32 bits endereça até 4 GB (2<sup>32</sup>). O processador x64 roda sistemas de 32 e de 64 bits; o contrário não vale. O Windows 11 só existe em 64 bits.</p>`,
  banco: [
    [1, 'Qual parte do processador faz as contas e as comparações?', 'ULA', [['Unidade de controle', 'Ela coordena e manda fazer, mas não calcula.'], ['Registrador PC', 'Guarda o endereço da próxima instrução.'], ['Cache L1', 'Só armazena dados usados com frequência.']], ['ULA é a unidade lógica e aritmética.', 'Aritmética: contas. Lógica: comparações.'], 'A UC manda, a ULA calcula.'],
    [1, 'O clock do processador é medido em qual unidade?', 'GHz', [['GB', 'Mede capacidade de armazenamento.'], ['Mbps', 'Mede velocidade de transmissão.'], ['Watts', 'Mede potência, como o TDP.']], ['Clock é frequência: quantos ciclos por segundo.', 'Frequência se mede em hertz. Hoje, em gigahertz (bilhões por segundo).']],
    [2, 'Qual registrador guarda o endereço da próxima instrução?', 'PC (contador de programa)', [['IR (registrador de instrução)', 'Guarda a instrução que está sendo executada agora.'], ['ACC (acumulador)', 'Guarda resultados da ULA.'], ['MBR (registrador de dados)', 'Guarda o dado que veio da memória ou vai para ela.']], ['PC vem de Program Counter.', 'Ele aponta para a próxima instrução e avança depois de cada busca.'], 'PC = próxima. IR = instrução atual.'],
    [2, 'Qual cache é a menor e a mais rápida?', 'L1', [['L2', 'É intermediária em tamanho e velocidade.'], ['L3', 'É a maior e a mais lenta das três.'], ['Todas são iguais', 'Cada nível tem tamanho e velocidade diferentes.']], ['O número indica a distância até o núcleo.', 'A L1 fica dentro do núcleo: mais perto, mais rápida e menor.']],
    ce(2, 'Um processador de 3,8 GHz é sempre mais rápido que um de 3,2 GHz.', false, ['O clock diz quantos ciclos por segundo acontecem.', 'Mas quantas instruções cabem em cada ciclo depende da arquitetura.', 'Núcleos e cache também contam. "Sempre" torna a frase errada.']),
    [2, 'Qual é um exemplo de arquitetura RISC?', 'ARM', [['x86', 'É o exemplo clássico de CISC.'], ['x64', 'É a extensão de 64 bits do x86, também CISC.'], ['Harvard', 'É um modo de organizar a memória, não um conjunto de instruções.']], ['RISC usa um conjunto reduzido de instruções simples.', 'ARM segue essa ideia e gasta menos energia. Por isso domina nos celulares.']],
    ce(3, 'Hyper-Threading dobra a quantidade de núcleos físicos.', false, ['A tecnologia faz um núcleo aparecer como dois processadores lógicos.', 'O núcleo físico continua sendo um só, com os recursos divididos.']),
    [3, 'Um PC com processador x64 e 8 GB de RAM recebeu Windows 10 de 32 bits. O que acontece?', 'Funciona, mas aproveita no máximo cerca de 4 GB', [['Não instala, pois a CPU é de 64 bits', 'O x64 é compatível com sistemas de 32 bits.'], ['Funciona e usa os 8 GB normalmente', '32 bits de endereço só alcançam 4 GB.'], ['Funciona, mas só roda programas de 64 bits', 'É o contrário: o sistema de 32 bits não roda programas de 64.']], ['Processador x64 aceita sistema de 32 ou de 64 bits. Então instala.', 'Com 32 bits de endereço: 2<sup>32</sup> = 4 GB.', 'O resto da memória fica sem uso.']]
  ],
  geradores: [
    nv => { const n = pick([4, 6, 8, 12, 16]), r = n * 2;
      return { nv: Math.min(nv, 2), q: `Um processador tem ${n} núcleos físicos, todos com Hyper-Threading ligado. Quantos processadores lógicos o Windows mostra?`, certa: String(r), erradas: [[String(n), 'São os núcleos físicos. Cada um aparece como dois.'], [String(n * 4), 'Cada núcleo gera 2 lógicos, não 4.'], [String(n / 2), 'O número aumenta, não diminui.']],
        passos: ['Com Hyper-Threading, cada núcleo físico aparece como 2 lógicos.', `${n} × 2 = <mark>${r}</mark>`] }; }
  ],
  extra(el) {
    const prog = [['100', 'CARREGA 7', 'ACC recebe 7', 7], ['101', 'SOMA 5', 'ULA faz 7 + 5', 12], ['102', 'GUARDA na posição 200', 'o valor 12 vai para a memória', 12]], F = ['Busca', 'Decodificação', 'Execução'];
    let k = 0;
    const des = foco => { const i = Math.floor(k / 3) % 3, f = k % 3, [end, ins, exe, acc] = prog[i], ant = i ? prog[i - 1][3] : 0;
      const t = [`A unidade de controle lê o endereço ${end}, traz a instrução "${ins}" para o IR, e o PC avança.`, `A unidade de controle interpreta "${ins}" e prepara o que será preciso.`, `Execução: ${exe}.`][f];
      el.innerHTML = `<h2>Veja uma instrução por dentro</h2><p class="dica">Um programa de 3 instruções. Avance etapa por etapa.</p><ul class="fluxo">${F.map((x, j) => `<li class="${j === f ? 'on' : ''}">${x}</li>`).join('')}</ul>${tab(['PC (próxima)', 'IR (atual)', 'ACC (resultado)'], [[+end + 1, ins, f === 2 ? acc : ant]])}<div class="saida" aria-live="polite"><p>${t}</p></div><div class="acts"><button type="button" class="go">${k === 8 ? 'Recomeçar' : 'Próxima etapa'}</button></div>`;
      const b = el.querySelector('.go'); b.onclick = () => { k = (k + 1) % 9; des(1); }; if (foco) b.focus({ preventScroll: true }); };
    des();
  }
};

// ================= 5. MEMÓRIAS =================
const memoria = {
  id: 'memoria', nome: 'Memórias',
  texto: `<p>Primeira pergunta sobre qualquer memória: <b>ela perde os dados sem energia?</b></p>
    <ul><li><b>Volátil</b> (perde): registradores, cache e RAM.</li><li><b>Não volátil</b> (mantém): ROM, flash, SSD e HD.</li></ul>
    <h3>RAM: a mesa de trabalho</h3>
    <p>Guarda os programas e arquivos em uso. Quando falta RAM, o sistema usa um pedaço do disco como <b>memória virtual</b>, bem mais lento.</p>
    ${tab(['', 'DRAM', 'SRAM'], [['Onde está', 'Módulos de RAM', 'Cache do processador'], ['Refresh (recarga)', 'Precisa', 'Não precisa'], ['Velocidade', 'Menor', 'Maior'], ['Custo', 'Mais barata', 'Mais cara']])}
    <h3>Módulos</h3>
    <ul><li><b>DIMM</b> para desktop e <b>SO-DIMM</b> (menor) para notebook.</li><li>DDR3, DDR4 e DDR5 <b>não são compatíveis entre si</b>: o corte do encaixe fica em posição diferente.</li><li><b>Dual channel:</b> dois módulos trabalham em paralelo e aumentam a largura de banda.</li><li><b>ECC:</b> detecta e corrige erros. Comum em servidores.</li></ul>
    <h3>Família ROM</h3>
    ${tab(['Tipo', 'Como grava'], [['ROM', 'Gravada na fábrica'], ['PROM', 'Gravada uma única vez'], ['EPROM', 'Apagada com luz ultravioleta'], ['EEPROM', 'Apagada com eletricidade'], ['Flash', 'Evolução da EEPROM; apaga em blocos. Está no SSD, no pendrive e no chip da BIOS/UEFI']])}`,
  banco: [
    [1, 'Qual destas memórias perde os dados quando o computador é desligado?', 'RAM', [['SSD', 'Usa memória flash, que é não volátil.'], ['ROM', 'Mantém o conteúdo sem energia.'], ['Pendrive', 'Também usa memória flash.']], ['Volátil é a memória que depende de energia.', 'A RAM guarda só o que está em uso e se esvazia ao desligar.']],
    [1, 'Qual tipo de memória é usado na cache do processador?', 'SRAM', [['DRAM', 'É usada nos módulos de RAM; é mais lenta e precisa de refresh.'], ['Flash', 'É usada em SSD e pendrive.'], ['EPROM', 'É um tipo de ROM apagado com luz ultravioleta.']], ['A cache precisa ser muito rápida.', 'A SRAM é rápida e não precisa de refresh. É cara, por isso a cache é pequena.'], 'S de SRAM: "sem refresh".'],
    [2, 'Por que a memória DRAM precisa de refresh?', 'Porque os dados ficam em capacitores, que perdem carga', [['Porque ela é uma memória somente de leitura', 'A DRAM permite leitura e escrita.'], ['Porque os dados ficam gravados em discos magnéticos', 'Isso descreve o HD.'], ['Porque ela corrige os erros automaticamente', 'Quem corrige erros é a memória com ECC.']], ['Cada bit da DRAM fica em um capacitor minúsculo.', 'O capacitor vai perdendo a carga, então o bit precisa ser regravado o tempo todo. Isso é o refresh.']],
    ce(2, 'Um módulo DDR5 pode ser encaixado em um slot DDR4.', false, ['Cada geração DDR tem o corte do encaixe em uma posição diferente.', 'Além disso, a tensão e o funcionamento mudam. Não há compatibilidade.']),
    [2, 'Qual módulo de RAM é usado na maioria dos notebooks com memória removível?', 'SO-DIMM', [['DIMM', 'É o tamanho usado em desktops.'], ['M.2', 'É um formato de placa usado por SSDs.'], ['PCIe', 'É um barramento de expansão.']], ['O notebook tem pouco espaço e usa um módulo menor.', 'SO-DIMM vem de Small Outline DIMM: a versão compacta.']],
    [2, 'O que é memória virtual?', 'Parte do disco usada como complemento da RAM', [['Uma cache extra dentro do processador', 'A cache é física e fica no chip da CPU.'], ['Um módulo de RAM instalado em nuvem', 'Memória virtual é um recurso do próprio computador.'], ['A memória exclusiva da placa de vídeo', 'Essa é a VRAM.']], ['Quando a RAM enche, o sistema move para o disco o que está parado.', 'No Windows, isso fica no arquivo de paginação (<code>pagefile.sys</code>).', 'Como o disco é mais lento, o computador perde desempenho.']],
    [3, 'Qual memória só é apagada com luz ultravioleta?', 'EPROM', [['PROM', 'É gravada uma única vez e não se apaga.'], ['EEPROM', 'É apagada com eletricidade.'], ['Flash', 'Também é apagada com eletricidade, em blocos.']], ['EPROM: apagável e programável. O apagamento é por luz ultravioleta, em uma janelinha do chip.', 'O segundo E de EEPROM vem de "eletricamente".'], 'EEPROM: dois Es, o extra é de eletricidade.'],
    ce(3, 'A ordem de velocidade, da mais rápida para a mais lenta, é: registradores, cache, RAM e SSD.', true, ['Quanto mais perto do núcleo da CPU, mais rápida, menor e mais cara é a memória.', 'Registradores ficam dentro do núcleo; a cache vem logo depois; a RAM está fora do chip; o SSD é armazenamento.'])
  ],
  extra(el) {
    const N = [['Registradores', 34, 'Dentro do núcleo. Guardam o que a CPU usa neste instante. Volátil.'], ['Cache', 48, 'L1, L2 e L3. SRAM dentro do processador. Volátil.'], ['Memória RAM', 64, 'DRAM em módulos. Guarda os programas abertos. Volátil.'], ['SSD', 80, 'Memória flash. Guarda o sistema e os arquivos. Não volátil.'], ['HD e fita', 100, 'Gravação magnética. Muita capacidade e baixo custo. Não volátil.']];
    let s = 0;
    const des = foco => { el.innerHTML = `<h2>Pirâmide das memórias</h2><p class="dica">No topo, a mais rápida, menor e mais cara. Toque em cada nível.</p><div class="pir">${N.map((x, i) => `<button type="button" style="width:${x[1]}%" aria-pressed="${i === s}">${x[0]}</button>`).join('')}</div><div class="saida" aria-live="polite"><b>${N[s][0]}</b><p>${N[s][2]}</p></div>`;
      el.querySelectorAll('button').forEach((b, i) => { b.onclick = () => { s = i; des(1); }; if (foco && i === s) b.focus({ preventScroll: true }); }); };
    des();
  }
};

// ================= 6. ARMAZENAMENTO =================
const armazenamento = {
  id: 'armazenamento', nome: 'HD, SSD e NVMe',
  texto: `${tab(['', 'HD', 'SSD'], [['Como grava', 'Magnetismo, em pratos que giram', 'Eletricidade, em memória flash'], ['Partes móveis', 'Sim (pratos e cabeça de leitura)', 'Não'], ['Velocidade', 'Menor', 'Muito maior'], ['Queda ou impacto', 'Sensível', 'Resiste melhor'], ['Custo por GB', 'Menor', 'Maior']])}
    <p>O HD é dividido em <b>trilhas</b> (círculos), <b>setores</b> (pedaços da trilha) e <b>cilindros</b> (a mesma trilha em todos os pratos). A rotação é medida em <b>RPM</b>, medida que não existe em SSD.</p>
    <h3>Três nomes que confundem</h3>
    <ul><li><b>M.2</b> é o <b>formato</b> da plaquinha. Um SSD M.2 pode ser SATA ou NVMe.</li><li><b>PCIe</b> é o <b>caminho</b> por onde os dados passam.</li><li><b>NVMe</b> é o <b>protocolo</b>, a língua criada para SSDs em PCIe.</li></ul>
    <p class="regra">Pela interface <b>SATA III</b> passam até 6 Gb/s, cerca de 550 a 600 MB/s. Um SSD <b>NVMe</b> passa de milhares de MB/s.</p>
    <h3>Manutenção</h3>
    <ul><li><b>Desfragmentar</b> ajuda o HD, porque junta os pedaços dos arquivos. No SSD não traz ganho e gasta ciclos de gravação.</li><li><b>TRIM</b> avisa o SSD quais blocos estão livres e mantém o desempenho.</li><li><b>S.M.A.R.T.</b> monitora a saúde do disco e avisa sobre falhas.</li></ul>`,
  banco: [
    [1, 'Qual característica pertence ao HD, e não ao SSD?', 'Pratos que giram', [['Memória flash', 'É a tecnologia do SSD.'], ['Funcionamento silencioso', 'O SSD é silencioso; o HD tem partes que se movem.'], ['Maior resistência a quedas', 'O SSD resiste melhor, por não ter partes móveis.']], ['O HD é eletromecânico: tem pratos magnéticos e uma cabeça de leitura.', 'O SSD é só circuito eletrônico.']],
    ce(1, 'RPM é uma medida que se aplica a SSDs.', false, ['RPM são rotações por minuto dos pratos do HD.', 'SSD não tem nada girando, então não tem RPM.'], 'Viu RPM? É HD.'),
    [2, 'O que significa M.2 em um SSD?', 'O formato físico e o encaixe', [['O protocolo de comunicação', 'O protocolo é NVMe ou AHCI.'], ['A velocidade máxima', 'M.2 pode ser SATA ou NVMe, com velocidades bem diferentes.'], ['A capacidade em gigabytes', 'O formato não define a capacidade.']], ['M.2 descreve o tamanho da placa e o conector.', 'O mesmo formato aceita SSDs SATA e SSDs NVMe. Confira o que a placa-mãe suporta antes de comprar.'], 'M.2 é forma, PCIe é caminho, NVMe é língua.'],
    [2, 'Qual destes costuma ser o mais rápido?', 'SSD NVMe', [['SSD SATA', 'Fica limitado a cerca de 600 MB/s pela interface.'], ['HD de 7.200 RPM', 'É mecânico e o mais lento dos três tipos.'], ['HD de 5.400 RPM', 'É ainda mais lento que o de 7.200.']], ['O HD depende de movimento mecânico: é o mais lento.', 'O SSD SATA é limitado pela interface.', 'O NVMe usa o barramento PCIe, com muito mais largura.']],
    ce(2, 'Desfragmentar o SSD com frequência melhora o desempenho e aumenta a vida útil dele.', false, ['A desfragmentação junta pedaços de arquivos para a cabeça do HD se mover menos.', 'O SSD não tem cabeça: acessa qualquer ponto com a mesma rapidez.', 'O processo só gera gravações extras, que gastam as células.']),
    [2, 'Qual recurso avisa ao SSD quais blocos não estão mais em uso?', 'TRIM', [['S.M.A.R.T.', 'Monitora a saúde do disco.'], ['RAID', 'Combina vários discos.'], ['Desfragmentação', 'Reorganiza arquivos em HDs.']], ['Quando você apaga um arquivo, o SSD não sabe que aquele espaço ficou livre.', 'O comando TRIM informa isso, e o SSD limpa os blocos com antecedência.']],
    [3, 'No HD, como se chama o conjunto das trilhas de mesma posição em todos os pratos?', 'Cilindro', [['Setor', 'É um pedaço de uma trilha.'], ['Cluster', 'É a unidade de alocação do sistema de arquivos.'], ['Partição', 'É uma divisão lógica do disco.']], ['Trilha é um círculo em um prato.', 'Empilhando a mesma trilha de todos os pratos, forma-se um cilindro.']],
    [3, 'Um arquivo de 1 KB está em um disco com clusters de 4 KB. Quanto espaço ele ocupa no disco?', '4 KB', [['1 KB', 'É o tamanho do arquivo, não o espaço reservado para ele.'], ['3 KB', 'É a parte que sobra dentro do cluster.'], ['5 KB', 'Não se soma o arquivo ao cluster.']], ['Cluster é a menor porção que o sistema de arquivos reserva.', 'Mesmo pequeno, o arquivo ocupa um cluster inteiro: 4 KB. Sobram 3 KB sem uso.']]
  ]
};

// ================= 7. RAID =================
const R = {
  0: { nome: 'RAID 0', min: 2, util: n => n, falha: 0, f: 'N', como: 'divide os dados entre os discos' },
  1: { nome: 'RAID 1', min: 2, util: () => 1, falha: 1, f: '1', como: 'espelha: o segundo disco é uma cópia do primeiro' },
  5: { nome: 'RAID 5', min: 3, util: n => n - 1, falha: 1, f: 'N − 1', como: 'divide os dados e espalha a paridade entre todos os discos' },
  6: { nome: 'RAID 6', min: 4, util: n => n - 2, falha: 2, f: 'N − 2', como: 'divide os dados e espalha duas paridades' },
  10: { nome: 'RAID 10', min: 4, util: n => n / 2, falha: 1, f: 'N ÷ 2', como: 'espelha em pares e divide os dados entre os pares' }
};
const raid = {
  id: 'raid', nome: 'RAID',
  texto: `<p>RAID junta <b>vários discos</b> para o sistema enxergar como um só. O objetivo é ganhar velocidade, proteção contra falha de disco, ou as duas coisas.</p>
    <ul><li><b>Striping (divisão):</b> cada disco guarda um pedaço. Fica rápido.</li><li><b>Mirroring (espelhamento):</b> os discos guardam cópias iguais. Fica seguro.</li><li><b>Paridade:</b> um cálculo extra que permite reconstruir o disco que falhou.</li></ul>
    ${tab(['Nível', 'Mínimo', 'Pode perder', 'Espaço útil'], [['RAID 0', '2 discos', 'nenhum', 'todos os discos'], ['RAID 1', '2 discos', '1', '1 disco (com 2)'], ['RAID 5', '3 discos', '1', 'total menos 1 disco'], ['RAID 6', '4 discos', '2', 'total menos 2 discos'], ['RAID 10', '4 discos', '1 por par', 'metade']])}
    <p class="regra"><b>RAID não é backup.</b> Se você apagar um arquivo ou um ransomware atacar, a mudança vai para todos os discos na mesma hora.</p>
    <p><b>Por hardware:</b> uma controladora dedicada faz o trabalho e alivia a CPU. <b>Por software:</b> o próprio sistema operacional faz, com custo menor.</p>
    <p><b>Hot swap</b> é trocar o disco com o equipamento ligado. <b>Hot spare</b> é um disco reserva já instalado, que assume sozinho.</p>`,
  banco: [
    [1, 'Qual nível de RAID não tem nenhuma proteção contra falha de disco?', 'RAID 0', [['RAID 1', 'Espelha os dados: tolera 1 falha.'], ['RAID 5', 'Tem paridade: tolera 1 falha.'], ['RAID 6', 'Tem dupla paridade: tolera 2 falhas.']], ['O RAID 0 só divide os dados entre os discos.', 'Se um disco falha, falta um pedaço de tudo e o conjunto se perde.'], 'RAID 0 = zero proteção.'],
    [1, 'O RAID 1 usa qual técnica?', 'Espelhamento', [['Divisão sem redundância', 'Essa é a técnica do RAID 0.'], ['Paridade distribuída', 'Essa é a do RAID 5.'], ['Dupla paridade', 'Essa é a do RAID 6.']], ['RAID 1 grava a mesma informação nos dois discos.', 'Um é o espelho do outro.']],
    ce(1, 'Quem usa RAID 1 não precisa fazer backup.', false, ['O RAID protege contra a falha física de um disco.', 'Exclusão acidental, vírus, roubo ou incêndio atingem os dois discos.', 'O backup é uma cópia separada, em outro lugar e de outra data.'], 'RAID mantém funcionando. Backup permite voltar atrás.'),
    [2, 'Qual é a quantidade mínima de discos do RAID 5?', '3', [['2', 'Com 2 discos dá para fazer RAID 0 ou RAID 1.'], ['4', 'É o mínimo do RAID 6 e do RAID 10.'], ['5', 'O número do nível não indica a quantidade de discos.']], ['São precisos pelo menos 2 discos para dividir os dados e o espaço de 1 para a paridade.', '2 + 1 = 3 discos.']],
    ce(2, 'No RAID 5, a paridade fica toda em um único disco dedicado.', false, ['No RAID 5, a paridade é <b>distribuída</b> entre todos os discos.', 'Paridade em disco dedicado é característica do RAID 4 (e do RAID 3).']),
    [2, 'Um disco reserva, já instalado, que assume sozinho quando outro falha é chamado de', 'hot spare', [['hot swap', 'É a troca do disco com o equipamento ligado.'], ['mirror', 'É a cópia espelhada dos dados.'], ['stripe', 'É a divisão dos dados entre discos.']], ['Spare quer dizer "sobressalente": é o estepe do conjunto.', 'Swap quer dizer "troca": é o ato de substituir com tudo ligado.']],
    [3, 'Um servidor precisa continuar funcionando mesmo se dois discos quaisquer falharem ao mesmo tempo. Qual nível garante isso?', 'RAID 6', [['RAID 5', 'Só aguenta a falha de 1 disco.'], ['RAID 0', 'Não aguenta falha nenhuma.'], ['RAID 10', 'Se os dois discos forem do mesmo par, os dados se perdem.']], ['A palavra-chave é "dois discos quaisquer".', 'O RAID 6 grava duas paridades, então sobrevive a qualquer dupla de falhas.', 'O RAID 10 só sobrevive se as falhas forem em pares diferentes.']]
  ],
  geradores: [
    nv => { const k = pick(nv === 1 ? [0, 1] : [5, 6, 10]), r = R[k], n = k === 1 ? 2 : k === 0 ? rnd(2, 4) : k === 10 ? pick([4, 6, 8]) : rnd(r.min, 8), t = pick([1, 2, 4, 6, 8]), c = r.util(n) * t;
      return { nv, q: `${n} discos de ${t} TB em ${r.nome} oferecem quanto espaço útil?`, certa: `${c} TB`,
        erradas: [[n * t, k === 0 ? '' : 'Somou todos os discos, mas parte do espaço é usada para proteção.'], [(n - 1) * t, k === 0 ? 'Descontou 1 disco, mas o RAID 0 não reserva espaço.' : 'Descontou só 1 disco: isso vale para o RAID 5.'], [(n - 2) * t, 'Descontou 2 discos: isso vale para o RAID 6.'], [n / 2 * t, 'Usou metade: isso vale para o espelhamento.'], [t, 'É o espaço de um disco só.'], [c + t, 'Contou um disco a mais.'], [c + 2 * t, 'Contou dois discos a mais.'], [c + 3 * t, 'Passa até da soma de todos os discos.']].filter(e => e[0] > 0 && e[0] !== c).map(e => [`${e[0]} TB`, e[1]]),
        passos: [`${r.nome} ${r.como}.`, `Discos úteis: ${k === 1 ? '1 (o outro é cópia)' : `${r.f}, ou seja, ${r.util(n)}`}.`, `${r.util(n)} × ${t} TB = <mark>${c} TB</mark>`], mac: 'RAID 5 perde 1 disco, RAID 6 perde 2, espelho perde metade.' }; },
    nv => { const k = pick([0, 1, 5, 6]), r = R[k], n = k === 1 ? 2 : r.min + rnd(0, 2);
      return { nv: 2, q: `Em um ${r.nome} com ${n} discos, quantos podem falhar sem perda de dados?`, certa: r.falha ? String(r.falha) : 'Nenhum', erradas: [['Nenhum', 'Este nível tem redundância e aguenta falha.'], ['1', k === 6 ? 'Com dupla paridade ele aguenta mais que isso.' : 'Sem redundância, uma falha já perde tudo.'], ['2', 'Só o RAID 6 garante duas falhas quaisquer.'], ['3', 'Nenhum destes níveis aguenta três falhas.']].filter(e => e[0] !== (r.falha ? String(r.falha) : 'Nenhum')),
        passos: [`${r.nome} ${r.como}.`, r.falha ? `Isso permite recuperar os dados de até <mark>${r.falha} disco${r.falha > 1 ? 's' : ''}</mark>.` : 'Não há cópia nem paridade: qualquer falha <mark>perde o conjunto</mark>.'] }; }
  ],
  extra(el) {
    let k = 5, n = 4, t = 2, ruins = new Set();
    const des = foco => {
      const r = R[k]; if (k === 1) n = 2; else { n = Math.max(n, r.min); if (k === 10) n = Math.min(8, n + n % 2); }
      ruins = new Set([...ruins].filter(i => i < n)); const q = ruins.size;
      const par = k === 10 && [...ruins].some(i => i % 2 === 0 && ruins.has(i + 1)), perdeu = k === 10 ? par : q > r.falha;
      const ns = k === 1 ? [2] : k === 10 ? [4, 6, 8] : [2, 3, 4, 5, 6, 7, 8].filter(x => x >= r.min);
      el.innerHTML = `<h2>Monte um RAID e quebre os discos</h2><div class="form"><label>Nível<select id="rk">${Object.keys(R).map(x => `<option value="${x}"${+x === k ? ' selected' : ''}>${R[x].nome}</option>`).join('')}</select></label><label>Discos<select id="rn">${ns.map(x => `<option${x === n ? ' selected' : ''}>${x}</option>`).join('')}</select></label><label>Tamanho (TB)<select id="rt">${[1, 2, 4, 8].map(x => `<option${x === t ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div>
        <p class="dica">Toque em um disco para simular uma falha.${k === 10 ? ' Os pares são 1 e 2, 3 e 4, e assim por diante.' : ''}</p><div class="discos">${Array.from({ length: n }, (_, i) => `<button type="button" data-i="${i}" aria-pressed="${ruins.has(i)}">Disco ${i + 1}<br>${ruins.has(i) ? 'falhou' : 'ok'}</button>`).join('')}</div>
        <div class="saida" aria-live="polite"><b>${r.util(n) * t} TB úteis de ${n * t} TB</b><p>${r.nome} ${r.como}. Conta: ${k === 1 ? '1 disco' : r.f + ' = ' + r.util(n) + ' discos'} × ${t} TB.</p><p class="msg ${perdeu ? 'mau' : 'bom'}">${!q ? 'Tudo funcionando.' : perdeu ? 'Dados perdidos. Agora só com backup.' : `Continua funcionando com ${q} disco${q > 1 ? 's' : ''} a menos. Troque ${q > 1 ? 'os discos' : 'o disco'} logo.`}</p></div>`;
      el.querySelector('#rk').onchange = e => { k = +e.target.value; ruins.clear(); des('#rk'); };
      el.querySelector('#rn').onchange = e => { n = +e.target.value; ruins.clear(); des('#rn'); };
      el.querySelector('#rt').onchange = e => { t = +e.target.value; des('#rt'); };
      el.querySelectorAll('.discos button').forEach(b => b.onclick = () => { const i = +b.dataset.i; ruins.has(i) ? ruins.delete(i) : ruins.add(i); des(`[data-i="${i}"]`); });
      if (foco) el.querySelector(foco).focus({ preventScroll: true });
    };
    des();
  }
};

// ================= 8. PLACA-MÃE =================
const placa = {
  id: 'placa', nome: 'Placa-mãe e barramentos',
  texto: `<p>A placa-mãe liga tudo: processador, memória, discos e periféricos.</p>
    <ul><li><b>Soquete:</b> encaixe do processador. Precisa ser o mesmo modelo do processador (LGA na Intel, AM na AMD).</li><li><b>Slots:</b> encaixes da RAM e das placas de expansão.</li><li><b>Chipset:</b> conjunto de circuitos que controla a comunicação e define o que a placa suporta.</li></ul>
    <h3>Onboard e offboard</h3>
    <p><b>Onboard</b> já vem integrado, custa menos e, no caso do vídeo, usa parte da RAM. <b>Offboard</b> é uma placa separada, encaixada em um slot. A placa de vídeo dedicada tem GPU e memória próprias.</p>
    <h3>Barramentos: as estradas</h3>
    <ul class="fluxo"><li>Dados<small>o conteúdo</small></li><li>Endereços<small>de onde ou para onde</small></li><li>Controle<small>ler ou gravar</small></li></ul>
    <p>O barramento de <b>dados</b> tem mão dupla. O de <b>endereços</b> vai da CPU para a memória, e a largura dele define quanta memória dá para alcançar.</p>
    ${tab(['Barramento', 'Uso', 'Situação'], [['PCI Express', 'Placa de vídeo, SSD NVMe, rede', 'Atual. Serial, em pistas: x1, x4, x8, x16'], ['SATA', 'HD e SSD', 'Atual. Serial'], ['PCI', 'Placas de expansão', 'Antigo. Paralelo'], ['AGP', 'Só placa de vídeo', 'Antigo'], ['IDE (PATA)', 'HD e CD', 'Antigo. Paralelo']])}`,
  banco: [
    [1, 'Onde o processador é encaixado na placa-mãe?', 'No soquete', [['No slot PCI Express', 'Recebe placas de expansão, como a de vídeo.'], ['No slot de memória', 'Recebe os módulos de RAM.'], ['Na porta SATA', 'Recebe o cabo de HDs e SSDs.']], ['Soquete é o encaixe do processador.', 'Slot é o encaixe de memórias e placas.'], 'Soquete: processador. Slot: placa e memória.'],
    [1, 'O vídeo onboard costuma usar qual memória?', 'Parte da memória RAM', [['Memória própria e exclusiva', 'Isso é da placa de vídeo dedicada (offboard).'], ['A memória ROM da placa-mãe', 'Ela guarda o firmware.'], ['A cache L1', 'É pequena e exclusiva dos núcleos da CPU.']], ['Onboard quer dizer integrado, sem memória própria.', 'Ele pega emprestada uma parte da RAM. Por isso sobra menos RAM para os programas.']],
    [2, 'Qual barramento é usado hoje pelas placas de vídeo dedicadas?', 'PCI Express x16', [['AGP', 'Era exclusivo de vídeo, mas foi substituído pelo PCI Express.'], ['SATA', 'Liga unidades de armazenamento.'], ['PCI', 'É antigo e lento para vídeo.']], ['O PCI Express usa pistas (lanes). Quanto mais pistas, mais dados por segundo.', 'A placa de vídeo é a que mais precisa, então usa 16 pistas: x16.']],
    [2, 'Qual barramento informa a posição de memória que será lida ou gravada?', 'Barramento de endereços', [['Barramento de dados', 'Leva o conteúdo, não a posição.'], ['Barramento de controle', 'Leva as ordens, como ler ou gravar.'], ['Barramento de energia', 'Não é um dos três barramentos do sistema.']], ['Pense em uma entrega: endereço é para onde vai.', 'Dados são o pacote, e controle é a ordem de entregar ou buscar.']],
    ce(2, 'Qualquer processador atual funciona em qualquer placa-mãe atual.', false, ['O soquete da placa precisa ser o mesmo do processador.', 'O chipset e a versão do firmware também precisam dar suporte ao modelo.']),
    ce(2, 'PCI Express e SATA são barramentos seriais.', true, ['O S de SATA vem de Serial.', 'O PCI Express envia os bits em série por cada pista, e pode usar várias pistas ao mesmo tempo.', 'Os antigos PCI e IDE eram paralelos.']),
    [3, 'O vídeo onboard de um desktop queimou, mas o resto funciona. Qual é a solução mais simples?', 'Instalar uma placa de vídeo no slot PCI Express', [['Trocar o processador por um de clock maior', 'O clock não tem relação com o defeito.'], ['Aumentar a memória RAM para compensar', 'Mais RAM não conserta o circuito de vídeo.'], ['Reinstalar o sistema operacional', 'O defeito é físico, não de software.']], ['O defeito está no vídeo integrado.', 'Uma placa offboard traz GPU e memória próprias e assume o vídeo.', 'Basta ligar o monitor na nova placa.']],
    [3, 'Com um barramento de endereços de 32 bits, quanta memória pode ser endereçada?', '4 GB', [['32 GB', '32 é a quantidade de bits, não de gigabytes.'], ['2 GB', 'Seria com 31 bits.'], ['64 GB', 'Seria com 36 bits.']], ['Cada bit a mais dobra a quantidade de endereços: 2<sup>32</sup>.', '2<sup>32</sup> = 2<sup>2</sup> × 2<sup>30</sup> = 4 × 1 GB = 4 GB, com 1 byte em cada endereço.']]
  ]
};

// ================= 9. PORTAS E PERIFÉRICOS =================
const cx = (n, d, svg) => `<figure><svg viewBox="0 0 120 58" role="img" aria-label="Formato do conector ${n}" fill="none" stroke="currentColor" stroke-width="3">${svg}</svg><b>${n}</b><br>${d}</figure>`;
const portas = {
  id: 'portas', nome: 'USB, portas e periféricos',
  texto: `<p><b>Entrada</b> leva dados para o computador: teclado, mouse, scanner, microfone, webcam. <b>Saída</b> traz resultados: monitor, impressora, projetor, caixa de som. <b>Entrada e saída</b> faz os dois: multifuncional, monitor touchscreen, pendrive, placa de rede.</p>
    <h3>USB</h3>
    <p>USB significa <i>Universal Serial Bus</i>: a transmissão é <b>serial</b>, um bit depois do outro. Também é <b>plug and play</b> (o sistema reconhece sozinho) e <b>hot plug</b> (conecta com o PC ligado).</p>
    <div class="conx">${cx('Tipo A', 'Achatado. Vai no computador.', '<rect x="22" y="16" width="76" height="28"/><path d="M30 24h60v7H30z" fill="currentColor"/>')}${cx('Tipo B', 'Quase quadrado. Vai na impressora.', '<path d="M38 54V16l9-10h26l9 10v38z"/><rect x="51" y="24" width="18" height="16" fill="currentColor"/>')}${cx('Tipo C', 'Oval e reversível. Serve dos dois lados.', '<rect x="26" y="17" width="68" height="25" rx="12.5"/><path d="M40 29.5h40" stroke-width="5"/>')}</div>
    ${tab(['Versão', 'Velocidade máxima'], [['USB 1.1', '12 Mbps'], ['USB 2.0', '480 Mbps'], ['USB 3.0 (hoje "USB 5Gbps")', '5 Gbps'], ['USB 3.2 (até)', '20 Gbps'], ['USB4', '40 Gbps, e 80 Gbps na versão 2.0']])}
    <p class="regra">O <b>tipo</b> (A, B, C) é o formato do conector. A <b>versão</b> (2.0, 3.2) é a velocidade. A cor do plástico costuma indicar a versão, não o tipo: azul é comum no USB 3.0.</p>
    <h3>Vídeo e impressoras</h3>
    <ul><li><b>VGA:</b> analógico, só imagem. <b>HDMI e DisplayPort:</b> digitais, com imagem e som.</li><li><b>Laser:</b> toner (pó) e calor. <b>Jato de tinta:</b> cartucho líquido. <b>Matricial:</b> agulhas batem em uma fita, e por isso imprime em papel com cópias.</li></ul>`,
  banco: [
    [1, 'Qual destes é um dispositivo apenas de entrada?', 'Scanner', [['Projetor', 'Mostra imagem: é saída.'], ['Impressora', 'Coloca o resultado no papel: é saída.'], ['Multifuncional', 'Imprime e digitaliza: entrada e saída.']], ['Pergunte: o dado vai para o computador ou sai dele?', 'O scanner lê o papel e manda a imagem para o computador. É entrada.']],
    [1, 'A transmissão de dados na porta USB é', 'serial', [['paralela', 'Enviaria vários bits juntos, como a antiga porta LPT.'], ['analógica', 'O USB transmite sinais digitais.'], ['por luz', 'Isso é fibra óptica.']], ['O S de USB vem de Serial.', 'Serial significa um bit depois do outro.'], 'O S de USB é de Serial.'],
    [2, 'Em um cabo USB com pontas A e B, qual ponta vai na impressora?', 'A tipo B, quase quadrada', [['A tipo A, achatada', 'Ela vai no computador.'], ['Qualquer uma das duas', 'Os formatos são diferentes e só encaixam no lado certo.'], ['A tipo B, achatada', 'A tipo B é quase quadrada; a achatada é a tipo A.']], ['Tipo A: achatado, no computador.', 'Tipo B: quase quadrado, no periférico, como a impressora.'], 'A de Achatado, no PC. B de Bloquinho, na impressora.'],
    ce(2, 'A cor azul dentro da porta indica que o conector é do tipo B.', false, ['Tipo (A, B, C) é o formato do conector.', 'A cor costuma indicar a versão: azul é comum no USB 3.0.', 'São duas informações diferentes.'], 'Cor fala de versão. Formato fala de tipo.'),
    [2, 'Qual é a velocidade máxima do USB 2.0?', '480 Mbps', [['12 Mbps', 'É a do USB 1.1.'], ['5 Gbps', 'É a do USB 3.0.'], ['40 Gbps', 'É do USB4.']], ['Guarde a sequência: 1.1 = 12 Mbps, 2.0 = 480 Mbps, 3.0 = 5 Gbps.', 'Atenção à unidade: Mbps é bem menor que Gbps.']],
    [2, 'Qual conexão de vídeo é analógica?', 'VGA', [['HDMI', 'É digital e leva também o som.'], ['DisplayPort', 'É digital e leva também o som.'], ['USB-C', 'Quando leva vídeo, é em formato digital.']], ['O VGA é o conector azul de 15 pinos, mais antigo.', 'Ele transmite sinal analógico e não leva áudio.']],
    [2, 'Qual impressora consegue imprimir em formulário de várias vias com carbono?', 'Matricial', [['Laser', 'Usa toner e calor, sem impacto no papel.'], ['Jato de tinta', 'Borrifa gotas, sem impacto no papel.'], ['Térmica', 'Aquece um papel especial, sem impacto.']], ['Para passar para a via de baixo é preciso bater no papel.', 'A matricial é a única de impacto: as agulhas batem em uma fita.']],
    [3, 'Qual tipo de transferência USB é usado para áudio e vídeo em tempo real?', 'Isócrona', [['Bulk (em massa)', 'É para grandes volumes sem urgência, como em pendrives e impressoras.'], ['Interrupção', 'É para poucos dados com resposta rápida, como teclado e mouse.'], ['Controle', 'É para configurar o dispositivo quando ele é conectado.']], ['Áudio e vídeo precisam de ritmo constante, mesmo que se perca um dado.', 'A transferência isócrona reserva banda e não reenvia o que se perdeu.']]
  ]
};

// ================= 10. BIOS/UEFI =================
const bios = {
  id: 'bios', nome: 'BIOS, UEFI e boot',
  texto: `<p>Ao ligar o PC, a RAM está vazia. Quem dá os primeiros passos é o <b>firmware</b> da placa-mãe: a BIOS, nos PCs antigos, ou a UEFI, nos atuais.</p>
    ${tab(['Nome', 'O que é', 'Onde fica'], [['BIOS/UEFI', 'O programa que inicia o PC', 'Chip flash da placa-mãe'], ['POST', 'O autoteste ao ligar', 'Faz parte do firmware'], ['Setup', 'A tela de configuração', 'Faz parte do firmware'], ['CMOS', 'As configurações salvas (hora, ordem de boot)', 'Memória mantida por bateria']])}
    <p class="regra">Se a bateria acaba, perdem-se a <b>hora e as configurações</b>. O programa da BIOS/UEFI <b>não</b> se perde.</p>
    <h3>BIOS e UEFI</h3>
    ${tab(['', 'BIOS antiga', 'UEFI'], [['Tela', 'Texto e teclado', 'Gráfica, aceita mouse'], ['Partição do disco de boot', 'MBR', 'GPT'], ['Secure Boot', 'Não tem', 'Tem']])}
    <h3>MBR e GPT</h3>
    ${tab(['', 'MBR', 'GPT'], [['Partições', 'Até 4 primárias', 'Até 128 no Windows'], ['Tamanho', 'Até 2 TB', 'Bem acima de 2 TB'], ['Cópia da tabela', 'Não', 'Sim']])}
    <p><b>Secure Boot</b> só deixa iniciar carregadores com assinatura digital confiável. <b>TPM</b> guarda chaves de criptografia e é usado pelo BitLocker. O Windows 11 exige UEFI compatível com Secure Boot e TPM 2.0.</p>`,
  banco: [
    [1, 'O que é o POST?', 'O autoteste feito ao ligar o computador', [['O carregamento do sistema operacional', 'Isso é o boot, que vem depois.'], ['A bateria que mantém a hora', 'Essa é a bateria da CMOS.'], ['A tela de configuração do firmware', 'Essa é o setup.']], ['POST vem de Power-On Self-Test: autoteste ao ligar.', 'Ele verifica CPU, memória e vídeo antes de procurar o sistema.']],
    [1, 'A data e a hora voltam ao valor antigo sempre que o PC sai da tomada. Qual é a causa mais provável?', 'Bateria da placa-mãe fraca', [['Memória RAM com defeito', 'Causaria travamentos, bipes ou tela azul.'], ['HD com setores ruins', 'Causaria lentidão e erros de leitura.'], ['Vírus no sistema', 'Um vírus não apaga o relógio só quando falta energia.']], ['Com o PC na tomada, a fonte mantém o relógio.', 'Sem tomada, quem mantém é a bateria (CR2032).', 'Se ela está fraca, o relógio e as configurações se perdem.']],
    ce(2, 'Quando a bateria da placa-mãe acaba, o programa da BIOS/UEFI é apagado.', false, ['O firmware fica em um chip flash, que é não volátil.', 'A bateria só mantém as configurações e o relógio.']),
    [2, 'Quantas partições primárias um disco MBR aceita?', '4', [['2', 'O número 2 aparece no limite de 2 TB.'], ['8', 'Não é limite do MBR nem do GPT.'], ['128', 'É o limite do GPT no Windows.']], ['A tabela do MBR tem espaço para 4 entradas.', 'Para ter mais, uma delas vira estendida e recebe partições lógicas.'], 'MBR: 4 partições e 2 TB. GPT: 128 e muito mais.'],
    [2, 'Você vai instalar um disco de 4 TB e quer usar todo o espaço. Qual estilo de partição escolher?', 'GPT', [['MBR', 'Só alcança 2 TB.'], ['FAT32', 'É sistema de arquivos, não estilo de partição.'], ['NTFS', 'Também é sistema de arquivos.']], ['Separe os conceitos: MBR e GPT são estilos de partição; NTFS e FAT32 são sistemas de arquivos.', 'O MBR para em 2 TB. O GPT passa disso.']],
    [2, 'Para que serve o Secure Boot?', 'Impedir que carregadores sem assinatura confiável iniciem', [['Pedir senha antes de entrar no Windows', 'Isso é a tela de login do sistema.'], ['Criptografar todos os arquivos do disco', 'Isso é o BitLocker.'], ['Fazer backup do firmware a cada inicialização', 'Ele não faz cópias.']], ['Alguns malwares tentam rodar antes do sistema operacional.', 'O Secure Boot confere a assinatura digital do carregador e bloqueia o que não é confiável.', 'É um recurso da UEFI.']],
    ce(3, 'O Windows 11 pode ser instalado oficialmente em um PC sem TPM 2.0.', false, ['Os requisitos mínimos da Microsoft incluem UEFI compatível com Secure Boot e TPM 2.0.', 'Também pedem 4 GB de RAM, 64 GB de armazenamento e processador de 64 bits compatível com 2 ou mais núcleos.']),
    [3, 'Uma máquina virtual não inicia e avisa que a virtualização por hardware está desativada. Onde resolver?', 'No setup, ativando Intel VT-x ou AMD-V', [['No setup, ativando o Secure Boot', 'Ele trata da assinatura do carregador.'], ['No Windows, desfragmentando o disco', 'Não tem relação com virtualização.'], ['No gabinete, trocando a bateria da CMOS', 'A bateria só mantém as configurações.']], ['A mensagem fala de um recurso do processador que está desligado.', 'Esse recurso se liga no setup da BIOS/UEFI: VT-x na Intel, AMD-V (ou SVM) na AMD.']]
  ],
  extra(el) { TI.ordenar(el, 'Coloque o boot em ordem', ['A fonte liga e estabiliza a energia', 'A CPU começa a executar o firmware (BIOS/UEFI)', 'O POST testa CPU, memória e vídeo', 'O firmware procura o disco na ordem de boot', 'O carregador do sistema é executado', 'O sistema operacional vai para a RAM e assume']); }
};

// ================= 11. DIAGNÓSTICO =================
const diagnostico = {
  id: 'diagnostico', nome: 'Diagnóstico de defeitos',
  texto: `<p>Resolver problema de computador é seguir um método, do mais simples para o mais complexo: cabo e tomada antes de trocar peça.</p>
    <ol><li><b>Identificar</b> o problema: conversar com o usuário e ver o que mudou.</li><li><b>Levantar uma teoria</b> da causa provável.</li><li><b>Testar</b> a teoria. Não confirmou? Nova teoria, ou encaminhar o caso.</li><li><b>Planejar e aplicar</b> a solução.</li><li><b>Verificar</b> se tudo funciona e prevenir.</li><li><b>Documentar</b> o que foi feito.</li></ol>
    <p class="regra">Mude <b>uma coisa por vez</b>. Se mudar três e funcionar, você não sabe qual era o defeito.</p>
    <h3>Sintoma e suspeita</h3>
    ${tab(['Sintoma', 'Comece por'], [['Não dá sinal nenhum', 'Tomada, cabo, chave da fonte e a fonte'], ['Liga, bipa e não mostra imagem', 'RAM: reencaixar e testar um módulo por vez'], ['Desliga sozinho em uso pesado', 'Temperatura: cooler, poeira e pasta térmica'], ['Estalos e lentidão ao abrir arquivos', 'HD falhando: faça backup antes de tudo'], ['Hora errada', 'Bateria da placa-mãe'], ['Tela azul depois de instalar algo', 'Driver ou programa recente: modo de segurança']])}
    <h3>Ferramentas do Windows</h3>
    <ul><li><code>chkdsk</code> verifica o disco e o sistema de arquivos.</li><li><code>sfc /scannow</code> verifica e repara arquivos do Windows.</li><li><b>Diagnóstico de Memória</b> (<code>mdsched</code>) testa a RAM.</li></ul>
    <p>Antes de abrir o gabinete, tire da tomada e descarregue a <b>eletricidade estática</b> (pulseira antiestática). Não abra a fonte: ela guarda tensão perigosa mesmo desligada.</p>`,
  banco: [
    [1, 'O computador não dá nenhum sinal ao apertar o botão. O que verificar primeiro?', 'Tomada, cabo de energia e chave da fonte', [['A versão do Windows', 'O PC nem chegou a ligar; o sistema ainda não importa.'], ['A pasta térmica do processador', 'Superaquecimento desliga o PC depois de ligado.'], ['Os setores do disco', 'Defeito no disco não impede o PC de acender.']], ['Comece pelo mais simples e barato.', 'Sem nenhum sinal, a suspeita é a energia: tomada, cabo, chave da fonte. Depois, a própria fonte.']],
    [1, 'O PC desliga sozinho depois de alguns minutos de uso pesado. Qual é a suspeita principal?', 'Superaquecimento', [['Bateria da CMOS fraca', 'Ela afeta a hora e as configurações.'], ['Cabo do monitor solto', 'Só apagaria a imagem; o PC continuaria ligado.'], ['Mouse com defeito', 'Não desliga o computador.']], ['O detalhe importante é "uso pesado": a CPU esquenta mais.', 'Ao passar do limite, o PC desliga para se proteger.', 'Verifique cooler, poeira e pasta térmica.']],
    [2, 'O PC liga, emite bipes e não mostra imagem. Qual teste faz mais sentido primeiro?', 'Reencaixar a RAM e testar um módulo por vez', [['Formatar o disco e reinstalar o Windows', 'O problema aparece antes de o sistema carregar.'], ['Executar o antivírus', 'Não há sistema carregado para executá-lo.'], ['Trocar o cabo de rede', 'A rede não interfere no POST.']], ['Bipes antes da imagem são erro no POST: hardware.', 'O código exato varia por fabricante; consulte o manual.', 'Mau contato na RAM é causa comum e fácil de testar.']],
    [2, 'Qual comando verifica e repara arquivos protegidos do Windows?', '<code>sfc /scannow</code>', [['<code>chkdsk /f</code>', 'Corrige erros do disco e do sistema de arquivos.'], ['<code>ipconfig /all</code>', 'Mostra a configuração de rede.'], ['<code>mdsched</code>', 'Abre o teste de memória RAM.']], ['SFC vem de System File Checker: verificador de arquivos do sistema.', 'Ele compara os arquivos com as versões corretas e troca os danificados.'], 'sfc: sistema. chkdsk: disco. mdsched: memória.'],
    ce(2, 'Documentar é o primeiro passo do método de solução de problemas.', false, ['O primeiro passo é identificar o problema.', 'Documentar é o último: você registra a causa e a solução já confirmadas.']),
    [2, 'Um HD começou a fazer estalos e está muito lento. O que fazer antes de tudo?', 'Copiar os dados importantes', [['Desfragmentar o disco', 'Força ainda mais um disco que está falhando.'], ['Formatar o disco', 'Apagaria os dados sem resolver o defeito físico.'], ['Trocar a memória RAM', 'Os sintomas apontam para o HD.']], ['Estalos indicam defeito mecânico, e o HD pode parar a qualquer momento.', 'Primeiro salve os dados. Depois teste e troque o disco.']],
    ce(2, 'Se a teoria testada não se confirmar, o técnico deve aplicar a solução mesmo assim.', false, ['Aplicar uma solução para a causa errada perde tempo e pode criar outro defeito.', 'O correto é levantar uma nova teoria ou encaminhar para quem tem mais conhecimento.']),
    [3, 'O Windows dá tela azul no modo normal, mas funciona bem no modo de segurança. O que isso sugere?', 'Problema em driver ou programa', [['Fonte de alimentação queimada', 'O PC nem ligaria.'], ['Processador incompatível com o soquete', 'O PC não chegaria a iniciar.'], ['Bateria da CMOS descarregada', 'Afetaria a hora e as configurações.']], ['O modo de segurança carrega só o essencial.', 'Se ali funciona, o hardware básico está bem.', 'A causa está no que ficou de fora: drivers e programas. Comece pelos mais recentes.']]
  ],
  extra(el) { TI.ordenar(el, 'Coloque o método em ordem', ['Identificar o problema com o usuário', 'Levantar a causa provável', 'Testar a teoria', 'Planejar e aplicar a solução', 'Verificar se tudo funciona', 'Documentar']); }
};

TI.modulo({ n: 1, nome: 'Fundamentos e hardware', topicos: [fundamentos, unidades, numeracao, cpu, memoria, armazenamento, raid, placa, portas, bios, diagnostico] });
}
