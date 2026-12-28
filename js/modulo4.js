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
   Acrescentadas em 28/12/2026 (as do cabeamento substituem a TIA/EIA-568-B.1, edição antiga):
   - Nexans, guia de projeto LANmark-7A (07/2022), com os limites da ISO/IEC 11801-2:2017: 90 m, 10 m de cordões, 5 m por cordão e canal de 100 m: https://telecom-data.nexans.com/dam/jcr:b1b59a23-72b0-48b9-b677-bf1096842616/Design%20Guidelines%20LM7A%20GG45%20V1_2%20En.pdf
   - ISO/IEC 11801-2:2017, prévia pública (distribuidores, cabo horizontal contínuo e, no item 5.6.5, no mínimo duas tomadas por área de trabalho): https://standards.iteh.ai/catalog/standards/iso/f19672f3-863a-4153-b167-f4a0bbc7a584/iso-iec-11801-2-2017
   - Belden, guia de projeto de cabeamento de cobre (2014): estrela hierárquica, canal e enlace permanente, 250 MHz na Cat 6: https://catalog.belden.com/prodimgs/AllAssets-approved/std.lang.all/46/62/174662.pdf
   - The Fiber Optic Association (FOA), projeto de cabeamento predial: entrada, salas, backbone, horizontal e área de trabalho: https://www.foa.org/tech/ref/premises/design.html
   - CAIXA, caderno técnico do SINAPI (o que tratam as NBR 14565 e 16264): https://www.caixa.gov.br/Downloads/sinapi-cadernos-tecnicos/SINAPI-CT-REDES-DE-LOGICA-TELEFONIA-E-IMAGEM.pdf
   - Cisco, Ethernet (CSMA/CD, domínio de colisão, half e full-duplex, limites de 10BASE5, 10BASE2 e 10BASE-T): https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1904.html
   - Cisco, FDDI (anel duplo, fibra multimodo e monomodo, imunidade a interferência): https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1905.html
   - Cisco, comutação em LAN (hub, switch, tabela de MACs, inundação, VLAN e 100 m no cobre): https://www.cisco.com/c/en/us/support/docs/lan-switching/ethernet/12006-chapter22.html
   - NIST e RFC 4949, definições de intranet, extranet e VPN: https://csrc.nist.gov/glossary/term/intranet e https://csrc.nist.gov/glossary/term/extranet
   - ITU-T G.114, atraso em um sentido (150 e 400 ms; fibra a 5 µs/km; satélite a 36.000 km, 260 ms): https://www.itu.int/rec/T-REC-G.114-200305-I
   - RFC 3393, variação do atraso (jitter): https://www.rfc-editor.org/rfc/rfc3393
   - Microsoft, RTT, goodput e overhead: https://learn.microsoft.com/windows/win32/winsock/network-terminology-2
   - Cisco, guia de cabos Catalyst (quando usar cabo direto ou cruzado): https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6000-series-switches/21268-132.html
   Pontos soltos, conferidos em 28/12/2026:
   - IANA, códigos do campo Tipo (0800 IPv4, 0806 ARP, 86DD IPv6): https://www.iana.org/assignments/ieee-802-numbers
   - RFC 4291, unicast, anycast e multicast no IPv6, que não tem broadcast: https://www.rfc-editor.org/rfc/rfc4291
   - RFC 7094 e RFC 4786, anycast no IPv4 e no IPv6 e uso no DNS: https://www.rfc-editor.org/rfc/rfc7094.txt e https://www.rfc-editor.org/info/rfc4786/
   - RFC 8386, o broadcast limitado não atravessa o roteador e o dirigido, por padrão, também não: https://www.rfc-editor.org/rfc/rfc8386.txt
   - The Fiber Optic Association (FOA), conectores LC, SC e ST: https://www.thefoa.org/tech/connID.htm e https://www.thefoa.org/tech/ref/termination/names.html
   - Cisco, módulos SFP (conector LC; 1000BASE-SX até 275 m em 62,5 µm e 550 m em 50 µm; monomodo 9/10 µm): https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst3560/hardware/installation/guide/3560hig/higcables.pdf
   - Panduit, T568A e T568B definidos na ANSI/TIA-568-C.2, sem diferença de funcionamento: https://www.panduit.com/content/dam/panduit/en/products/media/2/32/732/5732/55275732.pdf */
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
    <p>Os dois padrões funcionam igual. O importante é escolher um e usar o mesmo na instalação inteira.</p>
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
    ${tab(['', 'Multimodo', 'Monomodo'], [['Núcleo', 'Mais grosso: 50 µm (ou 62,5 µm, nas instalações antigas), com casca de 125 µm', 'Muito mais fino: 9 a 10 µm'], ['A luz', 'Vários caminhos (modos) ao mesmo tempo', 'Um caminho só'], ['Comprimento de onda', '850 nm e 1.300 nm', '1.310 nm e 1.550 nm'], ['Distância', 'Curta: dentro de prédios e data centers', 'Longa: operadoras, cidades, cabos submarinos'], ['Exemplo', '1000BASE-SX: até 550 m com núcleo de 50 µm; até 275 m com 62,5 µm', 'Enlaces de dezenas de quilômetros']])}
    <p class="regra"><b>Multi</b>modo: <b>muitos</b> caminhos, <b>menor</b> distância. <b>Mono</b>modo: <b>um</b> caminho, <b>maior</b> distância.</p>
    <p>Na multimodo, os vários caminhos chegam em tempos diferentes e "espalham" o sinal (dispersão modal). Por isso ela alcança menos. A monomodo elimina esse problema.</p>
    <h3>Conectores e padrões</h3>
    <p>Conectores comuns: <b>LC</b> (pequeno, muito usado em módulos SFP), <b>SC</b> (quadrado, de encaixe) e <b>ST</b> (redondo, de baioneta: encaixa e gira). O pino que segura a fibra tem 1,25 mm no LC, metade dos 2,5 mm do SC e do ST. Na Ethernet, o <b>F</b> ou as letras <b>S</b> e <b>L</b> no nome indicam fibra: 1000BASE-<b>S</b>X usa onda curta em multimodo; 1000BASE-<b>L</b>X usa onda longa.</p>`,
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
    [3, 'Qual conector óptico é pequeno e muito usado em módulos SFP?', 'LC', [['RJ-45', 'É de par trançado, não de fibra.'], ['BNC', 'É de cabo coaxial.'], ['ST', 'É redondo, com encaixe de baioneta, e maior.']], ['O pino do LC tem 1,25 mm, metade do pino do SC e do ST.', 'Por ser pequeno, permite mais portas em pouco espaço.']],
    [3, 'Com o mesmo módulo 1000BASE-SX, qual fibra multimodo alcança a maior distância?', 'A de núcleo de 50 µm', [['A de núcleo de 62,5 µm', 'Com ela, o 1000BASE-SX vai até 275 m; com a de 50 µm, chega a 550 m.'], ['As duas alcançam a mesma distância', 'O alcance muda com o tipo de fibra.'], ['Nenhuma: o SX só funciona em monomodo', 'O SX usa onda curta, em fibra multimodo.']], ['Núcleo de 62,5 µm: até 275 m.', 'Núcleo de 50 µm: até 550 m.', 'Por isso, antes de trocar um equipamento, confira qual fibra já está instalada.']]
  ],
  extra(el) { TI.classificar(el, 'Qual meio escolher?', ['Fibra monomodo', 'Fibra multimodo', 'Par trançado', 'Sem fio'], [
    ['Ligar a sede a uma unidade a 25 km', 0, 'Longa distância: monomodo.'], ['Ligar dois racks no mesmo data center, a 150 m', 1, 'Passa dos 100 m do cobre, mas é curta: multimodo.'], ['Ligar um computador ao switch da sala', 2, 'Até 100 m, com custo baixo: par trançado.'], ['Notebooks que circulam pela sala de reunião', 3, 'Mobilidade pede rede sem fio.'], ['Cabo submarino entre continentes', 0, 'Milhares de quilômetros: monomodo.']]); }
};

// ================= ETHERNET =================
const QUADRO = [['Preâmbulo', 7, 'Bits alternados que sincronizam o receptor com o relógio de quem envia.'], ['SFD', 1, 'Delimitador de início do quadro: avisa que os dados começam agora.'], ['MAC de destino', 6, 'Para quem vai o quadro. É por este campo que o switch escolhe a porta de saída.'], ['MAC de origem', 6, 'Quem enviou. O switch aprende onde cada máquina está olhando este campo.'], ['Tipo', 2, 'Que protocolo está dentro. 0800 em hexadecimal é IPv4.'], ['Dados', '46 a 1.500', 'O pacote da camada de rede. Se for menor que 46 bytes, recebe enchimento.'], ['FCS', 4, 'Verificação (CRC). Se a conta não bater, o quadro é descartado.']];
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
    ${tab(['Tipo', 'Para quem vai', 'Exemplo'], [['Unicast', 'Um único destino', 'Abrir uma página: seu computador e o servidor'], ['Multicast', 'Um grupo que pediu para receber', 'Transmissão de vídeo para quem entrou no grupo'], ['Broadcast', 'Todos da rede local', 'Pedido do ARP: "quem tem este IP?"'], ['Anycast', 'Um só de um grupo: o mais próximo pelas rotas da rede', 'Servidores de DNS espalhados pelo mundo, com o mesmo endereço']])}
    <p>O broadcast fica preso na rede local: o roteador não o repassa. O multicast só chega a quem se inscreveu no grupo, o que economiza banda. No anycast, "mais próximo" é o de melhor rota, que nem sempre é o mais perto no mapa.</p>
    <p class="regra">O <b>IPv6 não tem broadcast</b>: quem faz esse papel é o multicast. O anycast existe no IPv4 e no IPv6.</p>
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
    [3, 'Qual tipo de endereçamento entrega a mensagem ao membro mais próximo de um grupo de servidores?', 'Anycast', [['Multicast', 'Entrega a todos os membros do grupo.'], ['Broadcast', 'Entrega a todos da rede local.'], ['Unicast', 'Entrega a um destino único e fixo.']], ['Vários servidores usam o mesmo endereço.', 'A rede leva a mensagem ao que estiver mais perto, de acordo com as rotas.']],
    [3, 'Ao abrir um site, a comunicação entre seu computador e o servidor é, em geral, do tipo:', 'Unicast', [['Broadcast', 'Não vai para todos da rede.'], ['Multicast', 'Não há grupo inscrito.'], ['Anycast', 'Pode ocorrer em alguns serviços, mas a conversa com o servidor é um para um.']], ['Uma origem e um destino.', 'É unicast, o tipo mais comum de tráfego.']],
    [3, 'O IPv6 não tem endereço de broadcast. Que tipo de envio faz esse papel?', 'Multicast', [['Unicast', 'Vai para um único destino.'], ['Anycast', 'Entrega a um só membro do grupo, o mais próximo.'], ['Simplex', 'É classificação por sentido, não por destinatário.']], ['No IPv4, o broadcast fala com todos da rede local.', 'No IPv6, usa-se um grupo de multicast, como o de todos os nós da rede local.'], 'IPv6: sem broadcast, com multicast.']
  ],
  extra(el) { TI.classificar(el, 'Qual é o modo?', ['Simplex', 'Half-duplex', 'Full-duplex'], [
    ['Teclado com fio enviando teclas ao computador', 0, 'O teclado só envia.'], ['Rádio de taxista, em que é preciso apertar para falar', 1, 'Os dois falam, um de cada vez.'], ['Chamada de vídeo', 2, 'Os dois lados enviam e recebem juntos.'], ['TV aberta', 0, 'A emissora só envia.'], ['Computadores ligados a um hub', 1, 'Meio compartilhado: um de cada vez.'], ['Computador ligado a uma porta de switch', 2, 'Caminhos separados para enviar e receber.']]); }
};

// ================= INTERNET, INTRANET E EXTRANET =================
// lugares do desenho: 0 site público, 1 portal do parceiro (extranet), 2 sistema interno (intranet)
const GENTE = [
  { n: 'Funcionário no prédio', onde: 'Está ligado à rede da empresa.', a: [1, 1, 1], s: [0, 1, 1],
    r: 'Está dentro da rede da empresa e tem usuário: chega ao sistema interno, ao portal e, pela internet, aos sites públicos.',
    q: 'O sistema interno continua abrindo, porque ele está na mesma rede. Só os sites de fora param. A intranet não depende da internet para funcionar dentro do prédio.' },
  { n: 'Funcionário em casa, sem VPN', onde: 'Usa a internet de casa.', a: [1, 1, 0], s: [1, 0, 0],
    r: 'Para a empresa, ele é alguém que chega pela internet. Entra no site público e, com login, no portal. O sistema interno não abre: falta a VPN.',
    q: 'A internet da casa dele funciona, então o site público abre. O que fica na empresa some: não há mais caminho até lá.' },
  { n: 'Funcionário em casa, com VPN', onde: 'A VPN abre um túnel cifrado até a empresa.', a: [1, 1, 1], s: [1, 0, 0],
    r: 'A VPN cria um túnel protegido pela internet. O computador passa a acessar a intranet como se estivesse no prédio.',
    q: 'O túnel da VPN passa pela internet. Sem a internet da empresa, o túnel cai e ele perde o sistema interno.' },
  { n: 'Fornecedor, com login', onde: 'Trabalha em outra empresa.', a: [1, 1, 0], s: [1, 0, 0],
    r: 'O login dele vale só para o portal, onde vê os pedidos que lhe interessam. Esse pedaço aberto a parceiros é a extranet. O sistema interno continua fechado.',
    q: 'Ele acessa o portal pela internet. Sem a internet da empresa, o portal fica fora do ar para ele.' },
  { n: 'Pessoa sem cadastro', onde: 'Navega de qualquer lugar.', a: [1, 0, 0], s: [1, 0, 0],
    r: 'Vê só o que é público. O portal pede um login que ela não tem, e o sistema interno nem fica exposto na internet.',
    q: 'O site público fica hospedado em um provedor, fora da empresa. Por isso continua no ar.' }
];
const intranet = {
  id: 'intranet', nome: 'Internet, intranet e extranet',
  texto: `<p>Pense em uma loja. A <b>vitrine</b> qualquer pessoa vê da rua. O <b>balcão dos fornecedores</b> só atende quem tem cadastro. O <b>escritório</b> é só dos funcionários. Nas redes, essas três áreas têm nome: internet, extranet e intranet.</p>
    ${tab(['Rede', 'Quem entra', 'Exemplo'], [['<b>Internet</b>', 'Qualquer pessoa', 'O site da loja, um buscador, um portal de notícias'], ['<b>Extranet</b>', 'Parceiros autorizados: fornecedores, clientes, representantes', 'Portal em que o fornecedor consulta os pedidos'], ['<b>Intranet</b>', 'Só o pessoal da organização', 'Sistema de férias, avisos internos, manuais']])}
    <p class="regra"><b>Inter</b> = entre redes, aberta a todos. <b>Intra</b> = dentro, só para os de casa. <b>Extra</b> = para fora, mas só para convidados.</p>
    <h3>1. O que a intranet tem de igual à internet</h3>
    <p>A tecnologia. A intranet usa os <b>mesmos protocolos</b> (TCP/IP, HTTP, HTTPS) e o mesmo navegador. O funcionário digita um endereço e abre uma página, como em qualquer site.</p>
    <h3>2. O que ela tem de diferente</h3>
    <p>O <b>acesso</b>. A intranet é privada: serve ao uso interno da organização e fica fechada para quem é de fora.</p>
    <h3>3. Onde entra a extranet</h3>
    <p>Às vezes, alguém de fora precisa de uma parte das informações. Em vez de abrir a intranet inteira, a empresa abre <b>só um pedaço</b>, com controle de acesso, para parceiros de negócio. Esse pedaço é a extranet. Ela continua <b>restrita</b>: extranet não é rede pública.</p>
    <h3>4. Como entrar estando longe</h3>
    <p>Quem está em casa pode chegar à intranet por uma <b>VPN</b> (rede privada virtual). Ela cria um <b>túnel</b> protegido por cima da internet. A VPN também serve para ligar as intranets de duas unidades da mesma empresa.</p>
    <h3>Duas confusões comuns</h3>
    <ul><li><b>Intranet não é o mesmo que LAN.</b> LAN fala do <b>tamanho</b> da rede. Intranet fala de <b>quem pode usar</b>. Uma intranet pode juntar várias LANs, em cidades diferentes.</li><li><b>A intranet não precisa da internet.</b> Se a internet cair, quem está no prédio continua usando os sistemas que ficam ali.</li></ul>
    <h3>Em resumo</h3>
    <p>A tecnologia é a mesma nas três. O que muda é a porta: aberta a todos (internet), aberta a convidados (extranet) ou só para os de casa (intranet).</p>`,
  banco: [
    [1, 'Uma rede privada, de uso interno, que utiliza as mesmas tecnologias da internet, é chamada de:', 'Intranet', [['Extranet', 'A extranet é a parte aberta a parceiros de fora.'], ['Internet', 'A internet é pública.'], ['Bluetooth', 'É uma tecnologia sem fio de curto alcance.']], ['"Intra" quer dizer dentro.', 'Rede de uso interno, com TCP/IP e navegador: intranet.']],
    [1, 'O portal em que os fornecedores de uma empresa entram com login para consultar pedidos é um exemplo de:', 'Extranet', [['Intranet', 'A intranet atende só o pessoal da própria empresa.'], ['Rede pública', 'Há login: só entra quem foi autorizado.'], ['PAN', 'PAN é a rede pessoal, de poucos metros.']], ['Quem acessa é de fora da empresa, mas é um parceiro autorizado.', 'É uma parte da rede aberta para convidados: extranet.']],
    ce(1, 'A intranet pode ser acessada com um navegador comum, como o usado na internet.', true, ['A intranet usa os mesmos protocolos da web, como o HTTP.', 'Por isso, o mesmo navegador serve para as duas.']),
    ce(2, 'A intranet não usa os protocolos TCP/IP, porque é uma rede privada.', false, ['Ser privada muda quem pode entrar, não a tecnologia.', 'A intranet usa TCP/IP, como a internet.'], 'Mesma tecnologia, acesso diferente.'),
    ce(2, 'A diferença entre intranet e extranet é que a extranet é aberta ao público em geral.', false, ['A extranet também é restrita.', 'Ela é aberta só a pessoas de fora que foram autorizadas, como fornecedores e clientes.', 'Aberta ao público em geral é a internet.']),
    [2, 'A internet da empresa caiu. Um funcionário que está no prédio tenta abrir um sistema da intranet, instalado em um servidor do próprio prédio. O que acontece?', 'O sistema abre normalmente', [['O sistema não abre, pois a intranet depende da internet', 'A intranet funciona dentro da rede da empresa, mesmo sem internet.'], ['O sistema só abre com uma VPN', 'A VPN serve para quem está fora.'], ['O sistema abre só para fornecedores', 'Os fornecedores chegam pela internet, que está fora do ar.']], ['O computador e o servidor estão na mesma rede.', 'O caminho entre eles não passa pela internet.', 'Só os sites de fora deixam de abrir.']],
    [2, 'Um funcionário precisa usar a intranet da empresa estando em casa. Qual recurso cria um túnel protegido pela internet até a rede da empresa?', 'VPN', [['Hub', 'É um equipamento que repete o sinal na rede local.'], ['Extranet', 'É a parte da rede aberta a parceiros, não um túnel.'], ['Topologia em estrela', 'É o desenho das ligações da rede.']], ['VPN: rede privada virtual.', 'Os dados viajam pela internet, mas dentro de um túnel protegido.']],
    [3, 'Uma empresa tem lojas em três estados, e todos os funcionários usam o mesmo sistema interno, fechado para quem é de fora. Qual afirmação é correta?', 'É uma intranet, mesmo com as lojas em cidades diferentes', [['É uma extranet, porque as lojas ficam em outras cidades', 'Extranet não depende da distância: é o acesso de parceiros de fora.'], ['Não pode ser intranet, porque intranet é o mesmo que LAN', 'Intranet fala de quem pode usar, não do tamanho da rede.'], ['É uma rede pública, porque usa TCP/IP', 'Usar TCP/IP não torna a rede pública.']], ['Quem usa? Só os funcionários.', 'Então é intranet. A distância entre as lojas não muda isso.'], 'Intranet responde "quem entra". LAN e WAN respondem "que tamanho tem".'],
    [3, 'A empresa quer que os clientes acompanhem os próprios pedidos, sem ver a folha de pagamento nem os documentos internos. O que ela deve fazer?', 'Criar uma extranet só com a parte dos pedidos', [['Dar aos clientes o acesso completo à intranet', 'Eles veriam informações internas.'], ['Publicar todos os pedidos em um site aberto', 'Qualquer pessoa veria os dados dos clientes.'], ['Trocar o TCP/IP por outro protocolo', 'O protocolo não define quem tem acesso.']], ['Clientes são pessoas de fora, mas conhecidas.', 'Abre-se só o pedaço de que eles precisam, com login.', 'Isso é uma extranet.']]
  ],
  extra(el) {
    let g = 0, caiu = false;
    const LUG = [['Site público', 'internet', 16], ['Portal do parceiro', 'extranet', 72], ['Sistema interno', 'intranet', 126]];
    el.innerHTML = `<h2>Quem consegue entrar?</h2><p class="dica">Escolha uma pessoa e veja o que ela acessa. Depois, derrube a internet da empresa.</p>
      <div class="chips">${GENTE.map((p, i) => `<button type="button" data-k="${i}">${p.n}</button>`).join('')}</div>
      <div class="fig"></div><div class="acts"><button type="button" class="btn cai">Derrubar a internet da empresa</button><button type="button" class="btn ok">Consertar</button></div><div class="saida" aria-live="polite"></div>`;
    const des = () => {
      const p = GENTE[g], ac = caiu ? p.s : p.a;
      el.querySelectorAll('.chips button').forEach((b, i) => b.setAttribute('aria-pressed', i === g));
      el.querySelector('.fig').innerHTML = `<svg viewBox="0 0 320 196" role="img" aria-label="${p.n}: ${LUG.map((l, i) => l[0] + (ac[i] ? ' abre' : ' não abre')).join(', ')}" style="width:100%;max-width:460px;display:block;margin:14px auto;color:var(--ink)">
        <rect x="${g ? 150 : 4}" y="66" width="${g ? 164 : 310}" height="124" rx="10" fill="var(--bg)" stroke="${caiu ? 'var(--bad)' : 'var(--line)'}" stroke-width="2"${caiu ? ' stroke-dasharray="6 5"' : ''}/>
        ${LUG.map(([t, r, y], i) => `<path d="M58 98 L160 ${y + 22}" stroke="${ac[i] ? 'var(--ok)' : 'var(--bad)'}" stroke-width="3" fill="none"${ac[i] ? '' : ' stroke-dasharray="5 6"'}/>
          <rect x="160" y="${y}" width="146" height="44" rx="7" fill="${ac[i] ? 'var(--okbg)' : 'var(--badbg)'}" stroke="${ac[i] ? 'var(--ok)' : 'var(--bad)'}" stroke-width="2"/>
          <text x="169" y="${y + 19}" font-size="13" font-weight="800" fill="currentColor">${t}</text><text x="169" y="${y + 35}" font-size="12" fill="currentColor">${r}</text>
          <text x="294" y="${y + 29}" font-size="19" font-weight="800" text-anchor="middle" fill="${ac[i] ? 'var(--ok)' : 'var(--bad)'}">${ac[i] ? '✓' : '✗'}</text>`).join('')}
        <text x="${g ? 158 : 14}" y="186" font-size="11" fill="currentColor">Empresa</text>
        <circle cx="34" cy="82" r="11" fill="var(--acc)"/><path d="M14 122 a20 20 0 0 1 40 0 z" fill="var(--acc)"/></svg>`;
      el.querySelector('.saida').innerHTML = `<b>${p.n}</b><p>${p.onde}${caiu ? ' <b>A internet da empresa caiu.</b>' : ''}</p><p>${caiu ? p.q : p.r}</p>`;
    };
    el.querySelector('.chips').onclick = e => { const b = e.target.closest('button'); if (b) { g = +b.dataset.k; des(); } };
    el.querySelector('.cai').onclick = () => { caiu = true; des(); };
    el.querySelector('.ok').onclick = () => { caiu = false; des(); };
    des();
  }
};

// ================= CABEAMENTO ESTRUTURADO =================
// estados de cada computador: 2 tudo funciona, 1 funciona em parte, 0 sem rede. Ordem: andar 3, andar 2, térreo.
const PREDIO = {
  nada: { t: 'Tudo funcionando', m: 'Toque em um botão para simular uma falha. Repare em quais computadores são atingidos: é essa a pista que o técnico usa.' },
  horizontal: { t: 'Cabo horizontal rompido', m: 'Só um computador saiu. O cabo horizontal vai da sala de telecomunicações até uma única tomada.', p: 'Um ponto só: teste o cabo da mesa, depois a tomada, o cabo da parede e a porta no patch panel e no switch.' },
  andar: { t: 'Switch do 3º andar desligado', m: 'O 3º andar inteiro ficou sem rede. Todos os cabos daquele andar terminam na mesma sala. Os outros andares nem percebem.', p: 'Um andar inteiro, sem nem falar entre si: olhe a sala de telecomunicações daquele andar (energia e switch).' },
  backbone: { t: 'Backbone do 2º andar rompido', m: 'No 2º andar, os computadores ainda conversam entre si, porque o switch do andar está ligado. Mas o andar ficou isolado: sem servidores e sem internet.', p: 'Um andar que conversa por dentro, mas não sai dele: olhe o cabo do backbone e as portas nas duas pontas.' },
  er: { t: 'Sala de equipamentos sem energia', m: 'O térreo, ligado direto nessa sala, ficou sem rede. O 2º e o 3º andar só conversam cada um por dentro. Servidores e internet sumiram para todos.', p: 'O prédio todo afetado: comece pela sala de equipamentos. Por isso ela costuma ter nobreak.' },
  operadora: { t: 'Cabo da operadora rompido', m: 'A rede interna continua inteira: impressoras, arquivos e sistemas do prédio funcionam. Só a internet caiu.', p: 'Tudo interno funciona, só falta a internet: o problema está na entrada do edifício ou na operadora.' }
};
const estados = (f, alvo) => [0, 1, 2].map(a => [0, 1, 2].map(k =>
  f === 'horizontal' ? (a * 3 + k === alvo ? 0 : 2) : f === 'andar' ? (a === 0 ? 0 : 2) : f === 'backbone' ? (a === 1 ? 1 : 2) : f === 'er' ? (a === 2 ? 0 : 1) : f === 'operadora' ? 1 : 2));
function desenhaPredio(f, alvo) {
  const est = estados(f, alvo), Y = [8, 90, 172], ruim = c => c ? 'stroke="var(--bad)" stroke-dasharray="6 5"' : 'stroke="currentColor"';
  const PX = [176, 226, 276], COR3 = ['var(--bad)', 'var(--dif)', 'var(--ok)'], FUN = ['var(--badbg)', 'var(--difbg)', 'var(--okbg)'];
  const salas = [['TR', '3º'], ['TR', '2º'], ['ER', 'térreo']];
  return `<svg viewBox="0 0 320 262" role="img" aria-label="Prédio de três andares. ${PREDIO[f].t}." style="width:100%;max-width:520px;display:block;margin:14px auto;color:var(--ink)">
    ${Y.map(y => `<rect x="62" y="${y}" width="254" height="78" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/>`).join('')}
    <path d="M36 228 H78" stroke-width="3" fill="none" ${ruim(f === 'operadora')}/>
    <path d="M84 196 V44 H94" stroke-width="5" fill="none" ${ruim(false)}/><path d="M112 196 V152" stroke-width="5" fill="none" ${ruim(f === 'backbone')}/>
    ${[0, 1, 2].map(a => PX.map((x, k) => { const y = Y[a], n = a * 3 + k, yc = y + 16 + k * 6; return `<path d="M${a === 2 ? 134 : 130} ${y + 30 + k * 7} H${146 + k * 6} V${yc} H${x + 17} V${y + 44}" stroke-width="2" fill="none" ${ruim(f === 'horizontal' && n === alvo)}/>`; }).join('')).join('')}
    ${salas.map(([s, t], a) => { const off = (a === 2 && f === 'er') || (a === 0 && f === 'andar'), y = Y[a] + 24, x = a === 2 ? 76 : 94, w = a === 2 ? 58 : 36; return `<rect x="${x}" y="${y}" width="${w}" height="${a === 2 ? 44 : 38}" rx="5" fill="${off ? 'var(--bad)' : 'var(--acc)'}"/><text x="${x + w / 2}" y="${y + (a === 2 ? 28 : 25)}" font-size="15" font-weight="800" text-anchor="middle" fill="var(--sobre)">${s}</text>`; }).join('')}
    <rect x="3" y="210" width="50" height="36" rx="5" fill="var(--sup)" stroke="${f === 'operadora' ? 'var(--bad)' : 'currentColor'}" stroke-width="2"/><text x="28" y="233" font-size="13" font-weight="800" text-anchor="middle" fill="currentColor">Rua</text>
    ${['3º', '2º', 'Térreo'].map((t, a) => `<text x="312" y="${Y[a] + 13}" font-size="11" text-anchor="end" fill="currentColor">${t}</text>`).join('')}
    ${[0, 1, 2].map(a => PX.map((x, k) => { const e = est[a][k], y = Y[a] + 44; return `<rect x="${x}" y="${y}" width="34" height="22" rx="4" fill="${FUN[e]}" stroke="${COR3[e]}" stroke-width="2"/><text x="${x + 17}" y="${y + 16}" font-size="15" font-weight="800" text-anchor="middle" fill="${COR3[e]}">${['✗', '!', '✓'][e]}</text><path d="M${x + 8} ${y + 27} H${x + 26}" stroke="${COR3[e]}" stroke-width="3"/>`; }).join('')).join('')}</svg>`;
}
const nM = n => fmt(n) + ' m';
// h: cabo fixo; r: cordão do rack; m: cordão da mesa. Limites da ISO/IEC 11801-2: 90 m, cordões de até 5 m e 10 m somados
function lance(h, r, m) {
  const c = r + m, t = h + c, p = [];
  if (h > 90) p.push(`O cabo horizontal tem ${nM(h)}: passou dos 90 m.`);
  if (c > 10) p.push(`Os cordões somam ${nM(r)} + ${nM(m)} = ${nM(c)}: passaram dos 10 m.`);
  if (r > 5) p.push(`O cordão do armário tem ${nM(r)}: o limite é 5 m.`);
  if (m > 5) p.push(`O cordão da mesa tem ${nM(m)}: o limite é 5 m.`);
  return { t, c, p };
}
const estruturado = {
  id: 'estruturado', nome: 'Cabeamento estruturado',
  texto: `<p>Imagine um prédio em que cada sala passou o próprio cabo, do jeito que deu. Alguém muda de mesa e é preciso furar a parede de novo. Um ponto para de funcionar e ninguém sabe qual dos cabos é o dele.</p>
    <p>O <b>cabeamento estruturado</b> resolve isso: é uma instalação <b>planejada e padronizada</b>, igual para qualquer uso. A mesma tomada pode servir a um computador, um telefone IP, uma câmera ou um ponto de Wi-Fi. Mudou a mesa? Troca-se um cordão no armário, sem mexer na parede.</p>
    <h3>O caminho do cabo, da rua até a mesa</h3>
    <p>São seis partes. Siga na ordem:</p>
    <ol><li><b>Entrada do edifício</b> (EF, <i>Entrance Facility</i>): onde chegam os cabos da operadora e de outros prédios.</li><li><b>Sala de equipamentos</b> (ER, <i>Equipment Room</i>): o centro da rede do prédio, com os equipamentos principais, como roteador, switch principal e servidores.</li><li><b>Backbone</b>, ou cabeamento vertical: a "espinha dorsal". Liga a sala de equipamentos às salas de cada andar.</li><li><b>Sala de telecomunicações</b> (TR, <i>Telecommunications Room</i>): fica no andar. Recebe o backbone de um lado e distribui os cabos do andar do outro. Pode ser só um armário.</li><li><b>Cabeamento horizontal:</b> os cabos fixos que vão da sala do andar até as tomadas.</li><li><b>Área de trabalho</b> (WA, <i>Work Area</i>): da tomada até o equipamento da pessoa.</li></ol>
    <p class="regra"><b>Backbone</b> liga <b>salas</b> entre si. <b>Horizontal</b> liga a sala do andar às <b>tomadas</b>. Os nomes vêm da função: um backbone pode até correr deitado, entre dois prédios.</p>
    <h3>A regra dos 90 + 10</h3>
    <p>O par trançado vai até 100 metros. No cabeamento estruturado, esses 100 são divididos assim:</p>
    ${tab(['Trecho', 'Limite'], [['Cabo horizontal, fixo na parede', '<b>90 m</b>'], ['Cordões das duas pontas, somados (armário + mesa)', '<b>10 m</b>, com até 5 m em cada ponta'], ['Total, do switch ao computador: o <b>canal</b>', '<b>100 m</b>']])}
    <p>A parte fixa, sem os cordões, chama-se <b>enlace permanente</b>. E cada tomada tem o <b>próprio cabo</b> até a sala do andar: a topologia é em <b>estrela</b>. O cabo horizontal é contínuo: não se emenda para "puxar mais um ponto". A exceção é o <b>ponto de consolidação</b>, uma conexão prevista no projeto, no máximo uma por cabo.</p>
    <h3>As peças</h3>
    <ul><li><b>Patch panel:</b> painel em que terminam os cabos que vêm da parede. É <b>passivo</b>: não tem energia e não decide nada, só organiza.</li><li><b>Patch cord:</b> o cordão curto e flexível. Liga o patch panel ao switch e a tomada ao computador.</li><li><b>Tomada de telecomunicações:</b> o ponto na parede ou no piso. A norma internacional pede <b>no mínimo duas</b> por área de trabalho.</li><li><b>Rack:</b> o armário em que tudo isso é parafusado.</li></ul>
    <p>Não confunda: o <b>switch</b> é ativo e encaminha os quadros. O <b>patch panel</b> só liga um cabo a outro.</p>
    <h3>As normas</h3>
    ${tab(['Norma', 'De onde é'], [['ABNT NBR 14565', 'Brasil, edifícios comerciais'], ['ABNT NBR 16264', 'Brasil, residências'], ['ANSI/TIA-568', 'Estados Unidos; define o T568A e o T568B'], ['ISO/IEC 11801', 'Internacional; a parte 2 trata dos escritórios']])}
    <p>As normas mudam com o tempo: em um projeto de verdade, consulte a edição em vigor.</p>
    <p>A norma internacional chama de <b>distribuidor</b> cada ponto em que os cabos se encontram: de <b>campus</b> (CD), de <b>edifício</b> (BD) e de <b>piso</b> (FD). Do distribuidor de piso, o cabo segue até a <b>tomada</b> (TO).</p>
    <h3>Em resumo</h3>
    <p>Rua → entrada → sala de equipamentos → backbone → sala do andar → horizontal → mesa. No horizontal, 90 m fixos mais 10 m de cordões. Cada tomada com o seu cabo, em estrela.</p>`,
  banco: [
    [1, 'Qual é a principal ideia do cabeamento estruturado?', 'Uma instalação padronizada, que serve a vários usos e facilita mudanças', [['Um cabo diferente para cada tipo de equipamento', 'É o contrário: a mesma estrutura atende dados, voz e imagem.'], ['Uma rede sem nenhum cabo', 'Isso é a rede sem fio.'], ['Um único cabo compartilhado por todos', 'Isso é a topologia em barramento.']], ['Os cabos seguem um padrão, com pontos já previstos.', 'Mudou o uso ou a mesa? Troca-se um cordão, sem refazer a instalação.']],
    [1, 'Qual parte do cabeamento liga a sala de telecomunicações do andar às tomadas das mesas?', 'Cabeamento horizontal', [['Backbone', 'O backbone liga as salas entre si.'], ['Entrada do edifício', 'É onde chegam os cabos da operadora.'], ['Patch panel', 'É o painel em que os cabos terminam, não um trecho de cabo.']], ['Da sala do andar até a tomada: horizontal.', 'Da tomada até o computador já é a área de trabalho.']],
    [1, 'Qual parte do cabeamento liga a sala de equipamentos às salas de cada andar?', 'Backbone', [['Cabeamento horizontal', 'Ele vai da sala do andar até as tomadas.'], ['Patch cord', 'É um cordão curto, usado nas pontas.'], ['Área de trabalho', 'É o trecho da tomada até o equipamento da pessoa.']], ['Backbone quer dizer espinha dorsal.', 'Ele é também chamado de cabeamento vertical.'], 'Backbone: sala com sala. Horizontal: sala com tomada.'],
    [2, 'Qual é o comprimento máximo do cabo horizontal, sem contar os cordões?', '90 metros', [['100 metros', 'Esse é o limite do canal, já com os cordões.'], ['10 metros', 'Esse é o limite dos cordões somados.'], ['185 metros', 'Esse era o limite do coaxial fino, o 10BASE2.']], ['Total do canal: 100 m.', 'Reservam-se 10 m para os cordões das duas pontas.', '100 − 10 = 90 m para o cabo fixo.'], '90 fixos + 10 de cordões = 100.'],
    ce(2, 'O patch panel é um equipamento ativo, que lê o endereço MAC e encaminha os quadros.', false, ['Quem lê o MAC e encaminha os quadros é o switch.', 'O patch panel é passivo: não usa energia e só liga um cabo a outro.']),
    [2, 'Qual é a topologia do cabeamento horizontal?', 'Estrela', [['Barramento', 'As tomadas não dividem um mesmo cabo.'], ['Anel', 'Os cabos não fecham um círculo.'], ['Malha', 'As tomadas não são ligadas umas às outras.']], ['Cada tomada tem o próprio cabo até a sala do andar.', 'Os cabos partem todos do mesmo ponto: estrela.']],
    [2, 'Um funcionário mudou de sala, e a nova mesa já tem tomada de rede. O que normalmente basta fazer na sala de telecomunicações?', 'Ligar um patch cord entre a porta da nova tomada e o switch', [['Passar um novo cabo pela parede', 'O cabo da nova tomada já está instalado.'], ['Trocar o backbone do andar', 'O backbone atende o andar todo e não muda.'], ['Trocar o patch panel por um hub', 'Um não substitui o outro.']], ['A nova tomada já tem um cabo que termina no patch panel.', 'Falta só ligar aquela porta ao switch, com um cordão.']],
    [2, 'Qual norma brasileira trata do cabeamento estruturado para edifícios comerciais?', 'ABNT NBR 14565', [['ANSI/TIA-568', 'É a norma dos Estados Unidos.'], ['ISO/IEC 11801', 'É a norma internacional.'], ['IEEE 802.11', 'É o padrão das redes Wi-Fi.']], ['Norma brasileira: ABNT NBR.', 'A 14565 é a dos edifícios comerciais; a 16264, a das residências.']],
    [3, 'Todos os computadores do 2º andar conversam entre si, mas nenhum alcança os servidores nem a internet. Os outros andares estão normais. Onde está o defeito mais provável?', 'No backbone que liga o 2º andar à sala de equipamentos', [['No cabo horizontal de um dos computadores', 'Isso derrubaria um computador só.'], ['Na linha da operadora', 'Isso deixaria todos os andares sem internet, mas com os servidores.'], ['No switch do 2º andar, que está sem energia', 'Sem o switch, eles nem conversariam entre si.']], ['Eles conversam entre si: o switch do andar funciona.', 'O andar inteiro não sai: o problema está na ligação do andar com o resto.', 'Essa ligação é o backbone.']],
    [3, 'O que é o enlace permanente?', 'A parte fixa: do patch panel até a tomada, sem os cordões das pontas', [['Todo o caminho do switch ao computador, com os cordões', 'Esse é o canal.'], ['A ligação da operadora com o edifício', 'Essa chega pela entrada do edifício.'], ['A ligação sem fio entre dois prédios', 'O nome se refere ao cabeamento.']], ['Permanente é o que fica instalado e não se mexe.', 'Com os cordões das duas pontas, passa a se chamar canal.']],
    [3, 'Na norma internacional ISO/IEC 11801, o que é o distribuidor de piso (FD)?', 'O ponto do andar de onde saem os cabos para as tomadas', [['O ponto que liga os vários prédios de um campus', 'Esse é o distribuidor de campus (CD).'], ['O ponto central de um edifício', 'Esse é o distribuidor de edifício (BD).'], ['A tomada em que o usuário liga o computador', 'Essa é a tomada de telecomunicações (TO).']], ['CD: campus. BD: edifício. FD: piso (andar).', 'Do FD sai o cabeamento horizontal até as tomadas (TO).']]
  ],
  geradores: [
    nv => {
      const caso = nv === 1 ? pick(['ok', 'h']) : pick(['ok', 'h', 'c']); let h, r, m;
      if (caso === 'ok') { h = nv === 3 ? rnd(86, 90) : rnd(40, 85); r = rnd(1, 5); m = rnd(2, 5); }
      else if (caso === 'h') { h = rnd(91, 95); r = rnd(1, 2); m = rnd(1, 3); }
      else { h = rnd(50, 80); m = rnd(3, 5); r = rnd(11 - m, 14 - m); }
      const { t, c } = lance(h, r, m), op = {
        ok: ['Sim, está dentro dos limites', caso === 'h' ? `O cabo fixo tem ${nM(h)}, e o limite dele é 90 m.` : `Os cordões somam ${nM(c)}, e o limite deles é 10 m.`],
        h: ['Não: o cabo horizontal passa de 90 m', `O cabo fixo tem ${nM(h)}: está dentro dos 90 m.`],
        c: ['Não: os cordões somados passam de 10 m', `Os cordões somam ${nM(c)}: estão dentro dos 10 m.`] };
      return { nv, q: `Um ponto de rede tem ${nM(h)} de cabo horizontal, um cordão de ${nM(r)} no armário e outro de ${nM(m)} na mesa. Ele respeita os limites do cabeamento estruturado?`, certa: op[caso][0],
        erradas: Object.keys(op).filter(k => k !== caso).map(k => op[k]).concat([['Não: o total precisa ficar abaixo de 50 m', 'O limite do canal é de 100 m, não de 50 m.']]),
        passos: [`Cabo fixo: ${nM(h)}. Limite: 90 m. ${h <= 90 ? 'Está certo.' : '<mark>Passou.</mark>'}`, `Cordões: ${r} + ${m} = ${nM(c)}. Limite: 10 m. ${c <= 10 ? 'Está certo.' : '<mark>Passou.</mark>'}`, caso === 'ok' ? `Total do canal: ${h} + ${c} = ${nM(t)}, dentro dos 100 m.` : `O total é ${nM(t)}${t <= 100 ? ', menor que 100 m, mas' : '. Além disso,'} cada parte tem o seu limite.`], mac: '90 fixos + 10 de cordões = 100.' };
    }
  ],
  extra(el) {
    el.innerHTML = `<h2>Simule uma falha no prédio</h2><p class="dica">ER é a sala de equipamentos; TR, a sala de telecomunicações do andar. Quebre uma parte e veja quem para.</p>
      <div class="fig"></div><p class="dica" style="text-align:center"><b>✓</b> tudo funciona · <b>!</b> funciona em parte · <b>✗</b> sem rede</p>
      <div class="chips">${[['horizontal', 'Romper um cabo horizontal'], ['andar', 'Desligar o switch do 3º andar'], ['backbone', 'Romper o backbone do 2º andar'], ['er', 'Desligar a sala de equipamentos'], ['operadora', 'Romper o cabo da operadora']].map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div>
      <div class="acts"><button type="button" class="btn ok">Consertar</button></div><div class="saida" aria-live="polite"></div>
      <h2 style="font-size:22px;margin:26px 0 8px">Este ponto passa?</h2><p class="dica">Mude os comprimentos e confira a regra dos 90 + 10.</p>
      <div class="form">${[['h', 'Cabo horizontal', 20, 110, 85], ['r', 'Cordão do armário', 1, 15, 3], ['m', 'Cordão da mesa', 1, 15, 4]].map(([k, t, a, b, v]) => `<label>${t}: <span class="v${k}"></span><input type="range" class="i${k}" min="${a}" max="${b}" value="${v}" style="padding:0;border:0;background:none;accent-color:var(--acc)"></label>`).join('')}</div>
      <div class="saida res" aria-live="polite"></div>`;
    let f = 'nada', alvo = 0;
    const des = () => {
      el.querySelector('.fig').innerHTML = desenhaPredio(f, alvo);
      el.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === f));
      const P = PREDIO[f]; el.querySelector('.saida').innerHTML = `<b>${P.t}</b><p>${P.m}</p>${P.p ? `<p><b>Pista para o técnico:</b> ${P.p}</p>` : ''}`;
    };
    el.querySelector('.chips').onclick = e => { const b = e.target.closest('button'); if (b) { f = b.dataset.k; alvo = rnd(0, 8); des(); } };
    el.querySelector('.ok').onclick = () => { f = 'nada'; des(); };
    const mede = () => {
      const [h, r, m] = ['h', 'r', 'm'].map(k => { const v = +el.querySelector('.i' + k).value; el.querySelector('.v' + k).textContent = nM(v); return v; }), x = lance(h, r, m);
      el.querySelector('.res').innerHTML = `<b>${x.p.length ? 'Não passa' : 'Passa'}</b><p>${h} (fixo) + ${r} (armário) + ${m} (mesa) = <b>${nM(x.t)}</b> de canal.</p>${x.p.length ? x.p.map(p => `<p>✗ ${p}</p>`).join('') + (h > 90 ? '<p>Saída: aproximar a sala de telecomunicações, criar outra no andar ou usar fibra.</p>' : '') : '<p>✓ Cabo fixo até 90 m e cordões até 10 m, com até 5 m cada.</p>'}`;
    };
    el.querySelector('.form').addEventListener('input', mede);
    des(); mede();
  }
};

// ================= BANDA E LATÊNCIA =================
// pings de exemplo, em ms (ida e volta); null = pacote perdido. Notas: 2 bom, 1 regular, 0 ruim
const CENA = {
  normal: { t: 'Fibra, sem problemas', banda: 300, ping: [12, 13, 12, 14, 12, 13, 12, 13, 14, 12],
    m: 'Tempos baixos, parecidos entre si e nenhum pacote perdido. É o que se espera de uma boa conexão.',
    u: [[2, 'A banda é larga.'], [2, 'A resposta chega rápido.'], [2, 'Som e imagem chegam no ritmo certo.'], [2, 'O comando responde na hora.']] },
  fila: { t: 'Rede congestionada', banda: 300, ping: [38, 95, 60, 182, 74, 141, 55, 210, 88, 122],
    m: 'Alguém está enviando muita coisa ao mesmo tempo. Os pacotes esperam na fila do roteador. O plano continua o mesmo, mas a latência sobe e passa a variar: isso é o <b>jitter</b>.',
    u: [[1, 'Divide a banda com os outros usos.'], [1, 'Demora mais para começar a abrir.'], [0, 'O som picota, porque os pacotes chegam fora do ritmo.'], [0, 'O personagem "pula" na tela.']] },
  perda: { t: 'Wi-Fi com interferência', banda: 40, ping: [14, 62, null, 18, 95, null, 15, 41, 22, null],
    m: 'Parte dos pacotes se perde no ar. O que se perde precisa ser enviado de novo ou simplesmente faz falta. Antes de culpar a operadora, teste com cabo.',
    u: [[1, 'Chega inteiro, mas mais devagar: o TCP reenvia o que se perdeu.'], [1, 'Algumas partes demoram.'], [0, 'A imagem congela: não dá tempo de reenviar.'], [0, 'Alguns comandos somem.']] },
  satelite: { t: 'Satélite geoestacionário', banda: 100, ping: [604, 598, 610, 601, 606, 599, 603, 611, 600, 605],
    m: 'O satélite fica a cerca de 36 mil km de altura. Só a viagem pelo espaço leva uns 260 ms para ir e outros 260 ms para voltar. A banda é boa, mas a latência é alta, e <b>aumentar a banda não resolve</b>.',
    u: [[2, 'Depois que começa, segue bem: aqui vale a banda.'], [1, 'Cada pedido espera mais de meio segundo.'], [1, 'Funciona, mas um fala por cima do outro.'], [0, 'O comando chega tarde demais.']] }
};
const USOS = ['Baixar um filme', 'Abrir uma página', 'Chamada de vídeo', 'Jogo on-line'], NOTA = [['Ruim', 'var(--bad)', '✗'], ['Regular', 'var(--dif)', '!'], ['Bom', 'var(--ok)', '✓']];
const tempoTxt = s => { if (s < 1) return `${fmt(s)} segundo`; if (s < 60) return `${fmt(s, 1)} segundo${s >= 2 ? 's' : ''}`; const t = Math.round(s), h = Math.floor(t / 3600), m = Math.floor(t % 3600 / 60), g = t % 60; return [h && `${h} h`, m && `${m} min`, g && `${g} s`].filter(Boolean).join(' '); };
const desempenho = {
  id: 'desempenho', nome: 'Banda e latência',
  texto: `<p>Você contratou uma internet "de 500 mega" e, mesmo assim, a chamada de vídeo trava. Como pode? É que "velocidade" mistura duas coisas diferentes. Pense em uma <b>estrada</b>:</p>
    <ul><li>O <b>número de faixas</b> diz quantos carros passam ao mesmo tempo. Na rede, é a <b>largura de banda</b>.</li><li>O <b>tempo de viagem</b> diz quanto cada carro demora para chegar. Na rede, é a <b>latência</b>.</li></ul>
    <p>Abrir mais faixas deixa passar mais carros, mas não encurta a viagem.</p>
    <p class="regra"><b>Banda</b> é <b>quanto</b> cabe por segundo. <b>Latência</b> é <b>quanto tempo</b> demora para chegar.</p>
    <h3>1. Largura de banda</h3>
    <p>É a capacidade máxima da ligação, medida em <b>bits por segundo</b>: Mb/s (milhões) ou Gb/s (bilhões). O "500 mega" do plano são 500 Mb/s.</p>
    <p><i>Em cabos e no rádio, "banda" também pode ser uma faixa de frequências, medida em hertz: o cabo Cat 6, por exemplo, é de 250 MHz. A ideia é parecida: faixa maior, mais dados por segundo.</i></p>
    <h3>2. Bits e bytes: divida por 8</h3>
    <p>O plano é vendido em <b>bits</b> (b minúsculo). O tamanho dos arquivos aparece em <b>bytes</b> (B maiúsculo). Um byte tem 8 bits. Então:</p>
    <p>500 Mb/s ÷ 8 = <b>62,5 MB/s</b>. Um arquivo de 625 MB leva, no melhor caso, 625 ÷ 62,5 = <b>10 segundos</b>.</p>
    <h3>3. Vazão: o que passa de verdade</h3>
    <p>A <b>vazão</b> (<i>throughput</i>) é quanto a rede entrega na prática. Ela fica abaixo da banda, porque o caminho é dividido com outras pessoas, há erros e parte dos dados são cabeçalhos. A banda é o limite da estrada; a vazão é o trânsito do dia.</p>
    <h3>4. Latência</h3>
    <p>É o tempo que o dado leva da origem ao destino, em <b>milissegundos</b> (ms). O <b>ping</b> mede a <b>ida e a volta</b> (RTT). De onde vem a demora:</p>
    <ul><li><b>Distância:</b> na fibra, a luz leva cerca de 5 ms para cada 1.000 km, só na ida.</li><li><b>Filas:</b> o pacote espera a vez nos roteadores cheios.</li><li><b>Equipamentos:</b> cada um no caminho gasta um tempinho para tratar o pacote.</li><li><b>Envio:</b> o tempo de colocar todos os bits na linha. É só aqui que a banda ajuda.</li></ul>
    <h3>5. Jitter e perda</h3>
    <ul><li><b>Jitter:</b> a <b>variação</b> da latência. Se um pacote leva 20 ms e o seguinte leva 200 ms, a voz picota, mesmo com a média boa.</li><li><b>Perda de pacotes:</b> os que não chegaram. Em um download, são reenviados. Em uma conversa ao vivo, não dá tempo.</li></ul>
    <h3>Quem precisa de quê</h3>
    ${tab(['Uso', 'O que pesa mais'], [['Baixar arquivos grandes', 'Banda'], ['Chamadas de voz e vídeo', 'Latência baixa, pouco jitter e pouca perda'], ['Jogos on-line', 'Latência baixa e estável; gastam pouca banda']])}
    <p>Para conversas, a ITU recomenda até <b>150 ms</b> em cada sentido para que quase ninguém note o atraso. E recomenda não planejar redes com mais de 400 ms.</p>
    <h3>Em resumo</h3>
    <p>Banda é capacidade, vazão é o que passa de fato, latência é a demora, jitter é a demora que varia. Para saber em quantos segundos um arquivo chega: multiplique os megabytes por 8 e divida pelos Mb/s.</p>`,
  banco: [
    [1, 'O que é a largura de banda de uma conexão?', 'A quantidade máxima de dados que ela transmite por segundo', [['O tempo que um pacote leva para chegar', 'Essa é a latência.'], ['A distância máxima do cabo', 'É uma medida em metros, sem relação com o nome.'], ['A quantidade de computadores ligados', 'Mais computadores dividem a banda, mas não a definem.']], ['Banda é capacidade.', 'Mede-se em bits por segundo: Mb/s, Gb/s.']],
    [1, 'O tempo que um dado leva para ir da origem ao destino é chamado de:', 'Latência', [['Largura de banda', 'É a capacidade por segundo.'], ['Vazão', 'É a quantidade entregue por segundo.'], ['Topologia', 'É o desenho das ligações da rede.']], ['Latência é demora, medida em milissegundos.']],
    ce(1, 'Contratar um plano com mais megabits sempre diminui a latência.', false, ['Mais banda deixa passar mais dados ao mesmo tempo.', 'A distância e os equipamentos do caminho continuam os mesmos.', 'É como abrir mais faixas: a viagem não fica mais curta.']),
    [2, 'O que o comando ping mostra, em milissegundos?', 'O tempo de ida e volta até o destino', [['O tempo só de ida', 'O ping conta também a volta da resposta.'], ['A largura de banda do plano', 'O ping não mede a capacidade.'], ['O tamanho do arquivo baixado', 'O ping não baixa arquivos.']], ['O ping envia uma mensagem e espera a resposta.', 'O tempo total é o RTT: ida mais volta.']],
    [2, 'O que é jitter?', 'A variação da latência entre os pacotes', [['A quantidade de pacotes perdidos', 'Essa é a perda de pacotes.'], ['A velocidade máxima do cabo', 'Essa é a largura de banda.'], ['A média dos tempos de resposta', 'A média é a latência; o jitter é o quanto ela muda.']], ['Um pacote leva 20 ms, o outro 90 ms, o outro 30 ms.', 'Essa irregularidade é o jitter. Ela atrapalha voz e vídeo.']],
    [2, 'Uma conexão de 100 Mb/s entregou, em um teste, 82 Mb/s. Como se chama esse valor medido na prática?', 'Vazão', [['Largura de banda', 'A largura de banda é a capacidade: 100 Mb/s.'], ['Latência', 'Latência é tempo, medido em ms.'], ['Jitter', 'Jitter é a variação da latência.']], ['100 Mb/s é o limite.', '82 Mb/s é o que passou de verdade: a vazão, ou throughput.']],
    [2, 'Qual uso sofre menos com uma latência alta e estável?', 'Baixar um arquivo grande', [['Jogar on-line', 'O comando chegaria atrasado.'], ['Falar em uma chamada de voz', 'Um falaria por cima do outro.'], ['Controlar um computador à distância', 'Cada movimento do mouse demoraria a aparecer.']], ['No download, o atraso pesa no começo.', 'Depois, os dados chegam em sequência, e o que conta é a banda.']],
    [3, 'Uma família tem 500 Mb/s. Quando alguém envia muitos vídeos para a nuvem, a chamada de vídeo do outro começa a picotar. O que mais provavelmente aconteceu?', 'Os pacotes passaram a esperar na fila, o que aumentou a latência e o jitter', [['O cabo ficou mais comprido', 'O comprimento do cabo não muda com o uso.'], ['O plano foi reduzido pela operadora', 'O problema aparece só durante o envio.'], ['A distância até o servidor aumentou', 'O servidor continua no mesmo lugar.']], ['O envio ocupa a ligação.', 'Os pacotes da chamada esperam a vez, uns mais, outros menos.', 'Latência maior e irregular: a chamada picota.']],
    [3, 'Por que a internet por satélite geoestacionário tem latência alta, mesmo com boa largura de banda?', 'O sinal percorre cerca de 36 mil km até o satélite e volta à Terra', [['O satélite transmite poucos bits por segundo', 'A banda pode ser boa; o problema é o tempo.'], ['O sinal de rádio é bem mais lento que o da fibra', 'No espaço, o rádio viaja até mais rápido que a luz na fibra.'], ['A antena só funciona em half-duplex', 'O sentido da transmissão não explica a demora.']], ['Subir e descer: cerca de 260 ms em cada sentido.', 'Ida e volta passam de meio segundo, só de viagem.', 'Nenhum aumento de banda encurta essa distância.']]
  ],
  geradores: [
    nv => {
      const B = nv === 1 ? pick([80, 100, 200]) : nv === 2 ? pick([40, 160, 200, 400]) : pick([50, 100, 300, 500]), s = nv === 1 ? rnd(2, 10) : nv === 2 ? rnd(5, 40) : rnd(4, 60) * 2, MB = B * s / 8;
      return { nv, q: `No melhor caso, em quantos segundos um arquivo de ${fmt(MB)} MB (megabytes) é baixado em uma conexão de ${B} Mb/s (megabits por segundo)?`, certa: `${s} segundo${s > 1 ? 's' : ''}`,
        erradas: [[`${fmt(s / 8)} segundo${s / 8 >= 2 ? 's' : ''}`, 'Dividiu megabytes por megabits, sem converter.'], [`${fmt(s * 8)} segundos`, 'Multiplicou por 8 uma vez a mais.'], [`${s * 2} segundos`, 'É o dobro do tempo necessário.'], [`${s + 8} segundos`, 'O 8 multiplica, não soma.']],
        passos: ['O arquivo está em bytes e a conexão, em bits. 1 byte = 8 bits.', `${fmt(MB)} MB × 8 = ${fmt(MB * 8)} Mb.`, `${fmt(MB * 8)} ÷ ${B} = <mark>${s} segundo${s > 1 ? 's' : ''}</mark>.`, 'Na prática demora um pouco mais, porque a vazão fica abaixo da banda.'], mac: 'Megabytes × 8 ÷ Mb/s = segundos.' };
    },
    nv => {
      const B = nv === 1 ? pick([80, 160, 400, 800]) : nv === 2 ? pick([100, 200, 300, 600]) : pick([50, 150, 250, 350, 500]);
      return { nv, q: `Uma conexão de ${B} Mb/s corresponde, no máximo, a quantos megabytes por segundo?`, certa: `${fmt(B / 8)} MB/s`, erradas: [[`${B * 8} MB/s`, 'Multiplicou por 8. De bits para bytes, divide-se.'], [`${B} MB/s`, 'Bits e bytes não são iguais: 1 byte tem 8 bits.'], [`${fmt(B / 10)} MB/s`, 'Dividiu por 10. O byte tem 8 bits.'], [`${fmt(B / 4)} MB/s`, 'Dividiu por 4. O byte tem 8 bits.']],
        passos: ['b minúsculo é bit; B maiúsculo é byte.', `1 byte = 8 bits: ${B} ÷ 8 = <mark>${fmt(B / 8)} MB/s</mark>.`], mac: 'De bits para bytes: divida por 8.' };
    },
    nv => {
      const km = nv === 1 ? pick([1000, 2000, 4000]) : nv === 2 ? pick([400, 600, 3000, 5000]) : rnd(3, 19) * 400, ida = km * 5 / 1000, volta = nv > 1, r = volta ? ida * 2 : ida;
      return { nv, q: `Na fibra, a luz leva cerca de 5 ms para percorrer 1.000 km. Só pela distância, qual é o tempo ${volta ? 'de <b>ida e volta</b>' : '<b>só de ida</b>'} entre duas cidades separadas por ${fmt(km)} km de fibra?`, certa: `${fmt(r)} ms`,
        erradas: [[`${fmt(volta ? ida : ida * 2)} ms`, volta ? 'Esse é o tempo só de ida.' : 'Esse é o tempo de ida e volta.'], [`${fmt(r * 10)} ms`, 'Errou a casa decimal na conta dos milhares de quilômetros.'], [`${fmt(r * 4)} ms`, 'Multiplicou mais vezes do que o necessário.'], [`${fmt(r + 5)} ms`, 'Somou 1.000 km a mais.']],
        passos: [`${fmt(km)} km ÷ 1.000 = ${fmt(km / 1000)}.`, `${fmt(km / 1000)} × 5 ms = ${volta ? `${fmt(ida)} ms, só de ida` : `<mark>${fmt(ida)} ms</mark>`}.`].concat(volta ? [`Ida e volta: ${fmt(ida)} × 2 = <mark>${fmt(r)} ms</mark>.`] : []).concat('O ping real é maior: somam-se as filas e os equipamentos.') };
    }
  ],
  extra(el) {
    let k = 'normal';
    const ARQ = [['Foto (5 MB)', 5], ['Música (8 MB)', 8], ['Vídeo curto (100 MB)', 100], ['Programa (750 MB)', 750], ['Filme (4,5 GB)', 4500], ['Jogo (60 GB)', 60000]], PL = [10, 50, 100, 300, 500, 1000];
    el.innerHTML = `<h2>Estrague a conexão</h2><p class="dica">Cada barra é um ping: quanto mais alta, mais demorou. Os números são exemplos.</p>
      <div class="chips">${[['normal', 'Tudo bem'], ['fila', 'Congestionar a rede'], ['perda', 'Interferência no Wi-Fi'], ['satelite', 'Trocar por satélite']].map(([v, t]) => `<button type="button" data-k="${v}">${t}</button>`).join('')}</div>
      <div class="fig"></div><div class="saida" aria-live="polite"></div>
      <h2 style="font-size:22px;margin:26px 0 8px">Quanto tempo demora?</h2><p class="dica">Escolha o arquivo e a conexão para ver a conta.</p>
      <div class="form"><label>Arquivo<select class="arq">${ARQ.map(([t], i) => `<option value="${i}"${i === 4 ? ' selected' : ''}>${t}</option>`).join('')}</select></label><label>Conexão<select class="pla">${PL.map(b => `<option value="${b}"${b === 300 ? ' selected' : ''}>${b === 1000 ? '1 Gb/s' : b + ' Mb/s'}</option>`).join('')}</select></label></div>
      <div class="saida res" aria-live="polite"></div>`;
    const des = () => {
      const C = CENA[k], ok = C.ping.filter(x => x !== null), max = Math.max.apply(null, ok), min = Math.min.apply(null, ok), med = Math.round(ok.reduce((a, b) => a + b, 0) / ok.length), per = (C.ping.length - ok.length) * 10, topo = max > 300 ? 700 : 250;
      el.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
      el.querySelector('.fig').innerHTML = `<svg viewBox="0 0 320 170" role="img" aria-label="Dez pings. Média de ${med} ms, perda de ${per}%." style="width:100%;max-width:480px;display:block;margin:14px auto;color:var(--ink)">
        <path d="M4 146 H316" stroke="currentColor" stroke-width="2"/>${C.ping.map((v, i) => { const x = 8 + i * 31; if (v === null) return `<text x="${x + 12}" y="138" font-size="22" font-weight="800" text-anchor="middle" fill="var(--bad)">✗</text><text x="${x + 12}" y="162" font-size="12" text-anchor="middle" fill="currentColor">—</text>`;
          const h = Math.max(4, v / topo * 120), c = v > 150 ? 'var(--bad)' : v > 50 ? 'var(--dif)' : 'var(--ok)'; return `<rect x="${x}" y="${146 - h}" width="24" height="${h}" rx="3" fill="${c}"/><text x="${x + 12}" y="162" font-size="12" text-anchor="middle" fill="currentColor">${v}</text>`; }).join('')}<text x="4" y="12" font-size="12" fill="currentColor">ms</text></svg>`;
      el.querySelector('.saida').innerHTML = `<b>${C.t}</b><p>Banda: <b>${C.banda} Mb/s</b> · Latência média: <b>${med} ms</b> · Do menor ao maior: <b>${min} a ${max} ms</b> · Perda: <b>${per}%</b></p><p>${C.m}</p>
        <div class="rola"><table><tbody>${USOS.map((u, i) => { const [n, ex] = C.u[i]; return `<tr><td><b>${u}</b><br>${ex}</td><td><b style="color:${NOTA[n][1]};white-space:nowrap">${NOTA[n][2]} ${NOTA[n][0]}</b></td></tr>`; }).join('')}</tbody></table></div>`;
    };
    el.querySelector('.chips').onclick = e => { const b = e.target.closest('button'); if (b) { k = b.dataset.k; des(); } };
    const calc = () => {
      const [n, MB] = ARQ[+el.querySelector('.arq').value], B = +el.querySelector('.pla').value, s = MB * 8 / B;
      el.querySelector('.res').innerHTML = `<b>${tempoTxt(s)}</b><ol><li>Arquivo em bits: ${fmt(MB)} MB × 8 = ${fmt(MB * 8)} Mb.</li><li>Divida pela conexão: ${fmt(MB * 8)} ÷ ${fmt(B)} = ${fmt(s)} s.</li></ol><p>É o melhor caso. Na prática demora mais, porque a vazão fica abaixo da banda.</p>`;
    };
    el.querySelector('.form').addEventListener('change', calc);
    des(); calc();
  }
};

// ================= FONTES (nomes no rodapé; endereços no README) =================
const FONTES = {
  tiposrede: ['IEEE 802, grupos de trabalho (802.3, 802.11 e 802.15)', 'Cisco Networking Academy, Conceitos Básicos de Redes'],
  intranet: ['NIST, definições de intranet e extranet'],
  topologias: ['Cisco, Token Ring', 'Cisco, FDDI', 'Cisco Networking Academy, Conceitos Básicos de Redes'],
  cabos: ['Cisco, guias de cabos e pinagem', 'Cisco, cores dos padrões T568A e T568B', 'Cisco, limites de Cat 5e, 6 e 6A', 'IEEE 802.3an, 10GBASE-T', 'Panduit, T568A e T568B na ANSI/TIA-568'],
  fibra: ['ITU-T G.651.1, fibra multimodo', 'ITU-T G Suplemento 42, guia das fibras', 'Cisco, FDDI (fibra multimodo e monomodo)', 'Cisco, distâncias dos módulos SFP', 'The Fiber Optic Association, conectores ópticos'],
  estruturado: ['ISO/IEC 11801-2:2017, prévia pública', 'Nexans, guia de projeto de cabeamento (2022)', 'Belden, guia de projeto de cabeamento de cobre', 'The Fiber Optic Association, projeto de cabeamento predial', 'Panduit, T568A e T568B na ANSI/TIA-568', 'CAIXA, caderno técnico do SINAPI'],
  ethernet: ['IEEE 802.3, Ethernet', 'IEEE 802.3dj-2026, 1,6 Tb/s', 'IEEE, registro de fabricantes (OUI)', 'RFC 894, IP sobre Ethernet', 'IANA, códigos do campo Tipo', 'Cisco, Ethernet'],
  osi: ['ITU-T X.200, modelo de referência OSI', 'IEEE 802, subcamadas do enlace'],
  tcpip: ['RFC 1122, camadas da arquitetura da internet'],
  equipamentos: ['Cisco, comutação em LAN', 'Anatel, Ato 7869/2022 (ONU e ONT)'],
  dominios: ['Cisco, Ethernet (domínio de colisão)', 'Cisco, comutação em LAN', 'RFC 8386, alcance do broadcast'],
  transmissao: ['Cisco, Ethernet (half e full-duplex)', 'RFC 4291, unicast, multicast e anycast no IPv6', 'RFC 7094, anycast', 'RFC 8386, alcance do broadcast'],
  desempenho: ['ITU-T G.114, atraso', 'RFC 3393, variação do atraso', 'Microsoft, termos de desempenho de rede', 'Belden, guia de projeto de cabeamento de cobre']
};
const comFontes = t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; return t; };
TI.modulo({ n: 4, nome: 'Redes: fundamentos', topicos: [tiposrede, intranet, topologias, cabos, fibra, estruturado, ethernet, osi, tcpip, equipamentos, dominios, transmissao, desempenho].map(comFontes) });
}
