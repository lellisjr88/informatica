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
  [143, 'IMAP', 'TCP', 1], [443, 'HTTPS', 'TCP (e UDP, no HTTP/3)', 1], [465, 'SMTPS (envio de e-mail com TLS)', 'TCP', 3], [587, 'Envio de e-mail (submission)', 'TCP', 3],
  [993, 'IMAPS (IMAP com TLS)', 'TCP', 2], [995, 'POP3S (POP3 com TLS)', 'TCP', 2], [3389, 'RDP (Área de Trabalho Remota)', 'TCP', 2]
];
const portasrede = {
  id: 'portasrede', nome: 'Portas e serviços',
  texto: `<p>Cada serviço de rede "escuta" em uma porta combinada. O cliente sabe onde bater porque a porta padrão é pública, registrada pela <b>IANA</b>.</p>
    ${tab(['Porta', 'Serviço', 'Para quê'], [['20 e 21', 'FTP', 'Transferir arquivos (21 controla, 20 leva os dados)'], ['22', 'SSH', 'Acesso remoto seguro, criptografado'], ['23', 'Telnet', 'Acesso remoto antigo, sem criptografia'], ['25', 'SMTP', 'Enviar e-mail entre servidores'], ['53', 'DNS', 'Traduzir nomes em endereços IP'], ['67 e 68', 'DHCP', 'Entregar IP automaticamente (67 servidor, 68 cliente)'], ['80', 'HTTP', 'Páginas web sem criptografia'], ['110', 'POP3', 'Baixar e-mail'], ['143', 'IMAP', 'Ler e-mail direto no servidor'], ['443', 'HTTPS', 'Páginas web com TLS (por TCP ou, no HTTP/3, por UDP)'], ['3389', 'RDP', 'Área de Trabalho Remota do Windows']])}
    <h3>As versões com TLS</h3>
    <p>Alguns serviços ganharam uma porta própria para a versão criptografada: <b>993</b> (IMAP com TLS), <b>995</b> (POP3 com TLS) e <b>465</b> (envio de e-mail com TLS). A porta <b>587</b> é a de envio de e-mail pelo programa do usuário.</p>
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
    <ul><li><b>NAK:</b> o servidor recusa, por exemplo, porque o cliente mudou de rede.</li><li><b>Decline:</b> o cliente avisa que o endereço oferecido já está em uso.</li><li><b>Release:</b> o cliente devolve o endereço antes do fim.</li><li><b>Inform:</b> o cliente já tem IP fixo e só quer as outras configurações.</li></ul>
    <p class="regra">DHCP usa <b>UDP</b>: o servidor escuta na porta <b>67</b> e o cliente na <b>68</b>.</p>
    <p>Uma <b>reserva</b> faz o servidor entregar sempre o mesmo IP para um aparelho, identificado pelo endereço MAC. É comum para impressoras.</p>`,
  banco: [
    [1, 'Qual é a função do DHCP?', 'Entregar automaticamente IP, máscara, gateway e DNS aos computadores', [['Traduzir nomes em endereços IP', 'Isso é o DNS.'], ['Proteger a rede contra invasões', 'Isso é papel do firewall.'], ['Transferir arquivos entre servidores', 'Isso é o FTP, por exemplo.']], ['DHCP: protocolo de configuração dinâmica de host.', 'O computador pede, e o servidor empresta um endereço e as demais configurações.']],
    [1, 'Qual é a ordem correta das mensagens do DHCP?', 'Discover, Offer, Request, Ack', [['Request, Offer, Discover, Ack', 'O cliente primeiro precisa descobrir os servidores.'], ['Offer, Discover, Ack, Request', 'O servidor só oferece depois do Discover.'], ['Discover, Request, Offer, Ack', 'O cliente só pede depois de receber a oferta.']], ['Lembre da sigla DORA.', 'D: o cliente procura. O: o servidor oferece. R: o cliente pede. A: o servidor confirma.'], 'DORA: Discover, Offer, Request, Ack.'],
    ce(1, 'O DHCP Discover é enviado em broadcast, porque o cliente ainda não sabe onde está o servidor.', true, ['O cliente acabou de ligar e não tem IP nem conhece o servidor.', 'Então ele grita para a rede toda: um broadcast.']),
    [2, 'O tempo pelo qual o servidor DHCP empresta um endereço ao cliente se chama', 'concessão (lease)', [['TTL', 'TTL é o tempo de vida de um pacote ou de um registro DNS.'], ['reserva', 'Reserva é fixar sempre o mesmo IP para um aparelho.'], ['escopo', 'Escopo é a faixa de endereços que o servidor pode entregar.']], ['O endereço não é dado para sempre: é emprestado.', 'Esse empréstimo tem prazo, chamado concessão. Antes de acabar, o cliente pede renovação.']],
    [2, 'Uma impressora deve receber sempre o mesmo IP pelo DHCP. O que se configura no servidor?', 'Uma reserva ligada ao endereço MAC da impressora', [['Uma concessão infinita para toda a rede', 'Afeta todos os aparelhos e não garante qual IP a impressora recebe.'], ['Um registro MX', 'MX é do DNS, para e-mail.'], ['Um broadcast fixo', 'Broadcast não é uma configuração de reserva.']], ['O servidor reconhece a impressora pelo MAC dela.', 'A reserva amarra aquele MAC a um IP escolhido.']],
    [2, 'Qual mensagem o cliente usa para avisar o servidor de que o endereço oferecido já está em uso por outro aparelho?', 'DHCPDECLINE', [['DHCPRELEASE', 'Serve para devolver um endereço que o cliente estava usando.'], ['DHCPNAK', 'É enviada pelo servidor, não pelo cliente.'], ['DHCPINFORM', 'Serve para pedir só as outras configurações.']], ['Decline quer dizer "recusar".', 'O cliente testou o IP oferecido, viu que alguém já usa e recusa a oferta.']],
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
      return { nv, q: `Como se escreve o octeto ${n} em binário?`, certa: cod(bin8(n)), erradas: [...TI.embaralhar([0, 1, 2, 3, 4, 5, 6, 7]).map(flip), [cod(bin8(n).split('').reverse().join('')), 'Os bits estão na ordem invertida: o de valor 128 fica à esquerda.']],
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
    <p class="regra"><b>Hosts utilizáveis = 2<sup>h</sup> − 2</b>, com h = 32 − prefixo. Um /24 tem 2<sup>8</sup> − 2 = 254 hosts.</p>`,
  banco: [
    [1, 'Qual máscara corresponde a /24?', '255.255.255.0', [['255.255.0.0', 'É o /16.'], ['255.0.0.0', 'É o /8.'], ['255.255.255.255', 'É o /32, um único endereço.']], ['/24 são 24 bits 1.', 'São 3 octetos cheios (255) e o último zerado.']],
    [1, 'Quantos hosts utilizáveis existem em uma rede /24?', '254', [['256', 'Esse é o total de endereços; faltou tirar rede e broadcast.'], ['255', 'Tirou só um dos dois endereços reservados.'], ['24', 'É o prefixo, não a quantidade de hosts.']], ['Bits de host: 32 − 24 = 8.', '2<sup>8</sup> = 256 endereços.', '256 − 2 = 254 hosts.']],
    ce(1, 'Na máscara de sub-rede, os bits 1 indicam a parte de rede do endereço.', true, ['Bits 1: rede.', 'Bits 0: host.']),
    [2, 'A máscara 255.255.255.224 equivale a qual prefixo?', '/27', [['/26', '/26 é 255.255.255.192.'], ['/28', '/28 é 255.255.255.240.'], ['/24', '/24 é 255.255.255.0.']], ['Os três primeiros octetos somam 24 bits.', '224 = 128 + 64 + 32: são 3 bits ligados.', '24 + 3 = 27.']],
    ce(2, 'A máscara 255.255.255.200 é válida.', false, ['Em binário, 200 é 11001000.', 'Os bits 1 não estão todos juntos à esquerda.', 'Os únicos valores válidos para um octeto da máscara são 0, 128, 192, 224, 240, 248, 252, 254 e 255.']),
    [2, 'Uma rede /30 é muito usada em links ponto a ponto entre roteadores. Quantos hosts ela comporta?', '2', [['4', 'São 4 endereços, mas 2 são rede e broadcast.'], ['6', 'Esse é o valor de um /29.'], ['30', 'É o prefixo.']], ['Bits de host: 32 − 30 = 2.', '2<sup>2</sup> − 2 = 2 hosts: exatamente um de cada lado do link.']],
    [3, 'Qual é a máscara de um /20?', '255.255.240.0', [['255.255.255.240', 'É o /28: os 4 bits estão no último octeto.'], ['255.255.224.0', 'É o /19.'], ['255.255.248.0', 'É o /21.']], ['20 = 16 + 4: dois octetos cheios e 4 bits no terceiro.', '4 bits ligados = 128 + 64 + 32 + 16 = 240.', 'Máscara: 255.255.240.0.']],
    [3, 'Quantos hosts utilizáveis existem em uma rede /22?', '1.022', [['1.024', 'Faltou tirar rede e broadcast.'], ['510', 'É o valor de um /23.'], ['2.046', 'É o valor de um /21.']], ['Bits de host: 32 − 22 = 10.', '2<sup>10</sup> = 1.024.', '1.024 − 2 = 1.022.']]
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
      s.innerHTML = `<b>/${p} = ${mascIp(p)}</b><p>${[0, 8, 16, 24].map(i => cod(`<mark>${b.slice(i, Math.min(i + 8, Math.max(i, p)))}</mark>${b.slice(Math.max(i, Math.min(i + 8, p)), i + 8)}`)).join('.')}</p><p>${p} bits de rede e ${32 - p} de host: ${fmt(bloco(p))} endereço${p === 32 ? '' : 's'} no bloco.${p <= 30 ? ` Hosts utilizáveis: 2<sup>${32 - p}</sup> − 2 = <b>${fmt(hostsDe(p))}</b>.` : ' Prefixos /31 e /32 têm uso especial e não seguem a conta do 2<sup>h</sup> − 2.'}</p>`; };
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
    ce(1, 'O endereço de rede e o broadcast não podem ser atribuídos a computadores.', true, ['O de rede identifica a sub-rede inteira.', 'O de broadcast fala com todos ao mesmo tempo.', 'Por isso a conta de hosts tira esses 2.']),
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
    [3, 'No NAT dinâmico com um conjunto de 4 IPs públicos, o que acontece quando o quinto computador tenta sair ao mesmo tempo?', 'Ele fica sem acesso até um endereço ser liberado', [['Ele recebe um IP público novo do provedor', 'O roteador só usa os endereços do conjunto.'], ['Ele passa a usar o IP privado na internet', 'Privados não circulam na internet.'], ['Ele divide o IP com outro, separado por porta', 'Isso é PAT, não NAT dinâmico puro.']], ['No NAT dinâmico, cada conexão ativa ocupa um público inteiro.', 'Com 4 ocupados, o quinto espera. Por isso o PAT, que compartilha um IP por portas, é o mais usado.']],
    [3, 'O redirecionamento de porta (port forwarding) no roteador serve para', 'encaminhar o que chega a uma porta do IP público para um computador interno', [['trocar a porta 80 por 443 automaticamente', 'Isso seria redirecionamento HTTP, outra coisa.'], ['bloquear todas as portas externas', 'Isso é regra de firewall.'], ['converter IPv4 em IPv6', 'Isso exige outros mecanismos de transição.']], ['Sem regra, conexões vindas de fora não sabem para qual computador ir.', 'A regra diz: "porta X do público vai para o IP e a porta Y de dentro".']]
  ],
  extra(el) { TI.ordenar(el, 'O caminho de um pacote pelo PAT', ['O notebook 192.168.0.10 envia da porta 50001', 'O roteador troca a origem pelo IP público e uma porta nova', 'O roteador anota a troca na tabela', 'O servidor na internet responde para o IP público', 'O roteador procura a porta na tabela', 'A resposta é entregue ao 192.168.0.10, porta 50001']); }
};

TI.modulo({ n: 5, nome: 'Protocolos, IPv4 e sub-redes', topicos: [transporte, portasrede, web, dns, dhcp, email, ipv4, especiais, mascara, subredes, arpicmp, nat] });
}
