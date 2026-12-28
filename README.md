# ELNY Informática

App gratuito para aprender informática e TI, do básico ao avançado, com explicação passo a passo.
Serve para curiosos, estudantes, profissionais e quem faz provas. Irmão do ELNY Matemática. Para usar no computador, abra o `index.html` no navegador.

## Como funciona
- **Aprender:** explicação curta, recurso interativo e questão resolvida um passo por vez.
- **Praticar:** 8 questões por rodada, com correção na hora. Primeiro vêm as que você errou ou nunca viu.
- **Simulado:** 15 questões com cronômetro e diagnóstico por assunto no fim.
- **Meus erros:** o que foi errado ou marcado como "não sei" só sai depois de 2 acertos.

O progresso fica salvo no próprio navegador (chaves `ti-...` do localStorage), sem cadastro.

## Estrutura
| Arquivo | Função |
|---|---|
| `index.html` | Página única |
| `css/app.css` | Visual, com modo claro e escuro |
| `js/motor.js` | Motor de questões, progresso, erros, simulado e diagnóstico (objeto `TI`) |
| `js/app.js` | Telas e lista de módulos (`TRILHA`) |
| `js/modulo1.js` | Módulo 1: Fundamentos da computação |
| `js/modulo2.js` | Módulo 2: Hardware |
| `js/modulo3.js` | Módulo 3: Energia e Windows |
| `js/modulo4.js` | Módulo 4: Redes: fundamentos |
| `js/modulo5.js` | Módulo 5: Protocolos, IPv4 e sub-redes |

## Criar outro módulo
1. Copie a estrutura de um módulo pronto (por exemplo, `js/modulo4.js`) para um arquivo novo e use `TI.modulo({ n: N, ... })`.
   O `id` de cada assunto não pode ter hífen (o endereço usa `-` como separador) nem repetir o de outro módulo.
2. Inclua o script no `index.html`, antes do `js/app.js`. O cartão do módulo se ativa sozinho.
3. Aumente o `?v=` dos arquivos no `index.html`.

Questões novas entram sempre no fim do `banco`: a posição é o código que guarda os erros.

## Regra de conteúdo
Só entra em uma aula o que tem **fonte oficial**: norma, lei, órgão público, entidade que mantém o padrão ou o fabricante do produto. Sem fonte oficial, não entra. A fonte e a data da conferência ficam anotadas neste arquivo. As aulas publicadas antes desta regra (27/12/2026) estão sendo conferidas aos poucos.

## Fontes
Os textos e as questões foram escritos para este app. Os fatos foram conferidos nestas fontes oficiais e gratuitas:

### Módulo 2: Hardware (parte conferida em 27/12/2026)
- SNIA, níveis de RAID: https://www.snia.org/sites/default/files/Europe/Webcasts/Everything-You-Wanted-To-Know-About-Storage-Basic-Europe-Final.pdf
- USB-IF, USB 80Gbps: https://www.usb.org/sites/default/files/2022-10/USB-IF%20USB%2080Gbps%20Announcement_FINAL.pdf
- Microsoft Learn, partições em UEFI e GPT: https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions
- Microsoft Learn, MBR e GPT: https://learn.microsoft.com/en-us/windows-server/storage/disk-management/change-disk-partition-scheme
- CompTIA, método de diagnóstico: https://www.comptia.org/en/blog/use-a-troubleshooting-methodology-for-more-efficient-it-support/
- Suporte da Microsoft, códigos de parada: https://support.microsoft.com/help/14238

### Módulo 3: Energia e Windows (parte conferida em 26 e 27/12/2026)
- CLEAResult, selo 80 PLUS: https://clearesult.com/80plus/program-details
- Microsoft Learn, comparação de sistemas de arquivos: https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison
- Microsoft Learn, drivers de impressora: https://learn.microsoft.com/en-us/windows-hardware/drivers/print/end-of-servicing-plan-for-third-party-printer-drivers-on-windows
- Microsoft, atualizações estendidas do Windows 10 (até 12/10/2027), conferida em 26/12/2026: https://www.microsoft.com/en-us/windows/extended-security-updates

