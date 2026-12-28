/* Módulo 5 — Protocolos, IPv4 e sub-redes
   Cada questão do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para memorizar]
   Acrescente questões novas sempre NO FIM do banco: a posição é o código usado para guardar os erros.

   Fontes conferidas em 24/12/2026 (todas oficiais e gratuitas):
   - RFC 791 (IPv4: 32 bits, classes originais, TTL): https://www.rfc-editor.org/rfc/rfc791.html
   - RFC 1918 (endereços privados): https://www.rfc-editor.org/rfc/rfc1918.html
   - RFC 950 (sub-redes e máscara): https://www.rfc-editor.org/rfc/rfc950.html
   - RFC 4632 (CIDR e notação /n): https://www.rfc-editor.org/rfc/rfc4632.html
   - RFC 1122 (loopback, "este host", broadcast): https://www.rfc-editor.org/rfc/rfc1122.html
   - RFC 6890 (blocos IPv4 de uso especial): https://www.rfc-editor.org/rfc/rfc6890.html
   - RFC 1112 (classe D multicast e classe E reservada): https://www.rfc-editor.org/rfc/rfc1112.html
   - RFC 3927 (link-local 169.254/16, o "APIPA"): https://www.rfc-editor.org/rfc/rfc3927.html
   - RFC 9293 (TCP, handshake, socket, FIN): https://www.rfc-editor.org/rfc/rfc9293.html
   - RFC 768 (UDP): https://www.rfc-editor.org/rfc/rfc768.html
   - RFC 2131 (DHCP e suas mensagens): https://www.rfc-editor.org/rfc/rfc2131.html
   - RFC 9114 (HTTP/3 sobre QUIC) e RFC 9308 (porta padrão UDP 443): https://www.rfc-editor.org/rfc/rfc9114.html e https://www.rfc-editor.org/rfc/rfc9308.txt
   - RFC 6598 (100.64.0.0/10, CGNAT): https://www.rfc-editor.org/rfc/rfc6598.txt
   - Microsoft (tracert) e Cisco (traceroute): https://learn.microsoft.com/windows-server/administration/windows-commands/tracert e https://www.cisco.com/c/en/us/support/docs/ip/ip-routed-protocols/22826-traceroute.html
   - RFC 1035 (DNS, tipos de registro, portas): https://www.rfc-editor.org/rfc/rfc1035.html
   - RFC 9110 (HTTP: métodos e classes de status): https://www.rfc-editor.org/rfc/rfc9110.html
   - MDN em português, métodos e códigos HTTP: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Methods
     e https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status
   - RFC 5321 (SMTP), RFC 1939 (POP3), RFC 9051 (IMAP4rev2): https://www.rfc-editor.org/rfc/rfc5321.html,
     https://www.rfc-editor.org/rfc/rfc1939.html, https://www.rfc-editor.org/rfc/rfc9051.html
   - RFC 826 (ARP): https://www.rfc-editor.org/rfc/rfc826.html
   - RFC 792 (ICMP): https://www.rfc-editor.org/rfc/rfc792.html
   - RFC 3022 (NAT e NAPT): https://www.rfc-editor.org/rfc/rfc3022.html
   - Registro de portas da IANA: https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml
   Acrescentadas em 26/12/2026:
   - RFC 9499 (DNS: modos recursivo e iterativo, indicação, NXDOMAIN): https://www.rfc-editor.org/rfc/rfc9499.html
   - Servidores raiz (13 identidades, muitas instâncias): https://root-servers.org/faq/
   - RFC 7766 (DNS sobre TCP): https://www.rfc-editor.org/rfc/rfc7766.html
   - RFC 9110, seção 3.7 (proxy, gateway ou proxy reverso, túnel, interceptação) e código 407: https://www.rfc-editor.org/rfc/rfc9110.html
   - RFC 1878 (tabela de sub-redes de tamanho variável): https://www.rfc-editor.org/rfc/rfc1878.html
   - RFC 8900 (MTU, fragmentação e seus problemas; mínimo do IPv6): https://www.rfc-editor.org/rfc/rfc8900.html
   - RFC 1191 (descoberta do MTU do caminho): https://www.rfc-editor.org/rfc/rfc1191.html
   - RFC 3410 (SNMP: gerente, agente, MIB e versões): https://www.rfc-editor.org/rfc/rfc3410.html
   - RFC 7860 (SHA-2 no SNMPv3): https://www.rfc-editor.org/rfc/rfc7860.html
   - RFC 2863 (IF-MIB: o que é só leitura e o que aceita alteração): https://www.rfc-editor.org/rfc/rfc2863.txt
   - Microsoft, ipconfig, nslookup e netstat: https://learn.microsoft.com/windows-server/administration/windows-commands/ipconfig , .../nslookup e .../netstat
   Acrescentadas em 28/12/2026:
   - CISA, SNMPv3 e comunidades de fábrica: https://us-cert.cisa.gov/ncas/alerts/TA17-156A e https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-239a
   - Microsoft, ping: https://learn.microsoft.com/windows-server/administration/windows-commands/ping
   Pontos soltos conferidos em 28/12/2026, no texto original das RFCs:
   - RFC 3021, prefixo /31 em ligações ponto a ponto: https://www.rfc-editor.org/rfc/rfc3021.txt
   - RFC 6335, faixas de portas: https://www.rfc-editor.org/rfc/rfc6335.txt
   - RFC 959, FTP (porta de dados vizinha à de controle): https://www.rfc-editor.org/rfc/rfc959.txt
   - RFC 8314, e-mail com TLS (465 e 587): https://www.rfc-editor.org/rfc/rfc8314.txt
   - RFC 5936, transferência de zona do DNS por TCP: https://www.rfc-editor.org/rfc/rfc5936.txt
   - RFC 5737, endereços de documentação: https://www.rfc-editor.org/rfc/rfc5737.txt
   - RFC 2663, NAT estático e dinâmico: https://www.rfc-editor.org/rfc/rfc2663.txt
   - RFC 8200, IPv6 (só a origem fragmenta; mínimo de 1.280 bytes): https://www.rfc-editor.org/rfc/rfc8200.txt
   - RFC 2923, conexão que trava quando o ICMP é bloqueado: https://www.rfc-editor.org/rfc/rfc2923.txt
   - RFC 894, IP sobre Ethernet (1.500 bytes): https://www.rfc-editor.org/rfc/rfc894.txt
   - RFC 2308, cache de respostas negativas do DNS: https://www.rfc-editor.org/rfc/rfc2308.txt
   - RFC 3416, mensagens do SNMP: https://www.rfc-editor.org/rfc/rfc3416.txt
   - RFC 3417, portas 161 e 162: https://www.rfc-editor.org/rfc/rfc3417.txt
   - RFC 3418, sysUpTime (1.3.6.1.2.1.1.3): https://www.rfc-editor.org/rfc/rfc3418.txt
   - RFC 2790, hrSystemUptime: https://www.rfc-editor.org/rfc/rfc2790.txt
   - RFC 3826, AES no SNMPv3: https://www.rfc-editor.org/rfc/rfc3826.txt
   - Manual do iproute2, ip address e ss: https://man7.org/linux/man-pages/man8/ip-address.8.html e https://man7.org/linux/man-pages/man8/ss.8.html
   - Manual do BIND (ISC), dig: https://man.archlinux.org/man/dig.1.txt
   Os textos e as questões foram escritos para este app. */
