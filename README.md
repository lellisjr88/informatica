# ELNY Informática

App gratuito para aprender informática e TI, do básico ao avançado, com explicação passo a passo.
Serve para curiosos, estudantes, profissionais e quem faz provas. Irmão do ELNY Matemática.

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

## Páginas de aula e Google
Cada aula tem uma página própria, como `/informatica/raid/`, com o texto já escrito nela, para aparecer nas buscas. Essas pastas, o `js/enderecos.js` e o `sitemap.xml` são **gerados**: não edite à mão.

Sempre que criar ou mudar uma aula, ou aumentar o `?v=`, rode na raiz do repositório e publique tudo junto:

```
node ferramentas/gerar-paginas.js
```

Um endereço publicado não muda, mesmo que o nome da aula mude. Os links antigos, com `#`, continuam funcionando.

## Regra de conteúdo
As aulas com fonte oficial mostram no rodapé o nome dela: norma, lei, órgão público, entidade que mantém o padrão ou o fabricante do produto. Os endereços ficam neste arquivo. Conhecimento básico pode ficar sem fonte. Dado que precisa de comprovação e não tem fonte sai da aula, e o que estiver errado é corrigido. No código, é o campo `fontes` do assunto (exemplo: `js/modulo3.js`). A primeira conferência das aulas já publicadas terminou em 28/12/2026.

## Fontes
Os textos e as questões foram escritos para este app. Os fatos foram conferidos nestas fontes oficiais e gratuitas:

### Módulo 1: Fundamentos da computação (conferido em 28/12/2026)
- Arm, Harvard e Von Neumann: https://support.arm.com/documentation/ka002816/latest
- Arm, caches de instruções e de dados: https://support.arm.com/documentation/den0042/0100/Caches
- Microchip, organização da memória (Harvard e Von Neumann): https://ww1.microchip.com/downloads/en/DeviceDoc/31004a.pdf
- IBM Research, gargalo de Von Neumann: https://research.ibm.com/blog/why-von-neumann-architecture-is-impeding-the-power-of-ai-computing
- NIST, firmware: https://pages.nist.gov/vulntology/specification/values/context/
- NIST, computador embarcado (NISTIR 7298): https://nvlpubs.nist.gov/nistpubs/ir/2013/nist.ir.7298r2.pdf
- Computer History Museum, linha do tempo (ENIAC): https://www.computerhistory.org/timeline/computers/
- Computer History Museum, computadores com transistores: https://www.computerhistory.org/siliconengine/transistorized-computers-emerge/
- Computer History Museum, microprocessador (1971): https://www.computerhistory.org/siliconengine/microprocessor-integrates-cpu-function-onto-a-single-chip/
- Intel, o transistor e as válvulas: https://newsroom.intel.com/tech101/the-transistor-explained
- IBM, mainframe e supercomputador: https://www.ibm.com/think/topics/mainframe
- Arm, arquitetura e microarquitetura: https://developer.arm.com/documentation/DEN0130/0100/About-the-Arm-architecture
- Projeto GNU, as quatro liberdades: https://www.gnu.org/philosophy/philosophy.en.html
- Projeto GNU, livro com a definição de software livre, copyleft e venda de cópias: https://www.gnu.org/doc/fsfs3-hardcover.pdf
- Open Source Initiative, licenças permissivas (MIT e BSD): https://opensource.org/education/releasing-open-source-software e https://opensource.org/license/mit
- SQLite, domínio público: https://www.sqlite.org/copyright.html
- WinRAR, contrato de licença (teste de até 40 dias): https://www.win-rar.com/winrarlicense.html?L=0
- Adobe, contrato de licença do Acrobat Reader: https://www.adobe.com/content/dam/cc/en/legal/licenses-terms/pdf/Reader-EULA-en_US_20220701.pdf
- Linux, licença do kernel: https://github.com/torvalds/linux/blob/master/COPYING
- LibreOffice, licenças: https://github.com/LibreOffice/core
- NIST, prefixos binários (KiB, MiB, GiB): https://physics.nist.gov/cuu/Units/binary.html
- BIPM, prefixos do SI: https://www.bipm.org/documents/20126/54630884/SI-Prefixes.pdf
- Seagate, capacidade do disco no Windows: https://www.seagate.com/support/kb/why-does-my-hard-drive-report-less-capacity-than-indicated-on-the-drives-label-172191en/
- Kingston, conta de 1 TB = 931 GB: https://www.kingston.com/unitedkingdom/en/support
- RFC 20, ASCII: https://www.rfc-editor.org/rfc/rfc20
- RFC 3629, UTF-8: https://www.rfc-editor.org/rfc/rfc3629
- WHATWG, Encoding (UTF-8 obrigatório para autores de páginas): https://encoding.spec.whatwg.org/
- Apple, chip M4 (28 bilhões de transistores): https://www.apple.com/newsroom/2024/05/apple-introduces-m4-chip/
- Oracle, especificação da máquina virtual Java: https://docs.oracle.com/javase/specs/jvms/se27/jvms27.pdf
- GCC, etapas de compilação, montagem e ligação: https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html
- GNU as, montador: https://sourceware.org/binutils/docs/as.html
- Microsoft Learn, ligador: https://learn.microsoft.com/en-us/cpp/build/reference/linking?view=msvc-170
- Python, glossário (bytecode e linguagem interpretada): https://docs.python.org/3/glossary.html