### Módulo 4: Redes: fundamentos
- Cisco Networking Academy, curso gratuito Networking Basics (Conceitos Básicos de Redes): https://www.netacad.com/courses/networking-basics
- ITU-T X.200, modelo de referência OSI: https://www.itu.int/rec/T-REC-X.200-199407-I
- RFC 1122, camadas da arquitetura da internet: https://www.rfc-editor.org/rfc/rfc1122
- RFC 894, IP sobre Ethernet: https://www.rfc-editor.org/rfc/rfc894
- IEEE 802.3dj-2026, Ethernet de 1,6 Tb/s: https://standards.ieee.org/ieee/802.3dj/11115/
- Cisco, guia do Catalyst 9300 (limites de Cat 5e, 6 e 6A): https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/hardware/install/b_c9300_hig.pdf
- Cisco, Token Ring: https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1906.html
- Anatel, Ato 7869/2022 (ONU e ONT): https://informacoes.anatel.gov.br/legislacao/component/content/article/155-atos-de-certificacao-de-produtos/2022/1668-ato-7869
- IEEE 802.3 Ethernet Working Group: https://www.ieee802.org/3/
- IEEE 802.3-2022: https://standards.ieee.org/ieee/802.3/10422/
- IEEE 802.3an (10GBASE-T): https://standards.ieee.org/ieee/802-3an/3560/
- IEEE 802 LMSC: https://www.ieee802.org/
- IEEE Registration Authority (OUI/MA-L): https://standards.ieee.org/products-programs/regauth/oui/
- ITU-T G.651.1 (fibra multimodo): https://www.itu.int/rec/T-REC-G.651.1-201811-I
- ITU-T G Suppl. 42 (guia das fibras, incluindo a monomodo G.652): https://www.itu.int/rec/T-REC-G.Sup42-201810-I
- Cisco, guia de cabos do switch IE3010: https://www.cisco.com/c/en/us/td/docs/switches/lan/cisco_ie3010/hardware/installation/guide/IE3010_hig/higcable.pdf
- Cisco, manual do URWB FM3500 Endo (cores T568A e T568B): https://www.cisco.com/c/dam/en/us/td/docs/wireless/ultra-reliable-wireless-backhaul/outdoor-devices/cisco-urwb-fm3500-endo-usermanual.pdf
- ABNT NBR 14565, edição de 11/2025 (ficha com escopo e histórico; o texto da norma é pago e não foi lido): https://buscanormas.com.br/norma/nbr-14565-cabeamento-estruturado-pra-edificios-comerciais
- TIA/EIA-568-B.1 (edição antiga, com texto integral): 90 m, 10 m de cordões, estrela e duas tomadas: https://www.csd.uoc.gr/~hy435/material/TIA-EIA-568-B.1.pdf
- NIST, definições de intranet e extranet (RFC 4949): https://csrc.nist.gov/glossary/term/intranet e https://csrc.nist.gov/glossary/term/extranet
- ITU-T G.114, atraso em um sentido: https://www.itu.int/rec/T-REC-G.114-200305-I
- RFC 3393, variação do atraso (jitter): https://www.rfc-editor.org/rfc/rfc3393
- Microsoft, termos de desempenho de rede (RTT, goodput): https://learn.microsoft.com/windows/win32/winsock/network-terminology-2
- Cisco, guia de cabos Catalyst: https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6000-series-switches/21268-132.html

### Módulo 5: Protocolos, IPv4 e sub-redes
- Squid, porta 3128 (conferida em 27/12/2026): https://www.squid-cache.org/Doc/config/http_port
- Suporte da Microsoft, proxy no Windows (conferida em 27/12/2026): https://support.microsoft.com/en-us/windows/03096c53-0554-4ffe-b6ab-8b1deee8dae1
Conferidas em 24/12/2026. Os textos e as questões foram escritos para o app.
- RFC 791, IPv4: https://www.rfc-editor.org/rfc/rfc791.html
- RFC 1918, endereços privados: https://www.rfc-editor.org/rfc/rfc1918.html
- RFC 950, sub-redes e máscara: https://www.rfc-editor.org/rfc/rfc950.html
- RFC 4632, CIDR: https://www.rfc-editor.org/rfc/rfc4632.html
- RFC 1122, loopback e broadcast: https://www.rfc-editor.org/rfc/rfc1122.html
- RFC 6890, blocos IPv4 de uso especial: https://www.rfc-editor.org/rfc/rfc6890.html
- RFC 1112, classes D e E: https://www.rfc-editor.org/rfc/rfc1112.html
- RFC 3927, link-local 169.254/16: https://www.rfc-editor.org/rfc/rfc3927.html
- RFC 9293, TCP: https://www.rfc-editor.org/rfc/rfc9293.html
- RFC 768, UDP: https://www.rfc-editor.org/rfc/rfc768.html
- RFC 2131, DHCP: https://www.rfc-editor.org/rfc/rfc2131.html
- RFC 9114, HTTP/3: https://www.rfc-editor.org/rfc/rfc9114.html
- RFC 6598, faixa do CGNAT: https://www.rfc-editor.org/rfc/rfc6598.txt
- Microsoft, tracert: https://learn.microsoft.com/windows-server/administration/windows-commands/tracert
- RFC 1035, DNS: https://www.rfc-editor.org/rfc/rfc1035.html
- RFC 9110, HTTP: https://www.rfc-editor.org/rfc/rfc9110.html
- MDN em português, métodos e status HTTP: https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Methods e https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Reference/Status
- RFC 5321 (SMTP), RFC 1939 (POP3) e RFC 9051 (IMAP): https://www.rfc-editor.org/rfc/rfc5321.html, https://www.rfc-editor.org/rfc/rfc1939.html, https://www.rfc-editor.org/rfc/rfc9051.html
- RFC 826, ARP: https://www.rfc-editor.org/rfc/rfc826.html
- RFC 792, ICMP: https://www.rfc-editor.org/rfc/rfc792.html
- RFC 3022, NAT e NAPT: https://www.rfc-editor.org/rfc/rfc3022.html
- Registro de portas da IANA: https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml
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
