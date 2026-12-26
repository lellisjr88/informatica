/* Módulo 4 — Redes: fundamentos
   Cada questão do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para memorizar]
   Acrescente questões novas sempre NO FIM do banco: a posição é o código usado para guardar os erros.

   Fontes conferidas (gratuitas e oficiais), dezembro de 2026:
   - Cisco Networking Academy, curso gratuito Networking Basics (Conceitos Básicos de Redes): https://www.netacad.com/courses/networking-basics
   - ITU-T X.200 (07/94), modelo de referência OSI, em vigor e com download livre: https://www.itu.int/rec/T-REC-X.200-199407-I
   - RFC 1122, as quatro camadas da arquitetura da internet (Aplicação, Transporte, Internet, Enlace): https://www.rfc-editor.org/rfc/rfc1122
   - RFC 894, IP sobre Ethernet (endereço de 48 bits, tipo 0800, dados de 46 a 1.500 bytes): https://www.rfc-editor.org/rfc/rfc894
   - IEEE 802.3dj-2026 (1,6 Tb/s, aprovada em 09/12/2026): https://standards.ieee.org/ieee/802.3dj/11115/ e https://www.ieee802.org/3/B400G/email/msg02026.html
   - Cisco, Catalyst 9300 e 3650 (Cat 5 para Gigabit; 10 Gb/s em Cat 6 até 55 m e em Cat 6A até 100 m): https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/hardware/install/b_c9300_hig.pdf
   - Cisco e IBM, Token Ring (cabos em estrela até a MAU, anel lógico): https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1906.html
   - Anatel, Ato 7869/2022 (ONU e ONT, os terminais de fibra): https://informacoes.anatel.gov.br/legislacao/component/content/article/155-atos-de-certificacao-de-produtos/2022/1668-ato-7869
   - IEEE 802.3 Ethernet Working Group: https://www.ieee802.org/3/
   - IEEE 802.3-2022 (de 1 Mb/s a 400 Gb/s; half duplex com CSMA/CD e full duplex): https://standards.ieee.org/ieee/802.3/10422/
   - IEEE 802.3an (10GBASE-T, até 100 m em par trançado): https://standards.ieee.org/ieee/802-3an/3560/
   - IEEE 802 LMSC (grupos 802.3, 802.11, 802.15): https://www.ieee802.org/
   - IEEE Registration Authority, MA-L/OUI de 24 bits que forma o EUI-48: https://standards.ieee.org/products-programs/regauth/oui/
   - ITU-T G.651.1 (fibra multimodo 50/125 µm, 850 e 1.300 nm, 1 GbE até 550 m): https://www.itu.int/rec/T-REC-G.651.1-201811-I
   - ITU-T G Suppl. 42 (uso das fibras monomodo G.652 em 1.310 e 1.550 nm, longa distância): https://www.itu.int/rec/T-REC-G.Sup42-201810-I
   - Cisco, guia de cabos do IE3010 (pinos 1, 2, 3 e 6; cabo cruzado troca 1↔3 e 2↔6; Auto-MDIX): https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3010/hardware/installation/guide/IE3010_hig/higcable.pdf
   - Cisco, manual do URWB FM3500 Endo (cores dos pinos T568A e T568B): https://www.cisco.com/c/dam/en/us/td/docs/wireless/ultra-reliable-wireless-backhaul/outdoor-devices/cisco-urwb-fm3500-endo-usermanual.pdf
   - Cisco, guia de cabos Catalyst (quando usar cabo direto ou cruzado): https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6000-series-switches/21268-132.html */