### Módulo 2: Hardware (conferido em 27 e 28/12/2026)
- Intel, Hyper-Threading: https://www.intel.com/content/www/us/en/gaming/resources/hyper-threading.html
- Arm, conjunto de instruções A64: https://support.arm.com/documentation/ddi0487/md/-Part-C-The-AArch64-Instruction-Set/-Chapter-C1-The-A64-Instruction-Set/-C1-1-About-the-A64-instruction-set
- Microsoft Learn, limites de memória do Windows: https://learn.microsoft.com/en-us/windows/win32/memory/memory-limits-for-windows-releases
- Lawrence Livermore National Laboratory, computação paralela (Flynn, Amdahl, unidade de controle e ULA): https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial
- AMD, diferenças entre CPU e GPU: https://rocm.docs.amd.com/projects/HIP/en/docs-6.4.1/understand/programming_model.html
- Kingston, DDR5 (encaixe e correção de erros no chip): https://www.kingston.com/unitedkingdom/en/blog/pc-performance/ddr5-overview
- Intel, história da EPROM: https://www.intel.com/content/www/us/en/history/virtual-vault/articles/eprom.html
- Computer History Museum, ROM, PROM, EPROM, EEPROM e flash: https://www.computerhistory.org/storageengine/reusable-semiconductor-rom-introduced/
- SATA-IO, SATA 6Gb/s (600 MB/s): https://sata-io.org/sites/default/files/documents/SATA-Revision-3.0-FAQ-FINAL.pdf
- SATA-IO, SSDs M.2: https://sata-io.org/sites/default/files/documents/M2_Webcast_Slides.pdf
- Microsoft Learn, defrag (otimização por tipo de disco): https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/defrag
- Microsoft Learn, fsutil behavior (TRIM): https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/fsutil-behavior
- Microsoft, desempenho de armazenamento (aviso sobre desfragmentar SSD): https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/troubleshoot-performance-issues-storage-spaces-direct
- SNIA, níveis de RAID: https://www.snia.org/sites/default/files/Europe/Webcasts/Everything-You-Wanted-To-Know-About-Storage-Basic-Europe-Final.pdf
- Intel, volumes RAID (mínimo de discos em 0, 1, 5 e 10): https://www.intel.com/content/www/us/en/support/articles/000005867/technologies.html
- Dell, níveis de RAID (mínimo de discos, incluindo o 6): https://www.dell.com/support/kbdoc/en-us/000128635/dell-servers-what-are-the-raid-levels-and-their-specifications
- IBM, NAS: https://www.ibm.com/think/topics/network-attached-storage
- IBM, SAN: https://www.ibm.com/think/topics/storage-area-network
- Cisco, opções de armazenamento (DAS, NAS, SAN, LUN): https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Storage-Mgmt/6-0/b_cli_ucsm_storage_management_guide_6_0/m-overview.html
- Cisco, zoneamento Fibre Channel: https://www.cisco.com/c/en/us/td/docs/hyperconverged_systems/HyperFlex_HX_DataPlatformSoftware/Network_External_Storage_Management_Guide/b-hx-systems-network-and-external-storage-mgmt-guide-hyperv/m-external-storage-mgmt-hyperv.pdf
- Microsoft Learn, E/S programada: https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/pio-techniques
- Microsoft Learn, DMA: https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/dma-programming-techniques
- USB-IF, nomes e velocidades: https://www.usb.org/sites/default/files/usb_data_performance_language_usage_guidelines_jan_2024_0.pdf
- USB-IF, Tipo C e USB 2.0 Tipo C: https://www.usb.org/sites/default/files/usb_type-c_language_product_and_packaging_guidelines_20230320.pdf
- USB-IF, USB 80Gbps: https://www.usb.org/sites/default/files/2022-10/USB-IF%20USB%2080Gbps%20Announcement_FINAL.pdf
- Microsoft Learn, transferências USB (isócrona, em massa e de interrupção): https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/transfer-data-to-isochronous-endpoints e https://learn.microsoft.com/en-us/windows-hardware/drivers/usbcon/usb-bulk-and-interrupt-transfer
- Intel, monitores (LCD e OLED): https://www.intel.com/content/www/us/en/gaming/resources/everything-you-need-to-know-about-gaming-monitors.html
- LG, resoluções: https://www.lg.com/uk/lg-experience/lg-lab/4k-ultra-hd-tv-buying-guide/
- Microsoft Learn, partições em UEFI e GPT: https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions
- Microsoft Learn, MBR e GPT: https://learn.microsoft.com/en-us/windows-server/storage/disk-management/change-disk-partition-scheme
- Microsoft, requisitos do Windows 11: https://www.microsoft.com/en-us/windows/windows-11-specifications
- Dell, bateria da CMOS: https://www.dell.com/support/kbdoc/en-us/000135183/how-to-replace-a-cmos-coin-cell-battery-on-your-dell-desktop-computer
- CompTIA, método de diagnóstico: https://www.comptia.org/en/blog/use-a-troubleshooting-methodology-for-more-efficient-it-support/
- Suporte da Microsoft, códigos de parada: https://support.microsoft.com/help/14238
- Microsoft Learn, chkdsk e sfc: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk e https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc
- Dell, proteção contra eletricidade estática: https://www.dell.com/support/kbdoc/en-us/000137973/safety-precautions-when-working-with-electrical-equipment
- Intel, como escolher a placa-mãe (soquete, chipset, slots PCI Express, PCI e AGP): https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-a-motherboard.html
- Intel, LGA1851 e LGA1700 não são compatíveis: https://www.intel.com/content/www/us/en/support/articles/000099723/processors.html
- Intel, soquete, chipset e atualização da BIOS: https://www.intel.com/content/www/us/en/support/articles/000096847/processors.html
- AMD, soquete AM5 (LGA): https://www.amd.com/en/products/processors/chipsets/am5/epyc.html
- Intel, vídeo integrado e dedicado: https://www.intel.com/content/www/us/en/support/articles/000057824/graphics.html
- Intel, processadores com e sem vídeo integrado (manuais): https://www.intel.com/content/www/us/en/support/articles/000006842/processors.html
- Microsoft Learn, PCI Express, PCI e AGP: https://learn.microsoft.com/en-us/windows-hardware/drivers/pci/pci-express-faq-for-graphics
- SATA-IO, SATA no lugar do ATA paralelo (IDE): https://sata-io.org/sites/default/files/documents/External_SATA_WP_11-09.pdf
- NPTEL (institutos de tecnologia da Índia), barramentos: https://archive.nptel.ac.in/content/storage2/courses/108107029/module1/lecture3.pdf
- SNIA, dicionário (disco de paridade no RAID 3 e 4): https://snia.org/education/online-dictionary/term/parity-drive
- Seagate, S.M.A.R.T.: https://www.seagate.com/support/kb/my-system-reported-a-smart-error-on-the-drive-184619en/ e https://www.seagate.com/www-content/product-content/desktop-hdd-fam/en-us/docs/100743772a.pdf
- USB-IF, cor azul do USB 3.0 (recomendada): https://compliance.usb.org/index.asp?Format=Standard&UpdateFile=USB3
- Dell, cabos de vídeo (VGA, HDMI, DisplayPort): https://www.dell.com/support/kbdoc/en-us/000143545/video-cables-and-their-capabilities
- Dell, conector VGA de 15 pinos: https://www.dell.com/support/contents/en-us/videos/videoplayer/tutorial-on-flat-panel-display-video-cable-types/6079796013001
- Microsoft Learn, Secure Boot: https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/oem-secure-boot
- Suporte da Microsoft, TPM: https://support.microsoft.com/en-us/windows/security/device-security/what-s-a-trusted-platform-module-tpm e https://support.microsoft.com/en-us/windows/security/devicesecurity/enable-tpm-2-0-on-your-pc
- HP, DPI e qualidade de impressão: https://www.hp.com/us-en/tech-takes/printers/glossary/print-quality.html
- Epson, DPI e CMYK (glossário): https://files.support.epson.com/pdf/cx65__/cx65__rf.pdf
- Xerox, páginas por minuto: http://www.office.xerox.com/userdoc/P560/04chapt5.htm
- Adobe, OCR: https://www.adobe.com/acrobat/guides/what-is-ocr.html
- Zebra, impressão térmica: https://www.zebra.com/us/en/resource-library/faq/what-is-a-thermal-printer.html
- Lenovo, não abrir a fonte: https://download.lenovo.com/pccbbs/pubs/t490/html_en/en/Power_supply_statement.html
- Corsair, perigo de abrir a fonte: https://www.corsair.com/br/en/explorer/diy-builder/power-supply-units/can-i-open-up-my-power-supply/