'use strict';
{
const { rnd, pick, fmt, ce, tab } = TI;
const cod = s => `<code>${s}</code>`;

// ================= AJUDANTES DE ENDEREÇO =================
// contas com números comuns (até 2^32), sem os operadores de bits, que trabalham com sinal
const P32 = 2 ** 32;
const ip2n = s => s.split('.').reduce((a, o) => a * 256 + +o, 0);
const n2ip = n => [3, 2, 1, 0].map(k => Math.floor(n / 256 ** k) % 256).join('.');
const bloco = p => 2 ** (32 - p);                       // endereços na sub-rede
const masc = p => P32 - bloco(p);                       // máscara como número
const mascIp = p => n2ip(masc(p));
const redeDe = (ip, p) => ip - ip % bloco(p);
const bcDe = (ip, p) => redeDe(ip, p) + bloco(p) - 1;
const hostsDe = p => bloco(p) - 2;
const bin8 = x => x.toString(2).padStart(8, '0');
const binIp = n => n2ip(n).split('.').map(o => bin8(+o)).join('.');
const OCT = [0, 128, 192, 224, 240, 248, 252, 254, 255];  // octeto de máscara com 0 a 8 bits ligados
const ipValido = s => /^\d{1,3}(\.\d{1,3}){3}$/.test(s) && s.split('.').every(o => +o <= 255);
const lerMasc = s => { if (!ipValido(s)) return -1; const b = binIp(ip2n(s)).replace(/\./g, ''); return /^1*0*$/.test(b) ? b.indexOf('0') < 0 ? 32 : b.indexOf('0') : -1; };
// endereço de exemplo, sempre em faixa privada (os exemplos não apontam para redes reais)
function hostAleatorio(p) {
  const base = pick(['192.168', '10', '172']);
  let ip = base === '192.168' ? ip2n(`192.168.${rnd(0, 255)}.${rnd(0, 255)}`) : base === '10' ? ip2n(`10.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(0, 255)}`) : ip2n(`172.${rnd(16, 31)}.${rnd(0, 255)}.${rnd(0, 255)}`);
  if (base === '192.168' && p < 16) ip = ip2n(`10.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(0, 255)}`);
  if (base === '172' && p < 12) ip = ip2n(`10.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(0, 255)}`);
  const r = redeDe(ip, p); return r + rnd(1, bloco(p) - 2);  // nunca o endereço de rede nem o broadcast
}
const prefixo = nv => nv === 1 ? pick([24, 24, 16, 8, 25, 26]) : nv === 2 ? rnd(25, 30) : pick([rnd(17, 23), rnd(17, 23), rnd(9, 15), rnd(26, 30)]);
// explicação do "octeto interessante" (onde a máscara não é 255 nem 0)
function octetoInteressante(ip, p, alvo) {
  const h = 32 - p, oct = n2ip(ip).split('.').map(Number);
  if (p % 8 === 0) {
    const k = p / 8;
    return [`/${p} = ${mascIp(p)}: ${k > 1 ? `os ${k} primeiros octetos são` : 'o primeiro octeto é'} de rede e o resto é de host.`,
      alvo === 'rede' ? 'Na rede, todos os bits de host ficam em 0: troque os octetos de host por 0.' : 'No broadcast, todos os bits de host ficam em 1: troque os octetos de host por 255.'];
  }
  const k = Math.floor(p / 8), b = 2 ** (8 - p % 8), v = oct[k], ini = v - v % b;
  return [`/${p} = ${mascIp(p)}. Sobram ${h} bits para host, então cada sub-rede tem 2<sup>${h}</sup> = ${fmt(bloco(p))} endereços.`,
    `O octeto que interessa é o ${k + 1}º, onde a máscara vale ${OCT[p % 8]}. Ali o salto é 256 − ${OCT[p % 8]} = ${b}.`,
    `As sub-redes andam de ${b} em ${b} nesse octeto: ${ini ? '... ' : ''}${ini}${ini + b < 256 ? `, ${ini + b}` : ''} ... O valor ${v} fica no bloco que começa em ${ini} e termina em ${ini + b - 1}.`];
}

// ================= TCP E UDP =================
const transporte = {
  id: 'transporte', nome: 'TCP e UDP',
  texto: `<p>A camada de <b>transporte</b> leva os dados de um programa para outro programa, em computadores diferentes. Os dois protocolos principais são o TCP e o UDP.</p>
    ${tab(['', 'TCP', 'UDP'], [['Conexão', 'Abre uma conexão antes de enviar', 'Envia direto, sem conexão'], ['Entrega', 'Confirma, reenvia o que se perdeu e põe em ordem', 'Não garante entrega nem ordem'], ['Velocidade', 'Mais lento, por causa do controle', 'Mais leve e rápido'], ['Usado em', 'páginas web (HTTP/1.1 e HTTP/2), e-mail, transferência de arquivos', 'consultas DNS, DHCP, voz e vídeo ao vivo']])}
    <h3>O aperto de mão em três vias</h3>
    <p>Antes de mandar dados, o TCP combina a conversa em três mensagens:</p>
    <ul class="fluxo"><li>SYN<small>cliente pede para conectar</small></li><li>SYN-ACK<small>servidor aceita e responde</small></li><li>ACK<small>cliente confirma</small></li></ul>
    <p>Há uma novidade na web: a versão mais recente do HTTP, a <b>HTTP/3</b>, não usa TCP. Ela roda sobre o <b>QUIC</b>, um protocolo que viaja dentro do UDP e faz ele mesmo a confirmação e o reenvio.</p>
    <p>Para encerrar uma conexão TCP, cada lado manda um <b>FIN</b> e recebe a confirmação (ACK). Cada sentido fecha separadamente.</p>
    <h3>Portas e socket</h3>
    <p>O endereço IP leva o pacote até o computador. A <b>porta</b> (um número de 0 a 65.535) diz qual programa dentro dele vai receber. A combinação <b>IP + porta</b> é chamada de <b>socket</b>, e uma conexão TCP é identificada pelo par de sockets: o do cliente e o do servidor.</p>
    <p class="regra">TCP: confiável e orientado à conexão. UDP: sem conexão e sem garantia de entrega. Os dois usam portas.</p>`,
  banco: [
    [1, 'Qual protocolo de transporte confirma o recebimento e reenvia os dados perdidos?', 'TCP', [['UDP', 'O UDP não confirma nem reenvia: a entrega não é garantida.'], ['IP', 'O IP é da camada de rede e não garante entrega.'], ['ARP', 'O ARP descobre o endereço físico (MAC) a partir do IP.']], ['A palavra-chave é "confirma e reenvia".', 'Isso é controle de entrega, e quem faz isso no transporte é o TCP.'], 'TCP é a carta registrada; UDP é o cartão-postal.'],
    [1, 'Qual é a sequência do aperto de mão em três vias do TCP?', 'SYN, SYN-ACK, ACK', [['ACK, SYN, FIN', 'FIN é usado para encerrar, não para abrir.'], ['SYN, ACK, FIN', 'Falta o SYN do servidor, e FIN encerra a conexão.'], ['GET, OK, ACK', 'GET e OK são do HTTP, uma camada acima.']], ['O cliente pede: SYN.', 'O servidor aceita e também pede: SYN-ACK.', 'O cliente confirma: ACK. Agora a conexão está aberta.']],
    ce(1, 'O UDP é um protocolo sem conexão: ele envia os dados sem combinar nada antes.', true, ['O UDP não tem aperto de mão.', 'Ele monta o datagrama com as portas de origem e de destino e envia.', 'Se o pacote se perder, o próprio UDP não reenvia.']),
    [2, 'Uma chamada de vídeo ao vivo prefere qual protocolo de transporte, e por quê?', 'UDP, porque um atraso por reenvio atrapalha mais do que perder um pedaço', [['TCP, porque o vídeo precisa chegar completo', 'Reenviar um quadro que já passou só causa atraso.'], ['UDP, porque ele criptografa o vídeo', 'O UDP não criptografa nada.'], ['TCP, porque o UDP não usa portas', 'O UDP também usa portas.']], ['Em tempo real, o que passou não interessa mais.', 'O UDP não espera confirmações, então o fluxo segue sem travar.', 'Se um pedacinho se perde, a imagem falha por um instante e continua.']],
    [2, 'O que é um socket?', 'A combinação de um endereço IP com um número de porta', [['O cabo de rede ligado à placa', 'Isso é a conexão física.'], ['O endereço físico da placa de rede', 'Esse é o endereço MAC.'], ['A tabela de rotas do roteador', 'A tabela de rotas indica caminhos, não programas.']], ['O IP identifica o computador.', 'A porta identifica o programa dentro dele.', 'Os dois juntos, como 192.168.0.10:443, formam o socket.']],
    ce(2, 'Para encerrar uma conexão TCP, cada lado envia um FIN e recebe a confirmação.', true, ['FIN quer dizer "não tenho mais dados para enviar".', 'Cada sentido da conexão é fechado separadamente, por isso há FIN dos dois lados.']),
    [2, 'Quantas portas existem em cada protocolo de transporte (TCP ou UDP)?', '65.536 (de 0 a 65.535)', [['1.024 (de 0 a 1.023)', 'Essas são só as portas de sistema, as mais conhecidas.'], ['255 (de 1 a 255)', 'A porta tem 16 bits, não 8.'], ['49.152', 'É onde começam as portas dinâmicas.']], ['O campo de porta tem 16 bits.', '2<sup>16</sup> = 65.536 valores, de 0 a 65.535.']],
    [3, 'Pela divisão da IANA, as portas de 49.152 a 65.535 são chamadas de', 'dinâmicas ou privadas', [['de sistema', 'As de sistema vão de 0 a 1.023.'], ['de usuário (registradas)', 'Essas vão de 1.024 a 49.151.'], ['reservadas ao UDP', 'Todas as faixas valem para TCP e para UDP.']], ['0 a 1.023: portas de sistema (as "bem conhecidas").', '1.024 a 49.151: portas de usuário, registradas por aplicações.', '49.152 a 65.535: dinâmicas, usadas como porta de origem temporária pelo cliente.'], 'Sistema até 1.023; usuário até 49.151; o resto é dinâmico.'],
    [3, 'Um computador abre duas conexões TCP ao mesmo tempo com o mesmo site HTTPS. Como o sistema separa as respostas de cada uma?', 'Cada conexão usa uma porta de origem diferente no cliente', [['Cada conexão usa um endereço IP diferente', 'O computador tem o mesmo IP nas duas.'], ['O servidor responde em portas 443 diferentes', 'Existe uma única porta 443 no servidor.'], ['O TCP envia as duas pelo mesmo socket e o navegador adivinha', 'Cada conexão tem o seu par de sockets.']], ['O lado do servidor é igual: IP do site e porta 443.', 'O cliente sorteia uma porta de origem dinâmica para cada conexão.', 'Como o par de sockets é diferente, as respostas não se misturam.']]
  ],
  extra(el) { TI.ordenar(el, 'Abrir e usar uma conexão TCP', ['Cliente envia SYN', 'Servidor responde SYN-ACK', 'Cliente confirma com ACK', 'Os dados são trocados', 'Um lado envia FIN', 'O outro lado confirma e envia o seu FIN']); }
};

// ================= PORTAS E SERVIÇOS =================
// conferido no registro da IANA
const SERV = [
  [20, 'FTP (dados)', 'TCP', 1], [21, 'FTP (controle)', 'TCP', 1], [22, 'SSH', 'TCP', 1], [23, 'Telnet', 'TCP', 1], [25, 'SMTP', 'TCP', 1],
  [53, 'DNS', 'UDP e TCP', 1], [67, 'DHCP (servidor)', 'UDP', 2], [68, 'DHCP (cliente)', 'UDP', 2], [80, 'HTTP', 'TCP', 1], [110, 'POP3', 'TCP', 1],
  [143, 'IMAP', 'TCP', 1], [443, 'HTTPS', 'TCP (e UDP, no HTTP/3)', 1], [465, 'Envio de e-mail com TLS desde o início (submissions)', 'TCP', 3], [587, 'Envio de e-mail com STARTTLS (submission)', 'TCP', 3],
  [993, 'IMAPS (IMAP com TLS)', 'TCP', 2], [995, 'POP3S (POP3 com TLS)', 'TCP', 2], [3389, 'RDP (Área de Trabalho Remota)', 'TCP', 2]
];
const portasrede = {
  id: 'portasrede', nome: 'Portas e serviços',
  texto: `<p>Cada serviço de rede "escuta" em uma porta combinada. O cliente sabe onde bater porque a porta padrão é pública, registrada pela <b>IANA</b>.</p>
    ${tab(['Porta', 'Serviço', 'Para quê'], [['20 e 21', 'FTP', 'Transferir arquivos (21 controla, 20 leva os dados)'], ['22', 'SSH', 'Acesso remoto seguro, criptografado'], ['23', 'Telnet', 'Acesso remoto antigo, sem criptografia'], ['25', 'SMTP', 'Enviar e-mail entre servidores'], ['53', 'DNS', 'Traduzir nomes em endereços IP'], ['67 e 68', 'DHCP', 'Entregar IP automaticamente (67 servidor, 68 cliente)'], ['80', 'HTTP', 'Páginas web sem criptografia'], ['110', 'POP3', 'Baixar e-mail'], ['143', 'IMAP', 'Ler e-mail direto no servidor'], ['443', 'HTTPS', 'Páginas web com TLS (por TCP ou, no HTTP/3, por UDP)'], ['3389', 'RDP', 'Área de Trabalho Remota do Windows']])}
    <h3>As versões com TLS</h3>
    <p>Alguns serviços ganharam uma porta própria para a versão criptografada: <b>993</b> (IMAP com TLS), <b>995</b> (POP3 com TLS) e <b>465</b> (envio de e-mail com TLS). A porta <b>587</b> também é de envio pelo programa do usuário. A diferença: na 465, a criptografia começa junto com a conexão; na 587, a conexão abre comum e passa a ser cifrada com o comando <b>STARTTLS</b>.</p>
    <p class="regra">Porta padrão é combinação, não obrigação: um serviço pode ser configurado em outra porta, mas aí o cliente precisa saber qual é.</p>`,
  banco: [
    [1, 'Qual é a porta padrão do HTTPS?', '443', [['80', 'É a do HTTP, sem criptografia.'], ['22', 'É a do SSH.'], ['8080', 'É uma porta alternativa comum, não a padrão do HTTPS.']], ['HTTPS é o HTTP protegido por TLS.', 'A porta registrada para ele é a 443.'], 'Web: 80 aberta, 443 protegida.'],
    [1, 'Qual serviço usa a porta 22?', 'SSH', [['Telnet', 'Usa a 23 e não tem criptografia.'], ['FTP', 'Usa as portas 20 e 21.'], ['SMTP', 'Usa a 25.']], ['SSH quer dizer Secure Shell: terminal remoto criptografado.', 'A porta dele é a 22, vizinha do FTP (21) e do Telnet (23).'], '21 FTP, 22 SSH, 23 Telnet, 25 SMTP.'],
    ce(1, 'O Telnet é um substituto seguro do SSH, porque criptografa a sessão.', false, ['É o contrário.', 'O Telnet envia tudo em texto puro, inclusive a senha.', 'O SSH foi criado para substituir o Telnet com criptografia.']),
    [2, 'O FTP usa duas portas. Qual é a função da porta 21?', 'Controle: comandos e respostas da sessão', [['Dados: o conteúdo dos arquivos', 'Os dados vão pela porta 20 no modo ativo.'], ['Criptografia da sessão', 'O FTP comum não criptografa.'], ['Resolução de nomes', 'Isso é o DNS, na porta 53.']], ['O FTP separa a conversa em dois canais.', 'Na 21 vão os comandos, como login e listar pastas.', 'Os arquivos em si passam por outro canal (porta 20 no modo ativo).']],
    [2, 'O DHCP usa o protocolo UDP. Quais são as portas do servidor e do cliente?', '67 no servidor e 68 no cliente', [['68 no servidor e 67 no cliente', 'Está invertido.'], ['53 no servidor e 54 no cliente', '53 é a porta do DNS.'], ['80 no servidor e 443 no cliente', 'São portas da web.']], ['O cliente envia para a porta 67, onde o servidor escuta.', 'O servidor responde para a porta 68, onde o cliente escuta.']],
    [2, 'Um técnico vai acessar um servidor Windows com a Área de Trabalho Remota. Qual porta precisa estar liberada no firewall?', '3389', [['22', 'É a do SSH, comum em servidores Linux.'], ['23', 'É a do Telnet.'], ['445', 'Não é a da Área de Trabalho Remota.']], ['A Área de Trabalho Remota usa o protocolo RDP.', 'A porta registrada para ele é a 3389.']],
    [3, 'Um programa de e-mail recebe mensagens por IMAP com criptografia TLS desde o início da conexão. Qual porta ele usa?', '993', [['143', 'É a do IMAP sem TLS.'], ['995', 'É a do POP3 com TLS.'], ['587', 'É a de envio de mensagens.']], ['IMAP comum: 143.', 'IMAP com TLS direto (implícito): 993.', 'O mesmo padrão vale para o POP3: 110 e 995.'], 'Para receber e-mail com TLS, as portas começam com 99: 993 IMAP, 995 POP3.'],
    ce(3, 'O DNS usa apenas UDP, nunca TCP.', false, ['As consultas comuns vão por UDP na porta 53.', 'A transferência de zona entre servidores DNS exige TCP, também na porta 53.', 'Respostas grandes demais para o UDP também podem ser refeitas por TCP.'])
  ],
  geradores: [
    nv => { const pool = SERV.filter(s => s[3] <= nv), s = pick(pool), outros = TI.embaralhar(SERV.filter(x => x[1] !== s[1] && !(x[1].slice(0, 3) === s[1].slice(0, 3) && nv === 1)));
      return { nv, q: `Qual é a porta padrão do serviço ${s[1]}?`, certa: String(s[0]), erradas: outros.map(x => [String(x[0]), `A porta ${x[0]} é do ${x[1]}.`]),
        passos: [`${s[1]} usa ${s[2]}.`, `A porta registrada para ele na IANA é a <mark>${s[0]}</mark>.`], mac: '21 FTP, 22 SSH, 23 Telnet, 25 SMTP, 53 DNS, 80 HTTP, 110 POP3, 143 IMAP, 443 HTTPS.' }; },
    nv => { const pool = SERV.filter(s => s[3] <= nv), s = pick(pool), outros = TI.embaralhar(SERV.filter(x => x[1] !== s[1] && x[0] !== s[0]));
      return { nv, q: `Qual serviço usa, por padrão, a porta ${s[0]}?`, certa: s[1], erradas: outros.map(x => [x[1], `${x[1]} usa a porta ${x[0]}.`]),
        passos: [`A porta ${s[0]} está registrada para ${s[1]}.`, `Resposta: <mark>${s[1]}</mark>.`] }; }
  ],
  extra(el) { TI.classificar(el, 'Qual é a porta?', ['21', '22', '25', '53', '80', '443'], [['Enviar e-mail entre servidores', 2, 'SMTP: porta 25.'], ['Página web com cadeado no navegador', 5, 'HTTPS: porta 443.'], ['Terminal remoto criptografado em um servidor Linux', 1, 'SSH: porta 22.'], ['Descobrir o IP de www.exemplo.com.br', 3, 'DNS: porta 53.'], ['Comandos de login em um servidor de arquivos FTP', 0, 'FTP controle: porta 21.'], ['Página web sem criptografia', 4, 'HTTP: porta 80.']]); }
};

// ================= HTTP E HTTPS =================
const STATUS = [
  [200, 'a requisição deu certo (OK)'], [201, 'um recurso novo foi criado'], [204, 'deu certo, mas não há conteúdo para devolver'],
  [301, 'o endereço mudou de forma permanente'], [302, 'o endereço mudou temporariamente'], [304, 'o conteúdo não mudou e a cópia guardada pode ser usada'],
  [400, 'a requisição foi mal formada pelo cliente'], [401, 'é preciso se autenticar'], [403, 'o servidor entendeu o pedido, mas recusa o acesso'], [404, 'o recurso não foi encontrado'],
  [500, 'erro interno no servidor'], [502, 'o servidor intermediário recebeu uma resposta inválida (bad gateway)'], [503, 'o serviço está indisponível no momento']
];
const CLASSE = { 1: 'informativa', 2: 'sucesso', 3: 'redirecionamento', 4: 'erro do cliente', 5: 'erro do servidor' };
const web = {
  id: 'web', nome: 'HTTP e HTTPS',
  texto: `<p>O <b>HTTP</b> é o protocolo da web. O navegador (cliente) faz uma <b>requisição</b> e o servidor devolve uma <b>resposta</b> com um código de status. O <b>HTTPS</b> é o mesmo HTTP dentro de um túnel criptografado com TLS.</p>
    <h3>Métodos mais usados</h3>
    ${tab(['Método', 'O que pede'], [['GET', 'Buscar um recurso (só lê)'], ['POST', 'Enviar dados, como um formulário; costuma criar ou alterar algo'], ['PUT', 'Substituir o recurso inteiro'], ['PATCH', 'Alterar só uma parte do recurso'], ['DELETE', 'Apagar o recurso'], ['HEAD', 'Igual ao GET, mas sem o corpo da resposta'], ['OPTIONS', 'Perguntar quais opções o recurso aceita']])}
    <h3>Os códigos de status, pela centena</h3>
    ${tab(['Faixa', 'Significado', 'Exemplos'], [['1xx', 'Informativa', '100'], ['2xx', 'Sucesso', '200 OK, 201 Created, 204 No Content'], ['3xx', 'Redirecionamento', '301 permanente, 302 temporário, 304 não modificado'], ['4xx', 'Erro do cliente', '400, 401, 403, 404'], ['5xx', 'Erro do servidor', '500, 502, 503']])}
    <p class="regra"><b>401</b>: falta uma identificação válida (login). <b>403</b>: o servidor entendeu o pedido e recusou o acesso, mesmo que você tenha feito login.</p>
    <p>O HTTP não guarda estado entre uma requisição e outra. Para lembrar de você (login, carrinho), os sites usam <b>cookies</b>.</p>`,
  banco: [
    [1, 'Qual método HTTP é usado para buscar uma página, sem alterar nada no servidor?', 'GET', [['POST', 'Envia dados ao servidor, como um formulário.'], ['DELETE', 'Apaga um recurso.'], ['PUT', 'Substitui um recurso.']], ['GET quer dizer "pegar".', 'Ele só pede uma representação do recurso, sem alterar nada.']],
    [1, 'O código 404 indica que', 'o recurso não foi encontrado', [['o servidor travou', 'Erro do servidor fica na faixa 500.'], ['a página foi entregue com sucesso', 'Sucesso é 200.'], ['é preciso fazer login', 'Isso é o 401.']], ['Códigos 4xx são erros do lado do cliente.', 'O 404 diz que o endereço pedido não existe no servidor.']],
    ce(1, 'O HTTPS é o HTTP protegido por criptografia TLS.', true, ['O conteúdo é o mesmo HTTP.', 'A diferença é que ele viaja dentro de um canal TLS, cifrado e com certificado do site.']),
    [2, 'Um usuário logado tenta abrir a área de administração e recebe um erro dizendo que não tem permissão. Qual código combina com a situação?', '403', [['401', 'O 401 pede autenticação; aqui o usuário já está identificado.'], ['404', 'O recurso existe; o problema é a permissão.'], ['500', 'O servidor não falhou; ele recusou o acesso.']], ['O usuário está logado, então o servidor sabe quem ele é.', 'Mesmo assim, ele não tem direito àquele conteúdo.', 'Esse é o 403 Forbidden.'], '401: identifique-se. 403: acesso recusado.'],
    [2, 'Um site mudou de endereço para sempre e o servidor avisa o navegador para usar o novo. Qual código é usado?', '301', [['302', 'Indica mudança temporária.'], ['304', 'Indica que o conteúdo não mudou desde a última visita.'], ['200', 'Indica sucesso, sem redirecionamento.']], ['Mudança de endereço é redirecionamento: faixa 3xx.', 'Permanente é 301; temporário é 302.']],
    [2, 'Qual a diferença entre PUT e PATCH?', 'PUT substitui o recurso inteiro; PATCH altera só uma parte', [['PUT apaga o recurso; PATCH cria um novo', 'Apagar é o DELETE.'], ['PUT só lê; PATCH só grava', 'Só ler é o GET.'], ['Não há diferença: são sinônimos', 'Os dois existem justamente por fazerem coisas diferentes.']], ['PUT manda a versão completa, que toma o lugar da antiga.', 'PATCH manda apenas as mudanças.']],
    ce(2, 'Os códigos que começam com 5 indicam erro causado pelo cliente.', false, ['4xx: erro do cliente.', '5xx: erro do servidor, como o 500 (erro interno) e o 503 (serviço indisponível).']),
    [3, 'Qual método pede a mesma resposta do GET, porém sem o corpo, servindo para conferir cabeçalhos?', 'HEAD', [['OPTIONS', 'Pergunta as opções de comunicação do recurso.'], ['TRACE', 'Faz um teste de ida e volta da mensagem.'], ['CONNECT', 'Abre um túnel até o servidor.']], ['HEAD devolve só os cabeçalhos da resposta do GET.', 'É útil para ver tamanho e data de um arquivo sem baixá-lo.']],
    [3, 'Um site fica fora do ar por manutenção programada. Qual é o código mais adequado para a resposta?', '503', [['500', 'É erro interno inesperado, não indisponibilidade planejada.'], ['404', 'Diz que o recurso não existe, o que não é verdade.'], ['502', 'Indica resposta inválida de um servidor intermediário.']], ['503 Service Unavailable é para quando o servidor não pode atender agora.', 'Manutenção e sobrecarga são os casos típicos.', 'É uma situação temporária.']]
  ],
  geradores: [
    nv => { const pool = nv === 1 ? STATUS.filter(s => [200, 404, 500, 301].includes(s[0])) : STATUS, s = pick(pool), outros = TI.embaralhar(STATUS.filter(x => x[0] !== s[0] && (nv === 1 || Math.floor(x[0] / 100) !== Math.floor(s[0] / 100) || nv === 3)));
      return { nv, q: `O que indica o código de status HTTP ${s[0]}?`, certa: s[1], erradas: outros.map(x => [x[1], `Essa é a ideia do código ${x[0]}.`]),
        passos: [`Olhe a centena: ${Math.floor(s[0] / 100)}xx é ${CLASSE[Math.floor(s[0] / 100)]}.`, `O ${s[0]} quer dizer que <mark>${s[1]}</mark>.`], mac: '2 deu certo, 3 vá para outro lugar, 4 o cliente errou, 5 o servidor errou.' }; },
    nv => { const c = pick([100, 200, 201, 204, 301, 302, 304, 400, 401, 403, 404, 500, 502, 503]), k = Math.floor(c / 100);
      return { nv, q: `Um servidor respondeu com o código ${c}. A que classe ele pertence?`, certa: CLASSE[k], erradas: Object.entries(CLASSE).filter(([x]) => +x !== k).map(([x, t]) => [t, `${t[0].toUpperCase() + t.slice(1)} é a faixa ${x}xx.`]),
        passos: ['A classe é dada pelo primeiro algarismo.', `${c} começa com ${k}: <mark>${CLASSE[k]}</mark>.`] }; }
  ],
  extra(el) { TI.classificar(el, 'Em que faixa fica esta resposta?', ['2xx sucesso', '3xx redirecionamento', '4xx erro do cliente', '5xx erro do servidor'], [['A página carregou normalmente', 0, '200 OK.'], ['O link digitado não existe', 2, '404 Not Found.'], ['O site mudou de domínio para sempre', 1, '301 Moved Permanently.'], ['O programa do servidor quebrou no meio da resposta', 3, '500 Internal Server Error.'], ['Faltou fazer login', 2, '401 Unauthorized.'], ['O servidor está em manutenção', 3, '503 Service Unavailable.'], ['O formulário criou um cadastro novo', 0, '201 Created.']]); }
};

// ================= DNS =================
const REG = [
  ['A', 'nome → endereço IPv4'], ['AAAA', 'nome → endereço IPv6'], ['CNAME', 'apelido que aponta para outro nome'], ['MX', 'servidor de e-mail do domínio'],
  ['NS', 'servidor DNS com autoridade sobre a zona'], ['PTR', 'endereço IP → nome (consulta reversa)'], ['TXT', 'texto livre, usado em verificações e políticas'], ['SOA', 'dados de início da zona de autoridade']
];
const dns = {
  id: 'dns', nome: 'DNS',
  texto: `<p>Pessoas lembram de nomes; a rede trabalha com números. O <b>DNS</b> é a "agenda" que traduz <code>www.exemplo.com.br</code> no endereço IP do servidor.</p>
    <h3>Como uma consulta acontece</h3>
    <ul class="fluxo"><li>Cache<small>o computador já sabe?</small></li><li>Servidor DNS do provedor<small>resolvedor</small></li><li>Raiz<small>aponta para .br</small></li><li>.br<small>aponta para exemplo.com.br</small></li><li>Autoritativo<small>responde o IP</small></li></ul>
    <p>A resposta fica guardada em cache por um tempo (o TTL do registro), o que acelera as próximas consultas.</p>
    <h3>Tipos de registro</h3>
    ${tab(['Tipo', 'Guarda'], REG)}
    <p class="regra">DNS usa a porta <b>53</b>. Consultas comuns vão por <b>UDP</b>; a transferência de zona entre servidores vai por <b>TCP</b>.</p>`,
  banco: [
    [1, 'Qual é a função principal do DNS?', 'Traduzir nomes de domínio em endereços IP', [['Distribuir endereços IP automaticamente', 'Isso é o DHCP.'], ['Criptografar as páginas web', 'Isso é o TLS do HTTPS.'], ['Descobrir o endereço MAC de um IP', 'Isso é o ARP.']], ['Você digita um nome.', 'O DNS devolve o número IP correspondente, e só então o navegador se conecta.']],
    [1, 'Qual tipo de registro DNS liga um nome a um endereço IPv4?', 'A', [['MX', 'Indica o servidor de e-mail.'], ['CNAME', 'É um apelido para outro nome.'], ['PTR', 'Faz o caminho inverso: IP para nome.']], ['A vem de "address", endereço.', 'Para IPv6 o registro é o AAAA.'], 'A para IPv4; AAAA (quatro vezes maior) para IPv6.'],
    ce(1, 'O DNS usa a porta 53.', true, ['A porta 53 é registrada para o DNS tanto em UDP quanto em TCP.']),
    [2, 'Para que os e-mails enviados a @exemplo.com.br cheguem ao servidor certo, qual registro precisa estar configurado?', 'MX', [['A', 'O A diz o IP de um nome, mas não quem recebe o e-mail do domínio.'], ['TXT', 'Guarda texto; ajuda em políticas, mas não indica o servidor de e-mail.'], ['NS', 'Indica o servidor DNS da zona.']], ['MX vem de "mail exchange".', 'O servidor de envio consulta o MX do domínio de destino para saber para onde entregar.']],
    [2, 'O nome loja.exemplo.com.br deve apontar para o mesmo lugar que www.exemplo.com.br. Qual registro cria esse apelido?', 'CNAME', [['PTR', 'É para consulta reversa.'], ['MX', 'É para e-mail.'], ['SOA', 'Descreve a zona, não cria apelidos.']], ['CNAME significa nome canônico.', 'Ele diz: "este nome é apelido daquele outro". Quem consulta segue para o nome verdadeiro.']],
    [2, 'Qual registro é usado na consulta reversa, que parte do IP para descobrir o nome?', 'PTR', [['A', 'Faz o caminho normal: nome para IP.'], ['CNAME', 'Cria apelidos.'], ['AAAA', 'Liga nome a IPv6.']], ['PTR é de "pointer", ponteiro.', 'Na consulta reversa, o IP é procurado numa área especial do DNS e o PTR devolve o nome.']],
    ce(2, 'Se o DNS parar, sites ainda podem ser acessados digitando o endereço IP diretamente.', true, ['O DNS só faz a tradução do nome.', 'Com o IP em mãos, o navegador consegue se conectar (desde que o site aceite o acesso pelo IP).', 'Por isso "a internet caiu" às vezes é só o DNS com problema.']),
    [3, 'Por que a transferência de zona entre servidores DNS usa TCP, e não UDP?', 'Porque precisa de entrega confiável de muitos dados', [['Porque o UDP não usa a porta 53', 'O UDP usa a porta 53 nas consultas comuns.'], ['Porque o TCP é mais rápido que o UDP', 'O TCP é mais pesado; ele é escolhido pela confiabilidade.'], ['Porque o TCP criptografa os registros', 'O TCP não criptografa.']], ['Uma consulta comum é pequena: cabe em um datagrama UDP.', 'A zona inteira tem muitos registros e não pode chegar faltando pedaços.', 'Para isso o DNS usa TCP, com confirmação e reenvio.']],
    [3, 'Qual registro indica os servidores DNS com autoridade sobre uma zona?', 'NS', [['SOA', 'Marca o início da zona e guarda seus dados gerais.'], ['MX', 'Indica o servidor de e-mail.'], ['TXT', 'Guarda texto livre.']], ['NS vem de "name server".', 'É ele que a hierarquia usa para chegar ao servidor que responde pela zona.']]
  ],
  geradores: [
    nv => { const r = pick(nv === 1 ? REG.slice(0, 4) : REG), outros = TI.embaralhar(REG.filter(x => x[0] !== r[0]));
      return { nv, q: `Para que serve o registro DNS do tipo <code>${r[0]}</code>?`, certa: r[1], erradas: outros.map(x => [x[1], `Essa é a função do registro ${x[0]}.`]),
        passos: [`O registro ${r[0]} guarda: <mark>${r[1]}</mark>.`], mac: 'A e AAAA: endereço. CNAME: apelido. MX: e-mail. PTR: reverso. NS: quem responde.' }; }
  ]
};

// ================= DHCP =================
const dhcp = {
  id: 'dhcp', nome: 'DHCP',
  texto: `<p>Configurar IP, máscara, gateway e DNS na mão, em cada computador, dá trabalho e causa conflito. O <b>DHCP</b> faz isso sozinho: o computador liga e pede uma configuração ao servidor.</p>
    <h3>As quatro mensagens: DORA</h3>
    <ul class="fluxo"><li>Discover<small>cliente procura servidores (broadcast)</small></li><li>Offer<small>servidor oferece um IP</small></li><li>Request<small>cliente pede aquele IP</small></li><li>Ack<small>servidor confirma</small></li></ul>
    <p>O endereço vem <b>emprestado</b> por um tempo, a <b>concessão</b> (lease). Antes de acabar, o cliente pede renovação.</p>
    <h3>Outras mensagens</h3>
    <ul><li><b>NAK:</b> o servidor recusa, por exemplo, porque o cliente mudou de rede ou a concessão venceu.</li><li><b>Decline:</b> depois do Ack, o cliente percebe que o endereço já está em uso por outro aparelho e o recusa. O processo recomeça.</li><li><b>Release:</b> o cliente devolve o endereço antes do fim.</li><li><b>Inform:</b> o cliente já tem IP fixo e só quer as outras configurações.</li></ul>
    <p class="regra">DHCP usa <b>UDP</b>: o servidor escuta na porta <b>67</b> e o cliente na <b>68</b>.</p>
    <p>Uma <b>reserva</b> faz o servidor entregar sempre o mesmo IP para um aparelho, identificado pelo endereço MAC. É comum para impressoras.</p>`,
  banco: [
    [1, 'Qual é a função do DHCP?', 'Entregar automaticamente IP, máscara, gateway e DNS aos computadores', [['Traduzir nomes em endereços IP', 'Isso é o DNS.'], ['Proteger a rede contra invasões', 'Isso é papel do firewall.'], ['Transferir arquivos entre servidores', 'Isso é o FTP, por exemplo.']], ['DHCP: protocolo de configuração dinâmica de host.', 'O computador pede, e o servidor empresta um endereço e as demais configurações.']],
    [1, 'Qual é a ordem correta das mensagens do DHCP?', 'Discover, Offer, Request, Ack', [['Request, Offer, Discover, Ack', 'O cliente primeiro precisa descobrir os servidores.'], ['Offer, Discover, Ack, Request', 'O servidor só oferece depois do Discover.'], ['Discover, Request, Offer, Ack', 'O cliente só pede depois de receber a oferta.']], ['Lembre da sigla DORA.', 'D: o cliente procura. O: o servidor oferece. R: o cliente pede. A: o servidor confirma.'], 'DORA: Discover, Offer, Request, Ack.'],
    ce(1, 'O DHCP Discover é enviado em broadcast, porque o cliente ainda não sabe onde está o servidor.', true, ['O cliente acabou de ligar e não tem IP nem conhece o servidor.', 'Então ele grita para a rede toda: um broadcast.']),
    [2, 'O tempo pelo qual o servidor DHCP empresta um endereço ao cliente se chama', 'concessão (lease)', [['TTL', 'TTL é o tempo de vida de um pacote ou de um registro DNS.'], ['reserva', 'Reserva é fixar sempre o mesmo IP para um aparelho.'], ['escopo', 'Escopo é a faixa de endereços que o servidor pode entregar.']], ['O endereço não é dado para sempre: é emprestado.', 'Esse empréstimo tem prazo, chamado concessão. Antes de acabar, o cliente pede renovação.']],
    [2, 'Uma impressora deve receber sempre o mesmo IP pelo DHCP. O que se configura no servidor?', 'Uma reserva ligada ao endereço MAC da impressora', [['Uma concessão infinita para toda a rede', 'Afeta todos os aparelhos e não garante qual IP a impressora recebe.'], ['Um registro MX', 'MX é do DNS, para e-mail.'], ['Um broadcast fixo', 'Broadcast não é uma configuração de reserva.']], ['O servidor reconhece a impressora pelo MAC dela.', 'A reserva amarra aquele MAC a um IP escolhido.']],
    [2, 'Qual mensagem o cliente usa para avisar o servidor de que o endereço recebido já está em uso por outro aparelho?', 'DHCPDECLINE', [['DHCPRELEASE', 'Serve para devolver um endereço que o cliente estava usando.'], ['DHCPNAK', 'É enviada pelo servidor, não pelo cliente.'], ['DHCPINFORM', 'Serve para pedir só as outras configurações.']], ['Decline quer dizer "recusar".', 'Depois do Ack, o cliente pode testar o IP, por exemplo com o ARP.', 'Se alguém já usa, ele envia o Decline e recomeça o processo.']],
    ce(3, 'O servidor DHCP escuta na porta UDP 68 e o cliente na 67.', false, ['Está invertido.', 'Servidor: 67. Cliente: 68.']),
    [3, 'Um notebook com Windows não encontrou servidor DHCP e ficou com um IP 169.254.x.x. O que isso indica?', 'Ele se deu um endereço link-local, que só funciona na rede local', [['O DHCP entregou um IP público', 'A faixa 169.254 não é pública.'], ['O DNS está fora do ar', 'O problema está na obtenção do IP, antes do DNS.'], ['O cabo está perfeito e a internet funciona normalmente', 'Sem gateway e sem IP válido, não há acesso à internet.']], ['Sem resposta do DHCP, o sistema escolhe sozinho um endereço da faixa 169.254.0.0/16.', 'No Windows, isso ficou conhecido como APIPA.', 'Esse endereço não leva à internet. Verifique o cabo, o Wi-Fi e o servidor DHCP.']]
  ],
  extra(el) { TI.ordenar(el, 'Coloque o DHCP em ordem', ['Cliente envia Discover em broadcast', 'Servidor envia Offer com um IP', 'Cliente envia Request pedindo esse IP', 'Servidor confirma com Ack', 'Cliente usa o IP durante a concessão', 'Cliente pede renovação antes do fim']); }
};

// ================= E-MAIL =================
const email = {
  id: 'email', nome: 'E-mail: SMTP, POP3 e IMAP',
  texto: `<p>O e-mail usa protocolos diferentes para <b>enviar</b> e para <b>receber</b>.</p>
    ${tab(['Protocolo', 'Faz', 'Porta'], [['SMTP', 'Envia: do seu programa ao servidor e de servidor para servidor', '25 (e 587 para o envio pelo usuário)'], ['POP3', 'Baixa as mensagens para o aparelho; em geral, apaga do servidor', '110 (995 com TLS)'], ['IMAP', 'Lê e organiza direto no servidor; pastas sincronizadas em todos os aparelhos', '143 (993 com TLS)']])}
    <h3>POP3 ou IMAP?</h3>
    <p>Quem lê no celular e no computador prefere o <b>IMAP</b>: o que você lê ou apaga em um aparelho aparece igual no outro. O <b>POP3</b> foi pensado para baixar e guardar localmente, sem gerenciar pastas no servidor.</p>
    <p class="regra"><b>S</b>MTP <b>S</b>ai (envia). POP3 e IMAP chegam (recebem).</p>
    <p>O webmail (ler e-mail no navegador) é um site: o navegador fala HTTPS com o servidor, que por trás usa esses protocolos.</p>`,
  banco: [
    [1, 'Qual protocolo é usado para enviar e-mail?', 'SMTP', [['POP3', 'Serve para receber, baixando as mensagens.'], ['IMAP', 'Serve para receber e ler no servidor.'], ['DNS', 'Traduz nomes; não envia mensagens.']], ['SMTP: protocolo simples de transferência de correio.', 'É ele que leva a mensagem até o servidor de destino.'], 'SMTP sai, POP e IMAP chegam.'],
    [1, 'Uma pessoa lê e-mails no celular e no computador e quer ver as mesmas pastas e mensagens lidas nos dois. Qual protocolo de recebimento é o mais indicado?', 'IMAP', [['POP3', 'Costuma baixar e remover do servidor, sem sincronizar pastas.'], ['SMTP', 'Só envia.'], ['FTP', 'Transfere arquivos, não e-mails.']], ['O IMAP mantém as mensagens e pastas no servidor.', 'Todo aparelho enxerga o mesmo estado, então tudo fica sincronizado.']],
    ce(1, 'O POP3 e o IMAP são protocolos de recebimento de e-mail.', true, ['Os dois buscam mensagens no servidor.', 'A diferença é que o POP3 baixa e o IMAP trabalha direto no servidor.']),
    [2, 'Qual é a porta padrão do POP3 sem criptografia?', '110', [['143', 'É a do IMAP.'], ['25', 'É a do SMTP.'], ['995', 'É a do POP3 com TLS.']], ['POP3: 110.', 'POP3 com TLS: 995.']],
    ce(2, 'O IMAP também é usado para enviar mensagens ao destinatário.', false, ['O IMAP não define como postar mensagens.', 'O envio é feito por SMTP, normalmente pela porta de envio 587 no caso do usuário.']),
    [2, 'No envio de uma mensagem, o servidor de e-mail do remetente descobre o servidor de destino consultando', 'o registro MX do domínio do destinatário no DNS', [['o registro PTR do remetente', 'O PTR é a consulta reversa de um IP.'], ['o servidor DHCP da rede', 'O DHCP só configura computadores.'], ['a porta 110 do destinatário', 'A 110 é do POP3, usada para receber.']], ['O endereço tem um domínio depois do @.', 'O servidor pergunta ao DNS qual é o MX desse domínio.', 'Depois entrega a mensagem por SMTP ao servidor indicado.']],
    [3, 'Na sessão SMTP, qual comando informa o destinatário da mensagem?', 'RCPT TO', [['MAIL FROM', 'Informa o remetente.'], ['DATA', 'Inicia o envio do conteúdo da mensagem.'], ['EHLO', 'É a apresentação do cliente ao servidor.']], ['A ordem básica é: EHLO, MAIL FROM, RCPT TO, DATA, QUIT.', 'RCPT vem de "recipient", destinatário. Pode ser repetido para vários destinatários.']],
    [3, 'No POP3, uma mensagem marcada para exclusão com o comando DELE é removida do servidor quando', 'o cliente encerra a sessão com QUIT', [['o comando RETR baixa a mensagem', 'RETR só envia a mensagem ao cliente.'], ['a conexão cai sem aviso', 'Se a conexão cair sem QUIT, nada é removido.'], ['o servidor recebe uma nova mensagem', 'A chegada de mensagens não apaga as antigas.']], ['DELE só marca a mensagem.', 'A remoção acontece na fase de atualização, que começa com o QUIT.']]
  ],
  extra(el) { TI.classificar(el, 'Enviar ou receber?', ['SMTP (envia)', 'POP3 (baixa)', 'IMAP (sincroniza)'], [['Seu servidor entrega a mensagem ao servidor do destinatário', 0, 'Entre servidores, quem leva é o SMTP.'], ['Ler no celular e no notebook com as mesmas pastas', 2, 'O IMAP mantém tudo no servidor.'], ['Baixar tudo para o computador e guardar localmente', 1, 'Esse é o jeito do POP3.'], ['Programa de e-mail enviando pela porta 587', 0, '587 é a porta de envio (submission), parte do SMTP.'], ['Conexão segura na porta 993', 2, '993 é o IMAP com TLS.'], ['Conexão segura na porta 995', 1, '995 é o POP3 com TLS.']]); }
};

// ================= ENDEREÇO IPv4 =================
const CL = [['A', 0, 127, '0', '255.0.0.0'], ['B', 128, 191, '10', '255.255.0.0'], ['C', 192, 223, '110', '255.255.255.0'], ['D', 224, 239, '1110', 'não se aplica (multicast)'], ['E', 240, 255, '1111', 'não se aplica (reservada)']];
const ipv4 = {
  id: 'ipv4', nome: 'Endereço IPv4 e classes',
  texto: `<p>Um endereço IPv4 tem <b>32 bits</b>, escritos em 4 blocos de 8 bits (<b>octetos</b>), cada um de 0 a 255, separados por ponto: <code>192.168.10.5</code>.</p>
    <h3>De decimal para binário</h3>
    <p>Cada octeto tem 8 posições, com estes valores:</p>
    ${tab(['128', '64', '32', '16', '8', '4', '2', '1'], [['1', '1', '0', '0', '0', '0', '0', '0']])}
    <p>Acima está o 192: 128 + 64 = 192. Para converter, vá da esquerda para a direita: se o valor cabe no que falta, marque 1 e subtraia; se não cabe, marque 0.</p>
    <h3>Rede e host</h3>
    <p>Parte dos bits diz em qual <b>rede</b> o computador está; o resto identifica o <b>host</b> (o aparelho) dentro dela. Quem diz onde está a divisão é a <b>máscara</b>, que veremos adiante.</p>
    <h3>As classes (o sistema antigo)</h3>
    ${tab(['Classe', '1º octeto', 'Primeiros bits', 'Máscara padrão'], CL.map(c => [c[0], `${c[1]} a ${c[2]}`, c[3], c[4]]))}
    <p>As classes foram substituídas pelo CIDR, em que a divisão pode cair em qualquer bit. Mas elas ainda aparecem em livros, cursos e configurações antigas.</p>
    <p class="regra">O IP leva o pacote até o destino, mas <b>não garante a entrega</b>. Quem garante é o TCP, acima dele.</p>`,
  banco: [
    [1, 'Quantos bits tem um endereço IPv4?', '32', [['8', 'São 8 bits por octeto, e há 4 octetos.'], ['64', 'Não é o tamanho de nenhum endereço IP.'], ['128', 'É o tamanho do endereço IPv6.']], ['São 4 octetos.', '4 × 8 = 32 bits.'], 'IPv4: 32 bits. IPv6: 128 bits.'],
    [1, 'Qual destes é um endereço IPv4 válido?', '172.16.254.1', [['192.168.1.256', 'Nenhum octeto passa de 255.'], ['10.0.0', 'Faltou um octeto: são sempre 4.'], ['300.10.20.30', 'O primeiro octeto passa de 255.']], ['São 4 números separados por ponto.', 'Cada um vai de 0 a 255, porque 8 bits chegam no máximo a 255.']],
    ce(1, 'O endereço 192.168.0.1 pertence à classe C.', true, ['O primeiro octeto é 192.', 'A classe C vai de 192 a 223.']),
    [2, 'Em binário, um endereço classe B começa com quais bits?', '10', [['0', 'É o começo da classe A.'], ['110', 'É o começo da classe C.'], ['1110', 'É o começo da classe D.']], ['Classe A começa com 0.', 'Classe B começa com 10: primeiro octeto de 128 (10000000) a 191 (10111111).']],
    [2, 'A classe D é reservada para', 'multicast (envio para um grupo)', [['redes de grandes empresas', 'Redes grandes eram de classe A.'], ['endereços privados', 'Os privados estão em blocos das classes A, B e C.'], ['uso futuro e experimental', 'Essa é a classe E.']], ['A classe D vai de 224 a 239.', 'Ela identifica grupos: um pacote para o grupo chega a todos os membros.']],
    ce(2, 'IPv4 garante a entrega do pacote, com confirmação de recebimento.', false, ['O IP não tem confirmações nem reenvio.', 'Ele faz o melhor esforço para entregar.', 'A confiabilidade fica com o TCP.']),
    [3, 'Pelo sistema de classes, quantos bits de host tem a classe C?', '8', [['16', 'É a classe B.'], ['24', 'É a classe A.'], ['21', 'São os bits que identificam a rede na classe C, além dos 3 bits iniciais.']], ['Na classe C, os 3 primeiros octetos são de rede.', 'Sobra 1 octeto para os hosts: 8 bits.']],
    [3, 'Qual é a representação decimal do binário 11000000.10101000.00000001.00001010?', '192.168.1.10', [['192.168.1.5', 'O último octeto 00001010 vale 8 + 2 = 10.'], ['192.160.1.10', 'O segundo octeto 10101000 vale 128 + 32 + 8 = 168.'], ['193.168.1.10', 'O primeiro octeto 11000000 vale 128 + 64 = 192.']], ['Converta cada octeto separadamente.', '11000000 = 192; 10101000 = 168; 00000001 = 1; 00001010 = 10.']]
  ],
  geradores: [
    nv => { const n = nv === 1 ? pick(OCT.slice(1)) : rnd(1, 254), flip = k => [`<code>${bin8(n ^ (1 << k))}</code>`, 'Um dos bits está trocado: confira a soma das posições.'];
      const ss = []; let f = n; [128, 64, 32, 16, 8, 4, 2, 1].forEach(v => { if (f >= v) { ss.push(v); f -= v; } });
      return { nv, q: `Como se escreve o octeto ${n} em binário?`, certa: cod(bin8(n)), erradas: [...TI.embaralhar([0, 1, 2, 3, 4, 5, 6, 7]).map(flip), [cod(bin8(n).split('').reverse().join('')), 'Os bits estão na ordem invertida: o de valor 128 fica à esquerda.']].filter(e => e[0] !== cod(bin8(n))),
        passos: ['Use as posições 128, 64, 32, 16, 8, 4, 2, 1.', `${n} = ${ss.join(' + ')}`, `Marque 1 nessas posições e 0 nas demais: <mark>${bin8(n)}</mark>`], mac: '128 64 32 16 8 4 2 1.' }; },
    nv => { const n = nv === 1 ? pick(OCT.slice(1)) : rnd(1, 254), b = bin8(n), ss = [...b].map((x, i) => x === '1' ? 128 >> i : 0).filter(Boolean);
      return { nv, q: `Quanto vale o octeto binário <code>${b}</code> em decimal?`, certa: String(n), erradas: [n + 1, n - 1, n + 2, n - 2, n ^ 16, n ^ 64].filter(x => x >= 0 && x <= 255 && x !== n).map(x => [String(x), 'Refaça a soma das posições que têm 1.']),
        passos: ['Valores das posições: 128, 64, 32, 16, 8, 4, 2, 1.', `As posições com 1 somam ${ss.join(' + ')} = <mark>${n}</mark>`] }; },
    nv => { const c = pick(nv === 1 ? CL.slice(0, 3) : CL), o = rnd(c[1] === 0 ? 1 : c[1], c[2] === 255 ? 254 : c[2]), ip = `${o}.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}`;
      return { nv, q: `Pelo sistema de classes, o endereço ${cod(ip)} é de qual classe?`, certa: 'Classe ' + c[0], erradas: CL.filter(x => x[0] !== c[0]).map(x => ['Classe ' + x[0], `A classe ${x[0]} vai de ${x[1]} a ${x[2]} no primeiro octeto.`]),
        passos: ['Só o primeiro octeto importa.', `Ele vale ${o}, que está entre ${c[1]} e ${c[2]}.`, `Então é <mark>classe ${c[0]}</mark>.`], mac: 'A até 127, B até 191, C até 223, D até 239, E o resto.' }; },
    nv => { const ip = ip2n(`${rnd(1, 223)}.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}`), oc = n2ip(ip).split('.').map(Number), k = rnd(0, 3), mud = (d) => { const c = oc.slice(); c[k] = c[k] + d >= 0 && c[k] + d <= 255 ? c[k] + d : c[k] - d; return c.join('.'); };
      return { nv: 3, q: `Qual é, em decimal, o endereço <code>${binIp(ip)}</code>?`, certa: n2ip(ip), erradas: [1, -1, 2, 16, -16].map(mud).filter(x => x !== n2ip(ip)).map(x => [x, 'Um dos octetos foi convertido errado.']),
        passos: ['Converta um octeto de cada vez.', ...oc.map(o => `${bin8(o)} = ${o}`), `Resultado: <mark>${n2ip(ip)}</mark>`] }; }
  ],
  extra(el) {
    let ip = '192.168.10.5';
    const des = () => { const ok = ipValido(ip); const s = el.querySelector('.saida'); if (!s) return;
      s.innerHTML = ok ? `<b>${binIp(ip2n(ip)).split('.').map(o => cod(o)).join('.')}</b><p>${ip.split('.').map(o => `${+o} = ${bin8(+o)}`).join('; ')}</p><p>Pelo sistema de classes: classe ${CL.find(c => +ip.split('.')[0] >= c[1] && +ip.split('.')[0] <= c[2])[0]}.</p>` : '<p>Digite 4 números de 0 a 255 separados por ponto.</p>'; };
    el.innerHTML = `<h2>Veja um IP em binário</h2><div class="form"><label>Endereço IPv4<input id="ipb" value="${ip}" inputmode="decimal" autocomplete="off" spellcheck="false"></label></div><div class="saida" aria-live="polite"></div>`;
    el.querySelector('#ipb').oninput = e => { ip = e.target.value.trim(); des(); };
    des();
  }
};

// ================= ENDEREÇOS ESPECIAIS =================
const TIPOS = ['Privado', 'Público', 'Loopback', 'Link-local (APIPA)'];
const especiais = {
  id: 'especiais', nome: 'Privados e especiais',
  texto: `<p>Alguns blocos de endereço têm uso reservado. Vale reconhecê-los de cara.</p>
    <h3>Privados (RFC 1918)</h3>
    ${tab(['Bloco', 'Faixa'], [['10.0.0.0/8', '10.0.0.0 a 10.255.255.255'], ['172.16.0.0/12', '172.16.0.0 a 172.31.255.255'], ['192.168.0.0/16', '192.168.0.0 a 192.168.255.255']])}
    <p>Qualquer rede interna pode usar esses endereços sem pedir a ninguém, mas eles <b>não circulam na internet</b>. Para sair, passam pelo NAT do roteador.</p>
    <h3>Outros especiais</h3>
    <ul><li><b>127.0.0.0/8 (loopback):</b> o próprio computador. O <code>127.0.0.1</code> nunca sai da máquina.</li><li><b>169.254.0.0/16 (link-local):</b> endereço que o aparelho dá a si mesmo quando não consegue um IP. No Windows, é o APIPA.</li><li><b>100.64.0.0/10 (compartilhado):</b> usado pelas operadoras no <b>CGNAT</b>, quando vários clientes dividem o mesmo IP público. Se o seu roteador recebeu um endereço dessa faixa, ele não tem um IP público só dele.</li><li><b>0.0.0.0:</b> "este host", usado como origem quando o aparelho ainda não tem endereço.</li><li><b>255.255.255.255:</b> broadcast limitado, para todos da rede local. Não passa pelo roteador.</li><li><b>192.0.2.0/24, 198.51.100.0/24 e 203.0.113.0/24:</b> reservados para documentação e exemplos.</li></ul>
    <p class="regra">Atenção: 172.<b>15</b>.x.x e 172.<b>32</b>.x.x <b>não</b> são privados. O bloco 172 privado vai só de 172.16 a 172.31.</p>`,
  banco: [
    [1, 'Qual destes endereços é privado?', '192.168.0.10', [['8.8.8.8', 'É um endereço público.'], ['200.160.2.3', 'É um endereço público.'], ['172.32.0.1', 'O bloco privado do 172 vai só até 172.31.']], ['Os blocos privados são 10/8, 172.16/12 e 192.168/16.', 'Todo 192.168.x.x é privado.'], 'Privados: 10, 172.16 a 172.31, 192.168.'],
    [1, 'O endereço 127.0.0.1 representa', 'o próprio computador (loopback)', [['o roteador da rede', 'O roteador tem um endereço da rede local, como 192.168.0.1.'], ['o servidor DNS do provedor', 'O DNS tem endereço próprio, configurado pelo DHCP.'], ['todos os computadores da rede', 'Isso é o broadcast.']], ['Todo o bloco 127.0.0.0/8 é de loopback.', 'Um pacote para 127.0.0.1 não sai da máquina: é usado para testar a pilha TCP/IP.']],
    ce(1, 'Endereços privados podem ser usados diretamente na internet, sem tradução.', false, ['Os privados se repetem em milhões de redes.', 'Por isso não podem circular na internet.', 'O roteador usa NAT para trocar o privado por um público na saída.']),
    [2, 'Um computador mostra o IP 169.254.37.12. A causa mais provável é', 'não ter conseguido endereço do servidor DHCP', [['estar com IP público fixo', 'A faixa 169.254 é link-local, não pública.'], ['estar conectado por VPN', 'VPN não gera endereço nessa faixa.'], ['o DNS estar respondendo devagar', 'DNS não define o IP do computador.']], ['169.254.0.0/16 é a faixa link-local.', 'O sistema escolhe um endereço dela quando não há outro disponível, como na falta de resposta do DHCP.']],
    [2, 'Qual é o maior endereço do bloco privado 172.16.0.0/12?', '172.31.255.255', [['172.16.255.255', 'Esse é o fim do /16, não do /12.'], ['172.255.255.255', 'O /12 não chega a tanto.'], ['172.32.0.0', 'Já está fora do bloco.']], ['/12 deixa 4 bits livres no segundo octeto: 2<sup>4</sup> = 16 valores.', 'De 16 a 16 + 15 = 31.', 'O fim é 172.31.255.255.']],
    ce(2, 'O endereço 255.255.255.255 é o broadcast limitado e não é repassado pelos roteadores.', true, ['Ele quer dizer "todos nesta rede local".', 'O pacote não passa para outras redes.']),
    [3, 'Quais endereços são reservados para documentação e exemplos?', '192.0.2.0/24, 198.51.100.0/24 e 203.0.113.0/24', [['10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16', 'São os privados de uso interno.'], ['127.0.0.0/8 e 169.254.0.0/16', 'São loopback e link-local.'], ['224.0.0.0/4 e 240.0.0.0/4', 'São multicast e reservado.']], ['Livros e manuais precisam de endereços de exemplo que não sejam de ninguém.', 'Para isso existem os três blocos TEST-NET.']],
    [3, 'O endereço 172.15.200.1 é', 'público', [['privado, do bloco 172.16.0.0/12', 'O bloco começa em 172.16; 172.15 está fora.'], ['loopback', 'Loopback é o 127.'], ['link-local', 'Link-local é o 169.254.']], ['O bloco privado do 172 vai de 172.16 a 172.31.', '15 é menor que 16, então está fora.']]
  ],
  geradores: [
    nv => {
      const tipo = pick(nv === 1 ? [0, 0, 1, 2, 3] : [0, 1, 1, 2, 3]);
      let ip, por;
      if (tipo === 0) { const b = pick(['10', '172', '192']); ip = b === '10' ? `10.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}` : b === '172' ? `172.${rnd(16, 31)}.${rnd(0, 255)}.${rnd(1, 254)}` : `192.168.${rnd(0, 255)}.${rnd(1, 254)}`; por = b === '172' ? `O segundo octeto ${ip.split('.')[1]} está entre 16 e 31: bloco 172.16.0.0/12.` : b === '10' ? 'Todo 10.x.x.x é privado: bloco 10.0.0.0/8.' : 'Todo 192.168.x.x é privado: bloco 192.168.0.0/16.'; }
      else if (tipo === 1) { ip = nv > 1 && Math.random() < .6 ? pick([`172.${pick([rnd(1, 15), rnd(32, 99)])}.${rnd(0, 255)}.${rnd(1, 254)}`, `192.${pick([167, 169, rnd(170, 200)])}.${rnd(0, 255)}.${rnd(1, 254)}`, `11.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}`])
        : `${pick([rnd(20, 99), rnd(130, 168), rnd(180, 191), rnd(200, 202), rnd(204, 223)])}.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}`;
        por = 'Ele não cai em nenhum bloco privado (10/8, 172.16/12, 192.168/16), nem no loopback (127) ou no link-local (169.254).'; }
      else if (tipo === 2) { ip = `127.${rnd(0, 255)}.${rnd(0, 255)}.${rnd(1, 254)}`; por = 'Todo 127.x.x.x é loopback: o próprio computador.'; }
      else { ip = `169.254.${rnd(1, 254)}.${rnd(1, 254)}`; por = '169.254.0.0/16 é a faixa link-local, que o aparelho usa quando não consegue outro endereço.'; }
      return { nv, q: `Que tipo de endereço é ${cod(ip)}?`, certa: TIPOS[tipo], erradas: TIPOS.filter((_, i) => i !== tipo).map(t => [t, t === 'Privado' ? 'Os privados são só 10/8, 172.16/12 e 192.168/16.' : t === 'Público' ? 'Ele está em um bloco reservado.' : t === 'Loopback' ? 'Loopback é o bloco 127.' : 'Link-local é o bloco 169.254.']),
        passos: ['Compare com os blocos reservados: 10/8, 172.16/12, 192.168/16, 127/8 e 169.254/16.', por, `Resposta: <mark>${TIPOS[tipo]}</mark>.`], mac: 'Privados: 10, 172.16 a 172.31, 192.168.' };
    }
  ],
  extra(el) { TI.classificar(el, 'Que endereço é este?', TIPOS, [['10.20.30.40', 0, 'Bloco 10.0.0.0/8.'], ['172.20.1.1', 0, '172.20 está entre 172.16 e 172.31.'], ['172.32.1.1', 1, '172.32 já está fora do bloco privado.'], ['127.0.0.1', 2, 'Loopback: o próprio computador.'], ['169.254.10.20', 3, 'Link-local: o aparelho se deu esse endereço.'], ['192.168.100.1', 0, 'Bloco 192.168.0.0/16.'], ['8.8.4.4', 1, 'Fora de qualquer bloco reservado.']]); }
};

// ================= MÁSCARA E CIDR =================
const mascara = {
  id: 'mascara', nome: 'Máscara e CIDR',
  texto: `<p>A <b>máscara</b> diz quais bits do IP são de rede (bits 1) e quais são de host (bits 0). Os 1 vêm sempre juntos, à esquerda.</p>
    <p><code>255.255.255.0</code> = <code>11111111.11111111.11111111.00000000</code>: 24 bits de rede e 8 de host.</p>
    <h3>Notação CIDR</h3>
    <p>Em vez de escrever a máscara inteira, conta-se quantos bits 1 ela tem: <code>192.168.1.0/24</code>. O CIDR também acabou com as classes: o corte pode cair em qualquer bit.</p>
    <h3>Os 9 valores possíveis de um octeto da máscara</h3>
    ${tab(['Bits 1', '0', '1', '2', '3', '4', '5', '6', '7', '8'], [['Valor', ...OCT]])}
    <p>Esses valores vêm da soma 128 + 64 + 32 + ... Exemplo: /26 = 24 + 2 bits, então o último octeto tem 2 bits ligados: 192. Máscara: <code>255.255.255.192</code>.</p>
    <h3>Quantos hosts cabem</h3>
    <p>Com <b>h</b> bits de host, cabem 2<sup>h</sup> endereços. Tiram-se 2, o de <b>rede</b> (todos os bits de host em 0) e o de <b>broadcast</b> (todos em 1):</p>
    <p class="regra"><b>Hosts utilizáveis = 2<sup>h</sup> − 2</b>, com h = 32 − prefixo. Um /24 tem 2<sup>8</sup> − 2 = 254 hosts.</p>
    <h3>As duas exceções: /31 e /32</h3>
    <ul><li><b>/31:</b> tem só 2 endereços. Em uma ligação <b>ponto a ponto</b>, como a de dois roteadores, os dois são usados, um em cada ponta. Ali não há endereço de rede nem broadcast da sub-rede.</li><li><b>/32:</b> é um endereço só. Serve para apontar um único aparelho, por exemplo em uma rota.</li></ul>`,
  banco: [
    [1, 'Qual máscara corresponde a /24?', '255.255.255.0', [['255.255.0.0', 'É o /16.'], ['255.0.0.0', 'É o /8.'], ['255.255.255.255', 'É o /32, um único endereço.']], ['/24 são 24 bits 1.', 'São 3 octetos cheios (255) e o último zerado.']],
    [1, 'Quantos hosts utilizáveis existem em uma rede /24?', '254', [['256', 'Esse é o total de endereços; faltou tirar rede e broadcast.'], ['255', 'Tirou só um dos dois endereços reservados.'], ['24', 'É o prefixo, não a quantidade de hosts.']], ['Bits de host: 32 − 24 = 8.', '2<sup>8</sup> = 256 endereços.', '256 − 2 = 254 hosts.']],
    ce(1, 'Na máscara de sub-rede, os bits 1 indicam a parte de rede do endereço.', true, ['Bits 1: rede.', 'Bits 0: host.']),
    [2, 'A máscara 255.255.255.224 equivale a qual prefixo?', '/27', [['/26', '/26 é 255.255.255.192.'], ['/28', '/28 é 255.255.255.240.'], ['/24', '/24 é 255.255.255.0.']], ['Os três primeiros octetos somam 24 bits.', '224 = 128 + 64 + 32: são 3 bits ligados.', '24 + 3 = 27.']],
    ce(2, 'A máscara 255.255.255.200 é válida.', false, ['Em binário, 200 é 11001000.', 'Os bits 1 não estão todos juntos à esquerda.', 'Os únicos valores válidos para um octeto da máscara são 0, 128, 192, 224, 240, 248, 252, 254 e 255.']),
    [2, 'Uma rede /30 é muito usada em links ponto a ponto entre roteadores. Quantos hosts ela comporta?', '2', [['4', 'São 4 endereços, mas 2 são rede e broadcast.'], ['6', 'Esse é o valor de um /29.'], ['30', 'É o prefixo.']], ['Bits de host: 32 − 30 = 2.', '2<sup>2</sup> − 2 = 2 hosts: exatamente um de cada lado do link.']],
    [3, 'Qual é a máscara de um /20?', '255.255.240.0', [['255.255.255.240', 'É o /28: os 4 bits estão no último octeto.'], ['255.255.224.0', 'É o /19.'], ['255.255.248.0', 'É o /21.']], ['20 = 16 + 4: dois octetos cheios e 4 bits no terceiro.', '4 bits ligados = 128 + 64 + 32 + 16 = 240.', 'Máscara: 255.255.240.0.']],
    [3, 'Quantos hosts utilizáveis existem em uma rede /22?', '1.022', [['1.024', 'Faltou tirar rede e broadcast.'], ['510', 'É o valor de um /23.'], ['2.046', 'É o valor de um /21.']], ['Bits de host: 32 − 22 = 10.', '2<sup>10</sup> = 1.024.', '1.024 − 2 = 1.022.']],
    [3, 'Dois roteadores estão ligados ponto a ponto, com um prefixo /31. Quantos endereços podem ser usados nessa ligação?', '2', [['0', 'A conta 2<sup>1</sup> − 2 daria zero, mas ela não vale para o /31 ponto a ponto.'], ['1', 'O /31 tem dois endereços, um para cada ponta.'], ['4', 'Esse é o total de endereços de um /30.']], ['32 − 31 = 1 bit de host: são 2 endereços.', 'Na ligação ponto a ponto não é preciso reservar rede e broadcast.', 'Cada roteador fica com um dos dois.'], 'O /31 é a exceção: nos links ponto a ponto, os 2 endereços valem.']
  ],
  geradores: [
    nv => { const p = nv === 1 ? pick([8, 16, 24, 25, 26, 27, 28]) : nv === 2 ? rnd(17, 30) : rnd(9, 30);
      return { nv, q: `Qual é a máscara decimal do prefixo /${p}?`, certa: mascIp(p), erradas: [p - 1, p + 1, p + 2, p - 2, p + 8, p - 8].filter(x => x >= 1 && x <= 32 && x !== p).map(x => [mascIp(x), `Essa é a máscara do /${x}.`]),
        passos: [`${p} = ${Math.floor(p / 8)} × 8 + ${p % 8}: ${Math.floor(p / 8)} octeto${Math.floor(p / 8) === 1 ? '' : 's'} cheio${Math.floor(p / 8) === 1 ? '' : 's'} (255)${p % 8 ? ` e ${p % 8} bit${p % 8 > 1 ? 's' : ''} no octeto seguinte` : ''}.`, ...(p % 8 ? [`${p % 8} bit${p % 8 > 1 ? 's' : ''} ligado${p % 8 > 1 ? 's' : ''} = ${[128, 64, 32, 16, 8, 4, 2].slice(0, p % 8).join(' + ')} = ${OCT[p % 8]}`] : []), `Máscara: <mark>${mascIp(p)}</mark>`], mac: '128 192 224 240 248 252 254 255.' }; },
    nv => { const p = nv === 1 ? pick([8, 16, 24, 25, 26]) : nv === 2 ? rnd(24, 30) : rnd(9, 23);
      return { nv, q: `A máscara ${cod(mascIp(p))} equivale a qual prefixo CIDR?`, certa: '/' + p, erradas: [p - 1, p + 1, p + 2, p - 2, 32 - p].filter(x => x >= 1 && x <= 32 && x !== p).map(x => ['/' + x, x === 32 - p ? 'Contou os bits 0 (de host), e não os bits 1.' : 'Recontar os bits 1 da máscara.']),
        passos: ['Conte os bits 1, octeto por octeto.', mascIp(p).split('.').map(o => `${o} = ${OCT.indexOf(+o)} bit${OCT.indexOf(+o) === 1 ? '' : 's'}`).join('; '), `Total: <mark>/${p}</mark>`] }; },
    nv => { const p = nv === 1 ? pick([24, 25, 26, 27, 28, 29, 30]) : nv === 2 ? rnd(20, 30) : rnd(10, 30), h = 32 - p;
      return { nv, q: `Quantos hosts utilizáveis cabem em uma rede /${p}?`, certa: fmt(hostsDe(p)), erradas: [[fmt(bloco(p)), 'Esse é o total de endereços: faltou tirar rede e broadcast.'], [fmt(bloco(p) - 1), 'Tirou só um dos dois endereços reservados.'], [fmt(2 * bloco(p) - 2), `Esse é o valor de um /${p - 1}.`], [fmt(bloco(p) / 2 - 2), `Esse é o valor de um /${p + 1}.`], [fmt(h * 2), 'Multiplicou por 2; é preciso elevar 2 ao número de bits.']].filter(e => e[0] !== fmt(hostsDe(p))),
        passos: [`Bits de host: 32 − ${p} = ${h}.`, `2<sup>${h}</sup> = ${fmt(bloco(p))} endereços.`, `Tire rede e broadcast: ${fmt(bloco(p))} − 2 = <mark>${fmt(hostsDe(p))}</mark>`], mac: 'Hosts = 2 elevado aos bits de host, menos 2.' }; },
    nv => { const k = nv === 1 ? pick([1, 2, 4, 8]) : rnd(1, 8), v = OCT[k];
      return { nv, q: `Quanto vale, em decimal, um octeto de máscara com ${k} bit${k > 1 ? 's' : ''} 1 seguido${k > 1 ? 's' : ''} de zeros?`, certa: String(v), erradas: [[String(2 ** k), 'Calculou 2 elevado a k; a máscara soma as posições da esquerda.'], [String(2 ** k - 1), 'Esse valor tem os bits 1 à direita, não à esquerda.'], [String(256 - 2 ** k), 'Calculou 256 − 2 elevado a k; o certo é 256 − 2 elevado aos bits 0.'], ...[OCT[k - 1], OCT[k + 1]].filter(x => x !== undefined && x !== v).map(x => [String(x), 'Contou um bit a mais ou a menos.'])].filter(e => e[0] !== String(v)),
        passos: ['Os bits 1 ficam à esquerda: 128, 64, 32, 16, 8, 4, 2, 1.', `Some os ${k} primeiros: ${[128, 64, 32, 16, 8, 4, 2, 1].slice(0, k).join(' + ')} = <mark>${v}</mark>`] }; }
  ],
  extra(el) {
    let p = 26;
    el.innerHTML = `<h2>Conversor de prefixo e máscara</h2><div class="form"><label>Prefixo<select id="cvp">${Array.from({ length: 33 }, (_, i) => `<option value="${i}"${i === p ? ' selected' : ''}>/${i}</option>`).join('')}</select></label><label>Ou digite uma máscara<input id="cvm" value="${mascIp(p)}" inputmode="decimal" autocomplete="off" spellcheck="false"></label></div><div class="saida" aria-live="polite"></div>`;
    const s = el.querySelector('.saida'), sel = el.querySelector('#cvp'), inp = el.querySelector('#cvm');
    const des = () => { const b = binIp(masc(p)).replace(/\./g, '');
      s.innerHTML = `<b>/${p} = ${mascIp(p)}</b><p>${[0, 8, 16, 24].map(i => cod(`<mark>${b.slice(i, Math.min(i + 8, Math.max(i, p)))}</mark>${b.slice(Math.max(i, Math.min(i + 8, p)), i + 8)}`)).join('.')}</p><p>${p} bits de rede e ${32 - p} de host: ${fmt(bloco(p))} endereço${p === 32 ? '' : 's'} no bloco.${p <= 30 ? ` Hosts utilizáveis: 2<sup>${32 - p}</sup> − 2 = <b>${fmt(hostsDe(p))}</b>.` : p === 31 ? ' A conta do 2<sup>h</sup> − 2 não vale aqui: em uma ligação ponto a ponto, os <b>2</b> endereços são usados.' : ' A conta do 2<sup>h</sup> − 2 não vale aqui: é <b>um único</b> endereço.'}</p>`; };
    sel.onchange = () => { p = +sel.value; inp.value = mascIp(p); des(); };
    inp.oninput = () => { const q = lerMasc(inp.value.trim()); if (q < 0) { s.innerHTML = '<p>Máscara inválida: são 4 octetos, e os bits 1 precisam vir todos juntos à esquerda. Valores possíveis em cada octeto: 0, 128, 192, 224, 240, 248, 252, 254 e 255.</p>'; return; } p = q; sel.value = p; des(); };
    des();
  }
};

// ================= CÁLCULO DE SUB-REDES =================
const subredes = {
  id: 'subredes', nome: 'Cálculo de sub-redes',
  texto: `<p>Dividir uma rede em <b>sub-redes</b> organiza o endereçamento e separa setores. De cada endereço com máscara, dá para descobrir cinco coisas:</p>
    <ul><li><b>Endereço de rede:</b> todos os bits de host em 0.</li><li><b>Broadcast:</b> todos os bits de host em 1.</li><li><b>Primeiro host:</b> rede + 1.</li><li><b>Último host:</b> broadcast − 1.</li><li><b>Hosts utilizáveis:</b> 2<sup>h</sup> − 2.</li></ul>
    <h3>O jeito rápido: o salto</h3>
    <ol><li>Ache o octeto em que a máscara não é 255 nem 0 (o "octeto interessante").</li><li>Salto = 256 − valor da máscara nesse octeto.</li><li>As sub-redes andam de salto em salto: 0, salto, 2 × salto...</li><li>A rede do IP é o múltiplo do salto logo abaixo (ou igual) ao valor do IP nesse octeto. O broadcast é a próxima rede menos 1.</li></ol>
    <p><b>Exemplo:</b> <code>192.168.1.77/26</code>. Máscara 255.255.255.192, salto 256 − 192 = 64. Redes: 0, 64, 128, 192. O 77 está entre 64 e 127.</p>
    ${tab(['Rede', 'Primeiro host', 'Último host', 'Broadcast'], [['192.168.1.64', '192.168.1.65', '192.168.1.126', '192.168.1.127']])}
    <h3>Quantas sub-redes</h3>
    <p>Ao "emprestar" <b>n</b> bits do host para a rede, nascem <b>2<sup>n</sup></b> sub-redes. Um /24 dividido em /27 empresta 3 bits: 2<sup>3</sup> = 8 sub-redes de 30 hosts.</p>
    <p class="regra">Por trás de tudo está a conta <b>IP AND máscara = rede</b>. É assim que o computador decide se o destino está na mesma rede ou se o pacote vai para o gateway. Use a calculadora abaixo para ver os bits.</p>`,
  banco: [
    [1, 'Qual é o endereço de rede do host 192.168.5.130/24?', '192.168.5.0', [['192.168.5.255', 'É o broadcast.'], ['192.168.5.1', 'É o primeiro host.'], ['192.168.0.0', 'Zerou um octeto que é de rede no /24.']], ['/24: os 3 primeiros octetos são de rede.', 'Zere o último: 192.168.5.0.']],
    [1, 'Qual é o broadcast da rede 10.1.1.0/24?', '10.1.1.255', [['10.1.1.0', 'É o endereço de rede.'], ['10.1.1.254', 'É o último host.'], ['10.255.255.255', 'Seria o broadcast de um /8.']], ['No broadcast, os bits de host ficam todos em 1.', 'No /24 o último octeto é de host: 255.']],
    ce(1, 'Em uma rede /24, o endereço de rede e o de broadcast não são dados a computadores.', true, ['O de rede identifica a sub-rede inteira.', 'O de broadcast fala com todos ao mesmo tempo.', 'Por isso a conta de hosts tira esses 2. A exceção é o /31, em ligações ponto a ponto.']),
    [2, 'Qual é o endereço de rede do host 172.16.10.77/26?', '172.16.10.64', [['172.16.10.0', 'Seria o caso de um /24.'], ['172.16.10.127', 'É o broadcast da sub-rede.'], ['172.16.10.65', 'É o primeiro host.']], ['/26 = 255.255.255.192. Salto: 256 − 192 = 64.', 'Sub-redes: 0, 64, 128, 192.', 'O 77 está entre 64 e 127: rede 172.16.10.64.']],
    [2, 'Uma rede /24 foi dividida em sub-redes /26. Quantas sub-redes surgiram?', '4', [['2', 'Esse seria o caso de /25.'], ['8', 'Esse seria o caso de /27.'], ['64', 'É o tamanho de cada sub-rede, não a quantidade.']], ['Bits emprestados: 26 − 24 = 2.', '2<sup>2</sup> = 4 sub-redes.']],
    [2, 'Os hosts 192.168.1.10/25 e 192.168.1.200/25 estão na mesma sub-rede?', 'Não: o primeiro está em 192.168.1.0 e o segundo em 192.168.1.128', [['Sim: os dois estão em 192.168.1.0', 'Com /25, o 200 já passou para a segunda metade.'], ['Sim: os dois estão em 192.168.1.128', 'O 10 está na primeira metade.'], ['Não dá para saber sem o gateway', 'A máscara basta para decidir.']], ['/25: salto de 128. Sub-redes: 0 e 128.', '10 está entre 0 e 127; 200 está entre 128 e 255.', 'São redes diferentes: a conversa precisa passar por um roteador.']],
    [3, 'Qual é o último host válido da sub-rede de 10.0.37.200/20?', '10.0.47.254', [['10.0.47.255', 'É o broadcast.'], ['10.0.37.254', 'O /20 não termina no terceiro octeto 37.'], ['10.0.63.254', 'Usou um salto de 32; o do /20 é 16.']], ['/20 = 255.255.240.0. O octeto interessante é o 3º, com salto 256 − 240 = 16.', 'Redes no 3º octeto: 0, 16, 32, 48... O 37 está entre 32 e 47.', 'Rede 10.0.32.0, broadcast 10.0.47.255, último host 10.0.47.254.']],
    [3, 'Um setor precisa de 50 hosts. Qual o maior prefixo (a menor sub-rede) que atende?', '/26', [['/27', 'Tem só 30 hosts.'], ['/25', 'Atende, mas desperdiça: 126 hosts.'], ['/28', 'Tem só 14 hosts.']], ['Procure a menor potência de 2 que, menos 2, chega a 50.', '2<sup>5</sup> − 2 = 30 não basta; 2<sup>6</sup> − 2 = 62 basta.', '6 bits de host: 32 − 6 = /26.']]
  ],
  geradores: [
    nv => { const p = prefixo(nv), ip = hostAleatorio(p), r = redeDe(ip, p), bc = bcDe(ip, p), b = bloco(p);
      return { nv, q: `Qual é o endereço de rede do host ${cod(n2ip(ip) + '/' + p)}?`, certa: n2ip(r),
        erradas: [[n2ip(bc), 'Esse é o broadcast: bits de host em 1.'], [n2ip(r + 1), 'Esse é o primeiro host, não o endereço da rede.'], [n2ip(r + b), 'Essa é a sub-rede seguinte.'], ...(r >= b ? [[n2ip(r - b), 'Essa é a sub-rede anterior.']] : []), [n2ip(ip - ip % 256), 'Zerou só o último octeto, sem olhar a máscara.'], [n2ip(ip - ip % 65536), 'Zerou dois octetos, sem olhar a máscara.']].filter(e => e[0] !== n2ip(r)),
        passos: [...octetoInteressante(ip, p, 'rede'), `Endereço de rede: <mark>${n2ip(r)}</mark>`], mac: 'Rede: bits de host em 0. Broadcast: bits de host em 1.' }; },
    nv => { const p = prefixo(nv), ip = hostAleatorio(p), r = redeDe(ip, p), bc = bcDe(ip, p), b = bloco(p);
      return { nv, q: `Qual é o endereço de broadcast da sub-rede do host ${cod(n2ip(ip) + '/' + p)}?`, certa: n2ip(bc),
        erradas: [[n2ip(r), 'Esse é o endereço de rede.'], [n2ip(bc - 1), 'Esse é o último host.'], [n2ip(bc + b), 'É o broadcast da sub-rede seguinte.'], [n2ip(r + b), 'É a próxima rede; o broadcast é ela menos 1.'], [n2ip(ip - ip % 256 + 255), 'Pôs 255 só no último octeto, sem olhar a máscara.']].filter(e => e[0] !== n2ip(bc)),
        passos: [...octetoInteressante(ip, p, 'broadcast'), `A próxima rede é ${n2ip(r + b)}; o broadcast é o endereço anterior: <mark>${n2ip(bc)}</mark>`] }; },
    nv => { const p = prefixo(nv), ip = hostAleatorio(p), r = redeDe(ip, p), bc = bcDe(ip, p), b = bloco(p), fx = (a, z) => `${n2ip(a)} a ${n2ip(z)}`;
      return { nv, q: `Qual é a faixa de hosts válidos da sub-rede de ${cod(n2ip(ip) + '/' + p)}?`, certa: fx(r + 1, bc - 1),
        erradas: [[fx(r, bc), 'Incluiu a rede e o broadcast, que não vão para computadores.'], [fx(r + 1, bc), 'O último endereço é o broadcast.'], [fx(r, bc - 1), 'O primeiro endereço é o da rede.'], [fx(r + b + 1, bc + b - 1), 'Essa é a faixa da sub-rede seguinte.']],
        passos: [...octetoInteressante(ip, p, 'rede'), `Rede ${n2ip(r)} e broadcast ${n2ip(bc)}.`, `Hosts: do seguinte à rede até o anterior ao broadcast: <mark>${fx(r + 1, bc - 1)}</mark>`] }; },
    nv => { const a = pick(nv === 1 ? [24] : [24, 16]), k = nv === 1 ? rnd(1, 3) : nv === 2 ? rnd(2, 5) : rnd(3, a === 16 ? 10 : 6), c = a + k, s = 2 ** k, h = hostsDe(c), base = a === 24 ? `192.168.${rnd(0, 255)}.0` : `172.${rnd(16, 31)}.0.0`, txt = (x, y) => `${fmt(x)} sub-rede${x > 1 ? 's' : ''} de ${fmt(y)} hosts`;
      return { nv, q: `A rede ${cod(base + '/' + a)} foi dividida em sub-redes ${cod('/' + c)}. Quantas sub-redes surgem e quantos hosts cabem em cada uma?`, certa: txt(s, h),
        erradas: [[txt(s, h + 2), 'Contou rede e broadcast como hosts.'], [txt(h + 2, s - 2 > 0 ? s - 2 : s), 'Trocou: o expoente das sub-redes é o dos bits emprestados.'], [txt(2 * s, h), 'Emprestou um bit a mais na conta das sub-redes.'], [txt(s / 2 || 1, h), 'Emprestou um bit a menos na conta das sub-redes.'], [txt(s, 2 * h + 2), 'Usou um bit de host a mais.']].filter(e => e[0] !== txt(s, h)),
        passos: [`Bits emprestados: ${c} − ${a} = ${k}. Sub-redes: 2<sup>${k}</sup> = ${fmt(s)}.`, `Bits de host que sobram: 32 − ${c} = ${32 - c}. Hosts: 2<sup>${32 - c}</sup> − 2 = ${fmt(h)}.`, `Resposta: <mark>${txt(s, h)}</mark>`], mac: 'Bits emprestados viram sub-redes; bits que sobram viram hosts.' }; },
    nv => { const p = nv === 1 ? pick([24, 25, 26]) : nv === 2 ? rnd(25, 29) : rnd(18, 28), A = hostAleatorio(p), mesma = Math.random() < .5, r = redeDe(A, p), b = bloco(p);
      let B = mesma ? r + rnd(1, b - 2) : (r >= b && Math.random() < .5 ? r - b : r + b) + rnd(1, b - 2); if (B === A) B = A === r + 1 ? r + 2 : r + 1;
      const rB = redeDe(B, p), certa = mesma ? `Sim: os dois estão na rede ${n2ip(r)}` : `Não: um está em ${n2ip(r)} e o outro em ${n2ip(rB)}`;
      return { nv: Math.max(2, nv), q: `Os hosts ${cod(n2ip(A) + '/' + p)} e ${cod(n2ip(B) + '/' + p)} estão na mesma sub-rede?`, certa,
        erradas: mesma ? [[`Não: um está em ${n2ip(r)} e o outro em ${n2ip(r + b)}`, 'Confira o salto: os dois caem no mesmo bloco.'], [`Sim: os dois estão na rede ${n2ip(r + b)}`, 'A rede certa é o múltiplo do salto logo abaixo do IP.'], ['Não dá para saber sem o endereço do gateway', 'O IP e a máscara bastam para decidir.']]
          : [[`Sim: os dois estão na rede ${n2ip(r)}`, `Com /${p}, o segundo endereço já pertence a outro bloco.`], [`Sim: os dois estão na rede ${n2ip(rB)}`, `Com /${p}, o primeiro endereço pertence a outro bloco.`], ['Não dá para saber sem o endereço do gateway', 'O IP e a máscara bastam para decidir.']],
        passos: [`Calcule a rede de cada um com /${p} (blocos de ${fmt(b)} endereços).`, `${n2ip(A)} → rede ${n2ip(r)}`, `${n2ip(B)} → rede ${n2ip(rB)}`, mesma ? 'As redes são iguais: <mark>mesma sub-rede</mark>, conversa direta.' : 'As redes são diferentes: <mark>sub-redes diferentes</mark>, o pacote passa pelo roteador.'] }; },
    nv => { const N = nv === 1 ? pick([10, 20, 25, 50, 60, 100, 120]) : nv === 2 ? rnd(5, 250) : rnd(130, 4000), h = Math.ceil(Math.log2(N + 2)), p = 32 - h;
      const certa = `/${p} (${mascIp(p)})`, op = x => `/${x} (${mascIp(x)})`;
      return { nv, q: `Uma sub-rede precisa de pelo menos ${fmt(N)} hosts. Qual é o maior prefixo (a menor sub-rede) que atende?`, certa,
        erradas: [[op(p + 1), `Não cabe: /${p + 1} tem só ${fmt(hostsDe(p + 1))} hosts.`], [op(p - 1), `Cabe, mas não é o menor: /${p - 1} tem ${fmt(hostsDe(p - 1))} hosts.`], [op(p + 2), `Não cabe: /${p + 2} tem só ${fmt(hostsDe(p + 2))} hosts.`], [op(p - 2), 'Cabe, mas desperdiça endereços.']],
        passos: [`Procure h tal que 2<sup>h</sup> − 2 ≥ ${fmt(N)}.`, `2<sup>${h - 1}</sup> − 2 = ${fmt(2 ** (h - 1) - 2)} não basta; 2<sup>${h}</sup> − 2 = ${fmt(2 ** h - 2)} basta.`, `${h} bits de host: 32 − ${h} = <mark>/${p}</mark>, máscara ${mascIp(p)}.`] }; }
  ],
  extra(el) {
    let ip = '192.168.1.77', p = 26;
    el.innerHTML = `<h2>Calculadora de sub-rede</h2><p class="dica">Digite um IP e escolha o prefixo. A conta IP AND máscara aparece bit a bit: a parte de rede fica destacada.</p>
      <div class="form"><label>Endereço IPv4<input id="sbip" value="${ip}" inputmode="decimal" autocomplete="off" spellcheck="false"></label><label>Prefixo<select id="sbp">${Array.from({ length: 23 }, (_, i) => i + 8).map(i => `<option value="${i}"${i === p ? ' selected' : ''}>/${i} = ${mascIp(i)}</option>`).join('')}</select></label></div><div class="saida" aria-live="polite"></div>`;
    const s = el.querySelector('.saida');
    const linha = (n, nome) => { const b = binIp(n).replace(/\./g, ''); return [nome, `<code style="white-space:nowrap">${[0, 8, 16, 24].map(i => `${b.slice(i, i + 8).split('').map((x, j) => i + j < p ? `<mark>${x}</mark>` : x).join('')}`).join('.')}</code>`, n2ip(n)]; };
    const des = () => {
      if (!ipValido(ip)) { s.innerHTML = '<p>Digite 4 números de 0 a 255 separados por ponto.</p>'; return; }
      const n = ip2n(ip), r = redeDe(n, p), bc = bcDe(n, p);
      s.innerHTML = `<b>Rede ${n2ip(r)}/${p}</b>${tab(['', 'Binário', 'Decimal'], [linha(n, 'IP'), linha(masc(p), 'Máscara'), linha(r, 'IP AND máscara')])}
        <p>Onde a máscara tem 1, o bit do IP passa igual; onde tem 0, vira 0. O resultado é o endereço de rede.</p>
        ${tab(['Rede', 'Primeiro host', 'Último host', 'Broadcast', 'Hosts'], [[n2ip(r), n2ip(r + 1), n2ip(bc - 1), n2ip(bc), fmt(hostsDe(p))]])}
        ${n === r ? '<p>Atenção: o endereço digitado é o próprio endereço de rede, que não vai para computadores.</p>' : n === bc ? '<p>Atenção: o endereço digitado é o broadcast, que não vai para computadores.</p>' : ''}`;
    };
    el.querySelector('#sbip').oninput = e => { ip = e.target.value.trim(); des(); };
    el.querySelector('#sbp').onchange = e => { p = +e.target.value; des(); };
    des();
  }
};

// ================= ARP, ICMP, PING E TRACEROUTE =================
const ICMP = [[0, 'Echo Reply (resposta do ping)'], [3, 'Destination Unreachable (destino inalcançável)'], [5, 'Redirect (use outro caminho)'], [8, 'Echo (pedido do ping)'], [11, 'Time Exceeded (tempo de vida esgotado)']];
const arpicmp = {
  id: 'arpicmp', nome: 'ARP, ICMP, ping e traceroute',
  texto: `<h3>ARP: do IP ao endereço físico</h3>
    <p>Dentro da rede local, quem entrega o quadro é o endereço <b>MAC</b> da placa. O <b>ARP</b> descobre o MAC de um IP:</p>
    <ul class="fluxo"><li>Pergunta em broadcast<small>quem tem 192.168.0.20?</small></li><li>O dono responde direto<small>sou eu, meu MAC é...</small></li><li>Guarda no cache<small>tabela ARP</small></li></ul>
    <p>Se o destino está em outra rede, o computador pergunta o MAC do <b>gateway</b>, e não o do destino final. No Windows, <code>arp -a</code> mostra a tabela.</p>
    <h3>ICMP: as mensagens de controle</h3>
    <p>O <b>ICMP</b> avisa problemas e faz testes. Ele não transporta dados de aplicação.</p>
    ${tab(['Tipo', 'Mensagem'], ICMP.map(([n, t]) => [n, t]))}
    <p><b>ping</b> envia Echo (tipo 8) e espera Echo Reply (tipo 0): mostra se o destino responde e quanto tempo leva.</p>
    <p><b>traceroute</b> (no Windows, <code>tracert</code>) descobre o caminho. Ele envia pacotes com TTL 1, 2, 3...; cada roteador que zera o TTL descarta o pacote e devolve um Time Exceeded (tipo 11), revelando quem ele é. O <code>tracert</code> do Windows usa pacotes ICMP Echo; o <code>traceroute</code> do Linux, por padrão, usa UDP.</p>
    <p class="regra">TTL é um contador: cada roteador tira 1. Se chegar a zero, o pacote morre. Isso impede pacotes rodando em círculo para sempre.</p>`,
  banco: [
    [1, 'Qual protocolo descobre o endereço MAC correspondente a um endereço IP na rede local?', 'ARP', [['DNS', 'Traduz nomes em IP, não IP em MAC.'], ['DHCP', 'Entrega configurações de IP.'], ['ICMP', 'Envia mensagens de controle e erro.']], ['ARP: protocolo de resolução de endereços.', 'Ele pergunta à rede quem tem aquele IP e recebe o MAC como resposta.'], 'DNS: nome → IP. ARP: IP → MAC.'],
    [1, 'O comando ping utiliza qual protocolo?', 'ICMP', [['TCP', 'O ping não abre conexão.'], ['ARP', 'O ARP pode ser usado antes, mas não é o ping.'], ['HTTP', 'É protocolo de páginas web.']], ['O ping envia ICMP Echo.', 'O destino devolve ICMP Echo Reply.']],
    ce(1, 'A pergunta do ARP é enviada em broadcast, e a resposta volta direto para quem perguntou.', true, ['Quem pergunta não sabe o MAC do destino, então pergunta a todos.', 'Só o dono do IP responde, e responde direto.']),
    [2, 'Um computador vai enviar um pacote para um servidor em outra rede. O ARP será usado para descobrir o MAC de quem?', 'Do gateway padrão', [['Do servidor de destino', 'O MAC só vale dentro da rede local; o servidor está fora dela.'], ['Do servidor DNS', 'O DNS já foi consultado antes, para achar o IP.'], ['Do próprio computador', 'Ele já conhece o próprio MAC.']], ['O computador compara o IP de destino com a própria rede usando a máscara.', 'Como é outra rede, o pacote vai para o gateway.', 'Então ele precisa do MAC do gateway.']],
    [2, 'O traceroute descobre os roteadores do caminho aproveitando qual mensagem ICMP?', 'Time Exceeded', [['Echo Reply', 'É a resposta final do destino, não dos roteadores do meio.'], ['Redirect', 'Indica um caminho melhor, mas não é a base do traceroute.'], ['Source Quench', 'Era um aviso de congestionamento, sem relação com o traceroute.']], ['O traceroute manda pacotes com TTL 1, depois 2, depois 3...', 'Cada roteador em que o TTL zera devolve Time Exceeded, e assim se identifica.']],
    ce(2, 'Se um ping falha, o computador de destino com certeza está desligado.', false, ['O destino pode estar ligado e um firewall bloquear o ICMP.', 'O problema também pode estar no caminho.', 'Ping que falha pede investigação, não conclusão.']),
    [3, 'O campo TTL de um pacote IP serve para', 'limitar quantos roteadores o pacote pode atravessar', [['medir a velocidade da conexão', 'O tempo do ping é medido pelo relógio, não pelo TTL.'], ['indicar o tamanho máximo do pacote', 'Esse limite é o MTU.'], ['guardar a porta de destino', 'Porta é campo do TCP ou do UDP.']], ['Cada roteador diminui o TTL em 1.', 'Ao chegar a zero, o pacote é descartado.', 'Isso evita que pacotes perdidos circulem para sempre.']],
    [3, 'Um roteador recebe um pacote para uma rede que ele não sabe alcançar. Que mensagem ICMP ele pode devolver à origem?', 'Destination Unreachable (tipo 3)', [['Echo Reply (tipo 0)', 'É a resposta ao ping.'], ['Time Exceeded (tipo 11)', 'É para TTL esgotado.'], ['Echo (tipo 8)', 'É o pedido do ping.']], ['"Inalcançável" é exatamente o caso.', 'O ICMP tipo 3 avisa que o destino não pode ser alcançado.']]
  ],
  geradores: [
    nv => { const m = pick(ICMP), outros = TI.embaralhar(ICMP.filter(x => x[0] !== m[0]));
      return { nv: Math.max(2, nv), q: `Qual mensagem ICMP tem o tipo ${m[0]}?`, certa: m[1], erradas: outros.map(x => [x[1], `Essa é a mensagem do tipo ${x[0]}.`]),
        passos: ['Os tipos mais comuns: 8 pedido do ping, 0 resposta, 3 inalcançável, 11 tempo esgotado.', `Tipo ${m[0]}: <mark>${m[1]}</mark>.`], mac: 'Ping vai com 8 e volta com 0.' }; },
    nv => { const n = rnd(2, 7);
      return { nv, q: `No traceroute, o pacote enviado com TTL ${n} revela qual equipamento do caminho?`, certa: `O ${n}º roteador`, erradas: [[`O ${n - 1}º roteador`, 'Esse foi revelado pelo pacote anterior.'], [`O ${n + 1}º roteador`, 'Esse será revelado pelo próximo pacote.'], ['O destino final', 'O destino só responde quando o TTL é suficiente para chegar até ele.'], ['Sempre o gateway padrão', 'O gateway é revelado pelo TTL 1.']],
        passos: ['Cada roteador tira 1 do TTL.', `Com TTL ${n}, o valor chega a zero no ${n}º roteador.`, `Ele descarta o pacote e devolve Time Exceeded: assim aparece o <mark>${n}º roteador</mark>.`] }; }
  ],
  extra(el) { TI.ordenar(el, 'O ARP passo a passo', ['O computador precisa enviar para 192.168.0.20', 'Procura o IP na tabela ARP e não encontra', 'Envia a pergunta em broadcast', 'Só o dono do IP responde, direto', 'O par IP e MAC entra na tabela', 'O quadro é enviado para o MAC descoberto']); }
};

// ================= NAT E PAT =================
const nat = {
  id: 'nat', nome: 'NAT e PAT',
  texto: `<p>Os endereços IPv4 públicos são poucos para tantos aparelhos. A saída foi usar <b>endereços privados</b> dentro de casa e da empresa, e trocar por um público na hora de sair para a internet. Essa troca é o <b>NAT</b>.</p>
    <h3>Os tipos</h3>
    <ul><li><b>NAT estático:</b> um privado sempre ligado ao mesmo público. Permite que a internet alcance um servidor interno.</li><li><b>NAT dinâmico:</b> os privados pegam emprestado um público de um conjunto (pool). Se o pool acabar, alguém fica sem sair.</li><li><b>PAT (ou NAPT, "NAT overload"):</b> todos saem pelo <b>mesmo IP público</b>, e o roteador diferencia as conexões pela <b>porta</b>. É o que o roteador de casa faz.</li></ul>
    <h3>Como o PAT separa as conversas</h3>
    ${tab(['Dentro (privado)', 'Fora (público)'], [['192.168.0.10 : 50001', '203.0.113.5 : 40001'], ['192.168.0.11 : 50001', '203.0.113.5 : 40002'], ['192.168.0.12 : 52000', '203.0.113.5 : 40003']])}
    <p>Quando a resposta chega na porta 40002, o roteador consulta a tabela e sabe que é do 192.168.0.11.</p>
    <p><b>Redirecionamento de porta</b> (port forwarding) é uma regra fixa no PAT: "o que chegar na porta 443 do público vai para o servidor web interno".</p>
    <p class="regra">NAT economiza endereços, mas não é firewall. A segurança de verdade vem de regras de filtragem.</p>`,
  banco: [
    [1, 'Qual é o principal motivo de existir o NAT?', 'Permitir que muitos aparelhos com IP privado usem poucos IPs públicos', [['Criptografar o tráfego da internet', 'NAT não criptografa nada.'], ['Traduzir nomes em endereços IP', 'Isso é o DNS.'], ['Distribuir IPs automaticamente', 'Isso é o DHCP.']], ['Endereços públicos IPv4 são escassos.', 'O NAT troca o endereço privado de dentro por um público na saída.']],
    [1, 'O roteador de casa coloca todos os aparelhos na internet com um único IP público. Que técnica é essa?', 'PAT (NAT com portas)', [['NAT estático', 'Liga um privado a um público fixo, um para um.'], ['DHCP', 'Entrega IPs privados dentro de casa, mas não faz a tradução.'], ['ARP', 'Descobre MAC a partir do IP.']], ['Todos saem pelo mesmo IP público.', 'O roteador diferencia as conversas pela porta de origem.', 'Isso é PAT, também chamado de NAPT ou NAT overload.']],
    ce(1, 'Para sair para a internet, um endereço privado precisa passar por NAT.', true, ['Endereços privados não circulam na internet.', 'O NAT troca o privado por um público na saída e desfaz a troca na volta.']),
    [2, 'Uma empresa quer que um servidor interno seja sempre alcançado pela internet no mesmo IP público. Qual tipo de NAT é o indicado?', 'NAT estático', [['NAT dinâmico', 'O público emprestado pode mudar.'], ['PAT sem regras', 'Sem redirecionamento, conexões vindas de fora não sabem para onde ir.'], ['APIPA', 'É autoconfiguração link-local, sem relação com NAT.']], ['O servidor precisa de um endereço público fixo e conhecido.', 'O NAT estático amarra o privado do servidor a um público, um para um.']],
    [2, 'No PAT, como o roteador sabe para qual computador interno entregar uma resposta?', 'Pela porta registrada na tabela de tradução', [['Pelo endereço MAC do pacote vindo da internet', 'O MAC muda a cada trecho e não identifica o computador interno.'], ['Pelo DNS do provedor', 'O DNS não participa da tradução.'], ['Envia a resposta em broadcast para todos', 'O roteador entrega só para quem fez a conexão.']], ['Na saída, o roteador anota: privado e porta de dentro, público e porta de fora.', 'Na volta, procura a porta de fora na tabela e acha o computador.']],
    ce(2, 'O NAT substitui o firewall, porque esconde os computadores internos.', false, ['Esconder endereços não é o mesmo que filtrar tráfego.', 'A proteção depende de regras de firewall.']),
    [3, 'No NAT dinâmico com um conjunto de 4 IPs públicos, o que acontece quando o quinto computador tenta sair ao mesmo tempo?', 'Ele fica sem acesso até um endereço ser liberado', [['Ele recebe um IP público novo do provedor', 'O roteador só usa os endereços do conjunto.'], ['Ele passa a usar o IP privado na internet', 'Privados não circulam na internet.'], ['Ele divide o IP com outro, separado por porta', 'Isso é PAT, não NAT dinâmico puro.']], ['No NAT dinâmico, cada computador com conexões ativas ocupa um público inteiro.', 'Com 4 ocupados, o quinto espera. Por isso o PAT, que compartilha um IP por portas, é o mais usado.']],
    [3, 'O redirecionamento de porta (port forwarding) no roteador serve para', 'encaminhar o que chega a uma porta do IP público para um computador interno', [['trocar a porta 80 por 443 automaticamente', 'Isso seria redirecionamento HTTP, outra coisa.'], ['bloquear todas as portas externas', 'Isso é regra de firewall.'], ['converter IPv4 em IPv6', 'Isso exige outros mecanismos de transição.']], ['Sem regra, conexões vindas de fora não sabem para qual computador ir.', 'A regra diz: "porta X do público vai para o IP e a porta Y de dentro".']]
  ],
  extra(el) { TI.ordenar(el, 'O caminho de um pacote pelo PAT', ['O notebook 192.168.0.10 envia da porta 50001', 'O roteador troca a origem pelo IP público e uma porta nova', 'O roteador anota a troca na tabela', 'O servidor na internet responde para o IP público', 'O roteador procura a porta na tabela', 'A resposta é entregue ao 192.168.0.10, porta 50001']); }
};

// ================= RECURSO: MENSAGENS PASSO A PASSO =================
// cfg: { titulo, dica, alt, nos:{id:{x,y,w,t}}, grupos:[{k, nome, ops:[[valor, texto]...]}], cena(estado) }
// cena devolve { nos?, p:[[de, para, texto, tipo]...], fim:[título, texto], off:[ids desligados] }; tipo: 'ok' | 'erro' (não chega). de === para: a máquina age sozinha.
function mensagens(el, cfg) {
  const est = {}; cfg.grupos.forEach(g => { est[g.k] = typeof g.ops === 'function' ? g.ops(est)[0][0] : g.ops[0][0]; });
  let n = 0;
  el.innerHTML = `<h2>${cfg.titulo}</h2><p class="dica">${cfg.dica}</p><div class="gr"></div><div class="fig"></div><div class="acts"><button type="button" class="btn go prox">Próximo passo</button><button type="button" class="btn tudo">Mostrar tudo</button><button type="button" class="btn zera">Recomeçar</button></div><div class="saida" aria-live="polite"></div>`;
  const borda = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y, t = Math.min(dx ? (a.w / 2 + 3) / Math.abs(dx) : 9, dy ? 19 / Math.abs(dy) : 9); return [a.x + dx * t, a.y + dy * t]; };
  const ops = g => typeof g.ops === 'function' ? g.ops(est) : g.ops;
  const grupos = () => { el.querySelector('.gr').innerHTML = cfg.grupos.map(g => `<p style="margin:10px 0 6px"><b>${g.nome}</b></p><div class="chips">${ops(g).map(([v, t]) => `<button type="button" data-g="${g.k}" data-v="${v}" aria-pressed="${est[g.k] === v}">${t}</button>`).join('')}</div>`).join(''); };
  const des = () => {
    const c = cfg.cena(est), N = c.nos || cfg.nos, off = c.off || [], at = n ? c.p[n - 1] : null, L = [];
    const pares = {}; c.p.slice(0, n).forEach(([a, b, , tp]) => { if (a !== b && tp !== 'erro') pares[[a, b].sort().join()] = [a, b]; });
    Object.keys(pares).forEach(k => { const [a, b] = pares[k], p = borda(N[a], N[b]), q = borda(N[b], N[a]); L.push(`<path d="M${p[0]} ${p[1]} L${q[0]} ${q[1]}" stroke="var(--line)" stroke-width="3"/>`); });
    if (at && at[0] !== at[1]) {
      const p = borda(N[at[0]], N[at[1]]), q = borda(N[at[1]], N[at[0]]), er = at[3] === 'erro', cor = er ? 'var(--bad)' : 'var(--ok)';
      const f = er ? [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2] : q, an = Math.atan2(q[1] - p[1], q[0] - p[0]), pt = d => `${f[0] - 11 * Math.cos(an + d)} ${f[1] - 11 * Math.sin(an + d)}`;
      L.push(`<path d="M${p[0]} ${p[1]} L${f[0]} ${f[1]}" stroke="${cor}" stroke-width="4"${er ? ' stroke-dasharray="6 5"' : ''}/>` + (er ? `<text x="${f[0]}" y="${f[1] + 7}" font-size="22" font-weight="800" text-anchor="middle" fill="${cor}">✗</text>` : `<path d="M${pt(.5)} L${f[0]} ${f[1]} L${pt(-.5)}" stroke="${cor}" stroke-width="4" fill="none"/>`));
    }
    const cx = Object.keys(N).map(k => { const o = N[k], d = off.indexOf(k) >= 0, on = at && (at[0] === k || at[1] === k); return `<rect x="${o.x - o.w / 2}" y="${o.y - 16}" width="${o.w}" height="32" rx="7" fill="${d ? 'var(--badbg)' : on ? 'var(--mark)' : 'var(--sup)'}" stroke="${d ? 'var(--bad)' : on ? 'var(--acc)' : 'currentColor'}" stroke-width="2"/><text x="${o.x}" y="${o.y + 5}" font-size="13" font-weight="800" text-anchor="middle" fill="currentColor">${o.t}</text>${d ? `<text x="${o.x}" y="${o.y + 29}" font-size="11" text-anchor="middle" fill="var(--bad)">fora do ar</text>` : ''}`; }).join('');
    el.querySelector('.fig').innerHTML = `<svg viewBox="0 0 320 ${cfg.alt}" role="img" aria-label="${at ? `Passo ${n}: ${at[2].replace(/<[^>]+>/g, '').replace(/"/g, '')}` : cfg.titulo}" style="width:100%;max-width:500px;display:block;margin:14px auto;color:var(--ink)">${L.join('')}${cx}</svg>`;
    const fim = n === c.p.length;
    el.querySelector('.saida').innerHTML = `${n ? `<ol>${c.p.slice(0, n).map(([a, b, t, tp], i) => `<li${i === n - 1 ? ' style="font-weight:700"' : ''}>${a === b ? `<b>${N[a].t}:</b>` : `<b>${N[a].t} → ${N[b].t}:</b>`} ${t}${tp === 'erro' ? ' <span style="color:var(--bad)">✗</span>' : ''}</li>`).join('')}</ol>` : '<p>Toque em "Próximo passo" para começar.</p>'}${fim ? `<p class="regra"><b>${c.fim[0]}</b> ${c.fim[1]}</p>` : ''}`;
    el.querySelector('.prox').disabled = el.querySelector('.tudo').disabled = fim; el.querySelector('.prox').style.opacity = el.querySelector('.tudo').style.opacity = fim ? .45 : 1;
  };
  el.querySelector('.gr').onclick = e => { const b = e.target.closest('button'); if (!b) return; const g = b.dataset.g, v = b.dataset.v; est[g] = v; cfg.grupos.forEach(x => { if (!ops(x).some(o => o[0] === est[x.k])) est[x.k] = ops(x)[0][0]; }); n = 0; grupos(); des(); const f = [].slice.call(el.querySelectorAll('.gr button')).filter(x => x.dataset.g === g && x.dataset.v === v)[0]; if (f) f.focus({ preventScroll: true }); };
  el.querySelector('.prox').onclick = () => { n++; des(); };
  el.querySelector('.tudo').onclick = () => { n = cfg.cena(est).p.length; des(); };
  el.querySelector('.zera').onclick = () => { n = 0; des(); };
  grupos(); des();
}

// ================= DNS RECURSIVO E ITERATIVO =================
const dnsconsulta = {
  id: 'dnsconsulta', nome: 'DNS: recursiva e iterativa',
  texto: `<p>Você pede ao colega o telefone de um cliente. Ele pode reagir de dois jeitos:</p>
    <ul><li>"<b>Deixa comigo.</b>" Ele sai perguntando e volta com o número. Você perguntou uma vez só.</li><li>"<b>Não sei, mas pergunte à Ana.</b>" Quem continua a busca é você.</li></ul>
    <p>O primeiro jeito é a consulta <b>recursiva</b>. O segundo é a <b>iterativa</b>. O DNS usa os dois, um depois do outro.</p>
    ${tab(['', 'Recursiva', 'Iterativa'], [['O que se pede', '"Traga a resposta final"', '"Diga o que você sabe"'], ['O que volta', 'O IP ou um erro', 'O IP ou uma <b>indicação</b> de outro servidor'], ['Quem faz o trabalho', 'O servidor consultado', 'Quem perguntou'], ['Onde acontece', 'Do seu computador ao resolvedor', 'Do resolvedor à raiz, ao .br e ao autoritativo']])}
    <p class="regra"><b>Recursiva:</b> "resolva para mim". <b>Iterativa:</b> "me diga para quem perguntar". O nome é <b>iterativa</b>, de repetir, e não "interativa".</p>
    <h3>Quem é quem</h3>
    <ul><li><b>Cliente DNS:</b> a parte do sistema que pergunta. Sozinha, ela não percorre o caminho: depende do resolvedor.</li><li><b>Resolvedor recursivo:</b> o servidor DNS do provedor, da empresa ou um público. Faz a busca e guarda o resultado.</li><li><b>Servidor raiz:</b> não sabe o IP do site, mas sabe quem cuida do <code>.br</code>, do <code>.com</code> e dos demais.</li><li><b>Servidor do .br:</b> sabe quem cuida de <code>exemplo.com.br</code>.</li><li><b>Servidor autoritativo:</b> tem os registros do domínio. É ele que dá a resposta oficial.</li></ul>
    <h3>O nome é lido de trás para a frente</h3>
    <p>Em <code>www.exemplo.com.br</code>, a busca começa pela raiz, passa pelo <code>.br</code>, chega a <code>exemplo.com.br</code> e só então encontra o <code>www</code>.</p>
    <h3>A cache encurta o caminho</h3>
    <p>O resolvedor guarda cada resposta pelo tempo do <b>TTL</b>. Se outra pessoa pedir o mesmo nome, ele responde na hora. Por isso a raiz é pouco consultada. Quando o <code>nslookup</code> avisa "resposta não autoritativa", a resposta veio de um servidor como esse, e não do dono do domínio. Ela não está errada.</p>
    <h3>Dois detalhes</h3>
    <ul><li><b>São 13 servidores raiz?</b> São 13 <b>identidades</b>, de A a M. Por trás delas há mais de mil máquinas espalhadas pelo mundo.</li><li><b>Resposta grande demais para o UDP:</b> ela vem marcada como cortada, e o cliente pergunta de novo por <b>TCP</b>, também na porta 53.</li></ul>
    <h3>Em resumo</h3>
    <p>O computador faz uma pergunta recursiva ao resolvedor. O resolvedor faz perguntas iterativas à raiz, ao .br e ao autoritativo. A resposta fica em cache até o TTL acabar.</p>`,
  banco: [
    [1, 'Na consulta recursiva, o que o cliente espera receber do servidor DNS?', 'A resposta final ou um erro', [['O endereço de outro servidor para perguntar', 'Essa indicação é própria da consulta iterativa.'], ['A lista de todos os servidores raiz', 'O cliente quer só o IP do nome.'], ['O endereço MAC do site', 'Quem descobre MAC é o ARP, e só na rede local.']], ['Recursiva: "resolva para mim".', 'O servidor assume a busca e volta com o IP ou com um erro.']],
    [1, 'Na consulta iterativa, um servidor que não sabe a resposta faz o quê?', 'Indica outro servidor a quem perguntar', [['Pergunta aos outros e devolve o IP', 'Isso é a consulta recursiva.'], ['Desliga a conexão sem responder', 'Ele responde com a melhor informação que tem.'], ['Cria um registro novo para o nome', 'Consultas não criam registros.']], ['Iterativa: "não sei, mas pergunte àquele ali".', 'Quem perguntou continua a busca.']],
    ce(1, 'Em geral, o computador do usuário faz uma consulta recursiva ao servidor DNS do provedor.', true, ['O computador pergunta uma vez e espera o resultado.', 'O resolvedor do provedor faz o resto do caminho.']),
    [2, 'Sem nada em cache, em que ordem o resolvedor consulta os servidores para achar www.exemplo.com.br?', 'Raiz, .br, autoritativo de exemplo.com.br', [['Autoritativo, .br, raiz', 'Ele ainda não sabe quem é o autoritativo: precisa descobrir.'], ['.br, raiz, autoritativo', 'É a raiz que indica quem cuida do .br.'], ['Raiz, autoritativo, .br', 'É o .br que indica o autoritativo do domínio.']], ['O nome é lido da direita para a esquerda.', 'Raiz indica o .br; o .br indica o autoritativo; o autoritativo dá o IP.']],
    [2, 'Um servidor raiz recebe a pergunta "qual o IP de www.exemplo.com.br?". O que ele responde?', 'Uma indicação dos servidores do .br', [['O IP do site', 'A raiz não guarda os registros de cada site.'], ['O registro MX do domínio', 'O MX fica no servidor autoritativo.'], ['A página inicial do site', 'O DNS não transporta páginas.']], ['A raiz conhece só o primeiro nível: .br, .com, .org...', 'Ela aponta para quem sabe mais.']],
    ce(2, 'Se a resposta já está na cache do resolvedor, com o TTL válido, ele não precisa consultar a raiz.', true, ['A cache guarda respostas anteriores.', 'Enquanto o TTL não acaba, o resolvedor responde direto.']),
    [2, 'O nslookup mostrou "resposta não autoritativa". O que isso quer dizer?', 'A resposta veio de um servidor que não é o responsável pelo domínio', [['A resposta está errada', 'Ela costuma estar certa: só não veio da fonte oficial.'], ['O domínio não existe', 'Nesse caso, o aviso seria de domínio inexistente.'], ['O site está fora do ar', 'O DNS não verifica se o site funciona.']], ['Autoritativo é o servidor que tem os registros do domínio.', 'O resolvedor repassou uma resposta obtida ou guardada em cache.']],
    [3, 'O servidor autoritativo de um domínio saiu do ar há cinco minutos, mas alguns usuários ainda abrem o site pelo nome. Por quê?', 'O resolvedor deles ainda tem a resposta em cache', [['A raiz passou a responder no lugar dele', 'A raiz não guarda os registros dos domínios.'], ['O ARP descobriu o IP do site', 'O ARP só resolve endereços da rede local.'], ['O DHCP entregou o IP do site', 'O DHCP configura o computador, não resolve nomes.']], ['A resposta foi guardada antes da queda.', 'Ela vale até o fim do TTL.', 'Quem não tem o nome em cache já recebe erro.']],
    [3, 'Uma resposta DNS não coube na mensagem UDP e veio marcada como cortada (truncada). O que o cliente faz?', 'Repete a consulta por TCP, na porta 53', [['Repete a consulta por ICMP', 'O ICMP não transporta consultas DNS.'], ['Passa a usar a porta 80', 'A porta 80 é do HTTP.'], ['Aceita a resposta pela metade', 'A marca existe justamente para ele pedir de novo.']], ['O DNS prefere o UDP, que é mais leve.', 'Se a resposta não cabe, usa-se o TCP, na mesma porta 53.']]
  ],
  extra(el) {
    const site = 'www.exemplo.com.br', IP = '203.0.113.10';
    mensagens(el, { titulo: 'Siga a consulta e simule uma falha', dica: 'Escolha o que o resolvedor já tem em cache e o que está com defeito. Depois, avance passo a passo.', alt: 214,
      nos: { pc: { x: 34, y: 107, w: 60, t: 'Você' }, res: { x: 136, y: 107, w: 88, t: 'Resolvedor' }, raiz: { x: 268, y: 26, w: 92, t: 'Raiz' }, br: { x: 268, y: 107, w: 92, t: 'DNS do .br' }, aut: { x: 268, y: 180, w: 92, t: 'Autoritativo' } },
      grupos: [{ k: 'c', nome: 'Cache do resolvedor', ops: [['nada', 'Vazia'], ['br', 'Já conhece o .br'], ['tudo', 'Já tem a resposta']] }, { k: 'f', nome: 'Defeito', ops: [['ok', 'Nenhum'], ['res', 'Resolvedor fora do ar'], ['aut', 'Autoritativo fora do ar'], ['nx', 'Nome digitado errado']] }],
      cena(e) {
        const nome = e.f === 'nx' ? 'wwww.exemplo.com.br' : site, p = [['pc', 'res', `"Qual é o IP de ${nome}? Resolva para mim." (recursiva)`, e.f === 'res' ? 'erro' : 'ok']];
        if (e.f === 'res') { p.push(['pc', 'pc', 'Espera, tenta de novo e desiste.']); return { p, off: ['res'], fim: ['Nenhum nome abre.', 'A internet pode estar boa, mas sem o resolvedor ninguém traduz os nomes. A cache dele também fica inacessível. Por isso se configura um segundo servidor DNS.'] }; }
        if (e.c === 'tudo' && e.f !== 'nx') { p.push(['res', 'res', 'Procura na cache e encontra.'], ['res', 'pc', `"É ${IP}."`, 'ok']); return { p, off: e.f === 'aut' ? ['aut'] : [], fim: e.f === 'aut' ? ['Funciona, mesmo com o autoritativo parado.', 'A cache segura a resposta até o TTL acabar. Depois disso, viria o erro.'] : ['Duas mensagens bastaram.', 'Ninguém mais foi consultado. É assim que a maioria das consultas termina.'] }; }
        if (e.c === 'nada') p.push(['res', 'raiz', `"Qual é o IP de ${nome}?" (iterativa)`, 'ok'], ['raiz', 'res', '"Não sei, mas estes servidores cuidam do .br."', 'ok']);
        p.push(['res', 'br', `"Qual é o IP de ${nome}?" (iterativa)`, 'ok'], ['br', 'res', '"Não sei, mas este servidor cuida de exemplo.com.br."', 'ok']);
        if (e.f === 'aut') { p.push(['res', 'aut', `"Qual é o IP de ${nome}?" (iterativa)`, 'erro'], ['res', 'pc', '"Não consegui resolver." (falha do servidor)', 'ok']); return { p, off: ['aut'], fim: ['O caminho parou no último passo.', 'A raiz e o .br funcionam, mas só o autoritativo sabe o IP. Todos os outros sites continuam abrindo.'] }; }
        p.push(['res', 'aut', `"Qual é o IP de ${nome}?" (iterativa)`, 'ok']);
        if (e.f === 'nx') { p.push(['aut', 'res', '"Esse nome não existe." (NXDOMAIN)', 'ok'], ['res', 'pc', '"Esse nome não existe."', 'ok']); return { p, fim: ['Resposta válida, mas negativa.', 'O DNS está funcionando. O erro é do nome: há um "w" a mais. O "não existe" também fica guardado em cache por um tempo.'] }; }
        p.push(['aut', 'res', `"É ${IP}."`, 'ok'], ['res', 'res', 'Guarda na cache pelo tempo do TTL.'], ['res', 'pc', `"É ${IP}."`, 'ok']);
        return { p, fim: ['Você perguntou uma vez.', `O resolvedor perguntou ${e.c === 'nada' ? 'três' : 'duas'} vezes: ${e.c === 'nada' ? 'raiz, .br e autoritativo' : 'a raiz foi dispensada pela cache'}.`] };
      } });
  }
};

// ================= PROXY =================
const proxy = {
  id: 'proxy', nome: 'Proxy',
  texto: `<p>Em uma repartição, você não vai direto ao arquivo: faz o pedido no balcão, e o atendente busca o documento por você. O <b>proxy</b> (procurador) é esse atendente. Ele recebe o pedido, busca o conteúdo <b>em nome de quem pediu</b> e devolve a resposta.</p>
    <p>O computador conversa com o proxy, e o proxy conversa com o site. Para o site, quem pediu foi o proxy.</p>
    <h3>Para que serve</h3>
    <ul><li><b>Controlar:</b> permitir ou bloquear sites, por endereço, horário ou usuário.</li><li><b>Registrar:</b> guardar quem acessou o quê.</li><li><b>Acelerar:</b> guardar cópias (cache) do que é muito pedido.</li><li><b>Proteger:</b> evitar o contato direto entre os dois lados.</li></ul>
    <h3>Os três tipos</h3>
    ${tab(['Tipo', 'Trabalha para', 'Quem sabe que ele existe'], [['<b>Direto</b> (forward)', 'Os usuários da rede', 'O computador: o proxy é configurado nele'], ['<b>Transparente</b>', 'A rede, que desvia o tráfego até ele', 'Nada é configurado no computador'], ['<b>Reverso</b>', 'Os servidores do site', 'Quem acessa acha que ele é o próprio site']])}
    <p class="regra"><b>Direto</b> fica na saída, na frente dos <b>usuários</b>. <b>Reverso</b> fica na entrada, na frente dos <b>servidores</b>.</p>
    <h3>O proxy reverso de perto</h3>
    <p>Ele recebe todos os acessos do site e reparte entre vários servidores. Isso é o <b>balanceamento de carga</b>. Se um servidor cai, os pedidos vão para os outros. Ele também pode guardar cópias e cuidar da criptografia.</p>
    <h3>E com HTTPS?</h3>
    <p>O navegador pede ao proxy que abra um <b>túnel</b> até o site, com o método <code>CONNECT</code>. O proxy vê o <b>nome do site</b>, mas não a página, porque o conteúdo vai cifrado. Para ler o conteúdo, a empresa precisa instalar um certificado próprio nos computadores.</p>
    <h3>Proxy, firewall e NAT</h3>
    <ul><li><b>Firewall de pacotes:</b> decide por IP, porta e protocolo. Bloquear a porta 443 derruba todos os sites seguros.</li><li><b>Proxy:</b> entende a aplicação. Consegue bloquear um site e deixar os outros.</li><li><b>NAT:</b> só troca endereços. O proxy abre <b>outra conexão</b>, em nome próprio.</li></ul>
    <h3>No computador</h3>
    <p>No Windows, fica em <b>Configurações &gt; Rede e Internet &gt; Proxy</b>. Há três formas: detectar automaticamente, usar um script ou informar o endereço e a porta à mão. O Squid, um proxy muito usado, escuta por padrão na porta <b>3128</b>.</p>
    <h3>Em resumo</h3>
    <p>O proxy pede em nome de alguém. Se esse alguém é o usuário, é direto (ou transparente, quando nada é configurado). Se é o servidor, é reverso.</p>`,
  banco: [
    [1, 'O que faz um servidor proxy?', 'Recebe o pedido do cliente e busca o conteúdo em nome dele', [['Entrega endereços IP aos computadores', 'Isso é o DHCP.'], ['Traduz nomes em endereços IP', 'Isso é o DNS.'], ['Liga os computadores por cabo', 'Isso é o switch.']], ['Proxy quer dizer procurador.', 'Ele fica no meio: conversa com o cliente de um lado e com o site do outro.']],
    [1, 'Qual tipo de proxy fica na frente dos servidores de um site e reparte os acessos entre eles?', 'Reverso', [['Direto', 'O direto trabalha para os usuários da rede.'], ['Transparente', 'O transparente intercepta o tráfego dos usuários.'], ['Manual', 'Manual é uma forma de configurar o cliente.']], ['Repartir os acessos é o balanceamento de carga.', 'Quem fica na frente dos servidores é o proxy reverso.'], 'Direto: na frente dos usuários. Reverso: na frente dos servidores.'],
    ce(1, 'O proxy pode guardar cópias de conteúdos muito pedidos, para responder mais rápido.', true, ['Essa cópia é a cache.', 'O segundo pedido pode ser respondido sem ir até o site.']),
    [2, 'Em uma empresa, os acessos passam por um proxy, mas nada foi configurado nos navegadores. Qual é o tipo?', 'Transparente', [['Reverso', 'O reverso fica na frente dos servidores de um site.'], ['Direto com configuração manual', 'Nesse caso, o endereço do proxy estaria no navegador.'], ['Autoritativo', 'Esse termo é do DNS.']], ['A própria rede desvia o tráfego até o proxy.', 'O usuário não configura nada: é o transparente.']],
    [2, 'A empresa quer bloquear um único site e manter os outros sites HTTPS funcionando. O que é mais indicado?', 'Uma regra no proxy com o nome do site', [['Bloquear a porta 443 no firewall', 'Isso derrubaria todos os sites HTTPS.'], ['Desligar o servidor DHCP', 'Os computadores ficariam sem configuração de rede.'], ['Trocar a máscara de sub-rede', 'A máscara não escolhe sites.']], ['Filtrar por porta atinge todos os sites que usam aquela porta.', 'O proxy conhece o nome do site pedido e pode negar só ele.']],
    ce(2, 'Com um proxy direto, o site de destino recebe a conexão vinda do proxy, e não do computador do usuário.', true, ['São duas conexões: do computador ao proxy e do proxy ao site.', 'O site vê o endereço do proxy.']),
    [2, 'O navegador está configurado para usar um proxy, e esse proxy parou. A internet da empresa está normal. O que acontece?', 'O navegador não abre os sites', [['Tudo abre, só que mais rápido', 'O navegador continua tentando falar com o proxy.'], ['Só os sites HTTPS abrem', 'Os pedidos HTTPS também passam pelo proxy.'], ['O computador perde o endereço IP', 'O IP não depende do proxy.']], ['Os pedidos vão para um servidor que não responde.', 'Outros programas, que não usam o proxy, podem continuar funcionando.', 'Por isso vale conferir a configuração de proxy quando "só o navegador" falha.']],
    [3, 'Em um acesso HTTPS por túnel, sem inspeção de conteúdo, o que o proxy consegue ver?', 'O nome do site, mas não o conteúdo da página', [['A senha digitada na página', 'Ela vai cifrada dentro do túnel.'], ['O texto completo da página', 'O conteúdo está cifrado entre o navegador e o site.'], ['Nada, nem o nome do site', 'O navegador precisa dizer ao proxy até onde abrir o túnel.']], ['O navegador pede: CONNECT site:443.', 'Depois disso, o proxy só repassa dados cifrados.']],
    [3, 'O navegador recebeu o código HTTP 407. O que falta?', 'Autenticar-se no proxy', [['Autenticar-se no site', 'Para o site, o código é 401.'], ['Corrigir o endereço da página', 'Página não encontrada é 404.'], ['Esperar o servidor voltar', 'Serviço indisponível é 503.']], ['407: Proxy Authentication Required.', 'O proxy exige usuário e senha antes de buscar o conteúdo.']]
  ],
  extra(el) {
    const usuario = [['um', 'Pedir uma página'], ['dois', 'Pedir a mesma página de novo'], ['bloq', 'Pedir um site proibido'], ['cai', 'Derrubar o proxy']];
    mensagens(el, { titulo: 'Quem pediu? Simule o proxy', dica: 'Troque o tipo de proxy e o que acontece. Repare em quem o site enxerga. Aqui o acesso é HTTP, sem cifra.', alt: 190,
      grupos: [{ k: 't', nome: 'Tipo de proxy', ops: [['dir', 'Direto'], ['tra', 'Transparente'], ['rev', 'Reverso']] }, { k: 'f', nome: 'O que acontece', ops: e => e.t === 'rev' ? [['um', 'Pedir uma página'], ['serv', 'Derrubar o servidor 1'], ['cai', 'Derrubar o proxy']] : usuario }],
      cena(e) {
        if (e.t === 'rev') {
          const nos = { c: { x: 40, y: 95, w: 70, t: 'Visitante' }, x: { x: 158, y: 95, w: 66, t: 'Proxy' }, s1: { x: 274, y: 45, w: 80, t: 'Servidor 1' }, s2: { x: 274, y: 145, w: 80, t: 'Servidor 2' } };
          if (e.f === 'cai') return { nos, off: ['x'], p: [['c', 'x', '"Quero a página do site."', 'erro']], fim: ['O site inteiro sai do ar.', 'Os dois servidores estão bons, mas a única porta de entrada caiu. Por isso os sites importantes têm mais de um proxy.'] };
          const c = e.f === 'serv', s = c ? 's2' : 's1', p = [['c', 'x', '"Quero a página do site."', 'ok']];
          if (c) p.push(['x', 's1', 'Verifica o servidor 1: não responde.', 'erro']);
          p.push(['x', s, 'Repassa o pedido.', 'ok'], [s, 'x', 'Entrega a página.', 'ok'], ['x', 'c', 'Entrega a página.', 'ok']);
          return { nos, off: c ? ['s1'] : [], p, fim: c ? ['O visitante nem percebe.', 'O proxy manda os pedidos para o servidor que sobrou.'] : ['O visitante só conhece o proxy.', 'Para ele, o proxy é o site. O próximo pedido pode ir para o servidor 2: é o balanceamento de carga.'] };
        }
        const T = e.t === 'tra', nos = { c: { x: 46, y: 95, w: 84, t: 'Computador' }, x: { x: 164, y: 95, w: 66, t: 'Proxy' }, s: { x: 280, y: 95, w: 66, t: 'Site' } }, ped = T ? '"Site, quero a página." A rede desvia o pedido para o proxy.' : '"Proxy, busque esta página para mim."';
        if (e.f === 'cai') return { nos, off: ['x'], p: [['c', 'x', ped, 'erro']], fim: T ? ['Para de abrir, e o usuário não entende por quê.', 'Nada foi configurado no computador dele. O técnico precisa saber que há um proxy no caminho.'] : ['O navegador não abre nada.', 'O site e a internet estão bons. O defeito está no proxy ou no endereço dele nas configurações.'] };
        if (e.f === 'bloq') return { nos, p: [['c', 'x', ped, 'ok'], ['x', 'x', 'Consulta as regras: este site não é permitido.'], ['x', 'c', '"Acesso negado." O pedido fica registrado.', 'ok']], fim: ['O site nem ficou sabendo.', 'O proxy recusou antes de buscar. Os outros sites continuam liberados.'] };
        if (e.f === 'dois') return { nos, p: [['c', 'x', ped, 'ok'], ['x', 'x', 'Tem uma cópia válida na cache.'], ['x', 'c', 'Entrega a cópia.', 'ok']], fim: ['Mais rápido e sem gastar a internet.', 'A página não foi buscada de novo. Isso vale para conteúdo que pode ser guardado e que o proxy consegue ler.'] };
        return { nos, p: [['c', 'x', ped, 'ok'], ['x', 'x', 'Consulta as regras: permitido.'], ['x', 's', '"Quero a página." O pedido sai com o endereço do proxy.', 'ok'], ['s', 'x', 'Entrega a página.', 'ok'], ['x', 'c', 'Guarda uma cópia e entrega a página.', 'ok']], fim: ['O site enxerga o proxy.', T ? 'A diferença para o direto está no computador: ele acha que falou com o site.' : 'O computador sabe que usa um proxy, porque o endereço dele está nas configurações.'] };
      } });
  }
};

// ================= VLSM =================
const tamDe = h => 2 ** Math.ceil(Math.log2(h + 2));       // menor bloco que comporta h computadores
const prefDe = t => 32 - Math.round(Math.log2(t));
// reparte: devolve [{ i (posição na lista original), h, t (tamanho), ini }]; cada bloco começa em um múltiplo do próprio tamanho
function reparte(hs, modo) {
  let l = hs.map((h, i) => ({ i, h, t: tamDe(h) }));
  if (modo === 'igual') { const m = Math.max.apply(null, l.map(x => x.t)); l.forEach(x => { x.t = m; }); }
  if (modo === 'maior') l = l.slice().sort((a, b) => b.t - a.t || a.i - b.i);
  let p = 0; l.forEach(x => { x.ini = Math.ceil(p / x.t) * x.t; p = x.ini + x.t; });
  return l;
}
const SET4 = ['Atendimento', 'Vendas', 'Financeiro', 'Ligação entre roteadores'];
const vlsm = {
  id: 'vlsm', nome: 'VLSM: sub-redes de tamanhos diferentes',
  texto: `<p>Imagine repartir uma pizza de 8 fatias entre quatro pessoas. Dar 2 para cada uma parece justo, mas uma queria 4 e outra só 1. Com sub-redes acontece igual: cortar tudo do mesmo tamanho <b>desperdiça</b> endereços de um lado e <b>falta</b> do outro.</p>
    <p><b>VLSM</b> (máscara de sub-rede de tamanho variável) é cortar cada pedaço <b>do tamanho que o setor precisa</b>. Cada sub-rede tem a sua própria máscara.</p>
    <h3>Primeiro, a tabela de tamanhos</h3>
    ${tab(['Prefixo', 'Endereços', 'Computadores'], [30, 29, 28, 27, 26, 25].map(p => ['/' + p, bloco(p), hostsDe(p)]))}
    <p>Procure sempre a primeira linha em que os computadores <b>cabem</b>. Precisa de 30? /27. Precisa de 31? Já é /26.</p>
    <p>Na ligação entre dois roteadores também existe o <b>/31</b>, que usa os 2 endereços e não reserva rede nem broadcast. Aqui usamos o /30, que segue a conta normal.</p>
    <h3>O método, em quatro passos</h3>
    <ol><li><b>Coloque os setores em ordem, do maior para o menor.</b></li><li>Para cada um, ache o menor bloco que serve.</li><li>O primeiro começa no início da rede. Cada um dos outros começa <b>onde o anterior terminou</b>.</li><li>Anote rede, faixa de computadores e broadcast de cada um.</li></ol>
    <h3>Exemplo, com 192.168.10.0/24</h3>
    <p>Vendas precisa de 100 computadores, o Financeiro de 50, o Atendimento de 20, e a ligação entre dois roteadores precisa de 2.</p>
    ${tab(['Setor', 'Bloco', 'Rede', 'Hosts', 'Broadcast'], reparte([20, 100, 50, 2], 'maior').map(x => [`${SET4[x.i]} (${x.h})`, `/${prefDe(x.t)}`, '.' + x.ini, `.${x.ini + 1} a .${x.ini + x.t - 2}`, '.' + (x.ini + x.t - 1)]))}
    <p>Sobram os endereços de .228 a .255 para o futuro. Com quatro pedaços iguais (/26, de 62 computadores), Vendas <b>não caberia</b>.</p>
    <p class="regra">Comece pelo <b>maior</b>. Um bloco só pode começar em um <b>múltiplo do próprio tamanho</b>: um /25 (128 endereços) começa em 0 ou em 128, nunca em 32.</p>
    <h3>Por que a ordem importa</h3>
    <p>Se o Atendimento (bloco de 32) vier primeiro, ele ocupa de 0 a 31. Vendas precisa de 128 e só pode começar em 128. De 32 a 127 fica um <b>buraco</b>. Quem só segue em frente acha que a rede acabou. Quem percebe precisa voltar e encaixar os outros setores ali, uma conta em que é fácil errar e sobrepor redes. Do maior para o menor, os buracos não aparecem.</p>
    <h3>VLSM e CIDR</h3>
    <p>O VLSM <b>divide</b> uma rede em pedaços diferentes. O CIDR é a notação <code>/n</code>, que aceita qualquer tamanho, e permite também o caminho inverso: <b>juntar</b> redes vizinhas em uma só rota.</p>
    <h3>Em resumo</h3>
    <p>Ordene do maior para o menor, dê a cada setor o menor bloco que serve e encaixe um depois do outro.</p>`,
  banco: [
    [1, 'O que o VLSM permite fazer?', 'Usar máscaras de tamanhos diferentes dentro da mesma rede', [['Usar endereços IP repetidos na mesma rede', 'Endereço repetido causa conflito.'], ['Trocar endereços privados por públicos', 'Isso é o NAT.'], ['Entregar endereços automaticamente', 'Isso é o DHCP.']], ['VLSM: máscara de sub-rede de tamanho variável.', 'Cada sub-rede fica do tamanho que precisa.']],
    [1, 'No cálculo de VLSM, por qual sub-rede se começa?', 'Pela que precisa de mais computadores', [['Pela que precisa de menos computadores', 'Isso deixa buracos no meio da rede, e é preciso voltar para preenchê-los.'], ['Pela primeira em ordem alfabética', 'O nome do setor não muda a conta.'], ['Por qualquer uma: a ordem nunca importa', 'Um bloco grande só pode começar em certos endereços.']], ['Do maior para o menor.', 'Assim, cada bloco começa exatamente onde o anterior terminou.']],
    [1, 'Reservando os endereços de rede e de broadcast, qual é o menor bloco para uma ligação entre dois roteadores?', '/30', [['/29', 'Tem 6 endereços utilizáveis: sobram 4.'], ['/28', 'Tem 14 endereços utilizáveis.'], ['/24', 'Tem 254: um desperdício.']], ['/30 deixa 2 bits de host.', '2<sup>2</sup> − 2 = 2: um endereço para cada roteador.', 'Sem reservar os dois, um /31 também serviria na ligação ponto a ponto.']],
    ce(2, 'Com o VLSM, a rede 192.168.1.0/24 pode ter, ao mesmo tempo, uma sub-rede /25 e duas /26.', true, ['/25: de 0 a 127.', 'Primeira /26: de 128 a 191. Segunda /26: de 192 a 255.', 'As três se encaixam, sem sobreposição.']),
    [2, 'Um setor tem 31 computadores. Qual é o menor bloco que serve?', '/26', [['/27', 'O /27 tem só 30 endereços para computadores.'], ['/25', 'Serve, mas desperdiça: são 126.'], ['/28', 'Tem só 14.']], ['31 + 2 (rede e broadcast) = 33 endereços.', '32 não basta; o próximo bloco é 64.', '64 endereços = /26.']],
    [2, 'Em 192.168.5.0/24, a primeira sub-rede é um /25. Onde começa a próxima?', '192.168.5.128', [['192.168.5.64', 'O /25 ocupa de 0 a 127.'], ['192.168.5.127', 'Esse é o broadcast da primeira.'], ['192.168.5.129', 'Esse já seria o primeiro computador da próxima.']], ['Um /25 tem 128 endereços: de 0 a 127.', 'A próxima começa no 128.']],
    ce(3, 'A sub-rede 192.168.1.32/25 é um bloco válido.', false, ['Um /25 tem 128 endereços.', 'Ele só pode começar em um múltiplo de 128: 0 ou 128.', 'O endereço 32 fica dentro do bloco que começa em 0.']),
    [3, 'Uma rede /24 deve atender setores de 60, 60, 60 e 100 computadores. É possível com VLSM?', 'Não: seriam necessários 320 endereços', [['Sim: a soma é 280, e o /24 tem 256', 'A soma dos computadores já passa de 254.'], ['Sim, desde que se comece pelo menor', 'Mudar a ordem não cria endereços.'], ['Não: o VLSM só aceita setores iguais', 'O VLSM existe justamente para tamanhos diferentes.']], ['60 computadores pedem um bloco de 64. São três: 192.', '100 computadores pedem um bloco de 128.', '192 + 128 = 320, e o /24 tem 256.']]
  ],
  geradores: [
    nv => { const op = [2, 5, 6, 10, 14, 20, 25, 30, 40, 50, 60]; let hs; do { hs = nv === 1 ? [pick([70, 90, 100, 120]), pick([35, 50, 60])] : nv === 2 ? [pick([80, 100, 126]), pick([40, 50, 62]), pick([12, 14, 20, 28])] : [pick([50, 60, 62]), pick([33, 45, 58]), pick([18, 25, 30]), pick(op.slice(0, 5))]; } while (new Set(hs.map(tamDe)).size < hs.length && nv < 3);
      const l = reparte(hs, 'maior'), k = nv === 1 ? 1 : l.length - 1, x = l[k], b = `192.168.${rnd(0, 200)}.`, r = (i, t) => `${b}${i}/${prefDe(t)}`, certa = r(x.ini, x.t);
      const er = [[r(0, x.t), 'Esse começo já foi ocupado pela sub-rede maior.'], [r(x.ini, x.t * 2), 'O bloco é maior do que o necessário.'], x.t > 4 ? [r(x.ini, x.t / 2), 'Nesse bloco os computadores não cabem.'] : [r(x.ini, 16), 'O bloco é maior do que o necessário.'], [r(x.ini + x.t, x.t), 'Pulou um bloco: ela começa onde a anterior termina.'], [r(l[k - 1].ini, x.t), 'Esse começo já é da sub-rede anterior.']].filter(z => z[0] !== certa);
      return { nv, q: `Divida ${cod(b + '0/24')} com VLSM, do maior para o menor, em sub-redes de ${hs.slice(0, -1).join(', ')} e ${hs[hs.length - 1]} computadores. Qual é a sub-rede do setor de ${x.h} computadores?`, certa, erradas: er,
        passos: l.map((z, i) => `${z.h} computadores + 2 = ${z.h + 2}: bloco de ${z.t} (/${prefDe(z.t)}), ${i ? `a partir do .${z.ini}` : 'no início da rede'}: de .${z.ini} a .${z.ini + z.t - 1}.`).concat(`Resposta: <mark>${certa}</mark>.`), mac: 'Do maior para o menor, cada bloco começa onde o anterior terminou.' }; },
    nv => { const h = nv === 1 ? pick([5, 12, 25, 60, 100]) : nv === 2 ? pick([6, 7, 14, 15, 30, 31, 62, 63]) : pick([126, 127, 200, 254, 255, 500, 510, 511, 1000]), t = tamDe(h), p = prefDe(t);
      return { nv, q: `Qual é o menor bloco que atende um setor com ${fmt(h)} computadores?`, certa: `/${p}, com ${fmt(t)} endereços`, erradas: [[`/${p + 1}, com ${fmt(t / 2)} endereços`, `Tem só ${fmt(t / 2 - 2)} endereços para computadores.`], [`/${p - 1}, com ${fmt(t * 2)} endereços`, 'Serve, mas desperdiça: há um bloco menor.'], [`/${p + 2}, com ${fmt(t / 4)} endereços`, 'É pequeno demais.'], [`/${p - 2}, com ${fmt(t * 4)} endereços`, 'É quatro vezes maior do que o necessário.']],
        passos: [`Some rede e broadcast: ${fmt(h)} + 2 = ${fmt(h + 2)} endereços.`, `Potências de 2: ${fmt(t / 2)} não basta; ${fmt(t)} basta.`, `${fmt(t)} = 2<sup>${32 - p}</sup>, então são ${32 - p} bits de host: 32 − ${32 - p} = <mark>/${p}</mark>.`], mac: 'Some 2 e suba até a próxima potência de 2.' }; }
  ],
  extra(el) {
    const hs = [20, 100, 50, 2], OP = [2, 6, 10, 14, 20, 30, 31, 50, 62, 100, 126]; let modo = 'maior';
    const COR = ['var(--acc)', 'var(--ok)', 'var(--dif)', 'var(--soft)'];
    el.innerHTML = `<h2>Reparta a rede 192.168.10.0/24</h2><p class="dica">São 256 endereços. Mude o tamanho dos setores e a forma de dividir.</p><div class="form">${SET4.map((s, i) => `<label>${i + 1}. ${s}<select data-i="${i}">${OP.map(o => `<option${o === hs[i] ? ' selected' : ''}>${o}</option>`).join('')}</select></label>`).join('')}</div>
      <div class="chips">${[['maior', 'VLSM: do maior para o menor'], ['lista', 'Na ordem da lista, sem voltar'], ['igual', 'Todos do mesmo tamanho']].map(([k, t]) => `<button type="button" data-k="${k}">${t}</button>`).join('')}</div><div class="fig"></div><div class="saida" aria-live="polite"></div>`;
    const des = () => {
      const l = reparte(hs, modo), fora = l.filter(x => x.ini + x.t > 256), dentro = l.filter(x => x.ini + x.t <= 256), W = 304 / 256;
      el.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === modo));
      el.querySelector('.fig').innerHTML = `<svg viewBox="0 0 320 92" role="img" aria-label="Ocupação dos 256 endereços: ${dentro.map(x => `${SET4[x.i]} de ${x.ini} a ${x.ini + x.t - 1}`).join('; ')}" style="width:100%;max-width:640px;display:block;margin:14px auto;color:var(--ink)">
        <rect x="8" y="22" width="304" height="40" fill="var(--bg)" stroke="var(--line)" stroke-width="2"/>${dentro.map(x => `<rect x="${8 + x.ini * W}" y="22" width="${x.t * W}" height="40" fill="${COR[x.i]}" stroke="var(--sup)" stroke-width="1.5"/>${x.t >= 16 ? `<text x="${8 + (x.ini + x.t / 2) * W}" y="48" font-size="15" font-weight="800" text-anchor="middle" fill="var(--sobre)">${x.i + 1}</text>` : `<text x="${8 + (x.ini + x.t / 2) * W}" y="16" font-size="13" font-weight="800" text-anchor="middle" fill="currentColor">${x.i + 1}</text>`}`).join('')}
        ${[0, 64, 128, 192, 255].map(v => `<text x="${8 + v * W}" y="80" font-size="12" text-anchor="${v ? v === 255 ? 'end' : 'middle' : 'start'}" fill="currentColor">.${v}</text>`).join('')}</svg>`;
      const livre = 256 - dentro.reduce((s, x) => s + x.t, 0);
      el.querySelector('.saida').innerHTML = `<b>${fora.length ? 'Não coube tudo' : 'Coube'}</b>${tab(['Setor', 'Sub-rede', 'Faixa'], l.map(x => { const f = x.ini + x.t > 256; return [`${x.i + 1}. ${SET4[x.i]} (${x.h})`, f ? `precisa de um /${prefDe(x.t)}` : `.${x.ini}/${prefDe(x.t)}`, f ? '<b style="color:var(--bad)">✗ passou do fim</b>' : `.${x.ini} a .${x.ini + x.t - 1}`]; }))}<p>Endereços livres: <b>${livre}</b>.</p><p>${modo === 'igual' ? `Todos receberam um /${prefDe(l[0].t)}, do tamanho que o maior setor exige. ${fora.length ? 'Os setores pequenos ocuparam blocos grandes, e faltou lugar.' : 'Funciona, mas os setores pequenos ficam com endereços sobrando.'}`
        : modo === 'lista' ? (fora.length ? `Cada bloco só começa em um múltiplo do próprio tamanho. Pondo um depois do outro, a rede chegou ao fim antes de todos entrarem. ${reparte(hs, 'maior').some(x => x.ini + x.t > 256) ? 'Aqui, a soma dos blocos também passa de 256.' : 'Mas há lugar: seria preciso voltar e usar o buraco que ficou no meio. Compare com o VLSM do maior para o menor.'}` : 'Nesta combinação deu certo. Com outros tamanhos, a mesma ordem pode deixar buracos no meio da rede.')
        : fora.length ? 'Nem do maior para o menor coube: a soma dos blocos passa de 256. É preciso uma rede maior, como um /23.' : 'Cada bloco começa onde o anterior termina, e o espaço livre fica inteiro, no fim.'}</p>`;
    };
    el.querySelector('.form').addEventListener('change', e => { hs[+e.target.dataset.i] = +e.target.value; des(); });
    el.querySelector('.chips').onclick = e => { const b = e.target.closest('button'); if (b) { modo = b.dataset.k; des(); } };
    des();
  }
};

// ================= MTU E FRAGMENTAÇÃO =================
// total: tamanho do pacote com 20 bytes de cabeçalho; devolve os fragmentos [{ d: dados, ini: posição, off, mf }]
function fragmenta(total, mtu) {
  if (total <= mtu) return [{ d: total - 20, ini: 0, off: 0, mf: 0 }];
  const D = total - 20, m = Math.floor((mtu - 20) / 8) * 8, r = [];
  for (let i = 0; i < D; i += m) r.push({ d: Math.min(m, D - i), ini: i, off: i / 8, mf: i + m < D ? 1 : 0 });
  return r;
}
const by = n => fmt(n) + ' bytes';
const mtu = {
  id: 'mtu', nome: 'MTU e fragmentação',
  texto: `<p>Um caminhão alto chega a um túnel baixo. Há duas saídas: <b>dividir a carga</b> em caminhões menores ou <b>voltar e avisar</b> que ali não passa. Na rede, a altura do túnel é o <b>MTU</b>.</p>
    <p><b>MTU</b> (unidade máxima de transmissão) é o tamanho do maior pacote que um trecho da rede aceita. Na Ethernet comum são <b>1.500 bytes</b>, contando o cabeçalho IP. Cada trecho do caminho pode ter o seu.</p>
    <h3>Dividir a carga: a fragmentação</h3>
    <p>No IPv4, se o pacote é maior que o próximo trecho, o roteador pode cortá-lo em <b>fragmentos</b>. Cada fragmento vira um pacote, com o seu próprio cabeçalho.</p>
    <p class="regra">Quem <b>corta</b> é a origem ou um roteador do caminho. Quem <b>junta</b> é só o <b>destino</b>.</p>
    <h3>Como o destino remonta</h3>
    ${tab(['Campo do cabeçalho', 'Para que serve'], [['<b>Identificação</b>', 'O mesmo número em todos os pedaços do mesmo pacote'], ['<b>MF</b> (mais fragmentos)', '1 = ainda vem mais; 0 = este é o último'], ['<b>Deslocamento</b> (offset)', 'Em que posição o pedaço se encaixa, contada <b>de 8 em 8 bytes</b>'], ['<b>DF</b> (não fragmentar)', '1 = proibido cortar']])}
    <h3>A conta, passo a passo</h3>
    <p>Um pacote de 4.000 bytes vai passar por um trecho de MTU 1.500.</p>
    <ol><li>Tire o cabeçalho: 4.000 − 20 = <b>3.980</b> bytes de dados.</li><li>Em cada fragmento cabem 1.500 − 20 = <b>1.480</b> bytes de dados. Esse número precisa ser múltiplo de 8, e 1.480 é.</li><li>Divida: 1.480 + 1.480 + 1.020 = 3.980. São <b>3 fragmentos</b>.</li><li>Devolva 20 bytes de cabeçalho a cada um.</li></ol>
    ${tab(['Nº', 'Dados', 'Total', 'MF', 'Deslocamento'], fragmenta(4000, 1500).map((x, i) => [`${i + 1}º`, fmt(x.d), fmt(x.d + 20), x.mf, `${fmt(x.ini)} ÷ 8 = <b>${x.off}</b>`]))}
    <h3>Voltar e avisar: o DF</h3>
    <p>Com <b>DF = 1</b>, o roteador não pode cortar. Ele <b>descarta</b> o pacote e avisa a origem por ICMP (destino inalcançável, "é preciso fragmentar"). A origem passa a mandar pacotes menores. Assim ela descobre o menor MTU do caminho, o <b>MTU do caminho</b> (Path MTU).</p>
    <p>Se um firewall bloqueia esse ICMP, a origem nunca recebe o aviso. O sintoma é curioso: a conexão abre, textos curtos passam, mas páginas e arquivos grandes <b>travam</b>.</p>
    <h3>Por que evitar fragmentos</h3>
    <ul><li>Se <b>um</b> pedaço se perde, o pacote <b>inteiro</b> é perdido.</li><li>Cada pedaço gasta mais 20 bytes de cabeçalho.</li></ul>
    <h3>No IPv6</h3>
    <p>Os roteadores <b>não fragmentam</b>. Só a origem pode dividir. Em troca, todo trecho precisa aceitar pelo menos <b>1.280 bytes</b>.</p>
    <h3>Em resumo</h3>
    <p>MTU é o tamanho máximo por trecho. Pacote maior é cortado (DF = 0) ou descartado com aviso (DF = 1). O destino junta os pedaços pelo número, pelo MF e pelo deslocamento.</p>`,
  banco: [
    [1, 'O que é o MTU de um trecho da rede?', 'O tamanho do maior pacote que ele aceita', [['A velocidade máxima, em Mb/s', 'Essa é a largura de banda.'], ['O número máximo de roteadores no caminho', 'Quem limita isso é o TTL.'], ['A distância máxima do cabo', 'Essa é uma medida física, em metros.']], ['MTU: unidade máxima de transmissão.', 'É um tamanho, medido em bytes.']],
    [1, 'Qual é o MTU da Ethernet comum?', '1.500 bytes', [['1.480 bytes', 'Esse é o espaço para dados, sem os 20 do cabeçalho IP.'], ['1.280 bytes', 'Esse é o mínimo exigido pelo IPv6.'], ['65.535 bytes', 'Esse é o tamanho máximo de um pacote IPv4.']], ['O valor padrão é 1.500 bytes.', 'Ele inclui o cabeçalho IP.']],
    [1, 'No IPv4, quem junta os fragmentos de um pacote?', 'O computador de destino', [['O primeiro roteador do caminho', 'Roteadores podem cortar, mas não juntam.'], ['O último roteador do caminho', 'Ele apenas repassa os pedaços.'], ['O switch da rede local', 'O switch não trabalha com fragmentos IP.']], ['Os pedaços podem seguir caminhos diferentes.', 'Só no destino todos se encontram.']],
    ce(2, 'Se um dos fragmentos se perde, o destino aproveita os outros e entrega o pacote incompleto.', false, ['Falta uma parte dos dados.', 'O destino descarta tudo, e o pacote inteiro é considerado perdido.']),
    [2, 'Um pacote com DF = 1 chega a um trecho com MTU menor que ele. O que o roteador faz?', 'Descarta o pacote e avisa a origem por ICMP', [['Corta o pacote mesmo assim', 'DF = 1 proíbe o corte.'], ['Guarda o pacote até o MTU aumentar', 'O MTU do trecho não muda sozinho.'], ['Envia o pacote inteiro, sem avisar', 'O trecho não aceita esse tamanho.']], ['DF: não fragmentar.', 'Sem poder cortar, só resta descartar e avisar.', 'Com o aviso, a origem manda pacotes menores.']],
    [2, 'Qual campo indica que um fragmento é o último?', 'MF = 0', [['DF = 1', 'DF proíbe a fragmentação.'], ['Deslocamento = 0', 'Deslocamento 0 é do primeiro fragmento.'], ['TTL = 0', 'O TTL conta os roteadores.']], ['MF: mais fragmentos.', '1 = ainda vem mais. 0 = acabou.']],
    ce(2, 'No IPv6, os roteadores do caminho não fragmentam os pacotes.', true, ['No IPv6, só a origem pode fragmentar.', 'Isso alivia o trabalho dos roteadores.']),
    [3, 'Um fragmento tem deslocamento 185. Em que byte dos dados originais ele começa?', '1.480', [['185', 'O campo é contado em blocos de 8 bytes.'], ['1.500', 'Esse é o MTU da Ethernet.'], ['23', 'Dividiu por 8, em vez de multiplicar.']], ['O deslocamento conta de 8 em 8 bytes.', '185 × 8 = 1.480.']],
    [3, 'Depois da troca de um equipamento, sites abrem o texto inicial, mas travam ao carregar arquivos grandes. O ping comum funciona. O que investigar?', 'O MTU do caminho e o bloqueio de mensagens ICMP', [['O servidor DNS', 'O site abriu pelo nome: o DNS respondeu.'], ['A falta de endereço IP', 'Sem IP, nada abriria.'], ['A porta 53 no firewall', 'A 53 é do DNS, que está funcionando.']], ['Pacotes pequenos passam; os grandes, não.', 'Se o ICMP de aviso está bloqueado, a origem não sabe que deve reduzir o tamanho.', 'É um problema clássico de MTU.']]
  ],
  geradores: [
    nv => { const M = nv === 1 ? 1500 : nv === 2 ? pick([1500, 1020, 820]) : pick([1400, 1000, 576]), m = Math.floor((M - 20) / 8) * 8, k = nv === 1 ? rnd(2, 3) : rnd(2, 5), T = m * (k - 1) + pick([200, 280, 360, 440]) + 20, F = fragmenta(T, M), n = F.length;
      return { nv, q: `Um pacote IPv4 de ${by(T)}, com 20 de cabeçalho, vai passar por um trecho de MTU ${by(M)}. Em quantos fragmentos ele será dividido?`, certa: String(n), erradas: [[String(n + 1), 'Contou um pedaço a mais.'], [String(n - 1), 'Faltou o pedaço com o resto dos dados.'], [String(n + 2), 'Contou dois pedaços a mais.'], [String(n * 2), 'Não há motivo para dobrar.']],
        passos: [`Dados: ${fmt(T)} − 20 = ${fmt(T - 20)} bytes.`, `Dados por fragmento: ${fmt(M)} − 20 = ${fmt(M - 20)}${(M - 20) % 8 ? `. Não é múltiplo de 8: desce para ${fmt(m)}` : ', que é múltiplo de 8'}.`, `Divida: ${F.map(x => fmt(x.d)).join(' + ')} = ${fmt(T - 20)}.`, `São <mark>${n} fragmentos</mark>.`], mac: 'Tire 20, divida pelo que cabe e arredonde para cima.' }; },
    nv => { const M = nv < 3 ? 1500 : pick([1020, 820, 620]), m = M - 20, k = nv === 1 ? 2 : rnd(2, 4), T = m * (k - 1) + pick([200, 300, 420, 500]) + 20, F = fragmenta(T, M), u = F[F.length - 1];
      return { nv, q: `Um pacote IPv4 de ${by(T)}, com 20 de cabeçalho, é fragmentado para um trecho de MTU ${by(M)}. Qual é o tamanho total do <b>último</b> fragmento?`, certa: by(u.d + 20), erradas: [[by(u.d), 'Esses são só os dados: faltou somar o cabeçalho de 20.'], [by(M), 'Esse é o tamanho dos fragmentos cheios.'], [by(T - M * (F.length - 1)), 'Dividiu o pacote pelo MTU, sem descontar os cabeçalhos.'], [by(u.d + 40), 'Somou o cabeçalho duas vezes.']].filter(e => e[0] !== by(u.d + 20)),
        passos: [`Dados: ${fmt(T)} − 20 = ${fmt(T - 20)}. Cabem ${fmt(m)} por fragmento.`, `Os primeiros levam ${F.length - 1} × ${fmt(m)} = ${fmt(m * (F.length - 1))}. Sobram ${fmt(u.d)}.`, `Some o cabeçalho: ${fmt(u.d)} + 20 = <mark>${by(u.d + 20)}</mark>.`], mac: 'Cada fragmento ganha o seu cabeçalho de 20 bytes.' }; },
    nv => { const M = nv < 3 ? 1500 : pick([1020, 820, 620]), m = M - 20, i = nv === 1 ? 2 : rnd(2, 4), b = m * (i - 1);
      return { nv, q: `Os fragmentos de um pacote levam ${fmt(m)} bytes de dados cada um. Qual é o valor do campo deslocamento no ${i}º fragmento?`, certa: fmt(b / 8), erradas: [[fmt(b), 'Essa é a posição em bytes: faltou dividir por 8.'], [fmt(m * i / 8), `Esse é o valor do ${i + 1}º fragmento.`], [fmt(b / 4), 'Dividiu por 4. O campo conta de 8 em 8.'], [String(i - 1), 'Esse é o número de fragmentos anteriores.']],
        passos: [`Antes dele vieram ${i - 1} × ${fmt(m)} = ${fmt(b)} bytes.`, `O campo conta de 8 em 8: ${fmt(b)} ÷ 8 = <mark>${fmt(b / 8)}</mark>.`], mac: 'Deslocamento = bytes anteriores ÷ 8.' }; }
  ],
  extra(el) {
    const S = { t: '1500', m: '1000', d: '0', f: 'ok' };
    const G = [['t', 'Tamanho do pacote', [['600', '600 bytes'], ['1200', '1.200 bytes'], ['1500', '1.500 bytes']]], ['m', 'MTU do trecho do meio', [['1500', '1.500'], ['1400', '1.400'], ['1000', '1.000'], ['576', '576']]], ['d', 'Pode cortar?', [['0', 'Sim (DF = 0)'], ['1', 'Não (DF = 1)']]], ['f', 'Falha', [['ok', 'Nenhuma'], ['perde', 'Perder um pacote no caminho'], ['icmp', 'Firewall bloqueia o ICMP']]]];
    el.innerHTML = `<h2>Faça o pacote passar no túnel</h2><p class="dica">O trecho do meio é o mais estreito. Mude o tamanho, a permissão de corte e a falha.</p>${G.map(([k, t, o]) => `<p style="margin:10px 0 6px"><b>${t}</b></p><div class="chips" data-g="${k}">${o.map(([v, x]) => `<button type="button" data-v="${v}">${x}</button>`).join('')}</div>`).join('')}<div class="fig"></div><div class="saida" aria-live="polite"></div>`;
    const des = () => {
      const T = +S.t, M = +S.m, cabe = T <= M, corta = !cabe && S.d === '0', F = corta ? fragmenta(T, M) : [{ d: T - 20, ini: 0, off: 0, mf: 0 }], barra = !cabe && S.d === '1', perde = S.f === 'perde' && !barra;
      el.querySelectorAll('.chips').forEach(c => c.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', S[c.dataset.g] === b.dataset.v)));
      const alt = 14 + M / 1500 * 44, y0 = 62, px = barra ? 0 : F.length;
      const ultimo = perde ? F.length - 1 : -1, esc = 58 / 1500;
      const cx = (x, w, txt, cor) => `<rect x="${x}" y="${y0 - 11}" width="${w}" height="22" rx="3" fill="${cor}"/><text x="${x + w / 2}" y="107" font-size="12" text-anchor="middle" fill="currentColor">${txt}</text>`;
      let gx = 118; const peda = F.map((f, i) => { const w = Math.max(9, (f.d + 20) * esc), r = i === ultimo ? cx(gx, w, '✗', 'var(--bad)') : cx(gx, w, fmt(f.d + 20), 'var(--ok)'); gx += Math.max(w, 24) + 5; return r; }).join('');
      const okd = !barra && !perde;
      el.querySelector('.fig').innerHTML = `<svg viewBox="0 0 320 124" role="img" aria-label="${barra ? 'O pacote é descartado antes do túnel' : corta ? `O pacote passa em ${F.length} fragmentos` : 'O pacote passa inteiro'}${perde ? ', mas um se perde' : ''}" style="width:100%;max-width:600px;display:block;margin:14px auto;color:var(--ink)">
        <path d="M2 ${y0 - alt / 2} H2 M108 14 V${y0 - alt / 2} H228 V14 M108 110 V${y0 + alt / 2} H228 V110" stroke="currentColor" stroke-width="3" fill="none"/><text x="168" y="12" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">MTU ${fmt(M)}</text>
        ${cx(20, T * esc, fmt(T), 'var(--acc)')}<text x="50" y="${y0 - 26}" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">Origem</text>
        ${barra ? `<text x="98" y="${y0 + 8}" font-size="24" font-weight="800" text-anchor="middle" fill="var(--bad)">✗</text>` : peda}
        <text x="274" y="${y0 - 26}" font-size="12" font-weight="800" text-anchor="middle" fill="currentColor">Destino</text><text x="274" y="${y0 + 9}" font-size="26" font-weight="800" text-anchor="middle" fill="${okd ? 'var(--ok)' : 'var(--bad)'}">${okd ? '✓' : '✗'}</text></svg>`;
      const tb = corta ? tab(['Nº', 'Dados', 'Total', 'MF', 'Desloc.'], F.map((f, i) => [`${i + 1}º${i === ultimo ? ' <b style="color:var(--bad)">✗</b>' : ''}`, fmt(f.d), fmt(f.d + 20), f.mf, f.off])) : '';
      let t, m;
      if (barra) { t = S.f === 'icmp' ? 'Travou, e ninguém avisou' : 'Descartado, com aviso'; m = S.f === 'icmp' ? 'O roteador descartou o pacote e enviou o aviso, mas o firewall o bloqueou. A origem repete o mesmo tamanho e espera. É o caso do site que abre e trava nos arquivos grandes.' : `O roteador não pode cortar. Ele descarta e avisa por ICMP: "o máximo aqui é ${fmt(M)}". A origem reenvia em pacotes de até ${by(M)}, e a conversa segue.${S.f === 'perde' ? ' Nada chegou a entrar no túnel para se perder.' : ''}`; }
      else if (corta) { t = perde ? 'Um pedaço se perdeu, e tudo se perdeu' : `Passou em ${px} pedaços`; m = perde ? 'O destino recebeu os outros, mas não consegue remontar. Descarta tudo. Se for TCP, a origem reenvia os dados inteiros.' : `Cabem ${fmt(M)} − 20 = ${fmt(M - 20)} bytes de dados${(M - 20) % 8 ? `, mas o corte tem de ser múltiplo de 8: ${fmt(F[0].d)}` : ''}. O destino junta os pedaços.${S.f === 'icmp' ? ' O bloqueio do ICMP não atrapalhou, porque não foi preciso avisar ninguém.' : ''}`; }
      else { t = perde ? 'O pacote se perdeu' : 'Passou inteiro'; m = perde ? 'Era um pacote só. Se for TCP, a origem percebe a falta e envia de novo.' : `${by(T)} cabem no MTU de ${fmt(M)}. Não é preciso cortar, e o DF não faz diferença.`; }
      el.querySelector('.saida').innerHTML = `<b>${t}</b>${tb}<p>${m}</p>`;
    };
    el.querySelectorAll('.chips').forEach(c => { c.onclick = e => { const b = e.target.closest('button'); if (b) { S[c.dataset.g] = b.dataset.v; des(); } }; });
    des();
  }
};

// ================= COMANDOS DE REDE =================
const CMDS = [['ipconfig', 'Mostra o IP, a máscara e o gateway de cada adaptador'], ['ipconfig /all', 'Mostra a configuração completa, com MAC, servidor DHCP e servidores DNS'], ['ipconfig /release', 'Devolve o endereço recebido do DHCP'], ['ipconfig /renew', 'Pede uma nova configuração ao servidor DHCP'], ['ipconfig /flushdns', 'Limpa a cache de DNS do computador'], ['ipconfig /displaydns', 'Mostra a cache de DNS do computador'], ['nslookup', 'Consulta um servidor DNS sobre um nome ou um IP'], ['netstat -a', 'Mostra as conexões e as portas que estão à escuta'], ['netstat -r', 'Mostra a tabela de rotas do computador']];
const DEF = ['O DHCP não entregou um endereço', 'O roteador (gateway) não responde', 'A ligação do roteador com a internet caiu', 'O servidor DNS não responde', 'A cache de DNS do computador está velha'];
const T1 = 'Esgotado o tempo limite do pedido.', IPOK = 'Endereço IPv4 . . . : 192.168.0.20\nMáscara . . . . . . : 255.255.255.0\nGateway Padrão. . . : 192.168.0.1\nServidores DNS. . . : 192.168.0.53', GWOK = 'Resposta de 192.168.0.1: tempo=1ms TTL=64', EXOK = 'Resposta de 203.0.113.10: tempo=18ms TTL=54', NSOK = 'Servidor: 192.168.0.53\nResposta não autoritativa:\nNome:     www.exemplo.com.br\nEndereço: 203.0.113.10', NSNO = 'Servidor: 192.168.0.53\nDNS request timed out.', NOHOST = 'A solicitação ping não pôde encontrar o host www.exemplo.com.br.';
const CLIQUES = ['ipconfig /all', 'ping 192.168.0.1', 'ping 203.0.113.10', 'nslookup www.exemplo.com.br', 'ping www.exemplo.com.br'];
const CASOS = [
  { d: 0, s: ['Endereço IPv4 . . . : 169.254.10.20\nMáscara . . . . . . : 255.255.0.0\nGateway Padrão. . . :\nServidores DNS. . . :', 'Falha na transmissão.', 'Falha na transmissão.', 'Nenhum servidor DNS configurado.', NOHOST], e: 'O endereço 169.254 e o gateway vazio entregam: o computador pediu ao DHCP e ninguém respondeu. Confira o cabo ou o Wi-Fi e o servidor DHCP. Depois, use <code>ipconfig /renew</code>.' },
  { d: 1, s: [IPOK, T1, T1, NSOK, T1], e: 'A configuração está certa e o servidor DNS, que fica na rede local, ainda responde com o que tem em cache. Mas o gateway não responde. Sem ele, nada sai da rede: verifique o roteador.' },
  { d: 2, s: [IPOK, GWOK, T1, NSNO, NOHOST], e: 'O gateway responde, então a rede local está boa. Nem o endereço IP de fora responde: o problema está dali para a frente. O DNS falha junto, porque ele também precisa da internet para resolver nomes de fora.' },
  { d: 3, s: [IPOK, GWOK, EXOK, NSNO, NOHOST], e: 'O endereço IP de fora responde, então a internet funciona. Só a tradução do nome falha. Teste outro servidor DNS com <code>nslookup www.exemplo.com.br 1.1.1.1</code>.' },
  { d: 4, s: [IPOK, GWOK, EXOK, NSOK, 'Disparando contra www.exemplo.com.br [203.0.113.99]\n' + T1], e: 'Compare os endereços: o <code>nslookup</code>, que pergunta direto ao servidor, traz o final <b>.10</b>. O <code>ping</code>, que usa a cache do computador, foi para o final <b>.99</b>. O site mudou de endereço. Limpe com <code>ipconfig /flushdns</code>.' }
];
const comandosrede = {
  id: 'comandosrede', nome: 'ipconfig, nslookup e netstat',
  texto: `<p>"A internet não funciona." Antes de reiniciar tudo, o técnico faz três perguntas. Cada uma tem o seu comando no Windows:</p>
    ${tab(['Pergunta', 'Comando'], [['Este computador está bem configurado?', '<code>ipconfig</code>'], ['O nome do site vira endereço?', '<code>nslookup</code>'], ['Quem está conversando com quem?', '<code>netstat</code>']])}
    <p>Junto deles entra o <code>ping</code>, para saber se um endereço responde. Para usar, abra o Prompt de Comando: tecla Windows, digite <code>cmd</code> e Enter.</p>
    <h3>1. ipconfig: a configuração</h3>
    ${tab(['Comando', 'O que faz'], CMDS.slice(0, 6).map(([c, t]) => [cod(c), t]))}
    <p><b>O que olhar:</b></p>
    <ul><li>Endereço que começa com <b>169.254</b>: o DHCP não respondeu.</li><li><b>Gateway</b> vazio: o computador não tem por onde sair da rede.</li><li><b>Servidores DNS</b> errados: os nomes não abrem.</li></ul>
    <p class="regra"><b>/release</b> solta o endereço, <b>/renew</b> pede de novo, <b>/flushdns</b> joga fora os nomes guardados.</p>
    <h3>2. nslookup: a tradução dos nomes</h3>
    <ul><li><code>nslookup www.exemplo.com.br</code>: pergunta ao servidor DNS configurado.</li><li><code>nslookup www.exemplo.com.br 1.1.1.1</code>: pergunta a <b>outro</b> servidor. Serve para comparar.</li><li><code>nslookup -type=mx exemplo.com.br</code>: pede um tipo de registro, aqui o do e-mail.</li><li><code>nslookup</code>, sozinho: entra no modo interativo; <code>exit</code> sai.</li></ul>
    ${tab(['Resposta', 'O que quer dizer'], [['Resposta não autoritativa', 'Veio do resolvedor, e não do dono do domínio. É normal.'], ['Non-existent domain', 'O nome não existe: confira se foi digitado certo.'], ['Timed out', 'O servidor DNS não respondeu a tempo.']])}
    <p>O <code>nslookup</code> pergunta <b>direto ao servidor</b>, sem usar a cache do Windows. Já o navegador e o <code>ping</code> usam a cache. Se os dois mostram endereços diferentes, a cache pode estar velha.</p>
    <h3>3. netstat: as conexões</h3>
    ${tab(['Opção', 'O que mostra'], [[cod('-a'), 'Todas as conexões e as portas à escuta'], [cod('-n'), 'Endereços e portas em números, sem traduzir nomes'], [cod('-o'), 'O número do processo (PID) dono de cada conexão'], [cod('-b'), 'O nome do programa; exige abrir o Prompt como administrador'], [cod('-r'), 'A tabela de rotas, igual ao <code>route print</code>'], [cod('-e') + ' e ' + cod('-s'), 'Estatísticas da placa e de cada protocolo']])}
    <p>As opções se juntam: <code>netstat -ano</code> é a combinação mais útil. Com o PID, você acha o programa no Gerenciador de Tarefas.</p>
    ${tab(['Estado', 'Significado'], [['LISTENING', 'Porta aberta, esperando alguém se conectar'], ['ESTABLISHED', 'Conexão ativa, com dados podendo passar'], ['TIME_WAIT', 'Conexão já encerrada, aguardando um tempo antes de sumir'], ['CLOSE_WAIT', 'O outro lado encerrou; falta o programa daqui fechar']])}
    <h3>A ordem do diagnóstico</h3>
    <ol><li><code>ipconfig /all</code>: tenho IP, gateway e DNS?</li><li><code>ping</code> no gateway: a rede local funciona?</li><li><code>ping</code> em um IP de fora: a internet funciona?</li><li><code>nslookup</code>: o nome é traduzido?</li></ol>
    <p>Vá do mais perto para o mais longe. O primeiro passo que falhar mostra onde está o problema. Só não esqueça: alguns equipamentos são configurados para <b>não responder</b> ao ping.</p>
    <p>No Linux, <code>ip addr</code> mostra os endereços de cada placa, <code>dig</code> (ou <code>nslookup</code>) consulta o DNS e <code>ss</code> mostra as conexões, como o netstat.</p>
    <h3>Em resumo</h3>
    <p>ipconfig olha para dentro do computador, nslookup testa os nomes, netstat mostra as conversas em andamento.</p>`,
  banco: [
    [1, 'Qual comando do Windows mostra o endereço IP, a máscara e o gateway do computador?', 'ipconfig', [['nslookup', 'Consulta servidores DNS.'], ['netstat', 'Mostra conexões e portas.'], ['tracert', 'Mostra o caminho até um destino.']], ['IP config: a configuração do IP.', 'Com /all, mostra também o MAC, o DHCP e o DNS.']],
    [1, 'Qual comando testa se um nome de site é traduzido em endereço IP?', 'nslookup', [['netstat', 'Mostra conexões, não traduz nomes.'], ['ipconfig /release', 'Devolve o endereço ao DHCP.'], ['arp -a', 'Mostra a tabela de IP e MAC da rede local.']], ['NS vem de name server, servidor de nomes.', 'Lookup quer dizer procurar: ele procura o nome no DNS.']],
    [1, 'Qual comando mostra as conexões abertas no computador?', 'netstat', [['ipconfig', 'Mostra a configuração da placa.'], ['nslookup', 'Consulta o DNS.'], ['ping', 'Testa se um endereço responde.']], ['Net de rede, stat de estatísticas e estado.', 'Ele lista conexões, portas e o estado de cada uma.']],
    [2, 'O computador recebeu um endereço errado do DHCP, que já foi corrigido no servidor. Quais comandos trazem a nova configuração?', 'ipconfig /release e depois ipconfig /renew', [['ipconfig /flushdns e depois netstat -a', 'Um limpa a cache de nomes, e o outro lista conexões.'], ['nslookup e depois exit', 'Isso só consulta o DNS.'], ['ipconfig /displaydns, duas vezes', 'Ele apenas mostra a cache de nomes.']], ['/release devolve o endereço atual.', '/renew pede uma nova configuração ao DHCP.']],
    [2, 'Um site mudou de servidor. Nos outros computadores ele abre, mas em um deles o nome ainda leva ao endereço antigo. O que tentar primeiro?', 'ipconfig /flushdns', [['ipconfig /release', 'Devolveria o IP do computador, que está correto.'], ['netstat -r', 'Só mostra a tabela de rotas.'], ['Trocar o cabo de rede', 'A rede funciona: os outros sites abrem.']], ['O computador guardou a resposta antiga na cache de DNS.', '/flushdns limpa a cache, e a próxima consulta traz o endereço novo.']],
    ce(2, 'No netstat, o estado LISTENING indica uma porta que espera por conexões.', true, ['Listening quer dizer escutando.', 'Há um programa pronto para atender naquela porta.', 'Conexão em andamento é ESTABLISHED.']),
    [2, 'Qual opção do netstat mostra o número do processo (PID) dono de cada conexão?', '-o', [['-r', 'Mostra a tabela de rotas.'], ['-n', 'Mostra endereços e portas em números.'], ['-e', 'Mostra estatísticas da placa de rede.']], ['Pense em "o" de owner, dono.', 'Com o PID, o Gerenciador de Tarefas mostra o programa.']],
    [3, 'O ping para um IP da internet responde, mas o ping para o nome do site diz que não encontrou o host. Onde está o problema?', 'Na tradução de nomes (DNS)', [['No cabo de rede', 'Com o cabo ruim, nem o IP responderia.'], ['No gateway', 'O IP de fora respondeu: o gateway funciona.'], ['No DHCP', 'O computador já tem configuração e sai para a internet.']], ['O caminho até a internet está bom.', 'Só falha quando é preciso traduzir o nome.', 'Confirme com o nslookup.']],
    [3, 'O nslookup responde pelo servidor 1.1.1.1, mas dá "timed out" com o servidor configurado no computador. O que concluir?', 'O servidor DNS configurado não está respondendo', [['O site está fora do ar', 'O nslookup não acessa o site.'], ['O nome não existe', 'O outro servidor encontrou o nome.'], ['O computador está sem internet', 'Ele conseguiu consultar um servidor de fora.']], ['O mesmo nome, com outro servidor, funcionou.', 'A diferença está no servidor consultado.', 'Corrija ou troque o DNS nas configurações.']]
  ],
  geradores: [
    nv => { const c = pick(nv === 1 ? [CMDS[0], CMDS[4], CMDS[6], CMDS[7]] : CMDS), o = TI.embaralhar(CMDS.filter(x => x !== c)), inv = nv > 1 && Math.random() < .5;
      return inv ? { nv, q: `Qual comando faz isto: "${c[1]}"?`, certa: cod(c[0]), erradas: o.map(x => [cod(x[0]), `${x[1]}.`]), passos: ['Separe pelo assunto: configuração é ipconfig, nome é nslookup, conexão é netstat.', `Resposta: <mark>${c[0]}</mark>.`] }
        : { nv, q: `O que faz o comando ${cod(c[0])}?`, certa: c[1], erradas: o.map(x => [x[1], `Isso é o ${cod(x[0])}.`]), passos: ['Separe pelo assunto: configuração é ipconfig, nome é nslookup, conexão é netstat.', `${cod(c[0])}: <mark>${c[1]}</mark>.`] }; }
  ],
  extra(el) {
    let c = pick(CASOS), usados = [], voto = -1; const fila = () => { const o = CASOS.filter(x => x !== c); c = pick(o); usados = []; voto = -1; des(); };
    el.innerHTML = '<div class="a"></div><hr style="border:0;border-top:1px solid var(--line);margin:24px 0"><div class="b"></div>';
    const A = el.querySelector('.a');
    const des = () => {
      A.innerHTML = `<h2 style="font-size:22px;margin-bottom:12px">Descubra o defeito</h2><p class="dica">Um usuário diz: "o site www.exemplo.com.br não abre". Toque nos comandos, leia as respostas (resumidas) e dê o seu diagnóstico.</p>
        <div class="chips cm">${CLIQUES.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${usados.indexOf(i) >= 0}"><code>${t}</code></button>`).join('')}</div>
        <div class="term" aria-live="polite"><pre>${usados.length ? usados.map(i => `C:\\&gt; ${CLIQUES[i]}\n${c.s[i]}`).join('\n\n') : 'C:\\&gt; _'}</pre></div>
        <p style="margin:14px 0 6px"><b>Qual é o defeito?</b></p><div class="chips dg">${DEF.map((t, i) => `<button type="button" data-i="${i}" aria-pressed="${voto === i}">${t}</button>`).join('')}</div>
        <div class="saida" aria-live="polite">${voto < 0 ? '<p>Dica: comece pelo que está mais perto do computador.</p>' : voto === c.d ? `<b>Isso mesmo</b><p>${c.e}</p>` : '<b>Ainda não</b><p>Esse defeito não combina com todas as respostas. Veja qual foi o primeiro teste que falhou e compare os endereços.</p>'}</div>
        <div class="acts"><button type="button" class="btn novo">Outro caso</button></div>`;
      const pre = A.querySelector('pre'); pre.scrollTop = pre.scrollHeight;
      A.querySelector('.cm').onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; usados = usados.filter(x => x !== i).concat(i); des(); A.querySelectorAll('.cm button')[i].focus({ preventScroll: true }); };
      A.querySelector('.dg').onclick = e => { const b = e.target.closest('button'); if (!b) return; voto = +b.dataset.i; des(); A.querySelectorAll('.dg button')[voto].focus({ preventScroll: true }); };
      A.querySelector('.novo').onclick = fila;
    };
    des();
    TI.classificar(el.querySelector('.b'), 'Leia o netstat', ['LISTENING', 'ESTABLISHED', 'TIME_WAIT'], [
      ['O servidor web está ligado, mas ninguém acessou ainda', 0, 'A porta espera por conexões.'], ['Um arquivo está sendo baixado agora', 1, 'A conexão está ativa.'], ['A página já carregou, e a conexão acabou de ser encerrada', 2, 'Ela aguarda um tempo antes de sumir da lista.'], ['Um compartilhamento de arquivos pronto para receber acessos', 0, 'O serviço escuta em uma porta.'], ['Uma sessão de acesso remoto em uso', 1, 'Os dois lados estão conectados.']]);
  }
};

// ================= SNMP =================
const OPS = [['Get', 'O gerente pede o valor de um item'], ['GetNext', 'O gerente pede o próximo item da lista'], ['Set', 'O gerente altera um valor no equipamento'], ['Response', 'O agente responde a um pedido'], ['Trap', 'O agente avisa um evento, sem esperar confirmação'], ['Inform', 'Aviso de um evento, com confirmação de recebimento']];
const snmp = {
  id: 'snmp', nome: 'SNMP: monitorar a rede',
  texto: `<p>Em um hospital, a enfermeira passa nos quartos de tempos em tempos e anota os sinais. E, se algo grave acontece, o paciente aperta a campainha. Uma rede com 200 equipamentos precisa das duas coisas. Quem faz isso é o <b>SNMP</b> (protocolo simples de gerenciamento de rede).</p>
    <h3>Os personagens</h3>
    <ul><li><b>Gerente:</b> o programa central, que pergunta, guarda e mostra tudo em um painel. Exemplos: Zabbix, Nagios, PRTG.</li><li><b>Agente:</b> o programa que roda <b>dentro</b> de cada equipamento: roteador, switch, impressora, servidor.</li><li><b>MIB:</b> a lista organizada do que pode ser consultado, como tempo de funcionamento, tráfego de cada porta e nível do toner.</li><li><b>OID:</b> o número que identifica cada item da MIB. O <code>1.3.6.1.2.1.1.3</code>, por exemplo, é o <b>sysUpTime</b>.</li></ul>
    <p>Cuidado com o <b>sysUpTime</b>: ele conta o tempo desde que o <b>agente</b> (a parte de gerenciamento) foi iniciado. Se só o agente reiniciar, o contador volta a zero, mesmo com o equipamento ligado. Em computadores e servidores, o tempo da máquina é outro item, o <b>hrSystemUptime</b>.</p>
    <h3>Perguntar ou ser avisado</h3>
    ${tab(['Mensagem', 'O que faz'], OPS)}
    <p class="regra">O gerente pergunta ao agente na porta <b>UDP 161</b>. Os avisos (Trap e Inform) chegam ao gerente na <b>UDP 162</b>.</p>
    <h3>Trap ou Inform?</h3>
    <p>O SNMP usa <b>UDP</b>, que é leve, mas não garante a entrega. Se uma <b>Trap</b> se perde, ninguém fica sabendo. O <b>Inform</b> resolve isso: quem recebe confirma, e, sem confirmação, o aviso é reenviado.</p>
    <p>E, se o equipamento ficou <b>sem energia</b>, ele não consegue avisar nada. Por isso as consultas periódicas continuam necessárias.</p>
    <h3>As versões</h3>
    ${tab(['Versão', 'Segurança'], [['SNMPv1 e SNMPv2c', 'Uma senha simples, a <b>comunidade</b>, que viaja sem cifra. Quem captura o tráfego consegue ler.'], ['<b>SNMPv3</b>', 'Usuário com autenticação e criptografia. É a recomendada.']])}
    <p>Muitos equipamentos saem de fábrica com as comunidades <code>public</code> (leitura) e <code>private</code> (alteração). Troque ou desative. No SNMPv3, prefira autenticação <b>SHA-2</b> e cifra <b>AES</b>; o MD5 ainda aparece, mas é antigo.</p>
    <h3>Nem tudo pode ser alterado</h3>
    <p>Cada item da MIB diz se é só de leitura ou se aceita alteração. O estado <b>desejado</b> de uma porta (<code>ifAdminStatus</code>) aceita Set: dá para desligar a porta de longe. Já o estado <b>real</b> (<code>ifOperStatus</code>) é só de leitura.</p>
    <h3>Em resumo</h3>
    <p>O gerente pergunta (161), o agente responde e também avisa (162). A MIB é a lista, o OID é o número de cada item. Para segurança, SNMPv3.</p>`,
  banco: [
    [1, 'Para que serve o SNMP?', 'Monitorar e gerenciar equipamentos de rede', [['Enviar e-mails entre servidores', 'Isso é o SMTP. As siglas são parecidas.'], ['Traduzir nomes em endereços IP', 'Isso é o DNS.'], ['Transferir arquivos', 'Isso é o FTP, por exemplo.']], ['O nome diz: protocolo simples de gerenciamento de rede.', 'Ele acompanha roteadores, switches, impressoras e servidores.'], 'S<b>N</b>MP: <b>n</b>etwork. S<b>M</b>TP: <b>m</b>ail.'],
    [1, 'No SNMP, como se chama o programa que roda dentro do equipamento monitorado?', 'Agente', [['Gerente', 'O gerente é o programa central, que consulta.'], ['MIB', 'A MIB é a lista de itens que podem ser consultados.'], ['Resolvedor', 'Esse termo é do DNS.']], ['Gerente: pergunta e mostra no painel.', 'Agente: fica no equipamento e responde.']],
    [1, 'Em qual porta o agente SNMP recebe as consultas do gerente?', 'UDP 161', [['UDP 162', 'Na 162, o gerente recebe os avisos.'], ['TCP 80', 'É a porta do HTTP.'], ['UDP 53', 'É a porta do DNS.']], ['Pergunta ao agente: 161.', 'Aviso ao gerente: 162.'], '161 pergunta, 162 avisa.'],
    ce(2, 'Uma Trap é enviada pelo agente sem que o gerente tenha perguntado.', true, ['A Trap é um aviso espontâneo.', 'Exemplo: a porta de um switch caiu.']),
    [2, 'O que é a MIB?', 'A lista organizada dos itens que podem ser consultados em um equipamento', [['A senha usada nas versões 1 e 2', 'Essa é a comunidade.'], ['O programa que mostra o painel', 'Esse é o gerente.'], ['O cabo que liga os equipamentos', 'A MIB não é um componente físico.']], ['MIB: base de informações de gerenciamento.', 'Cada item tem um número, o OID.']],
    [2, 'Qual versão do SNMP oferece autenticação por usuário e criptografia?', 'SNMPv3', [['SNMPv1', 'Usa só a comunidade, sem cifra.'], ['SNMPv2c', 'O "c" é de comunidade: também sem cifra.'], ['Nenhuma versão', 'A versão 3 foi criada para isso.']], ['Nas versões 1 e 2c, a senha viaja aberta.', 'A versão 3 confere quem é o usuário e pode cifrar os dados.']],
    [2, 'Qual é a diferença entre Trap e Inform?', 'O Inform pede confirmação; a Trap, não', [['A Trap usa TCP; o Inform usa UDP', 'Os dois costumam usar UDP.'], ['A Trap altera valores; o Inform só lê', 'Quem altera valores é o Set.'], ['A Trap é do gerente; o Inform é do usuário', 'Os dois são avisos sobre eventos.']], ['Os dois avisam um evento.', 'Sem a confirmação do Inform, quem enviou tenta de novo.']],
    [3, 'Um switch ficou sem energia, e nenhuma Trap chegou. Como o gerente descobre?', 'As consultas periódicas ficam sem resposta', [['O switch envia a Trap depois de desligado', 'Sem energia, ele não envia nada.'], ['A MIB do gerente avisa sozinha', 'A MIB é uma lista, não um vigia.'], ['O DNS informa que o switch caiu', 'O DNS não acompanha equipamentos.']], ['Desligado, o equipamento não consegue avisar.', 'O gerente pergunta de tempos em tempos.', 'Sem resposta em várias tentativas, ele marca o switch como fora do ar.']],
    [3, 'Um switch está com SNMPv2c e a comunidade "private" de fábrica, com permissão de alteração. Qual é o risco?', 'Alguém na rede pode mudar a configuração do switch', [['O switch deixa de encaminhar quadros', 'O SNMP não interfere na comutação normal.'], ['As Traps passam a usar a porta 161', 'A comunidade não muda as portas.'], ['O switch perde a tabela MAC a cada consulta', 'Consultar não apaga a tabela.']], ['"private" é uma senha conhecida por todos.', 'Com ela, um Set pode, por exemplo, desligar uma porta.', 'Troque a comunidade, limite quem consulta ou use o SNMPv3.']],
    [3, 'O painel mostra sysUpTime de 2 horas em um servidor que está ligado há 40 dias. Qual é a explicação mais provável?', 'O agente SNMP foi reiniciado há 2 horas', [['O servidor foi desligado há 2 horas', 'Ele está ligado há 40 dias: quem recomeçou foi só o agente.'], ['A comunidade está errada', 'Com a comunidade errada, a consulta não traria o valor.'], ['A porta UDP 162 está bloqueada', 'A 162 recebe avisos; a consulta usa a 161 e funcionou.']], ['O sysUpTime conta desde o início da parte de gerenciamento, o agente.', 'Se o serviço SNMP reinicia, a contagem recomeça.', 'Para saber o tempo da máquina, consulte o hrSystemUptime.']]
  ],
  geradores: [
    nv => { const m = pick(nv === 1 ? [OPS[0], OPS[2], OPS[3], OPS[4]] : OPS), o = TI.embaralhar(OPS.filter(x => x !== m)), inv = Math.random() < .5;
      return inv ? { nv, q: `No SNMP, qual mensagem corresponde a isto: "${m[1]}"?`, certa: m[0], erradas: o.map(x => [x[0], `${x[1]}.`]), passos: ['Get e Set partem do gerente. Response e Trap partem do agente.', `Resposta: <mark>${m[0]}</mark>.`] }
        : { nv, q: `No SNMP, o que faz a mensagem ${m[0]}?`, certa: m[1], erradas: o.map(x => [x[1], `Essa é a mensagem ${x[0]}.`]), passos: ['Get e Set partem do gerente. Response e Trap partem do agente.', `${m[0]}: <mark>${m[1]}</mark>.`] }; }
  ],
  extra(el) {
    mensagens(el, { titulo: 'Vigie a rede e simule um problema', dica: 'Escolha o que acontece e avance. Repare em como o gerente fica sabendo.', alt: 200,
      nos: { g: { x: 52, y: 100, w: 84, t: 'Gerente' }, r: { x: 262, y: 28, w: 92, t: 'Roteador' }, s: { x: 262, y: 100, w: 92, t: 'Switch' }, i: { x: 262, y: 172, w: 92, t: 'Impressora' } },
      grupos: [{ k: 'f', nome: 'O que acontece', ops: [['ok', 'Ronda normal'], ['cabo', 'Uma porta do switch caiu'], ['perde', 'A Trap se perdeu'], ['inf', 'O Inform se perdeu'], ['luz', 'O switch ficou sem energia'], ['set', 'Desligar uma porta de longe']] }],
      cena(e) {
        const get = (d, q, r) => [['g', d, `Get: "${q}" (UDP 161)`, 'ok'], [d, 'g', `Response: "${r}"`, 'ok']];
        if (e.f === 'cabo') return { p: [['s', 's', 'Percebe que a porta 3 caiu.'], ['s', 'g', 'Trap: "a porta 3 caiu" (UDP 162)', 'ok']].concat(get('s', 'Como estão as portas?', 'A 3 está fora; as outras estão boas.')), fim: ['Aviso na hora.', 'A Trap chegou sem esperar a próxima ronda, e o gerente foi buscar os detalhes.'] };
        if (e.f === 'perde') return { p: [['s', 's', 'Percebe que a porta 3 caiu.'], ['s', 'g', 'Trap: "a porta 3 caiu" (UDP 162)', 'erro'], ['g', 'g', 'Não recebeu nada. O painel continua verde.']].concat(get('s', 'Como estão as portas?', 'A 3 está fora.')), fim: ['Só a ronda seguinte descobriu.', 'O UDP não garante a entrega, e a Trap não pede confirmação. Por isso não se confia só nela.'] };
        if (e.f === 'inf') return { p: [['s', 's', 'Percebe que a porta 3 caiu.'], ['s', 'g', 'Inform: "a porta 3 caiu" (UDP 162)', 'erro'], ['s', 's', 'A confirmação não veio. Vai repetir.'], ['s', 'g', 'Inform: "a porta 3 caiu"', 'ok'], ['g', 's', 'Response: "recebido"', 'ok']], fim: ['O aviso chegou na segunda tentativa.', 'A confirmação custa uma mensagem a mais, mas evita o aviso perdido.'] };
        if (e.f === 'luz') return { off: ['s'], p: [['g', 's', 'Get: "Está tudo bem?" (UDP 161)', 'erro'], ['g', 's', 'Get: "Está tudo bem?" (nova tentativa)', 'erro'], ['g', 'g', 'Marca o switch como fora do ar e alerta a equipe.']], fim: ['O silêncio também é um sinal.', 'Sem energia, o switch não envia Trap nem Inform. Só a consulta periódica percebe.'] };
        if (e.f === 'set') return { p: [['g', 's', 'Set: "desligue a porta 7" (UDP 161)', 'ok'], ['s', 's', 'Confere a permissão e desliga a porta.'], ['s', 'g', 'Response: "feito"', 'ok']], fim: ['O SNMP também altera.', 'É útil e perigoso: com a comunidade de fábrica, qualquer um na rede poderia fazer o mesmo. Prefira o SNMPv3.'] };
        return { p: get('r', 'Há quanto tempo o agente está no ar?', '41 dias.').concat(get('s', 'Quanto tráfego passou na porta 1?', '12 GB.'), get('i', 'Quanto toner resta?', '18%.')), fim: ['Tudo verde no painel.', 'O gerente repete a ronda a cada poucos minutos. O toner em 18% já permite comprar antes de acabar.'] };
      } });
  }
};

// ================= FONTES (nomes no rodapé; endereços no README) =================
const FONTES = {
  transporte: ['RFC 9293, TCP', 'RFC 768, UDP', 'RFC 9114, HTTP/3', 'RFC 6335, faixas de portas', 'IANA, registro de portas'],
  portasrede: ['IANA, registro de portas', 'RFC 959, FTP', 'RFC 8314, e-mail com TLS'],
  web: ['RFC 9110, HTTP', 'MDN, métodos e códigos de status HTTP'],
  proxy: ['RFC 9110, HTTP (proxy, túnel e código 407)', 'Squid, porta padrão', 'Suporte da Microsoft, proxy no Windows'],
  dns: ['RFC 1035, DNS', 'RFC 7766, DNS sobre TCP', 'RFC 5936, transferência de zona', 'IANA, registro de portas'],
  dnsconsulta: ['RFC 9499, termos do DNS', 'RFC 7766, DNS sobre TCP', 'Root Server Operators, servidores raiz'],
  dhcp: ['RFC 2131, DHCP', 'RFC 3927, endereços link-local', 'IANA, registro de portas'],
  email: ['RFC 5321, SMTP', 'RFC 1939, POP3', 'RFC 9051, IMAP', 'RFC 8314, e-mail com TLS', 'IANA, registro de portas'],
  ipv4: ['RFC 791, IPv4', 'RFC 1112, classes D e E', 'RFC 4632, CIDR'],
  especiais: ['RFC 1918, endereços privados', 'RFC 6890, blocos de uso especial', 'RFC 3927, endereços link-local', 'RFC 6598, faixa do CGNAT', 'RFC 5737, endereços de documentação', 'RFC 1122, loopback e broadcast'],
  mascara: ['RFC 950, sub-redes e máscara', 'RFC 4632, CIDR', 'RFC 3021, prefixo /31'],
  subredes: ['RFC 950, sub-redes e máscara', 'RFC 4632, CIDR', 'RFC 3021, prefixo /31'],
  vlsm: ['RFC 1878, tabela de sub-redes', 'RFC 4632, CIDR', 'RFC 3021, prefixo /31'],
  arpicmp: ['RFC 826, ARP', 'RFC 792, ICMP', 'RFC 791, IPv4 (TTL)', 'Microsoft, ping e tracert', 'Cisco, traceroute'],
  mtu: ['RFC 791, IPv4 (fragmentação)', 'RFC 8900, problemas da fragmentação', 'RFC 1191, MTU do caminho', 'RFC 2923, falhas na descoberta do MTU', 'RFC 8200, IPv6', 'RFC 894, IP sobre Ethernet'],
  nat: ['RFC 3022, NAT e NAPT', 'RFC 2663, termos do NAT', 'RFC 1918, endereços privados'],
  comandosrede: ['Microsoft, ipconfig, nslookup, netstat e ping', 'RFC 9293, estados da conexão TCP', 'Manual do iproute2, ip e ss', 'Manual do BIND (ISC), dig'],
  snmp: ['RFC 3410, visão geral do SNMP', 'RFC 3416 e RFC 3417, mensagens e portas', 'RFC 3418 e RFC 2790, tempo de funcionamento', 'RFC 7860, SHA-2 no SNMPv3', 'RFC 3826, AES no SNMPv3', 'RFC 2863, itens das interfaces', 'IANA, registro de portas', 'CISA, proteção do SNMP']
};
const comFontes = t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; return t; };
TI.modulo({ n: 5, nome: 'Protocolos, IPv4 e sub-redes', topicos: [transporte, portasrede, web, proxy, dns, dnsconsulta, dhcp, email, ipv4, especiais, mascara, subredes, vlsm, arpicmp, mtu, nat, comandosrede, snmp].map(comFontes) });
}