'use strict';
{
const { rnd, pick, fmt, ce, tab, embaralhar } = TI;
const cod = s => `<code>${s}</code>`;

// ================= TIPOS DE REDE =================
const tiposrede = {
  id: 'tiposrede', nome: 'Tipos de rede',
  texto: `<p>Uma <b>rede</b> é um conjunto de equipamentos ligados para trocar dados e dividir recursos, como uma impressora ou a internet. A primeira forma de classificar uma rede é pelo <b>tamanho da área</b> que ela cobre.</p>
    ${tab(['Sigla', 'Nome', 'Alcance', 'Exemplo'], [['PAN', 'Rede pessoal', 'Poucos metros, em volta de uma pessoa', 'Celular ligado ao fone por Bluetooth'], ['LAN', 'Rede local', 'Uma casa, uma sala, um prédio', 'Computadores de um escritório ligados a um switch'], ['MAN', 'Rede metropolitana', 'Uma cidade ou região', 'Escolas de uma prefeitura ligadas por fibra'], ['WAN', 'Rede de longa distância', 'Estados, países, o mundo', 'A internet; a rede que liga as agências de um banco']])}
    <p class="regra">Do menor para o maior: <b>PAN, LAN, MAN, WAN</b>. Pessoal, Local, Metropolitana e Wide (ampla, de longa distância).</p>
    <h3>Outras siglas</h3>
    <ul><li><b>WLAN:</b> LAN sem fio, a rede Wi-Fi. No IEEE, a LAN cabeada é o grupo 802.3 (Ethernet) e a sem fio é o 802.11.</li><li><b>WPAN:</b> PAN sem fio, como o Bluetooth. O grupo do IEEE que cuida dessas redes é o 802.15.</li><li><b>CAN:</b> rede de campus, que liga prédios vizinhos, como os de uma universidade.</li><li><b>SAN:</b> rede dedicada ao armazenamento, vista no Módulo 2.</li></ul>
    <h3>Quem manda em cada uma</h3>
    <p>A LAN costuma ser <b>sua</b>: você compra os cabos e o switch. Já a WAN usa, em geral, a infraestrutura de uma <b>operadora</b>, que você contrata.</p>
    <h3>Cliente-servidor ou ponto a ponto</h3>
    <p>Na rede <b>cliente-servidor</b>, uma máquina central oferece um serviço e as outras pedem. Na <b>ponto a ponto</b> (P2P), cada computador pode pedir e oferecer ao mesmo tempo, sem um centro.</p>`,
  banco: [
    [1, 'Uma rede que liga os computadores de um mesmo escritório é chamada de:', 'LAN', [['WAN', 'Cobre distâncias grandes, entre cidades ou países.'], ['MAN', 'Cobre uma cidade ou região metropolitana.'], ['PAN', 'Cobre só alguns metros em volta de uma pessoa.']], ['Um escritório é uma área pequena e de um só dono.', 'Rede local: LAN, de Local Area Network.']],
    [1, 'O celular ligado a um relógio inteligente por Bluetooth forma qual tipo de rede?', 'PAN', [['LAN', 'A rede local cobre uma casa ou um prédio, com vários equipamentos.'], ['MAN', 'É do tamanho de uma cidade.'], ['WAN', 'É a de longa distância, como a internet.']], ['PAN vem de Personal Area Network: rede pessoal.', 'Liga aparelhos de uma pessoa, a poucos metros de distância.']],
    [1, 'Qual é a maior rede de longa distância que existe?', 'A internet', [['A intranet de uma empresa', 'É uma rede interna, de acesso restrito.'], ['A rede Wi-Fi de casa', 'É uma rede local sem fio.'], ['Uma rede Bluetooth', 'É uma rede pessoal, de poucos metros.']], ['A internet liga redes do mundo inteiro.', 'É a WAN mais conhecida: uma rede de redes.']],
    ce(1, 'Do menor para o maior alcance, a ordem é PAN, LAN, MAN e WAN.', true, ['PAN: em volta da pessoa.', 'LAN: casa ou prédio.', 'MAN: cidade.', 'WAN: países e continentes.'], 'Pessoal, Local, Metropolitana, Wide (ampla).'),
    [2, 'A prefeitura ligou, por fibra óptica própria, as escolas espalhadas pelo município. Essa rede é melhor classificada como:', 'MAN', [['PAN', 'É uma rede pessoal, de poucos metros.'], ['LAN', 'A rede local fica em um prédio ou em prédios vizinhos.'], ['SAN', 'É uma rede só para armazenamento de dados.']], ['A rede cobre a área de uma cidade.', 'Rede metropolitana: MAN, de Metropolitan Area Network.']],
    [2, 'O que é uma WLAN?', 'Uma rede local sem fio', [['Uma rede mundial de longa distância', 'Essa é a WAN.'], ['Uma rede pessoal por Bluetooth', 'Essa é a WPAN.'], ['Uma rede só de armazenamento', 'Essa é a SAN.']], ['O W na frente vem de wireless, sem fio.', 'WLAN é a LAN sem fio: o Wi-Fi, padrão IEEE 802.11.']],
    ce(2, 'Na arquitetura ponto a ponto (P2P), os computadores dependem de um servidor central para trocar arquivos.', false, ['No P2P, cada computador pode pedir e oferecer recursos.', 'Quem tem um servidor central é a arquitetura cliente-servidor.']),
    [2, 'Os computadores de uma empresa pedem páginas e arquivos a uma máquina que fica no data center. Qual é essa arquitetura?', 'Cliente-servidor', [['Ponto a ponto', 'No P2P não há uma máquina central oferecendo o serviço.'], ['Barramento', 'Barramento é uma topologia, não uma arquitetura de serviço.'], ['PAN', 'PAN é um tipo de rede pelo alcance.']], ['Uma máquina oferece o serviço: o servidor.', 'As outras pedem: os clientes.']],
    [3, 'Uma empresa tem matriz em São Paulo e filial em Recife, ligadas por um circuito contratado de uma operadora. Esse enlace forma uma:', 'WAN', [['MAN', 'A MAN fica dentro de uma cidade ou região metropolitana.'], ['LAN', 'A LAN é local, e a distância aqui é de milhares de quilômetros.'], ['CAN', 'A rede de campus liga prédios vizinhos.']], ['A ligação atravessa estados.', 'Em geral, a WAN usa a estrutura de uma operadora contratada.']],
    [3, 'Qual grupo de trabalho do IEEE 802 cuida das redes sem fio pessoais, como as que deram origem ao Bluetooth?', '802.15', [['802.3', 'É a Ethernet, rede local cabeada.'], ['802.11', 'É a rede local sem fio, o Wi-Fi.'], ['802.1', 'Cuida dos protocolos de camadas superiores das LANs, como as pontes.']], ['802.3: Ethernet. 802.11: Wi-Fi. 802.15: redes sem fio pessoais.'], '802.3 cabo, 802.11 Wi-Fi, 802.15 pessoal.']
  ],
  extra(el) { TI.classificar(el, 'Que tipo de rede é esta?', ['PAN', 'LAN', 'MAN', 'WAN'], [
    ['Fone de ouvido sem fio ligado ao celular', 0, 'Rede pessoal, de poucos metros.'], ['Três computadores e uma impressora de uma sala', 1, 'É a rede local da sala.'], ['Rede que liga os campi de uma universidade em várias cidades do país', 3, 'Atravessa cidades distantes: longa distância.'], ['Câmeras de trânsito de uma cidade ligadas à central', 2, 'Cobre uma cidade: rede metropolitana.'], ['O Wi-Fi de uma casa', 1, 'É uma LAN sem fio, a WLAN.'], ['Teclado e mouse sem fio de um notebook', 0, 'Rede pessoal em volta do usuário.'], ['A internet', 3, 'A maior rede de longa distância.']]); }
};

// ================= TOPOLOGIAS =================
const TOPO = {
  barramento: { nome: 'Barramento', nos: [[40, 30], [120, 30], [200, 30], [280, 30], [80, 110], [240, 110]], cabos: [], linha: true,
    cai: 'Em geral, a rede toda para: o cabo perde o terminador nas pontas e o sinal passa a refletir, gerando erros.' },
  anel: { nome: 'Anel', nos: [[160, 20], [260, 60], [260, 120], [160, 140], [60, 120], [60, 60]], cabos: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]],
    cai: 'Num anel simples, o caminho se abre e os dados não completam a volta: a rede para. O anel duplo usa o segundo anel como desvio.' },
  estrela: { nome: 'Estrela', nos: [[160, 80], [60, 25], [260, 25], [40, 120], [280, 120], [160, 150]], cabos: [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], centro: true,
    cai: 'Só o computador daquele cabo fica fora. Os outros continuam conversando pelo equipamento central.' },
  malha: { nome: 'Malha', nos: [[80, 25], [240, 25], [290, 100], [160, 150], [30, 100]], cabos: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]],
    cai: 'Nada para: os dados seguem por outro caminho. É a topologia mais tolerante a falhas, e também a mais cara.' }
};
const topologias = {
  id: 'topologias', nome: 'Topologias',
  texto: `<p><b>Topologia</b> é o desenho da rede: como os equipamentos estão ligados.</p>
    ${tab(['Topologia', 'Como liga', 'Se um cabo rompe', 'Onde aparece'], [['Barramento', 'Todos em um único cabo, com terminadores nas pontas', 'Em geral, a rede toda para', 'Ethernet antiga com cabo coaxial'], ['Anel', 'Cada um ligado ao vizinho, fechando um círculo; os dados giram em um sentido', 'O anel simples para', 'Token Ring, FDDI (anel duplo)'], ['Estrela', 'Todos ligados a um equipamento central', 'Só aquele computador sai', 'LANs atuais, com switch'], ['Malha', 'Vários caminhos entre os equipamentos', 'Os dados desviam', 'Núcleo da internet, redes de operadoras']])}
    <p class="regra">Na estrela, o ponto fraco é o <b>centro</b>: se o switch desliga, todos ficam sem rede.</p>
    <h3>Malha completa: quantos cabos?</h3>
    <p>Na malha completa, cada equipamento liga em todos os outros. Com <b>n</b> equipamentos, cada um tem <b>n − 1</b> ligações, e o total de cabos é <b>n × (n − 1) ÷ 2</b>. Divide por 2 porque cada cabo serve às duas pontas. Com 5 equipamentos: 5 × 4 ÷ 2 = 10 cabos.</p>
    <h3>Outras formas</h3>
    <ul><li><b>Árvore (hierárquica):</b> estrelas ligadas umas às outras em níveis, como switches de andar ligados a um switch principal.</li><li><b>Híbrida:</b> mistura de topologias.</li><li><b>Ponto a ponto:</b> um cabo ligando só dois equipamentos.</li></ul>
    <h3>Física e lógica</h3>
    <p>A topologia <b>física</b> é o caminho dos cabos. A <b>lógica</b> é o caminho que os dados seguem. Um <b>hub</b> tem cabos em estrela, mas repete tudo para todos, como se fosse um único cabo: estrela física, <b>barramento lógico</b>. O <b>Token Ring</b> é outro caso clássico: os cabos iam até um concentrador (a MAU), mas a ficha passava de máquina em máquina. Estrela física, <b>anel lógico</b>.</p>`,
  banco: [
    [1, 'Em qual topologia todos os computadores ficam ligados a um equipamento central?', 'Estrela', [['Barramento', 'Usa um único cabo compartilhado.'], ['Anel', 'Cada máquina liga às vizinhas, fechando um círculo.'], ['Malha', 'Tem várias ligações entre as máquinas, sem depender de um centro.']], ['O equipamento central, hoje em geral um switch, fica no meio.', 'Os cabos saem dele como as pontas de uma estrela.']],
    [1, 'Qual topologia usa um único cabo compartilhado, com terminadores nas pontas?', 'Barramento', [['Estrela', 'Na estrela, cada máquina tem seu cabo até o centro.'], ['Anel', 'O anel não tem pontas: é fechado.'], ['Malha', 'A malha tem vários cabos e caminhos.']], ['Todos se ligam ao mesmo cabo, chamado de espinha dorsal.', 'Os terminadores nas pontas impedem que o sinal reflita.']],
    ce(1, 'Na topologia estrela, se o cabo de um computador rompe, só esse computador fica sem rede.', true, ['Cada computador tem o próprio cabo até o centro.', 'Os outros cabos continuam funcionando.']),
    [2, 'Qual é o principal ponto fraco da topologia estrela?', 'A dependência do equipamento central', [['O rompimento de um cabo derruba a rede toda', 'Isso acontece no barramento.'], ['Os dados só andam em um sentido', 'Isso descreve o anel.'], ['Precisa de muitos cabos entre todos os equipamentos', 'Isso descreve a malha completa.']], ['Todos dependem do centro.', 'Se o switch central para, a rede inteira para.'], 'Estrela: o centro é o ponto único de falha.'],
    [2, 'Qual topologia oferece caminhos alternativos quando um enlace falha?', 'Malha', [['Barramento', 'Tem um só cabo: sem caminho alternativo.'], ['Estrela', 'Cada máquina tem um só caminho até o centro.'], ['Anel simples', 'Ao abrir, o anel simples para.']], ['Na malha, há mais de um caminho entre os equipamentos.', 'Se um falha, o tráfego desvia por outro.']],
    ce(2, 'Uma rede com hub tem topologia física em estrela e topologia lógica em barramento.', true, ['Os cabos saem do hub como em uma estrela: essa é a física.', 'O hub repete o sinal para todas as portas, como um cabo único: essa é a lógica.']),
    [2, 'Em uma rede em anel, como os dados circulam?', 'Passam de máquina em máquina, em um sentido, até chegar ao destino', [['Vão ao mesmo tempo para todas as máquinas por um cabo único', 'Isso descreve o barramento.'], ['Passam sempre pelo equipamento central', 'Isso descreve a estrela.'], ['Escolhem um entre vários caminhos possíveis', 'Isso descreve a malha.']], ['No anel, cada máquina recebe do vizinho e repassa ao próximo.', 'No Token Ring, só transmite quem está com a ficha (token).']],
    [3, 'Switches de cada andar ligados a um switch principal, no térreo, formam qual topologia?', 'Árvore (hierárquica)', [['Anel', 'Não há um círculo fechado.'], ['Barramento', 'Não há um cabo único compartilhado.'], ['Malha completa', 'Cada switch não está ligado a todos os outros.']], ['Cada andar é uma estrela.', 'As estrelas se ligam em níveis a um ponto principal: é uma árvore.']],
    [3, 'Qual tecnologia usa anel duplo para continuar funcionando se um dos anéis romper?', 'FDDI', [['Token Ring simples', 'Usa um anel só.'], ['Ethernet com hub', 'É estrela física e barramento lógico.'], ['Bluetooth', 'É uma rede pessoal sem fio.']], ['FDDI usa fibra óptica em dois anéis, com sentidos opostos.', 'Se um anel rompe, o outro assume o caminho.']]
  ],
  geradores: [
    nv => { const n = nv === 1 ? rnd(3, 5) : nv === 2 ? rnd(6, 9) : rnd(10, 16), c = n * (n - 1) / 2, porNo = nv === 3 && Math.random() < .4;
      if (porNo) return { nv, q: `Em uma malha completa com ${n} roteadores, quantas interfaces de rede cada roteador precisa ter?`, certa: `${n - 1}`, erradas: [[`${n}`, 'Ele não precisa de ligação com ele mesmo.'], [`${c}`, 'Esse é o total de cabos da rede inteira.'], [`${n - 2}`, 'Faltou uma ligação.'], [`${n + 1}`, 'Sobrou uma ligação.']], passos: ['Na malha completa, cada um liga em todos os outros.', `Os "outros" são ${n} − 1 = <mark>${n - 1}</mark>.`] };
      return { nv, q: `Quantos cabos são necessários para ligar ${n} equipamentos em malha completa?`, certa: `${c}`, erradas: [[`${n * (n - 1)}`, 'Esqueceu de dividir por 2: cada cabo serve às duas pontas.'], [`${n - 1}`, 'Esse é o número de ligações de cada equipamento.'], [`${n}`, 'Isso fecharia um anel, não uma malha completa.'], [`${n * n}`, 'Contou cada equipamento ligado a si mesmo e cada cabo duas vezes.']],
        passos: ['Cada equipamento liga em todos os outros: n − 1 ligações.', `${n} × ${n - 1} = ${n * (n - 1)} pontas de cabo.`, `Cada cabo tem duas pontas: ${n * (n - 1)} ÷ 2 = <mark>${c} cabos</mark>`], mac: 'Malha completa: n × (n − 1) ÷ 2.' };
    }
  ],
  extra(el) {
    let t = 'estrela', quebra = -1, centro = false;
    const des = () => {
      const T = TOPO[t], cab = T.linha ? [[0, 1], [1, 2], [2, 3]] : T.cabos;
      const linhas = cab.map(([a, b], i) => { const [x1, y1] = T.nos[a], [x2, y2] = T.nos[b], r = i === quebra; return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${r ? 'var(--bad)' : 'currentColor'}" stroke-width="${T.linha ? 5 : 3}"${r ? ' stroke-dasharray="6 6"' : ''}/>`; }).join('');
      const desce = T.linha ? [[4, 1], [5, 2]].map(([a, b]) => `<line x1="${T.nos[a][0]}" y1="${T.nos[a][1]}" x2="${T.nos[a][0]}" y2="30" stroke="currentColor" stroke-width="3"/>`).join('') : '';
      const nos = T.nos.map(([x, y], i) => `<rect x="${x - 16}" y="${y - 12}" width="32" height="24" rx="5" fill="${T.centro && i === 0 ? (centro ? 'var(--bad)' : 'var(--acc)') : 'var(--sup)'}" stroke="currentColor" stroke-width="2"/>`).join('');
      const msg = centro ? 'O equipamento central parou: todos ficam sem rede. É o ponto único de falha da estrela.' : quebra >= 0 ? T.cai : 'Toque em um botão para simular uma falha.';
      el.innerHTML = `<h2>Simule uma falha</h2><p class="dica">Escolha a topologia e rompa um cabo para ver o que acontece.</p><div class="chips">${Object.keys(TOPO).map(k => `<button type="button" data-k="${k}" aria-pressed="${k === t}">${TOPO[k].nome}</button>`).join('')}</div>
        <svg viewBox="0 0 320 170" role="img" aria-label="Desenho da topologia ${T.nome}" style="width:100%;max-width:420px;display:block;margin:14px auto;color:var(--ink)">${desce}${linhas}${nos}</svg>
        <div class="acts"><button type="button" class="btn rompe">Romper um cabo</button>${T.centro ? '<button type="button" class="btn cen">Desligar o centro</button>' : ''}<button type="button" class="btn ok">Consertar</button></div>
        <div class="saida" aria-live="polite"><b>${T.nome}</b><p>${msg}</p></div>`;
      el.querySelector('.chips').onclick = e => { const b = e.target.closest('button'); if (b) { t = b.dataset.k; quebra = -1; centro = false; des(); } };
      el.querySelector('.rompe').onclick = () => { quebra = rnd(0, cab.length - 1); centro = false; des(); };
      const c = el.querySelector('.cen'); if (c) c.onclick = () => { centro = true; quebra = -1; des(); };
      el.querySelector('.ok').onclick = () => { quebra = -1; centro = false; des(); };
    };
    des();
  }
};

// ================= CABOS =================
const COR = { bv: ['branco e verde', '#2e9d4f', 1], v: ['verde', '#2e9d4f'], bl: ['branco e laranja', '#e07b16', 1], l: ['laranja', '#e07b16'], az: ['azul', '#2f62c8'], baz: ['branco e azul', '#2f62c8', 1], bm: ['branco e marrom', '#7a4a24', 1], m: ['marrom', '#7a4a24'] };
const T568 = { A: ['bv', 'v', 'bl', 'az', 'baz', 'l', 'bm', 'm'], B: ['bl', 'l', 'bv', 'az', 'baz', 'v', 'bm', 'm'] };
const fio = k => { const [, c, br] = COR[k]; return `<span aria-hidden="true" style="display:inline-block;width:46px;height:14px;border-radius:7px;vertical-align:middle;border:1px solid var(--line);background:${br ? `repeating-linear-gradient(90deg,${c} 0 7px,#fff 7px 12px)` : c}"></span>`; };
const cabos = {
  id: 'cabos', nome: 'Cabos de par trançado',
  texto: `<p>O meio mais comum nas LANs é o <b>par trançado</b>: 8 fios de cobre, enrolados de dois em dois. O trançado diminui a interferência entre os pares (a diafonia) e a que vem de fora.</p>
    <ul><li><b>UTP:</b> sem blindagem. É o mais usado em escritórios.</li><li><b>STP e FTP:</b> com blindagem (malha ou folha metálica). Indicados perto de motores, elevadores e outras fontes de ruído.</li></ul>
    <p>O conector é o <b>RJ-45</b>, de 8 pinos. O limite de um lance de par trançado Ethernet é de <b>100 metros</b>.</p>
    <h3>Categorias</h3>
    ${tab(['Categoria', 'Uso típico'], [['Cat 3', '10BASE-T e telefonia'], ['Cat 5 e 5e', '100BASE-TX e 1000BASE-T (Gigabit, com os 4 pares)'], ['Cat 6', '1000BASE-T até 100 m; 10GBASE-T só até 55 m'], ['Cat 6A', '10GBASE-T, até 100 m']])}
    <p>Quanto maior a categoria, maior a frequência suportada e, por isso, a velocidade.</p>
    <h3>As cores: T568A e T568B</h3>
    ${tab(['Pino', 'T568A', 'T568B'], T568.A.map((k, i) => [i + 1, `${fio(k)} ${COR[k][0]}`, `${fio(T568.B[i])} ${COR[T568.B[i]][0]}`]))}
    <p class="regra">Do A para o B, só os pares <b>verde e laranja trocam de lugar</b>. Azul e marrom ficam onde estão.</p>
    <h3>Direto ou cruzado</h3>
    <ul><li><b>Cabo direto:</b> as duas pontas no mesmo padrão (B com B, ou A com A). Liga equipamentos <b>diferentes</b>: computador no switch, roteador no switch.</li><li><b>Cabo cruzado (crossover):</b> uma ponta em A e a outra em B. Os pinos 1 e 2 de um lado chegam no 3 e no 6 do outro. Liga equipamentos <b>iguais</b>: computador com computador, switch com switch, e também roteador com computador.</li></ul>
    <p>Hoje, a maioria das placas e switches tem <b>Auto-MDIX</b>: a porta percebe o tipo de cabo e se ajusta. Em equipamentos antigos, sem esse recurso, a regra acima continua valendo.</p>
    <h3>Coaxial e sem fio</h3>
    <p>O <b>coaxial</b> tem um fio central, isolante, malha e capa. Foi o cabo das primeiras Ethernet em barramento e hoje aparece na TV e na internet a cabo. Nas redes <b>sem fio</b>, o meio é o ar, por ondas de rádio: Wi-Fi (IEEE 802.11) e Bluetooth.</p>`,
  banco: [
    [1, 'Qual conector é usado nos cabos de par trançado das redes Ethernet?', 'RJ-45', [['RJ-11', 'É o conector menor da linha telefônica.'], ['BNC', 'É usado no cabo coaxial.'], ['USB-C', 'É usado em periféricos e carregadores.']], ['O RJ-45 tem 8 pinos, um para cada fio do par trançado.']],
    [1, 'Qual é a distância máxima de um lance de par trançado em uma rede Ethernet comum?', '100 metros', [['10 metros', 'O cabo vai muito além disso.'], ['500 metros', 'Esse valor era do coaxial grosso (10BASE5).'], ['2 quilômetros', 'Distâncias assim pedem fibra óptica.']], ['O limite do par trançado é de 100 m entre o equipamento e a porta.', 'Para ir além, coloque um switch no meio ou use fibra.'], 'Par trançado: 100 metros.'],
    [1, 'Por que os fios do cabo de rede são trançados aos pares?', 'Para reduzir a interferência', [['Para o cabo ficar mais resistente a puxões', 'A resistência mecânica não é o objetivo do trançado.'], ['Para aumentar a distância para 1 km', 'O limite continua sendo de 100 m.'], ['Para economizar cobre', 'O trançado até gasta um pouco mais de fio.']], ['O trançado faz as interferências se anularem.', 'Isso reduz a diafonia, que é o "vazamento" de sinal de um par para o outro.']],
    ce(1, 'No padrão T568B, os pinos 1 e 2 usam o par laranja.', true, ['T568B: 1 branco e laranja, 2 laranja.', 'No T568A, os pinos 1 e 2 são do par verde.']),
    [2, 'Para ligar um computador direto em outro computador, sem switch e sem Auto-MDIX, qual cabo deve ser usado?', 'Cruzado (crossover)', [['Direto', 'Serve para equipamentos diferentes, como PC e switch.'], ['Coaxial', 'É outro tipo de cabo, de outro conector.'], ['Console', 'É usado para configurar equipamentos pela porta de console.']], ['Os dois computadores transmitem pelos mesmos pinos.', 'O cabo cruzado leva o transmissor de um ao receptor do outro.'], 'Iguais: cruzado. Diferentes: direto.'],
    [2, 'Qual cabo liga um computador a um switch?', 'Direto', [['Cruzado', 'É para equipamentos do mesmo tipo.'], ['Rollover', 'É o cabo de console, para configuração.'], ['Coaxial', 'Não usa conector RJ-45.']], ['Computador e switch são equipamentos diferentes.', 'O switch já faz a troca de transmissão e recepção dentro da porta.']],
    [2, 'Em um cabo cruzado, o pino 1 de uma ponta chega em qual pino da outra?', '3', [['1', 'Isso é o cabo direto.'], ['8', 'O 8 é do par marrom e não troca de lugar.'], ['6', 'Quem vai para o 6 é o pino 2.']], ['No cabo cruzado, os pares que transmitem e recebem trocam.', 'Pino 1 ↔ 3 e pino 2 ↔ 6.']],
    ce(2, 'Com Auto-MDIX, a porta detecta o tipo de cabo e funciona tanto com cabo direto quanto com cruzado.', true, ['O Auto-MDIX ajusta sozinho os pinos de transmissão e recepção.', 'Por isso, em equipamentos atuais o cabo cruzado raramente é necessário.']),
    [2, 'Qual tipo de par trançado é mais indicado para um galpão com muitos motores elétricos?', 'STP ou FTP, com blindagem', [['UTP, sem blindagem', 'É mais sujeito ao ruído eletromagnético.'], ['Coaxial fino de 50 ohms', 'É tecnologia antiga, das redes em barramento.'], ['Cat 3', 'É uma categoria antiga e lenta.']], ['Motores geram interferência eletromagnética.', 'A blindagem (S de shielded, F de foil) protege o sinal.']],
    [3, 'Qual é a única diferença entre os padrões T568A e T568B?', 'Os pares verde e laranja trocam de posição', [['Os pares azul e marrom trocam de posição', 'Azul e marrom ficam nos mesmos pinos nos dois padrões.'], ['O T568B usa 4 fios e o T568A usa 8', 'Os dois definem os 8 fios.'], ['O T568A serve para fibra e o T568B para cobre', 'Os dois são para par trançado.']], ['Compare a tabela: pinos 1, 2, 3 e 6 mudam.', 'Esses pinos são justamente dos pares verde e laranja.']],
    [3, 'Um técnico precisa de 10 Gb/s em par trançado até 100 metros. Qual categoria escolher?', 'Cat 6A', [['Cat 5e', 'É indicada para Gigabit.'], ['Cat 3', 'Atende só 10 Mb/s e telefonia.'], ['Cat 5', 'Atende até Gigabit, com os 4 pares.']], ['O 10GBASE-T (IEEE 802.3an) funciona até 100 m em cabeamento estruturado.', 'A categoria feita para esse uso é a 6A, de "aumentada".']]
  ],
  geradores: [
    nv => { const p = nv === 1 ? pick([1, 2, 4, 5]) : rnd(1, 8), pad = nv === 1 ? 'B' : pick(['A', 'B']), k = T568[pad][p - 1];
      const outras = Object.keys(COR).filter(x => x !== k), er = embaralhar(outras).slice(0, 4).map(x => [COR[x][0][0].toUpperCase() + COR[x][0].slice(1), `É a cor do pino ${T568[pad].indexOf(x) + 1} no T568${pad}.`]);
      const tr = T568[pad === 'A' ? 'B' : 'A'][p - 1]; if (tr !== k) er.unshift([COR[tr][0][0].toUpperCase() + COR[tr][0].slice(1), `Essa é a cor do pino ${p} no outro padrão, o T568${pad === 'A' ? 'B' : 'A'}.`]);
      return { nv, q: `No padrão T568${pad}, qual é a cor do fio do pino ${p}?`, certa: COR[k][0][0].toUpperCase() + COR[k][0].slice(1), erradas: er,
        passos: [`T568${pad}: ${T568[pad].map((x, i) => `${i + 1} ${COR[x][0]}`).join(', ')}.`, `Pino ${p}: <mark>${COR[k][0]}</mark>.`], mac: 'No B, laranja primeiro (1 e 2). No A, verde primeiro. Azul no 4 e 5, marrom no 7 e 8, sempre.' }; }
  ],
  extra(el) {
    let modo = 'direto';
    const des = () => {
      const [a, b] = modo === 'direto' ? ['B', 'B'] : ['A', 'B'];
      el.innerHTML = `<h2>Monte o cabo</h2><p class="dica">Compare as duas pontas. As linhas destacadas mostram os fios que mudam de pino.</p><div class="chips">${[['direto', 'Cabo direto (B e B)'], ['cruzado', 'Cabo cruzado (A e B)']].map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === modo}">${t}</button>`).join('')}</div>
        <div class="rola"><table><thead><tr><th>Pino</th><th>Ponta 1 (T568${a})</th><th>Ponta 2 (T568${b})</th></tr></thead><tbody>${T568[a].map((k, i) => { const m = k !== T568[b][i]; return `<tr${m ? ' style="background:var(--mark)"' : ''}><td><b>${i + 1}</b></td><td>${fio(k)} ${COR[k][0]}</td><td>${fio(T568[b][i])} ${COR[T568[b][i]][0]}</td></tr>`; }).join('')}</tbody></table></div>
        <div class="saida" aria-live="polite"><p>${modo === 'direto' ? 'As duas pontas são iguais: cada fio sai e chega no mesmo pino. Use entre equipamentos diferentes, como computador e switch.' : 'O par laranja sai nos pinos 1 e 2 e chega no 3 e no 6; o verde faz o contrário. Use entre equipamentos iguais, como dois computadores, se a porta não tiver Auto-MDIX.'}</p></div>`;
      el.querySelector('.chips').onclick = e => { const x = e.target.closest('button'); if (x) { modo = x.dataset.k; des(); el.querySelector(`[data-k=${modo}]`).focus({ preventScroll: true }); } };
    };
    des();
  }
};

// ================= FIBRA ÓPTICA =================
const fibra = {
  id: 'fibra', nome: 'Fibra óptica',
  texto: `<p>Na <b>fibra óptica</b>, os dados viajam como <b>luz</b> dentro de um fio de vidro (ou plástico) mais fino que um cabelo. A luz fica presa no <b>núcleo</b> porque a <b>casca</b> em volta a reflete de volta.</p>
    <h3>Vantagens</h3>
    <ul><li><b>Imune à interferência eletromagnética:</b> luz não sofre com motores, raios ou fios de energia ao lado.</li><li><b>Distâncias muito maiores</b> e velocidades altíssimas.</li><li><b>Mais segura:</b> é difícil "grampear" sem ser percebido, e ela não conduz eletricidade.</li></ul>
    <p>As desvantagens são o custo do equipamento e a instalação, que exige ferramentas e cuidado: a fibra não aceita dobras fechadas.</p>
    <h3>Multimodo e monomodo</h3>
    ${tab(['', 'Multimodo', 'Monomodo'], [['Núcleo', 'Mais grosso: 50 µm (ou 62,5 µm), com casca de 125 µm', 'Muito mais fino'], ['A luz', 'Vários caminhos (modos) ao mesmo tempo', 'Um caminho só'], ['Comprimento de onda', '850 nm e 1.300 nm', '1.310 nm e 1.550 nm'], ['Distância', 'Curta: dentro de prédios e data centers', 'Longa: operadoras, cidades, cabos submarinos'], ['Exemplo', '1 Gb/s até 550 m', 'Enlaces de dezenas de quilômetros']])}
    <p class="regra"><b>Multi</b>modo: <b>muitos</b> caminhos, <b>menor</b> distância. <b>Mono</b>modo: <b>um</b> caminho, <b>maior</b> distância.</p>
    <p>Na multimodo, os vários caminhos chegam em tempos diferentes e "espalham" o sinal (dispersão modal). Por isso ela alcança menos. A monomodo elimina esse problema.</p>
    <h3>Conectores e padrões</h3>
    <p>Conectores comuns: <b>LC</b> (pequeno, muito usado em módulos SFP), <b>SC</b> (quadrado, de encaixe) e <b>ST</b> (redondo, de baioneta). Na Ethernet, o <b>F</b> ou as letras <b>S</b> e <b>L</b> no nome indicam fibra: 1000BASE-<b>S</b>X usa onda curta em multimodo; 1000BASE-<b>L</b>X usa onda longa.</p>`,
  banco: [
    [1, 'Na fibra óptica, os dados são transmitidos por meio de:', 'Luz', [['Corrente elétrica', 'Essa é a forma do par trançado e do coaxial.'], ['Ondas de rádio', 'É o meio das redes sem fio.'], ['Campo magnético', 'Não é o princípio da fibra.']], ['Um laser ou LED acende e apaga, e a luz leva os bits pelo vidro.']],
    ce(1, 'A fibra óptica sofre interferência de motores elétricos instalados perto do cabo.', false, ['A fibra transporta luz, não eletricidade.', 'Por isso é imune à interferência eletromagnética.'], 'Fibra: imune a interferência eletromagnética.'),
    [1, 'Qual parte da fibra mantém a luz presa no núcleo?', 'A casca', [['O conector', 'Só faz a ligação com o equipamento.'], ['A capa externa', 'Protege contra impactos e umidade.'], ['O transceptor', 'Gera e recebe a luz nas pontas.']], ['A casca tem índice de refração diferente do núcleo.', 'Isso faz a luz refletir de volta para dentro.']],
    [2, 'Qual fibra é indicada para ligar duas cidades a 40 km de distância?', 'Monomodo', [['Multimodo', 'É para distâncias curtas, como dentro de um prédio.'], ['Par trançado Cat 6A', 'Não é fibra e vai até 100 m.'], ['Coaxial', 'Não é fibra e não alcança essa distância com essa qualidade.']], ['Distância longa pede um único caminho para a luz.', 'Monomodo: sem dispersão modal, alcança dezenas de quilômetros.']],
    [2, 'Por que a fibra multimodo alcança distâncias menores?', 'Os vários caminhos da luz chegam em tempos diferentes', [['Porque usa corrente elétrica', 'Nenhuma fibra usa corrente elétrica para os dados.'], ['Porque o núcleo é mais fino', 'É o contrário: o núcleo dela é mais grosso.'], ['Porque não aceita conectores LC', 'Os conectores não definem o alcance.']], ['Com núcleo grosso, a luz segue vários caminhos (modos).', 'Os mais longos chegam atrasados e o sinal se espalha: é a dispersão modal.']],
    ce(2, 'A fibra multimodo tem núcleo mais grosso que a monomodo.', true, ['Multimodo: núcleo de 50 ou 62,5 µm.', 'Monomodo: núcleo bem mais fino, que deixa passar um único modo de luz.']),
    [2, 'Qual é uma desvantagem da fibra em relação ao par trançado?', 'Instalação e equipamentos mais caros', [['Sofre muita interferência eletromagnética', 'É justamente imune a ela.'], ['Alcança distâncias menores', 'Alcança distâncias muito maiores.'], ['É mais fácil de grampear', 'É mais difícil de grampear.']], ['Os transceptores e as ferramentas de emenda custam mais.', 'A instalação exige cuidado com dobras.']],
    [3, 'Os comprimentos de onda de 1.310 nm e 1.550 nm são típicos de qual fibra?', 'Monomodo', [['Multimodo', 'Usa principalmente 850 nm e 1.300 nm.'], ['Plástica de baixo custo', 'Usa luz visível, de comprimento de onda bem menor.'], ['Qualquer fibra, sem diferença', 'Cada tipo é otimizado para certas janelas.']], ['A recomendação ITU-T G.652 trata da fibra monomodo nas regiões de 1.310 e 1.550 nm.', 'A 1.550 nm, com amplificadores ópticos, chegam os enlaces de longa distância e os submarinos.']],
    [3, 'No nome 1000BASE-SX, o que indica o "S"?', 'Onda curta (short), em fibra multimodo', [['Cabo blindado (shielded)', 'Em par trançado, blindagem não aparece assim no nome do padrão.'], ['Velocidade de 1 Gb/s', 'A velocidade é o 1000 do começo.'], ['Transmissão serial síncrona', 'Não é o significado da letra.']], ['1000: 1.000 Mb/s. BASE: banda base.', 'SX: short wavelength (850 nm), em multimodo. LX: long wavelength.']],
    [3, 'Qual conector óptico é pequeno e muito usado em módulos SFP?', 'LC', [['RJ-45', 'É de par trançado, não de fibra.'], ['BNC', 'É de cabo coaxial.'], ['ST', 'É redondo, com encaixe de baioneta, e maior.']], ['LC vem de Lucent Connector.', 'É pequeno, o que permite mais portas em pouco espaço.']]
  ],
  extra(el) { TI.classificar(el, 'Qual meio escolher?', ['Fibra monomodo', 'Fibra multimodo', 'Par trançado', 'Sem fio'], [
    ['Ligar a sede a uma unidade a 25 km', 0, 'Longa distância: monomodo.'], ['Ligar dois racks no mesmo data center, a 150 m', 1, 'Passa dos 100 m do cobre, mas é curta: multimodo.'], ['Ligar um computador ao switch da sala', 2, 'Até 100 m, com custo baixo: par trançado.'], ['Notebooks que circulam pela sala de reunião', 3, 'Mobilidade pede rede sem fio.'], ['Cabo submarino entre continentes', 0, 'Milhares de quilômetros: monomodo.']]); }
};

// ================= ETHERNET =================
const QUADRO = [['Preâmbulo', 7, 'Bits alternados que sincronizam o receptor com o relógio de quem envia.'], ['SFD', 1, 'Delimitador de início do quadro: avisa que os dados começam agora.'], ['MAC de destino', 6, 'Para quem vai o quadro. Vem primeiro para o switch decidir rápido.'], ['MAC de origem', 6, 'Quem enviou. O switch aprende onde cada máquina está olhando este campo.'], ['Tipo', 2, 'Que protocolo está dentro. 0800 em hexadecimal é IPv4.'], ['Dados', '46 a 1.500', 'O pacote da camada de rede. Se for menor que 46 bytes, recebe enchimento.'], ['FCS', 4, 'Verificação (CRC). Se a conta não bater, o quadro é descartado.']];
const ethernet = {
  id: 'ethernet', nome: 'Ethernet e endereço MAC',
  texto: `<p><b>Ethernet</b> é a família de padrões das redes locais cabeadas, definida pelo <b>IEEE 802.3</b>. A norma de 2022 vai de 1 Mb/s a 400 Gb/s. Emendas aprovadas depois chegaram a 800 Gb/s (802.3df, de 2024) e a 1,6 Tb/s (802.3dj, aprovada em 9 de dezembro de 2026). Essas velocidades são para data centers; em casa e no escritório, o comum é 1 Gb/s.</p>
    <h3>Endereço MAC</h3>
    <p>Cada placa de rede tem um endereço físico de <b>48 bits</b> (6 bytes), escrito em <b>12 dígitos hexadecimais</b>, como ${cod('3C-52-82-1A-7F-09')}.</p>
    <ul><li>Os <b>primeiros 24 bits</b> são o <b>OUI</b>: identificam o fabricante e são distribuídos pelo IEEE.</li><li>Os <b>outros 24 bits</b> são definidos pelo fabricante para cada placa.</li><li>${cod('FF-FF-FF-FF-FF-FF')} é o endereço de <b>broadcast</b>: todos da rede local recebem.</li></ul>
    <h3>O quadro Ethernet</h3>
    ${tab(['Campo', 'Bytes', 'Para que serve'], QUADRO)}
    <p class="regra">Sem preâmbulo e SFD, o quadro tem de <b>64</b> a <b>1.518 bytes</b>: 6 + 6 + 2 + dados + 4. Com 46 de dados, dá 64; com 1.500, dá 1.518.</p>
    <h3>CSMA/CD</h3>
    <p>No meio compartilhado (hub, <b>half-duplex</b>), duas placas podem falar ao mesmo tempo e os sinais se chocam: é a <b>colisão</b>. O CSMA/CD organiza a conversa:</p>
    <ol><li><b>Escuta</b> o meio antes de falar (carrier sense).</li><li>Se está livre, <b>transmite</b>. Todos dividem o mesmo meio (multiple access).</li><li>Se percebe <b>colisão</b> (collision detection), para e envia um sinal de congestionamento (jam).</li><li><b>Espera um tempo aleatório</b> e tenta de novo.</li></ol>
    <p>Em <b>full-duplex</b>, cada porta do switch tem caminhos separados para enviar e receber. Não existe colisão, e o CSMA/CD fica desligado.</p>
    <h3>Como ler o nome dos padrões</h3>
    ${tab(['Padrão', 'Velocidade', 'Meio'], [['10BASE-T', '10 Mb/s', 'Par trançado'], ['100BASE-TX (Fast Ethernet)', '100 Mb/s', 'Par trançado, Cat 5'], ['1000BASE-T (Gigabit)', '1 Gb/s', 'Par trançado, 4 pares'], ['1000BASE-SX / LX', '1 Gb/s', 'Fibra, onda curta / longa'], ['10GBASE-T', '10 Gb/s', 'Par trançado, até 100 m']])}
    <p>O número é a velocidade em Mb/s (ou com G, em Gb/s). <b>BASE</b> é banda base. A letra final indica o meio: <b>T</b> de twisted pair (par trançado).</p>`,
  banco: [
    [1, 'Quantos bits tem um endereço MAC?', '48', [['32', 'É o tamanho de um endereço IPv4.'], ['64', 'É o tamanho do EUI-64, usado em outros contextos.'], ['128', 'É o tamanho do endereço IPv6.']], ['O MAC tem 6 bytes.', '6 × 8 = 48 bits.'], 'MAC: 48 bits. IPv4: 32. IPv6: 128.'],
    [1, 'Qual organização define o padrão Ethernet?', 'IEEE, no padrão 802.3', [['IETF, no RFC 791', 'O RFC 791 define o IPv4.'], ['W3C', 'Cuida dos padrões da web, como o HTML.'], ['ANATEL', 'É a agência reguladora brasileira de telecomunicações.']], ['A Ethernet é o padrão IEEE 802.3.', 'O Wi-Fi é o 802.11, do mesmo comitê 802.']],
    [1, 'Qual é o endereço MAC de broadcast?', 'FF-FF-FF-FF-FF-FF', [['00-00-00-00-00-00', 'Não é usado como destino de broadcast.'], ['255.255.255.255', 'Esse é o broadcast de IPv4, não um MAC.'], ['01-00-5E-00-00-01', 'Começa com o prefixo de multicast IPv4.']], ['Broadcast é "todos os bits em 1".', 'Em hexadecimal, F = 1111. Os 12 dígitos ficam F.']],
    [2, 'Em um endereço MAC, o que indicam os primeiros 24 bits?', 'O fabricante (OUI)', [['A rede em que o computador está', 'O MAC não indica a rede; quem faz isso é o IP.'], ['O número de série do computador', 'Os bits finais é que distinguem cada placa.'], ['A velocidade da placa', 'O endereço não guarda essa informação.']], ['OUI: Organizationally Unique Identifier.', 'O IEEE entrega esse prefixo ao fabricante, que completa os outros 24 bits.']],
    ce(2, 'No modo full-duplex, o CSMA/CD é necessário para resolver as colisões.', false, ['Em full-duplex há caminhos separados para enviar e receber.', 'Sem meio compartilhado não há colisão, e o CSMA/CD fica desligado.']),
    [2, 'No CSMA/CD, o que a placa faz ao detectar uma colisão?', 'Para, envia um sinal de congestionamento e espera um tempo aleatório', [['Aumenta a potência do sinal e continua', 'Isso não resolveria o choque dos sinais.'], ['Passa a transmitir em full-duplex', 'O modo não muda por causa de uma colisão.'], ['Descarta o quadro e não tenta mais', 'Ela tenta de novo, até um limite de tentativas.']], ['O sinal de jam garante que todos percebam a colisão.', 'O tempo de espera é sorteado para que as duas placas não voltem juntas.']],
    [2, 'Qual campo do quadro Ethernet serve para detectar erros?', 'FCS', [['Preâmbulo', 'Serve para sincronizar o receptor.'], ['Tipo', 'Diz qual protocolo vem nos dados.'], ['MAC de origem', 'Identifica quem enviou.']], ['FCS: Frame Check Sequence, uma conta de CRC.', 'O receptor refaz a conta; se não bater, descarta o quadro.']],
    [3, 'Qual é o tamanho mínimo de um quadro Ethernet, sem contar preâmbulo e SFD?', '64 bytes', [['46 bytes', 'Esse é o mínimo do campo de dados.'], ['1.500 bytes', 'Esse é o máximo do campo de dados.'], ['18 bytes', 'Esse é só o cabeçalho com o FCS, sem dados.']], ['Cabeçalho: 6 + 6 + 2 = 14 bytes. FCS: 4 bytes.', 'Dados: no mínimo 46.', '14 + 46 + 4 = 64 bytes.']],
    [3, 'No padrão 1000BASE-T, quantos pares do cabo são usados?', 'Os 4 pares', [['Só 1 par', 'Um par só não daria 1 Gb/s nesse padrão.'], ['2 pares, como no 100BASE-TX', 'O Fast Ethernet usa 2 pares; o Gigabit em cobre usa os 4.'], ['Nenhum: é padrão de fibra', 'O T indica par trançado.']], ['O 1000BASE-T transmite nos quatro pares, nos dois sentidos.', 'Por isso os guias pedem cabo de quatro pares, Cat 5 ou superior.']],
    [3, 'O valor 0800 no campo Tipo de um quadro Ethernet indica que os dados contêm:', 'Um pacote IPv4', [['Um pacote IPv6', 'IPv6 usa outro valor (86DD).'], ['Uma mensagem ARP', 'ARP usa outro valor (0806).'], ['Um quadro com erro', 'Erros são detectados pelo FCS.']], ['O campo Tipo diz qual protocolo está dentro do quadro.', 'O RFC 894 define 0800 (hexadecimal) para IP.']]
  ],
  geradores: [
    nv => { const d = nv === 1 ? pick([100, 500, 1000, 1500]) : nv === 2 ? rnd(46, 1500) : pick([rnd(1, 45), rnd(1, 45), rnd(46, 1500)]), dados = Math.max(d, 46), t = 18 + dados;
      return { nv, q: `Um quadro Ethernet leva ${fmt(d)} bytes de dados. Qual é o tamanho do quadro, sem contar preâmbulo e SFD?`, certa: `${fmt(t)} bytes`,
        erradas: [...(d < 46 ? [[`${fmt(d + 18)} bytes`, 'Faltou o enchimento: os dados abaixo de 46 bytes são completados até 46.']] : []), [`${fmt(t + 8)} bytes`, 'Somou o preâmbulo e o SFD, que o enunciado mandou deixar de fora.'], [`${fmt(dados + 14)} bytes`, 'Esqueceu os 4 bytes do FCS.'], [`${fmt(d)} bytes`, 'Contou só os dados, sem cabeçalho.'], [`${fmt(t + 4)} bytes`, 'Contou o FCS duas vezes.']],
        passos: ['Cabeçalho: MAC de destino (6) + MAC de origem (6) + tipo (2) = 14 bytes. FCS: 4 bytes.', ...(d < 46 ? [`Os dados (${d}) são menos que 46: o quadro recebe enchimento até 46.`] : []), `14 + ${fmt(dados)} + 4 = <mark>${fmt(t)} bytes</mark>`], mac: 'Quadro = 18 + dados, com dados de 46 a 1.500.' }; },
    nv => { const [p, vel] = nv === 1 ? pick([['10BASE-T', '10 Mb/s'], ['100BASE-TX', '100 Mb/s'], ['1000BASE-T', '1 Gb/s']]) : pick([['100BASE-TX', '100 Mb/s'], ['1000BASE-T', '1 Gb/s'], ['10GBASE-T', '10 Gb/s'], ['1000BASE-SX', '1 Gb/s'], ['1000BASE-LX', '1 Gb/s']]);
      const outras = ['10 Mb/s', '100 Mb/s', '1 Gb/s', '10 Gb/s', '100 Gb/s'].filter(x => x !== vel);
      return { nv, q: `Qual é a velocidade nominal do padrão ${p}?`, certa: vel, erradas: outras.map(x => [x, 'Leia o número do começo do nome: é a velocidade.']),
        passos: ['O número antes de BASE é a velocidade: em Mb/s, ou em Gb/s quando aparece o G.', `${p}: <mark>${vel}</mark>.`, p.endsWith('T') || p.endsWith('TX') ? 'O T no fim indica par trançado.' : 'SX e LX indicam fibra, com onda curta ou longa.'] }; }
  ],
  extra(el) {
    let k = 2;
    const des = () => {
      el.innerHTML = `<h2>Abra o quadro</h2><p class="dica">Toque em cada campo, na ordem em que ele passa pelo cabo.</p><ul class="fluxo">${QUADRO.map(([n, b], i) => `<li class="${i === k ? 'on' : ''}" style="padding:0"><button type="button" data-i="${i}" style="all:unset;display:block;padding:8px 10px;cursor:pointer">${n}<small>${b} byte${b === 1 ? '' : 's'}</small></button></li>`).join('')}</ul>
        <div class="saida" aria-live="polite"><b>${QUADRO[k][0]}</b><p>${QUADRO[k][2]}</p></div>`;
      el.querySelector('.fluxo').onclick = e => { const b = e.target.closest('button'); if (b) { k = +b.dataset.i; des(); el.querySelector(`[data-i="${k}"]`).focus({ preventScroll: true }); } };
    };
    des();
  }
};

// ================= MODELO OSI =================
const CAMADAS = [['Física', 'Bits', 'Transforma bits em sinais elétricos, luz ou rádio. Define cabos, conectores e pinos.', 'Cabo, conector RJ-45, hub, repetidor'], ['Enlace', 'Quadro', 'Entrega entre vizinhos da mesma rede, usando o endereço MAC. Detecta erros (FCS) e controla o acesso ao meio.', 'Ethernet, Wi-Fi, switch, placa de rede'], ['Rede', 'Pacote', 'Endereço lógico (IP) e roteamento: escolhe o caminho entre redes diferentes.', 'IP, ICMP, roteador'], ['Transporte', 'Segmento', 'Comunicação fim a fim entre os programas, com portas. Pode garantir entrega, ordem e controle de fluxo.', 'TCP, UDP'], ['Sessão', 'Dados', 'Abre, mantém e encerra o diálogo entre as aplicações, com pontos de sincronização.', 'Controle de diálogo'], ['Apresentação', 'Dados', 'Formato dos dados: codificação de caracteres, compressão e criptografia.', 'Conversão de formatos, criptografia'], ['Aplicação', 'Dados', 'Interface da rede com os programas do usuário.', 'HTTP, DNS, SMTP, FTP']];
const osi = {
  id: 'osi', nome: 'Modelo OSI',
  texto: `<p>O <b>modelo OSI</b> (Open Systems Interconnection) divide a comunicação em <b>7 camadas</b>. Cada camada faz uma parte do trabalho e presta serviço à camada de cima. Ele foi publicado pela ISO e pela ITU-T, na recomendação X.200. É um <b>modelo de referência</b>: serve para entender e organizar, não é um protocolo que se instala.</p>
    ${tab(['Nº', 'Camada', 'Unidade (PDU)', 'O que faz', 'Exemplos'], CAMADAS.map((c, i) => [i + 1, `<b>${c[0]}</b>`, c[1], c[2], c[3]]).reverse())}
    <p class="regra">De baixo para cima: <b>F</b>ísica, <b>E</b>nlace, <b>R</b>ede, <b>T</b>ransporte, <b>S</b>essão, <b>A</b>presentação, <b>A</b>plicação. Para lembrar: <b>"Fui Encontrar Raquel Tomando Suco Ali Atrás"</b>.</p>
    <h3>A unidade de cada camada</h3>
    <ul class="fluxo"><li>Bits<small>1 · Física</small></li><li>Quadro<small>2 · Enlace</small></li><li>Pacote<small>3 · Rede</small></li><li>Segmento<small>4 · Transporte</small></li><li>Dados<small>5, 6 e 7</small></li></ul>
    <p>No UDP, a unidade da camada 4 costuma ser chamada de <b>datagrama</b>.</p>
    <h3>Encapsulamento</h3>
    <p>Ao <b>enviar</b>, os dados descem as camadas e cada uma acrescenta seu <b>cabeçalho</b> (a camada de enlace também põe o FCS no fim). Ao <b>receber</b>, o caminho é o inverso: cada camada lê e retira o próprio cabeçalho. Isso é o <b>desencapsulamento</b>.</p>
    <h3>Duas subcamadas do enlace</h3>
    <p>Pelo IEEE 802, a camada de enlace se divide em <b>LLC</b> (controle do enlace lógico, que conversa com a camada de rede) e <b>MAC</b> (controle de acesso ao meio, que conversa com a física).</p>`,
  banco: [
    [1, 'Quantas camadas tem o modelo OSI?', '7', [['4', 'Esse é o modelo TCP/IP da RFC 1122.'], ['5', 'É o modelo híbrido usado em alguns livros.'], ['8', 'Não existe oitava camada no OSI.']], ['Física, Enlace, Rede, Transporte, Sessão, Apresentação e Aplicação: 7.']],
    [1, 'Qual camada do OSI trabalha com o endereço IP e o roteamento?', 'Rede', [['Enlace', 'Trabalha com o endereço MAC, dentro da rede local.'], ['Transporte', 'Trabalha com portas e entrega fim a fim.'], ['Física', 'Trabalha com sinais e bits.']], ['A camada 3 escolhe o caminho entre redes diferentes.', 'O endereço que ela usa é o IP.'], 'Camada 3: IP e roteador.'],
    [1, 'Qual é a camada 1 do modelo OSI?', 'Física', [['Aplicação', 'É a camada 7, a mais alta.'], ['Enlace', 'É a camada 2.'], ['Rede', 'É a camada 3.']], ['A contagem começa de baixo, pelo meio físico.', 'Camada 1: Física, dos bits e dos sinais.']],
    [2, 'Qual é a PDU da camada de enlace?', 'Quadro', [['Pacote', 'É a PDU da camada de rede.'], ['Segmento', 'É a PDU da camada de transporte.'], ['Bit', 'É a unidade da camada física.']], ['Na camada 2, o pacote recebe cabeçalho com os MACs e o FCS no fim.', 'O resultado se chama quadro (frame).'], 'Bits, quadro, pacote, segmento: de baixo para cima.'],
    [2, 'Criptografia, compressão e conversão do formato dos dados são funções de qual camada?', 'Apresentação', [['Sessão', 'Cuida do diálogo entre as aplicações.'], ['Aplicação', 'É a interface com os programas do usuário.'], ['Transporte', 'Cuida da entrega fim a fim.']], ['A camada 6 garante que os dois lados entendam o mesmo formato.', 'É ela que "traduz", comprime e cifra.']],
    [2, 'A camada que oferece comunicação fim a fim entre programas, usando portas, é a:', 'Transporte', [['Rede', 'Leva o pacote entre máquinas, mas não identifica o programa.'], ['Enlace', 'Entrega só entre vizinhos da mesma rede.'], ['Sessão', 'Controla o diálogo, não as portas.']], ['A porta diz qual programa recebe os dados.', 'TCP e UDP são os protocolos da camada 4.']],
    ce(2, 'No encapsulamento, cada camada acrescenta o próprio cabeçalho aos dados recebidos da camada de cima.', true, ['Os dados descem as camadas.', 'Transporte põe o cabeçalho com portas, rede põe o IP, enlace põe os MACs e o FCS.']),
    [3, 'Qual camada controla o diálogo entre as aplicações e insere pontos de sincronização, para retomar uma transferência longa de onde parou?', 'Sessão', [['Transporte', 'Garante a entrega dos segmentos, mas não os pontos de retomada do diálogo.'], ['Apresentação', 'Cuida do formato dos dados.'], ['Rede', 'Cuida do roteamento.']], ['A camada 5 abre, mantém e encerra as sessões.', 'Os pontos de verificação permitem continuar do último trecho confirmado.']],
    [3, 'Pelo IEEE 802, a camada de enlace se divide em quais subcamadas?', 'LLC e MAC', [['TCP e UDP', 'São protocolos da camada de transporte.'], ['IP e ICMP', 'São protocolos da camada de rede.'], ['Cliente e servidor', 'Não são subcamadas do modelo.']], ['LLC: controle do enlace lógico, voltado para a camada de rede.', 'MAC: controle de acesso ao meio, voltado para a camada física.']],
    ce(3, 'O modelo OSI é um protocolo que precisa ser instalado no computador para a rede funcionar.', false, ['O OSI é um modelo de referência: organiza as funções em camadas.', 'Os protocolos de verdade, como TCP e IP, seguem outra pilha, a TCP/IP.'])
  ],
  geradores: [
    nv => { const i = nv === 1 ? rnd(0, 3) : rnd(0, 6), sobe = Math.random() < .5, c = CAMADAS[i];
      if (sobe || nv === 1) { const er = CAMADAS.map(x => x[0]).filter(x => x !== c[0]); return { nv, q: `Qual é a camada ${i + 1} do modelo OSI?`, certa: c[0], erradas: embaralhar(er).map(x => [x, `É a camada ${CAMADAS.findIndex(y => y[0] === x) + 1}.`]), passos: ['De baixo para cima: Física, Enlace, Rede, Transporte, Sessão, Apresentação, Aplicação.', `A ${i + 1}ª é a <mark>${c[0]}</mark>.`], mac: 'Fui Encontrar Raquel Tomando Suco Ali Atrás.' }; }
      const nums = [1, 2, 3, 4, 5, 6, 7].filter(x => x !== i + 1);
      return { nv, q: `Em que número fica a camada de ${c[0]} no modelo OSI?`, certa: `Camada ${i + 1}`, erradas: embaralhar(nums).map(x => [`Camada ${x}`, `A camada ${x} é a de ${CAMADAS[x - 1][0]}.`]), passos: ['Conte de baixo para cima: Física (1), Enlace (2), Rede (3), Transporte (4), Sessão (5), Apresentação (6), Aplicação (7).', `${c[0]}: <mark>camada ${i + 1}</mark>.`], mac: 'Fui Encontrar Raquel Tomando Suco Ali Atrás.' }; }
  ],
  extra(el) { TI.ordenar(el, 'Monte a pilha do OSI, de baixo para cima', CAMADAS.map(c => c[0])); }
};

// ================= TCP/IP =================
const ENC = [['Dados', 'Aplicação', 'O navegador monta o pedido HTTP.', ['Dados']], ['Segmento', 'Transporte', 'O TCP põe um cabeçalho com as portas de origem e de destino.', ['TCP', 'Dados']], ['Pacote', 'Internet', 'O IP põe um cabeçalho com os endereços IP de origem e de destino.', ['IP', 'TCP', 'Dados']], ['Quadro', 'Enlace', 'A Ethernet põe os MACs na frente e o FCS no fim.', ['Ethernet', 'IP', 'TCP', 'Dados', 'FCS']], ['Bits', 'Meio físico', 'A placa transforma o quadro em sinais no cabo.', ['0110100111010…']]];
const tcpip = {
  id: 'tcpip', nome: 'Modelo TCP/IP',
  texto: `<p>O <b>TCP/IP</b> é a pilha de protocolos que a internet usa de verdade. A RFC 1122, do IETF, descreve <b>4 camadas</b>:</p>
    ${tab(['Camada TCP/IP', 'Equivale no OSI', 'Protocolos'], [['Aplicação', '5, 6 e 7 (sessão, apresentação, aplicação)', 'HTTP, DNS, SMTP, FTP, SNMP'], ['Transporte', '4 (transporte)', 'TCP e UDP'], ['Internet', '3 (rede)', 'IP, ICMP, IGMP'], ['Enlace (ou acesso à rede)', '1 e 2 (física e enlace)', 'Ethernet, Wi-Fi, ARP']])}
    <p class="regra">TCP/IP de cima para baixo: <b>Aplicação, Transporte, Internet, Enlace</b>. As três camadas de cima do OSI viram <b>uma só</b>.</p>
    <p>Alguns livros usam um modelo <b>híbrido de 5 camadas</b>, que separa a física do enlace: física, enlace, rede, transporte e aplicação. Leia com atenção qual modelo a questão pede.</p>
    <h3>OSI e TCP/IP: diferenças</h3>
    <ul><li>O OSI é um <b>modelo de referência</b>, criado antes dos protocolos. O TCP/IP nasceu <b>dos protocolos</b> que já funcionavam.</li><li>O OSI tem 7 camadas; o TCP/IP, 4.</li><li>O nome "Internet" para a camada 3 só existe no TCP/IP. No OSI ela se chama "Rede".</li></ul>
    <h3>Um pedido de página, camada por camada</h3>
    <ul class="fluxo">${ENC.slice(0, 4).map(([p, c]) => `<li>${p}<small>${c}</small></li>`).join('')}</ul>
    <p>Na volta, o servidor faz o caminho inverso: o quadro chega, cada camada tira o cabeçalho dela e entrega o resto para a de cima, até o pedido chegar ao programa servidor.</p>`,
  banco: [
    [1, 'Quantas camadas tem o modelo TCP/IP descrito na RFC 1122?', '4', [['7', 'Esse é o modelo OSI.'], ['5', 'É o modelo híbrido de alguns livros.'], ['3', 'Faltaria uma camada.']], ['A RFC 1122 lista: Aplicação, Transporte, Internet e Enlace.']],
    [1, 'Em qual camada do TCP/IP estão o TCP e o UDP?', 'Transporte', [['Internet', 'Nela está o IP.'], ['Aplicação', 'Nela estão HTTP, DNS e outros.'], ['Enlace', 'Nela estão Ethernet e Wi-Fi.']], ['Os dois cuidam da entrega entre os programas, usando portas.', 'Ficam na camada de transporte nos dois modelos.']],
    [1, 'O protocolo IP fica em qual camada do modelo TCP/IP?', 'Internet', [['Transporte', 'É a camada do TCP e do UDP.'], ['Enlace', 'É a camada da Ethernet.'], ['Aplicação', 'É a camada do HTTP e do DNS.']], ['No TCP/IP, a camada 3 do OSI se chama Internet.', 'Ela leva os pacotes entre redes diferentes.']],
    [2, 'A camada de aplicação do TCP/IP corresponde a quais camadas do OSI?', 'Sessão, apresentação e aplicação', [['Só a de aplicação', 'Ela absorve também sessão e apresentação.'], ['Transporte e rede', 'Essas têm camadas próprias no TCP/IP.'], ['Física e enlace', 'Correspondem à camada de enlace (acesso à rede).']], ['O TCP/IP não tem camadas de sessão e apresentação separadas.', 'Essas funções ficam a cargo da própria aplicação.']],
    ce(2, 'No modelo TCP/IP, a camada de enlace (ou acesso à rede) corresponde às camadas física e de enlace do OSI.', true, ['O TCP/IP agrupa as duas camadas de baixo do OSI.', 'Nela ficam as tecnologias de cada tipo de rede, como Ethernet e Wi-Fi.']),
    [2, 'HTTP, DNS e SMTP pertencem a qual camada do TCP/IP?', 'Aplicação', [['Transporte', 'É a camada de TCP e UDP.'], ['Internet', 'É a camada do IP.'], ['Apresentação', 'Essa camada não existe no TCP/IP.']], ['São os protocolos que os programas usam diretamente.', 'Ficam na camada de aplicação.']],
    [2, 'Na ordem do encapsulamento ao enviar uma página, qual cabeçalho é colocado logo depois do cabeçalho do TCP?', 'O do IP', [['O da Ethernet', 'Vem depois do IP.'], ['O do HTTP', 'Já estava lá antes do TCP.'], ['O FCS', 'É colocado no fim do quadro, na camada de enlace.']], ['Aplicação (HTTP) → Transporte (TCP) → Internet (IP) → Enlace (Ethernet).']],
    [3, 'Qual é uma diferença correta entre os modelos OSI e TCP/IP?', 'O OSI foi pensado como referência; o TCP/IP surgiu dos protocolos já em uso', [['O OSI tem 4 camadas e o TCP/IP tem 7', 'É o contrário.'], ['O TCP/IP tem camada de sessão própria', 'Sessão e apresentação são absorvidas pela aplicação.'], ['O OSI é o modelo usado de verdade pela internet', 'A internet usa a pilha TCP/IP.']], ['O OSI organiza as funções em 7 camadas, como referência.', 'O TCP/IP descreve a pilha que roda na internet, em 4 camadas.']],
    [3, 'Pela RFC 1122, ICMP e IGMP fazem parte de qual camada?', 'Internet', [['Transporte', 'ICMP e IGMP não são transporte, embora viajem dentro do IP.'], ['Aplicação', 'Não são usados diretamente pelos programas do usuário.'], ['Enlace', 'Não dependem de um tipo de rede física específico.']], ['A RFC 1122 coloca ICMP e IGMP junto com o IP, na camada Internet.', 'O ICMP leva mensagens de erro e de teste, como as do ping.']],
    ce(3, 'No modelo híbrido de 5 camadas, a camada física aparece separada da camada de enlace.', true, ['O modelo híbrido junta OSI e TCP/IP.', 'Fica assim: física, enlace, rede, transporte e aplicação.'])
  ],
  extra(el) {
    let k = 0;
    const des = () => {
      const [pdu, cam, txt, partes] = ENC[k];
      el.innerHTML = `<h2>Encapsulamento passo a passo</h2><p class="dica">Desça as camadas para enviar e suba para receber.</p>
        <ul class="fluxo">${ENC.map(([p, c], i) => `<li class="${i === k ? 'on' : ''}">${c}<small>${p}</small></li>`).join('')}</ul>
        <div class="saida" aria-live="polite"><b>${cam}: ${pdu}</b><p>${txt}</p><p>${partes.map(x => `<code>${x}</code>`).join(' ')}</p></div>
        <div class="acts"><button type="button" class="btn go desce"${k === ENC.length - 1 ? ' disabled' : ''}>Descer uma camada</button><button type="button" class="btn sobe"${k === 0 ? ' disabled' : ''}>Subir (desencapsular)</button></div>`;
      el.querySelector('.desce').onclick = () => { k++; des(); (el.querySelector('.desce:not([disabled])') || el.querySelector('.sobe')).focus({ preventScroll: true }); };
      el.querySelector('.sobe').onclick = () => { k--; des(); (el.querySelector('.sobe:not([disabled])') || el.querySelector('.desce')).focus({ preventScroll: true }); };
    };
    des();
  }
};

// ================= EQUIPAMENTOS =================
const equipamentos = {
  id: 'equipamentos', nome: 'Equipamentos de rede',
  texto: `${tab(['Equipamento', 'Camada OSI', 'O que faz'], [['Repetidor', '1 · Física', 'Regenera o sinal para ir mais longe.'], ['Hub', '1 · Física', 'Repete o sinal para todas as portas, sem olhar endereço. Todos dividem o meio.'], ['Modem', '1 · Física', 'Modula e demodula: converte o sinal digital no da linha da operadora (telefone ou cabo de TV) e vice-versa. Na internet por fibra, quem converte luz em sinal elétrico é a ONU ou ONT, que muita gente também chama de "modem".'], ['Placa de rede (NIC)', '1 e 2', 'Liga o computador à rede e tem o endereço MAC.'], ['Ponte (bridge)', '2 · Enlace', 'Separa segmentos olhando o MAC.'], ['Switch', '2 · Enlace', 'Entrega o quadro só na porta do destino, usando a tabela de MACs.'], ['Access point', '2 · Enlace', 'Liga os dispositivos sem fio à rede cabeada.'], ['Roteador', '3 · Rede', 'Liga redes diferentes e escolhe o caminho pelo endereço IP.'], ['Switch camada 3', '2 e 3', 'Switch que também roteia entre redes internas.'], ['Firewall', '3 e 4, ou até a 7', 'Filtra o tráfego por regras: endereços e portas, ou o conteúdo da aplicação.']])}
    <h3>Como o switch aprende</h3>
    <ol><li>Chega um quadro: o switch anota o <b>MAC de origem</b> e a porta por onde ele entrou.</li><li>Procura o <b>MAC de destino</b> na tabela.</li><li>Se acha, manda <b>só para aquela porta</b>.</li><li>Se não acha, ou se é broadcast, manda para todas as portas, menos a de entrada. Isso é a <b>inundação</b> (flooding).</li></ol>
    <p class="regra">Hub <b>repete</b> para todos. Switch <b>entrega</b> só ao destino. Roteador <b>liga redes</b> diferentes.</p>
    <p>O "roteador" de casa costuma juntar vários aparelhos em um: roteador, switch de 4 portas, access point Wi-Fi e, às vezes, o modem.</p>`,
  banco: [
    [1, 'Qual equipamento liga redes diferentes e escolhe o melhor caminho usando o endereço IP?', 'Roteador', [['Hub', 'Só repete o sinal, sem olhar endereço.'], ['Switch camada 2', 'Usa o MAC e trabalha dentro da mesma rede.'], ['Repetidor', 'Só regenera o sinal.']], ['Rotear é escolher a rota.', 'O roteador consulta a tabela de roteamento e usa o IP de destino.'], 'Roteador: camada 3, IP.'],
    [1, 'Qual equipamento repete o sinal recebido para todas as portas?', 'Hub', [['Switch', 'Entrega o quadro só na porta do destino.'], ['Roteador', 'Encaminha pacotes entre redes, pelo IP.'], ['Firewall', 'Filtra o tráfego por regras.']], ['O hub não olha endereço: copia o sinal para todos.', 'Por isso todos dividem o mesmo meio e podem colidir.']],
    [1, 'O switch tradicional atua em qual camada do modelo OSI?', 'Enlace (2)', [['Física (1)', 'É a camada do hub e do repetidor.'], ['Rede (3)', 'É a camada do roteador.'], ['Transporte (4)', 'É a camada de TCP e UDP.']], ['O switch lê o endereço MAC do quadro.', 'MAC e quadro são da camada 2.']],
    [2, 'O que o switch faz quando recebe um quadro para um MAC que ainda não está na tabela?', 'Envia para todas as portas, menos a de entrada', [['Descarta o quadro', 'Ele não sabe onde está o destino, mas tenta entregar.'], ['Devolve o quadro para quem enviou', 'Não existe esse comportamento.'], ['Envia para o roteador decidir', 'Dentro da mesma rede, o switch resolve sozinho.']], ['Destino desconhecido: o switch inunda (flooding).', 'Quando o destino responder, o switch aprende a porta dele.']],
    [2, 'Qual informação o switch usa para montar a tabela de endereços MAC?', 'O MAC de origem dos quadros que chegam', [['O MAC de destino dos quadros que chegam', 'O destino é usado para decidir a saída, não para aprender.'], ['O endereço IP de origem', 'O switch de camada 2 não olha o IP.'], ['O número da porta TCP', 'É informação da camada de transporte.']], ['Se o quadro entrou pela porta 5 vindo do MAC X, o switch anota: X está na porta 5.']],
    [2, 'Qual aparelho converte o sinal da linha da operadora em sinal digital para a rede de casa?', 'Modem', [['Switch', 'Distribui o tráfego dentro da rede local.'], ['Access point', 'Liga os dispositivos sem fio à rede.'], ['Repetidor', 'Só regenera o sinal no mesmo meio.']], ['Modem vem de modulador e demodulador.', 'Ele faz a ponte entre o sinal da linha e o sinal da rede.']],
    ce(2, 'O access point é o equipamento que permite que dispositivos sem fio entrem na rede cabeada.', true, ['O access point é a ponte entre o Wi-Fi e a rede com cabo.', 'Ele atua na camada 2.']),
    [3, 'Um firewall que examina o conteúdo de uma conexão HTTP para bloquear um site atua até qual camada?', 'Aplicação (7)', [['Física (1)', 'Na camada física não se lê conteúdo.'], ['Enlace (2)', 'Só vê os MACs.'], ['Rede (3)', 'Vê os endereços IP, mas não o conteúdo do HTTP.']], ['Filtrar por endereço e porta: camadas 3 e 4.', 'Entender o HTTP e o site acessado: camada 7.']],
    [3, 'Para que serve um switch de camada 3?', 'Fazer a comutação local e também rotear entre redes internas', [['Repetir o sinal para todas as portas', 'Isso é o hub.'], ['Converter o sinal da operadora', 'Isso é o modem.'], ['Substituir o cabo por fibra', 'O tipo de meio não define a camada do switch.']], ['O switch camada 3 junta duas funções.', 'Comuta pelo MAC (camada 2) e roteia pelo IP (camada 3), em velocidade de hardware.']],
    [3, 'Em qual camada atua o repetidor?', 'Física (1)', [['Enlace (2)', 'O repetidor não lê o MAC.'], ['Rede (3)', 'O repetidor não lê o IP.'], ['Transporte (4)', 'O repetidor não lê portas.']], ['O repetidor recebe um sinal fraco e o regenera.', 'Não interpreta nada: só bits e sinais.']]
  ],
  extra(el) { TI.classificar(el, 'Em que camada ele atua?', ['1 · Física', '2 · Enlace', '3 · Rede', 'Até a 7 · Aplicação'], [
    ['Hub', 0, 'Só repete o sinal.'], ['Switch comum', 1, 'Usa o MAC.'], ['Roteador', 2, 'Usa o IP e a tabela de roteamento.'], ['Repetidor', 0, 'Regenera o sinal.'], ['Access point', 1, 'Faz a ponte entre o Wi-Fi e a rede cabeada.'], ['Firewall que bloqueia sites pelo conteúdo do HTTP', 3, 'Precisa entender a aplicação.'], ['Ponte (bridge)', 1, 'Separa segmentos pelo MAC.'], ['Modem', 0, 'Converte o sinal da linha.']]); }
};

// ================= DOMÍNIOS =================
// segmento: { tipo:'switch'|'hub', h: hosts, hub?: hosts de um hub pendurado no switch }
function rede(nv) {
  if (nv === 1) { const tipo = pick(['switch', 'hub']), h = rnd(3, 8); return { roteador: false, seg: [{ tipo, h }] }; }
  const n = nv === 2 ? 2 : rnd(2, 3), seg = [];
  for (let i = 0; i < n; i++) { const tipo = nv === 2 ? pick(['switch', 'hub']) : pick(['switch', 'switch', 'hub']), h = rnd(2, 6); seg.push(tipo === 'switch' && nv === 3 && Math.random() < .6 ? { tipo, h, hub: rnd(2, 4) } : { tipo, h }); }
  return { roteador: true, seg };
}
function conta(r) {
  let c = 0; const p = [];
  r.seg.forEach((s, i) => {
    const nome = r.seg.length > 1 ? `Rede ${i + 1}` : 'A rede';
    if (s.tipo === 'hub') { c += 1; p.push(`${nome}: o hub forma 1 único domínio de colisão, com tudo o que está ligado nele${r.roteador ? ', inclusive a interface do roteador' : ''}.`); }
    else { const k = s.h + (s.hub ? 1 : 0) + (r.roteador ? 1 : 0); c += k; p.push(`${nome}: cada porta usada do switch é um domínio de colisão. ${s.h} computador${s.h > 1 ? 'es' : ''}${s.hub ? ' + 1 porta com o hub (o hub e seus computadores contam juntos)' : ''}${r.roteador ? ' + 1 porta para o roteador' : ''} = ${k}.`); }
  });
  const b = r.roteador ? r.seg.length : 1;
  p.push(r.roteador ? `Domínios de broadcast: o roteador não repassa broadcast, então cada interface dele é um domínio. ${b} interfaces usadas = ${b}.` : 'Domínios de broadcast: não há roteador, então a rede inteira é 1 domínio de broadcast.');
  return { c, b, p };
}
const descreve = r => `<ul>${r.roteador ? '<li>1 roteador, com uma interface para cada rede abaixo</li>' : ''}${r.seg.map((s, i) => `<li>${r.seg.length > 1 ? `Rede ${i + 1}: ` : ''}1 ${s.tipo} com ${s.h} computador${s.h > 1 ? 'es' : ''}${s.hub ? `, e em outra porta dele 1 hub com ${s.hub} computadores` : ''}</li>`).join('')}</ul>`;
const dominios = {
  id: 'dominios', nome: 'Domínios de colisão e broadcast',
  texto: `<p>Contar domínios mostra onde pode haver colisão e até onde um broadcast chega. Primeiro, as definições:</p>
    <ul><li><b>Domínio de colisão:</b> o trecho em que dois equipamentos que transmitem ao mesmo tempo causam colisão. Todos dividem o mesmo meio.</li><li><b>Domínio de broadcast:</b> o trecho alcançado por um broadcast, como uma mensagem para ${cod('FF-FF-FF-FF-FF-FF')}.</li></ul>
    ${tab(['Equipamento', 'Domínios de colisão', 'Domínios de broadcast'], [['Hub', '<b>Não divide</b>: tudo nele é 1 domínio', 'Não divide'], ['Switch', '<b>Divide</b>: cada porta é 1 domínio', 'Não divide (sem VLAN)'], ['Roteador', 'Divide: cada interface', '<b>Divide</b>: cada interface é 1 domínio']])}
    <p class="regra">Switch quebra <b>colisão</b>. Roteador quebra <b>broadcast</b> (e colisão também). Hub não quebra nada.</p>
    <h3>Como contar</h3>
    <ol><li><b>Broadcast:</b> conte as interfaces usadas do roteador. Sem roteador, é 1.</li><li><b>Colisão:</b> em cada switch, conte as portas usadas, inclusive a que vai ao roteador ou a outro equipamento. Um hub inteiro, com seus computadores, vale 1.</li></ol>
    <p>Exemplo: um roteador com duas redes. Na primeira, um switch com 4 computadores; na segunda, um hub com 3. Colisão: (4 + 1) + 1 = <b>6</b>. Broadcast: <b>2</b>.</p>
    <p>As VLANs, vistas mais adiante, permitem que um switch também separe domínios de broadcast.</p>`,
  banco: [
    [1, 'Qual equipamento divide domínios de broadcast?', 'Roteador', [['Hub', 'Não divide nem colisão nem broadcast.'], ['Switch camada 2, sem VLAN', 'Divide colisão, mas repassa broadcast.'], ['Repetidor', 'Só regenera o sinal.']], ['O roteador não repassa broadcast de uma rede para outra.', 'Cada interface dele é um domínio de broadcast.']],
    [1, 'Um hub com 8 computadores forma quantos domínios de colisão?', '1', [['8', 'Seria assim com um switch.'], ['0', 'Há colisão possível, então existe um domínio.'], ['16', 'Não há motivo para dobrar.']], ['O hub repete tudo para todos: todos dividem o mesmo meio.', 'Todo o hub é um único domínio de colisão.']],
    ce(1, 'Cada porta de um switch é um domínio de colisão separado.', true, ['O switch entrega o quadro só na porta do destino.', 'O que acontece em uma porta não colide com as outras.']),
    [2, 'Um switch sem VLAN com 12 computadores ligados forma quantos domínios de broadcast?', '1', [['12', 'Esse é o número de domínios de colisão.'], ['0', 'Toda rede tem pelo menos um domínio de broadcast.'], ['24', 'Não há motivo para dobrar.']], ['O switch repassa broadcast para todas as portas.', 'Sem roteador e sem VLAN, tudo é um único domínio de broadcast.']],
    [2, 'Qual equipamento não divide nem domínio de colisão nem de broadcast?', 'Hub', [['Switch', 'Divide domínios de colisão.'], ['Roteador', 'Divide os dois.'], ['Ponte (bridge)', 'Divide domínios de colisão.']], ['O hub só repete o sinal.', 'Não olha endereço nenhum, então não separa nada.'], 'Hub não divide nada.'],
    ce(2, 'Trocar um hub por um switch reduz as colisões, porque cada porta passa a ser um domínio de colisão.', true, ['No hub, todos dividiam o mesmo meio.', 'No switch, cada porta tem seu domínio e, em full-duplex, não há colisão.']),
    [3, 'Um roteador tem 3 interfaces, cada uma ligada a um switch diferente. Quantos domínios de broadcast existem?', '3', [['1', 'O roteador separa os broadcasts de cada interface.'], ['6', 'Não se contam os switches e as interfaces separadamente.'], ['0', 'Cada rede tem seu domínio de broadcast.']], ['Cada interface do roteador é um domínio de broadcast.', '3 interfaces usadas = 3 domínios.']],
    [3, 'Por que um broadcast enviado por um computador não chega à rede do outro lado do roteador?', 'O roteador não encaminha broadcast entre as interfaces', [['O switch descarta todos os broadcasts', 'O switch repassa broadcast para todas as portas.'], ['O broadcast só alcança 100 metros', 'O limite de 100 m é do cabo, não do broadcast.'], ['O MAC de broadcast é diferente em cada fabricante', 'É sempre FF-FF-FF-FF-FF-FF.']], ['O roteador separa as redes.', 'Por isso ele limita o alcance dos broadcasts, e cada rede fica com o seu.']]
  ],
  geradores: [
    nv => { const r = rede(nv), { c, b, p } = conta(r), modo = nv === 1 ? pick(['c', 'b']) : 'cb', fase = 'Quantos domínios de ';
      if (modo === 'c') return { nv, q: `${fase}colisão existem nesta rede?${descreve(r)}`, certa: `${c}`, erradas: [[`${b === c ? c + 1 : b}`, 'Esse seria o número de domínios de broadcast.'], [`${r.seg[0].tipo === 'hub' ? r.seg[0].h : 1}`, r.seg[0].tipo === 'hub' ? 'O hub não divide colisão: todos contam como 1.' : 'O switch divide: cada porta conta.'], [`${c + 1}`, 'Contou uma porta a mais.'], [`${r.seg[0].h * 2}`, 'Não há motivo para dobrar.']], passos: p.slice(0, -1).concat(`Total: <mark>${c}</mark>.`) };
      if (modo === 'b') return { nv, q: `${fase}broadcast existem nesta rede?${descreve(r)}`, certa: `${b}`, erradas: [[`${c === b ? b + 1 : c}`, 'Esse seria o número de domínios de colisão.'], ['0', 'Toda rede tem pelo menos um.'], [`${r.seg[0].h}`, 'Sem roteador, os computadores não separam broadcast.'], [`${b + 1}`, 'Não há roteador separando mais um domínio.']], passos: [p[p.length - 1], `Total: <mark>${b}</mark>.`] };
      const tx = (x, y) => `${x} de colisão e ${y} de broadcast`, hosts = r.seg.reduce((s, x) => s + x.h + (x.hub || 0), 0);
      return { nv, q: `Quantos domínios de colisão e de broadcast existem nesta rede?${descreve(r)}`, certa: tx(c, b), erradas: [[tx(b, c), 'Trocou colisão com broadcast.'], [tx(hosts, b), r.seg.some(x => x.tipo === 'hub' || x.hub) ? 'Contou cada computador, mas o hub junta os dele em um único domínio. Faltaram também as portas que ligam ao roteador.' : 'Contou só os computadores. Faltaram as portas dos switches que ligam ao roteador.'], [tx(c, 1), 'O roteador separa um domínio de broadcast por interface.'], [tx(c - r.seg.length, b), 'Esqueceu as portas que ligam cada rede ao roteador.'], [tx(c + 1, b + 1), 'Contou o roteador como se fosse mais uma rede.']], passos: p.concat(`Resposta: <mark>${tx(c, b)}</mark>.`), mac: 'Switch quebra colisão. Roteador quebra broadcast. Hub não quebra nada.' };
    }
  ],
  extra(el) {
    const des = () => { const r = rede(pick([2, 3])), { c, b, p } = conta(r);
      el.innerHTML = `<h2>Conte você</h2><p class="dica">Pense na resposta antes de revelar a contagem.</p>${descreve(r)}<div class="acts"><button type="button" class="btn go rev">Revelar a contagem</button><button type="button" class="btn nova">Outra rede</button></div><div class="saida" aria-live="polite" hidden><b>${c} de colisão e ${b} de broadcast</b><ol>${p.map(x => `<li>${x}</li>`).join('')}</ol></div>`;
      el.querySelector('.rev').onclick = () => { el.querySelector('.saida').hidden = false; el.querySelector('.nova').focus({ preventScroll: true }); };
      el.querySelector('.nova').onclick = () => { des(); el.querySelector('.rev').focus({ preventScroll: true }); };
    };
    des();
  }
};

// ================= MODOS DE TRANSMISSÃO =================
const transmissao = {
  id: 'transmissao', nome: 'Modos de transmissão',
  texto: `<h3>Quanto ao sentido</h3>
    ${tab(['Modo', 'Como funciona', 'Exemplo'], [['Simplex', 'Só em um sentido, sempre', 'Rádio FM, TV aberta'], ['Half-duplex', 'Nos dois sentidos, mas <b>um de cada vez</b>', 'Walkie-talkie; Ethernet com hub'], ['Full-duplex', 'Nos dois sentidos <b>ao mesmo tempo</b>', 'Ligação telefônica; porta de switch']])}
    <p class="regra">Walkie-talkie é o exemplo clássico de <b>half-duplex</b>: fala um, diz "câmbio", fala o outro.</p>
    <h3>Quanto aos destinatários</h3>
    ${tab(['Tipo', 'Para quem vai', 'Exemplo'], [['Unicast', 'Um único destino', 'Abrir uma página: seu computador e o servidor'], ['Multicast', 'Um grupo que pediu para receber', 'Transmissão de vídeo para quem entrou no grupo'], ['Broadcast', 'Todos da rede local', 'Pedido do ARP: "quem tem este IP?"'], ['Anycast', 'O mais próximo de um grupo', 'Servidores de DNS espalhados pelo mundo (comum no IPv6)']])}
    <p>O broadcast fica preso na rede local: o roteador não o repassa. O multicast só chega a quem se inscreveu no grupo, o que economiza banda.</p>
    <h3>Serial e paralela</h3>
    <p>Na <b>serial</b>, os bits vão um atrás do outro, por um caminho. Na <b>paralela</b>, vários bits vão juntos, por vários fios. As redes usam transmissão serial.</p>`,
  banco: [
    [1, 'Uma transmissão de rádio FM, em que o ouvinte só recebe, é do tipo:', 'Simplex', [['Half-duplex', 'Exigiria que o ouvinte também transmitisse, em turnos.'], ['Full-duplex', 'Exigiria os dois sentidos ao mesmo tempo.'], ['Multicast', 'É uma classificação por destinatário, não por sentido.']], ['A emissora só envia e o rádio só recebe.', 'Um único sentido: simplex.']],
    [1, 'O walkie-talkie, em que só um fala por vez, é exemplo de:', 'Half-duplex', [['Simplex', 'No simplex, só um lado transmite sempre.'], ['Full-duplex', 'Permitiria falar e ouvir ao mesmo tempo.'], ['Broadcast', 'É uma classificação por destinatário.']], ['Os dois lados transmitem, mas em turnos.', 'É o half-duplex.'], 'Walkie-talkie: half-duplex.'],
    [1, 'Uma ligação telefônica, em que os dois falam ao mesmo tempo, é:', 'Full-duplex', [['Half-duplex', 'Seria preciso esperar a vez para falar.'], ['Simplex', 'Seria um sentido só.'], ['Unicast apenas', 'Unicast fala do destinatário, não do sentido.']], ['Dois sentidos ao mesmo tempo: full-duplex.']],
    [2, 'Uma mensagem enviada a todos os dispositivos da rede local é chamada de:', 'Broadcast', [['Unicast', 'Vai para um único destino.'], ['Multicast', 'Vai só para um grupo inscrito.'], ['Anycast', 'Vai para o membro mais próximo de um grupo.']], ['Broadcast: para todos.', 'No Ethernet, o destino é FF-FF-FF-FF-FF-FF.']],
    [2, 'Qual tipo de envio chega só aos dispositivos que se inscreveram em um grupo?', 'Multicast', [['Broadcast', 'Chega a todos da rede, inscritos ou não.'], ['Unicast', 'Chega a um único destino.'], ['Simplex', 'É classificação por sentido.']], ['Multicast: um para muitos, mas só os interessados.', 'Economiza banda em transmissões de vídeo, por exemplo.']],
    ce(2, 'Uma porta de switch ligada a um computador pode trabalhar em full-duplex.', true, ['A porta tem caminhos separados para enviar e receber.', 'Sem meio compartilhado, os dois sentidos funcionam juntos.']),
    ce(2, 'Os computadores ligados a um hub trabalham em full-duplex.', false, ['O hub divide o meio entre todos.', 'Por isso, a comunicação é half-duplex, com CSMA/CD.']),
    [3, 'Qual tipo de endereçamento entrega a mensagem ao membro mais próximo de um grupo de servidores?', 'Anycast', [['Multicast', 'Entrega a todos os membros do grupo.'], ['Broadcast', 'Entrega a todos da rede local.'], ['Unicast', 'Entrega a um destino único e fixo.']], ['Vários servidores usam o mesmo endereço.', 'A rede leva a mensagem ao que estiver mais perto.']],
    [3, 'Ao abrir um site, a comunicação entre seu computador e o servidor é, em geral, do tipo:', 'Unicast', [['Broadcast', 'Não vai para todos da rede.'], ['Multicast', 'Não há grupo inscrito.'], ['Anycast', 'Pode ocorrer em alguns serviços, mas a conversa com o servidor é um para um.']], ['Uma origem e um destino.', 'É unicast, o tipo mais comum de tráfego.']]
  ],
  extra(el) { TI.classificar(el, 'Qual é o modo?', ['Simplex', 'Half-duplex', 'Full-duplex'], [
    ['Teclado com fio enviando teclas ao computador', 0, 'O teclado só envia.'], ['Rádio de taxista, em que é preciso apertar para falar', 1, 'Os dois falam, um de cada vez.'], ['Chamada de vídeo', 2, 'Os dois lados enviam e recebem juntos.'], ['TV aberta', 0, 'A emissora só envia.'], ['Computadores ligados a um hub', 1, 'Meio compartilhado: um de cada vez.'], ['Computador ligado a uma porta de switch', 2, 'Caminhos separados para enviar e receber.']]); }
};

TI.modulo({ n: 4, nome: 'Redes: fundamentos', topicos: [tiposrede, topologias, cabos, fibra, ethernet, osi, tcpip, equipamentos, dominios, transmissao] });
}