### Módulo 3: Energia e Windows (conferido em 27 e 28/12/2026)
- Inmetro, cartilha de plugues, tomadas e adaptadores: https://www.gov.br/inmetro/pt-br/assuntos/uninmetro/capacitacao-e-desenvolvimento/supermercados-na-medida-certa/cartilhas/pugues-tomadas-e-adaptadores
- Siemens, catálogo de dispositivos DR: https://assets.new.siemens.com/siemens/assets/api/uuid:48701b57-34c5-4389-96f4-f86ba6a95dec/catalogo-dr.pdf
- Schneider Electric Brasil, DR e DPS: https://blog.se.com/br/eletrica/2022/06/03/5-dispositivos-essenciais-para-seguranca-eletrica/
- Schneider Electric, White Paper 18 (problemas de energia, com termos do IEEE 1159): https://download.se.com/doc/SPD_VAVR-5WKLPK_EN/VAVR-5WKLPK_R1_EN.pdf
- Schneider Electric, White Paper 1 (tipos de nobreak e IEC 62040-3): https://download.se.com/doc/SPD_SADE-5TNM3Y_EN/WP1_V10_EN.pdf
- Intel, guia de projeto de fontes ATX 3 (documento 336521): https://cdrdv2-public.intel.com/336521/336521_Rev2p1a.pdf
- CLEAResult, selo 80 PLUS: https://clearesult.com/80plus/program-details
- Microsoft, requisitos do Windows 11: https://www.microsoft.com/en-us/windows/windows-11-specifications
- Microsoft, atualizações estendidas do Windows 10 (até 12/10/2027), conferida em 26/12/2026: https://www.microsoft.com/en-us/windows/extended-security-updates
- Suporte da Microsoft, atalhos de teclado: https://support.microsoft.com/en-us/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec
- Suporte da Microsoft, opções de recuperação: https://support.microsoft.com/en-us/help/17101
- Microsoft Learn, estados de energia (suspender e hibernar): https://learn.microsoft.com/en-us/windows/win32/power/system-power-states
- Microsoft Learn, nomes de arquivos e caminhos: https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file
- Microsoft Learn, comparação de sistemas de arquivos: https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison
- Microsoft Learn, NTFS e ReFS: https://learn.microsoft.com/en-us/windows-server/storage/file-server/ntfs-overview e https://learn.microsoft.com/en-us/windows-server/storage/refs/refs-overview
- Microsoft Learn, EFS: https://learn.microsoft.com/en-us/windows/win32/fileio/file-encryption
- Microsoft Learn, ordem das permissões (ACE): https://learn.microsoft.com/en-us/windows/win32/secauthz/order-of-aces-in-a-dacl
- Microsoft, permissões ao copiar e mover: https://learn.microsoft.com/en-us/troubleshoot/windows-client/windows-security/permissions-on-copying-moving-files
- Microsoft Learn, UAC: https://learn.microsoft.com/en-us/windows-server/security/user-account-control/how-user-account-control-works
- Microsoft Learn, contas e grupos padrão: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-default-user-accounts e https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups
- Microsoft Learn, BitLocker: https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/
- Microsoft, Registro do Windows: https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/windows-registry-advanced-users
- Microsoft Learn, drivers de impressora: https://learn.microsoft.com/en-us/windows-hardware/drivers/print/end-of-servicing-plan-for-third-party-printer-drivers-on-windows
- Microsoft, spooler: https://learn.microsoft.com/en-us/troubleshoot/windows-server/printing/print-spooler-service-not-running
- Microsoft, DISM e SFC: https://learn.microsoft.com/en-us/troubleshoot/windows-server/installing-updates-features-roles/fix-windows-update-errors
- Microsoft Learn, comandos do Windows (dir, cd, copy, xcopy, robocopy, rd, del, taskkill, shutdown, chkdsk, format, icacls, net user e outros): https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/windows-commands
- Microsoft Learn, PowerShell 5.1 (políticas de execução, operadores, apelidos): https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies?view=powershell-5.1
- Inmetro, Quadro Geral de Unidades de Medida: https://www.gov.br/inmetro/pt-br/centrais-de-conteudo/publicacoes/documentos-tecnicos-em-metrologia/quadro-geral-de-unidades-de-medida-no-brasil.pdf
- ANEEL, tensões nominais por município: https://aneel.gov.br/tensoes-nominais
- ANEEL, PRODIST Módulo 8, revisão de 2020 (qualidade da energia): https://www2.aneel.gov.br/cedoc/aren2020888_prodist_modulo_8_v11.pdf
- CPFL, cartilha com as faixas de tensão da ANEEL: https://www.cpfl.com.br/sites/cpfl/files/2022-05/Cartilha%20-%20Processo%20Medi%C3%A7%C3%A3o%20Amostral%20Permanente%20ANEEL_2%C2%AA%20Edi%C3%A7%C3%A3o.pdf
- CPFL, norma GED-13 (60 Hz, 220/127 V): https://sites.cpfl.com.br/documentos-tecnicos/GED-13.pdf
- ABB, fusível e disjuntor: https://loja.br.abb.com/blog/post/fusivel-o-que-e-para-que-serve e https://loja.br.abb.com/blog/post/disjuntores-principais-tipos-usos
- Seagate, conector SATA de energia (15 pinos) e de dados (7): https://www.seagate.com/content/dam/seagate/migrated-assets/www-content/support-content/samsung/internal-products/spinpoint-m-series/en-us/100736114a.pdf
- Lenovo, não abrir a fonte: https://download.lenovo.com/pccbbs/pubs/p520/html_en/en/Power_supply_assembly.html
- Corsair, capacitores da fonte carregados: https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/how-to-power-cycle-a-pc/
- Schneider Electric, impressora a laser no nobreak: https://www.se.com/uk/en/faqs/FA158812/
- Microsoft Learn, entrar em domínio (edições): https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/join-computer-to-domain
- Microsoft Learn, Área de Trabalho Remota (edições): https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access
- Microsoft, Política de Grupo e edição Home: https://learn.microsoft.com/en-us/troubleshoot/windows-server/group-policy/removable-devices-group-policy-troubleshooting-guidance
- Microsoft Learn, partições em UEFI e GPT: https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/configure-uefigpt-based-hard-drive-partitions
- Microsoft Learn, Sysprep: https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation
- Suporte da Microsoft, acessibilidade: https://support.microsoft.com/en-us/windows/discover-windows-accessibility-features-8b1068e6-d3b8-4ba8-b027-133dd8911df9
- Microsoft Learn, versão do Windows (winver): https://learn.microsoft.com/en-us/windows/client-management/client-tools/windows-version-search
- Microsoft, The Old New Thing, mover ou copiar ao arrastar: https://devblogs.microsoft.com/oldnewthing/20041112-00/?p=37323
- Microsoft Learn, Bibliotecas: https://learn.microsoft.com/en-us/windows/win32/shell/library-ovw
- Microsoft Learn, convert: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-R2-and-2012/cc730863(v=ws.11)
- Microsoft, voltar de NTFS para FAT32: https://support.microsoft.com/en-us/onedrive/install-onedrive-on-an-external-drive
- Microsoft, zeros na formatação completa: https://learn.microsoft.com/en-us/troubleshoot/windows-server/backup-and-storage/format-command-not-write-zeros-to-disk
- Suporte da Microsoft, formatação rápida e completa: https://support.microsoft.com/en-us/windows/experience/storage-filemanagement/disk-management-in-windows
- Microsoft Learn, contas locais: https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/local-accounts
- Microsoft Learn, Windows Hello (PIN): https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq
- Microsoft Learn, net localgroup: https://learn.microsoft.com/en-us/windows-server/administration/server-core/server-core-administer
- Microsoft Learn, permissões de compartilhamento e NTFS: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754178(v=ws.11)
- Microsoft Learn, compartilhamento oculto com $: https://learn.microsoft.com/en-us/windows-server/storage/folder-redirection/deploy-folder-redirection
- Microsoft Learn, SmartScreen: https://learn.microsoft.com/en-us/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/
- Microsoft Learn, Defender com outro antivírus: https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-compatibility
- Suporte da Microsoft, EFS não existe na edição Home: https://support.microsoft.com/en-us/windows/how-to-encrypt-a-file-or-folder-in-windows-10-1131805c-47b8-2e3e-a705-807e13c10da7
- Microsoft Learn, calendário de atualizações e horário ativo: https://learn.microsoft.com/en-us/windows/deployment/update/release-cycle e https://learn.microsoft.com/en-us/windows/deployment/update/waas-restart
- Suporte da Microsoft, compartilhar impressora: https://support.microsoft.com/en-us/windows/hardware/printer/share-a-printer-as-a-network-printer
- Suporte da Microsoft, perfis de rede: https://support.microsoft.com/en-us/windows/experience/connectivity-networking/essential-network-settings-and-tasks-in-windows
- Microsoft Learn, tipos de início dos serviços: https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sc-config
- Microsoft Learn, ferramentas .msc: https://learn.microsoft.com/en-us/windows-server/administration/server-core/what-is-server-core e https://learn.microsoft.com/en-us/windows-server/get-started/server-core-app-compatibility-feature-on-demand
- Microsoft Learn, ambiente de recuperação (WinRE): https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-recovery-environment--windows-re--technical-reference
- Suporte da Microsoft, Histórico de Arquivos: https://support.microsoft.com/en-us/windows/backup-and-restore-with-file-history-7bf065bf-f1ea-0a78-c1cf-7dcf51cc8bfc
- Microsoft Learn, recuperação do BitLocker: https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/recovery-overview

### Módulo 4: Redes: fundamentos (fontes ligadas às aulas em 28/12/2026)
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
- Nexans, guia de projeto LANmark-7A (07/2022), com os limites da ISO/IEC 11801-2:2017: 90 m, 10 m de cordões, 5 m por cordão e canal de 100 m: https://telecom-data.nexans.com/dam/jcr:b1b59a23-72b0-48b9-b677-bf1096842616/Design%20Guidelines%20LM7A%20GG45%20V1_2%20En.pdf
- ISO/IEC 11801-2:2017, prévia pública (distribuidores, cabo horizontal contínuo e, no item 5.6.5, no mínimo duas tomadas por área de trabalho): https://standards.iteh.ai/catalog/standards/iso/f19672f3-863a-4153-b167-f4a0bbc7a584/iso-iec-11801-2-2017
- Belden, guia de projeto de cabeamento de cobre (2014): estrela hierárquica, canal e enlace permanente, 250 MHz na Cat 6: https://catalog.belden.com/prodimgs/AllAssets-approved/std.lang.all/46/62/174662.pdf
- The Fiber Optic Association (FOA), projeto de cabeamento predial: entrada, salas, backbone, horizontal e área de trabalho: https://www.foa.org/tech/ref/premises/design.html
- CAIXA, caderno técnico do SINAPI (o que tratam as NBR 14565 e 16264): https://www.caixa.gov.br/Downloads/sinapi-cadernos-tecnicos/SINAPI-CT-REDES-DE-LOGICA-TELEFONIA-E-IMAGEM.pdf
- Cisco, Ethernet (CSMA/CD, domínio de colisão, half e full-duplex, limites de 10BASE5, 10BASE2 e 10BASE-T): https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1904.html
- Cisco, FDDI (anel duplo, fibra multimodo e monomodo, imunidade a interferência): https://www.cisco.com/en/US/docs/internetworking/troubleshooting/guide/tr1905.html
- Cisco, comutação em LAN (hub, switch, tabela de MACs, inundação, VLAN e 100 m no cobre): https://www.cisco.com/c/en/us/support/docs/lan-switching/ethernet/12006-chapter22.html
- NIST, definições de intranet e extranet (RFC 4949): https://csrc.nist.gov/glossary/term/intranet e https://csrc.nist.gov/glossary/term/extranet
- ITU-T G.114, atraso em um sentido: https://www.itu.int/rec/T-REC-G.114-200305-I
- RFC 3393, variação do atraso (jitter): https://www.rfc-editor.org/rfc/rfc3393
- Microsoft, termos de desempenho de rede (RTT, goodput): https://learn.microsoft.com/windows/win32/winsock/network-terminology-2
- Cisco, guia de cabos Catalyst: https://www.cisco.com/c/en/us/support/docs/switches/catalyst-6000-series-switches/21268-132.html
- IANA, códigos do campo Tipo (0800 IPv4, 0806 ARP, 86DD IPv6): https://www.iana.org/assignments/ieee-802-numbers
- RFC 4291, unicast, anycast e multicast no IPv6, que não tem broadcast: https://www.rfc-editor.org/rfc/rfc4291
- RFC 7094 e RFC 4786, anycast no IPv4 e no IPv6 e uso no DNS: https://www.rfc-editor.org/rfc/rfc7094.txt e https://www.rfc-editor.org/info/rfc4786/
- RFC 8386, o broadcast limitado não atravessa o roteador e o dirigido, por padrão, também não: https://www.rfc-editor.org/rfc/rfc8386.txt
- The Fiber Optic Association (FOA), conectores LC, SC e ST: https://www.thefoa.org/tech/connID.htm e https://www.thefoa.org/tech/ref/termination/names.html
- Cisco, módulos SFP (conector LC; 1000BASE-SX até 275 m em 62,5 µm e 550 m em 50 µm; monomodo 9/10 µm): https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst3560/hardware/installation/guide/3560hig/higcables.pdf
- Panduit, T568A e T568B definidos na ANSI/TIA-568-C.2, sem diferença de funcionamento: https://www.panduit.com/content/dam/panduit/en/products/media/2/32/732/5732/55275732.pdf

### Módulo 5: Protocolos, IPv4 e sub-redes (conferido em 28/12/2026)
- Squid, porta 3128 (conferida em 27/12/2026): https://www.squid-cache.org/Doc/config/http_port
- Suporte da Microsoft, proxy no Windows (conferida em 27/12/2026): https://support.microsoft.com/en-us/windows/03096c53-0554-4ffe-b6ab-8b1deee8dae1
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
- Microsoft, ping: https://learn.microsoft.com/windows-server/administration/windows-commands/ping
- Cisco, traceroute: https://www.cisco.com/c/en/us/support/docs/ip/ip-routed-protocols/22826-traceroute.html
- CISA, proteção do SNMP (SNMPv3 e comunidades de fábrica): https://us-cert.cisa.gov/ncas/alerts/TA17-156A e https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-239a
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
