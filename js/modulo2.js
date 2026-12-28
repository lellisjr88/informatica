/* Módulo 2 — Hardware
   Cada questão do banco: [nível 1-3, pergunta, resposta certa, [[errada, por que está errada]...], [passos], para memorizar]
   Acrescente questões novas sempre NO FIM do banco: a posição é o código usado para guardar os erros.

   Fontes conferidas em 27 e 28/12/2026. Os nomes estão em FONTES, no fim deste arquivo; os endereços, no README.
   Pontos soltos (placa, cor do USB, vídeo, S.M.A.R.T., Secure Boot, TPM, RAID 3 e 4, impressão e aviso da fonte) conferidos em 28/12/2026. */
'use strict';
{
const { rnd, pick, fmt, ce, tab } = TI;

// ================= PROCESSADOR =================
const cpu = {
  id: 'cpu', nome: 'Processador',
  texto: `<p>O processador (CPU) busca instruções na memória, entende o que pedem e executa. Dentro dele há três partes principais:</p>
    <ul><li><b>Unidade de controle (UC):</b> busca, decodifica e coordena. Ela manda fazer.</li><li><b>Unidade lógica e aritmética (ULA):</b> faz contas e comparações.</li><li><b>Registradores:</b> as menores e mais rápidas memórias do computador. O <b>PC</b> guarda o endereço da próxima instrução; o <b>IR</b> guarda a instrução atual.</li></ul>
    <h3>O que define o desempenho</h3>
    <ul><li><b>Clock:</b> ciclos por segundo. 3 GHz são 3 bilhões de ciclos por segundo.</li><li><b>Núcleos:</b> cada um executa instruções por conta própria.</li><li><b>Threads:</b> com Hyper-Threading (Intel) ou SMT (AMD), um núcleo aparece como dois processadores lógicos. Não dobra o desempenho.</li><li><b>Cache:</b> memória rápida que evita ir à RAM. A L1 é a menor e mais rápida; a L3 é a maior e mais lenta das três.</li></ul>
    <p class="regra">Clock maior não garante processador melhor. Contam também a arquitetura, os núcleos e a cache.</p>
    <h3>Arquiteturas</h3>
    ${tab(['', 'CISC', 'RISC'], [['Instruções', 'Muitas e complexas', 'Poucas e simples'], ['Tamanho', 'Variável', 'Em geral, fixo (no ARM de 64 bits, sempre 32 bits)'], ['Exemplo', 'x86 e x64 (Intel e AMD)', 'ARM (celulares, Macs atuais)']])}
    <p><b>32 e 64 bits:</b> com 32 bits de endereço se alcançam 4 GB (2<sup>32</sup>), e esse é o limite de RAM do Windows 10 de 32 bits. O processador x64 roda sistemas de 32 e de 64 bits; o contrário não vale. O Windows 11 só existe em 64 bits.</p>`,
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

// ================= MEMÓRIAS =================
const memoria = {
  id: 'memoria', nome: 'Memórias',
  texto: `<p>Primeira pergunta sobre qualquer memória: <b>ela perde os dados sem energia?</b></p>
    <ul><li><b>Volátil</b> (perde): registradores, cache e RAM.</li><li><b>Não volátil</b> (mantém): ROM, flash, SSD e HD.</li></ul>
    <h3>RAM: a mesa de trabalho</h3>
    <p>Guarda os programas e arquivos em uso. Quando falta RAM, o sistema usa um pedaço do disco como <b>memória virtual</b>, bem mais lento.</p>
    ${tab(['', 'DRAM', 'SRAM'], [['Onde está', 'Módulos de RAM', 'Cache do processador'], ['Refresh (recarga)', 'Precisa', 'Não precisa'], ['Velocidade', 'Menor', 'Maior'], ['Custo', 'Mais barata', 'Mais cara']])}
    <h3>Módulos</h3>
    <ul><li><b>DIMM</b> para desktop e <b>SO-DIMM</b> (menor) para notebook.</li><li>DDR3, DDR4 e DDR5 <b>não são compatíveis entre si</b>: o corte do encaixe fica em posição diferente.</li><li><b>Dual channel:</b> dois módulos trabalham em paralelo e aumentam a largura de banda.</li><li><b>ECC:</b> detecta e corrige erros. Comum em servidores. O DDR5 comum já corrige erros <i>dentro do chip</i>, mas isso não cobre o caminho até o processador e não substitui um módulo ECC.</li></ul>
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

// ================= ARMAZENAMENTO =================
const armazenamento = {
  id: 'armazenamento', nome: 'HD, SSD e NVMe',
  texto: `${tab(['', 'HD', 'SSD'], [['Como grava', 'Magnetismo, em pratos que giram', 'Eletricidade, em memória flash'], ['Partes móveis', 'Sim (pratos e cabeça de leitura)', 'Não'], ['Velocidade', 'Menor', 'Muito maior'], ['Queda ou impacto', 'Sensível', 'Resiste melhor'], ['Custo por GB', 'Menor', 'Maior']])}
    <p>O HD é dividido em <b>trilhas</b> (círculos), <b>setores</b> (pedaços da trilha) e <b>cilindros</b> (a mesma trilha em todos os pratos). A rotação é medida em <b>RPM</b>, medida que não existe em SSD.</p>
    <h3>Três nomes que confundem</h3>
    <ul><li><b>M.2</b> é o <b>formato</b> da plaquinha. Um SSD M.2 pode ser SATA ou NVMe.</li><li><b>PCIe</b> é o <b>caminho</b> por onde os dados passam.</li><li><b>NVMe</b> é o <b>protocolo</b>, a língua criada para SSDs em PCIe.</li></ul>
    <p class="regra">Pela interface <b>SATA III</b> passam até 6 Gb/s, no máximo 600 MB/s (na prática, um pouco menos). Um SSD <b>NVMe</b> chega a milhares de MB/s.</p>
    <h3>Manutenção</h3>
    <ul><li><b>Desfragmentar</b> ajuda o HD, porque junta os pedaços dos arquivos. No SSD, não desfragmente por conta própria: a Microsoft avisa que isso pode reduzir a vida útil e o desempenho.</li><li><b>Otimizar Unidades</b>, do Windows, já cuida disso sozinho e escolhe o tratamento de cada tipo de disco. No SSD, o principal é reenviar o TRIM. Deixe ligado.</li><li><b>TRIM</b> avisa o SSD quais blocos estão livres e mantém o desempenho.</li><li><b>S.M.A.R.T.</b> é o disco vigiando a si mesmo para prever uma falha. Apareceu o aviso? Copie os dados na hora. Mas nem toda falha dá aviso: o backup continua necessário.</li></ul>`,
  banco: [
    [1, 'Qual característica pertence ao HD, e não ao SSD?', 'Pratos que giram', [['Memória flash', 'É a tecnologia do SSD.'], ['Funcionamento silencioso', 'O SSD é silencioso; o HD tem partes que se movem.'], ['Maior resistência a quedas', 'O SSD resiste melhor, por não ter partes móveis.']], ['O HD é eletromecânico: tem pratos magnéticos e uma cabeça de leitura.', 'O SSD é só circuito eletrônico.']],
    ce(1, 'RPM é uma medida que se aplica a SSDs.', false, ['RPM são rotações por minuto dos pratos do HD.', 'SSD não tem nada girando, então não tem RPM.'], 'Viu RPM? É HD.'),
    [2, 'O que significa M.2 em um SSD?', 'O formato físico e o encaixe', [['O protocolo de comunicação', 'O protocolo é NVMe ou AHCI.'], ['A velocidade máxima', 'M.2 pode ser SATA ou NVMe, com velocidades bem diferentes.'], ['A capacidade em gigabytes', 'O formato não define a capacidade.']], ['M.2 descreve o tamanho da placa e o conector.', 'O mesmo formato aceita SSDs SATA e SSDs NVMe. Confira o que a placa-mãe suporta antes de comprar.'], 'M.2 é forma, PCIe é caminho, NVMe é língua.'],
    [2, 'Qual destes costuma ser o mais rápido?', 'SSD NVMe', [['SSD SATA', 'Fica limitado a cerca de 600 MB/s pela interface.'], ['HD de 7.200 RPM', 'É mecânico e o mais lento dos três tipos.'], ['HD de 5.400 RPM', 'É ainda mais lento que o de 7.200.']], ['O HD depende de movimento mecânico: é o mais lento.', 'O SSD SATA é limitado pela interface.', 'O NVMe usa o barramento PCIe, com muito mais largura.']],
    ce(2, 'Desfragmentar o SSD com frequência melhora o desempenho e aumenta a vida útil dele.', false, ['A desfragmentação junta pedaços de arquivos para a cabeça do HD se mover menos.', 'O SSD não tem cabeça: acessa qualquer ponto com a mesma rapidez.', 'As gravações extras gastam as células: a Microsoft avisa que isso pode reduzir a vida útil e o desempenho.', 'Deixe a manutenção com o Otimizar Unidades, do Windows.']),
    [2, 'Qual recurso avisa ao SSD quais blocos não estão mais em uso?', 'TRIM', [['S.M.A.R.T.', 'Monitora a saúde do disco.'], ['RAID', 'Combina vários discos.'], ['Desfragmentação', 'Reorganiza arquivos em HDs.']], ['Quando você apaga um arquivo, o SSD não sabe que aquele espaço ficou livre.', 'O comando TRIM informa isso, e o SSD limpa os blocos com antecedência.']],
    [3, 'No HD, como se chama o conjunto das trilhas de mesma posição em todos os pratos?', 'Cilindro', [['Setor', 'É um pedaço de uma trilha.'], ['Cluster', 'É a unidade de alocação do sistema de arquivos.'], ['Partição', 'É uma divisão lógica do disco.']], ['Trilha é um círculo em um prato.', 'Empilhando a mesma trilha de todos os pratos, forma-se um cilindro.']],
    [3, 'Um arquivo de 1 KB está em um disco com clusters de 4 KB. Quanto espaço ele ocupa no disco?', '4 KB', [['1 KB', 'É o tamanho do arquivo, não o espaço reservado para ele.'], ['3 KB', 'É a parte que sobra dentro do cluster.'], ['5 KB', 'Não se soma o arquivo ao cluster.']], ['Cluster é a menor porção que o sistema de arquivos reserva.', 'Mesmo pequeno, o arquivo ocupa um cluster inteiro: 4 KB. Sobram 3 KB sem uso.']],
    ce(2, 'Se o S.M.A.R.T. não mostra nenhum aviso, o disco com certeza não vai falhar.', false, ['O S.M.A.R.T. acompanha sinais de desgaste, como setores defeituosos e temperatura.', 'Ele prevê parte das falhas, mas não todas. Um disco pode parar sem aviso.', 'Por isso o backup é sempre necessário.'])
  ]
};

// ================= RAID =================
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

// ================= PLACA-MÃE =================
const placa = {
  id: 'placa', nome: 'Placa-mãe e barramentos',
  texto: `<p>A placa-mãe liga tudo: processador, memória, discos e periféricos.</p>
    <ul><li><b>Soquete:</b> encaixe do processador. Precisa ser do modelo que o processador usa. Nos PCs comuns, a Intel usa nomes como LGA1700 e LGA1851, e a AMD, AM4 e AM5. LGA quer dizer que os pinos ficam no soquete, e não no processador; o AM5 também é assim.</li><li><b>Slots:</b> encaixes da RAM e das placas de expansão.</li><li><b>Chipset:</b> circuito que liga o processador a USB, discos e outros aparelhos. Ele também define quais processadores e recursos a placa aceita. Nos PCs atuais, a RAM e parte das pistas PCI Express vão direto ao processador.</li></ul>
    <h3>Onboard e offboard</h3>
    <p><b>Onboard</b> já vem integrado, custa menos e, no caso do vídeo, usa parte da RAM. <b>Offboard</b> é uma placa separada, encaixada em um slot. A placa de vídeo dedicada tem GPU e memória próprias.</p>
    <p>Nos PCs atuais, o vídeo integrado costuma ficar <b>dentro do processador</b>, e a placa-mãe só traz as saídas. Há processadores sem vídeo: com eles, é preciso uma placa de vídeo.</p>
    <h3>Barramentos: as estradas</h3>
    <ul class="fluxo"><li>Dados<small>o conteúdo</small></li><li>Endereços<small>de onde ou para onde</small></li><li>Controle<small>ler ou gravar</small></li></ul>
    <p>O barramento de <b>dados</b> tem mão dupla. O de <b>endereços</b> vai da CPU para a memória, e a largura dele define quanta memória dá para alcançar.</p>
    ${tab(['Barramento', 'Uso', 'Situação'], [['PCI Express', 'Placa de vídeo, SSD NVMe, rede', 'Atual. Serial, em pistas: x1, x4, x8, x16'], ['SATA', 'HD e SSD', 'Atual. Serial'], ['PCI', 'Placas de expansão', 'Antigo. Paralelo'], ['AGP', 'Só placa de vídeo', 'Antigo'], ['IDE (PATA)', 'HD e CD', 'Antigo. Paralelo']])}
    <p class="regra">Placa PCI Express menor funciona em slot maior: uma x4 trabalha em um slot x16, na velocidade de x4.</p>`,
  banco: [
    [1, 'Onde o processador é encaixado na placa-mãe?', 'No soquete', [['No slot PCI Express', 'Recebe placas de expansão, como a de vídeo.'], ['No slot de memória', 'Recebe os módulos de RAM.'], ['Na porta SATA', 'Recebe o cabo de HDs e SSDs.']], ['Soquete é o encaixe do processador.', 'Slot é o encaixe de memórias e placas.'], 'Soquete: processador. Slot: placa e memória.'],
    [1, 'O vídeo onboard costuma usar qual memória?', 'Parte da memória RAM', [['Memória própria e exclusiva', 'Isso é da placa de vídeo dedicada (offboard).'], ['A memória ROM da placa-mãe', 'Ela guarda o firmware.'], ['A cache L1', 'É pequena e exclusiva dos núcleos da CPU.']], ['Onboard quer dizer integrado, sem memória própria.', 'Ele pega emprestada uma parte da RAM. Por isso sobra menos RAM para os programas.']],
    [2, 'Qual barramento é usado hoje pelas placas de vídeo dedicadas?', 'PCI Express x16', [['AGP', 'Era exclusivo de vídeo, mas foi substituído pelo PCI Express.'], ['SATA', 'Liga unidades de armazenamento.'], ['PCI', 'É antigo e lento para vídeo.']], ['O PCI Express usa pistas (lanes). Quanto mais pistas, mais dados por segundo.', 'A placa de vídeo é a que mais precisa, então usa 16 pistas: x16.']],
    [2, 'Qual barramento informa a posição de memória que será lida ou gravada?', 'Barramento de endereços', [['Barramento de dados', 'Leva o conteúdo, não a posição.'], ['Barramento de controle', 'Leva as ordens, como ler ou gravar.'], ['Barramento de energia', 'Não é um dos três barramentos do sistema.']], ['Pense em uma entrega: endereço é para onde vai.', 'Dados são o pacote, e controle é a ordem de entregar ou buscar.']],
    ce(2, 'Qualquer processador atual funciona em qualquer placa-mãe atual.', false, ['O soquete da placa precisa ser o mesmo do processador.', 'O chipset e a versão do firmware também precisam dar suporte ao modelo.']),
    ce(2, 'PCI Express e SATA são barramentos seriais.', true, ['O S de SATA vem de Serial.', 'O PCI Express envia os bits em série por cada pista, e pode usar várias pistas ao mesmo tempo.', 'Os antigos PCI e IDE eram paralelos.']),
    [3, 'O vídeo onboard de um desktop queimou, mas o resto funciona. Qual é a solução mais simples?', 'Instalar uma placa de vídeo no slot PCI Express', [['Trocar o processador por um de clock maior', 'O clock não tem relação com o defeito.'], ['Aumentar a memória RAM para compensar', 'Mais RAM não conserta o circuito de vídeo.'], ['Reinstalar o sistema operacional', 'O defeito é físico, não de software.']], ['O defeito está no vídeo integrado.', 'Uma placa offboard traz GPU e memória próprias e assume o vídeo.', 'Basta ligar o monitor na nova placa.']],
    [3, 'Com um barramento de endereços de 32 bits, quanta memória pode ser endereçada?', '4 GB', [['32 GB', '32 é a quantidade de bits, não de gigabytes.'], ['2 GB', 'Seria com 31 bits.'], ['64 GB', 'Seria com 36 bits.']], ['Cada bit a mais dobra a quantidade de endereços: 2<sup>32</sup>.', '2<sup>32</sup> = 2<sup>2</sup> × 2<sup>30</sup> = 4 × 1 GB = 4 GB, com 1 byte em cada endereço.']],
    [2, 'Uma placa PCI Express x4 foi encaixada em um slot x16. O que acontece?', 'Funciona, com a velocidade de x4', [['Não encaixa, porque os tamanhos são diferentes', 'A placa menor cabe no slot maior. O contrário é que não cabe.'], ['Funciona, com a velocidade de x16', 'A placa só tem 4 pistas; as outras ficam sem uso.'], ['Queima, porque recebe pistas demais', 'As pistas que sobram apenas não são usadas.']], ['O número depois do x é a quantidade de pistas.', 'A placa usa as 4 que tem, e as outras 12 ficam paradas.'], 'Placa menor em slot maior: pode.'],
    ce(3, 'Se dois soquetes têm o mesmo tamanho, o processador de um funciona no outro.', false, ['O que vale é o modelo do soquete, não o tamanho.', 'O LGA1700 e o LGA1851, da Intel, têm as mesmas dimensões e não são compatíveis.', 'Antes de comprar, veja na página do fabricante da placa a lista de processadores aceitos.'])
  ]
};

// ================= PORTAS E PERIFÉRICOS =================
const cx = (n, d, svg) => `<figure><svg viewBox="0 0 120 58" role="img" aria-label="Formato do conector ${n}" fill="none" stroke="currentColor" stroke-width="3">${svg}</svg><b>${n}</b><br>${d}</figure>`;
const portas = {
  id: 'portas', nome: 'USB, portas e periféricos',
  texto: `<p><b>Entrada</b> leva dados para o computador: teclado, mouse, scanner, microfone, webcam. <b>Saída</b> traz resultados: monitor, impressora, projetor, caixa de som. <b>Entrada e saída</b> faz os dois: multifuncional, monitor touchscreen, pendrive, placa de rede.</p>
    <h3>USB</h3>
    <p>USB significa <i>Universal Serial Bus</i>: a transmissão é <b>serial</b>, um bit depois do outro. Também é <b>plug and play</b> (o sistema reconhece sozinho) e <b>hot plug</b> (conecta com o PC ligado).</p>
    <div class="conx">${cx('Tipo A', 'Achatado. Vai no computador.', '<rect x="22" y="16" width="76" height="28"/><path d="M30 24h60v7H30z" fill="currentColor"/>')}${cx('Tipo B', 'Quase quadrado. Vai na impressora.', '<path d="M38 54V16l9-10h26l9 10v38z"/><rect x="51" y="24" width="18" height="16" fill="currentColor"/>')}${cx('Tipo C', 'Oval e reversível. Serve dos dois lados.', '<rect x="26" y="17" width="68" height="25" rx="12.5"/><path d="M40 29.5h40" stroke-width="5"/>')}</div>
    ${tab(['Versão', 'Velocidade máxima'], [['USB 1.1', '12 Mbps'], ['USB 2.0', '480 Mbps'], ['USB 3.0 (hoje "USB 5Gbps")', '5 Gbps'], ['USB 3.2 (até)', '20 Gbps'], ['USB4 (até)', '40 Gbps, e 80 Gbps na versão 2.0']])}
    <p class="regra">O <b>tipo</b> (A, B, C) é o formato do conector. A <b>versão</b> (2.0, 3.2) é a velocidade. A cor do plástico pode dar uma pista da versão, não do tipo: o azul é a cor recomendada para o USB 3.0 Tipo A, mas não é obrigatória.</p>
    <p><b>Tipo C não quer dizer rápido.</b> Existe cabo e aparelho Tipo C que é só USB 2.0, de 480 Mbps. Procure a velocidade na embalagem: "USB 20Gbps", "USB 40Gbps".</p>
    <h3>Vídeo e impressoras</h3>
    <ul><li><b>VGA:</b> analógico, só imagem. <b>HDMI e DisplayPort:</b> digitais, com imagem e som.</li><li><b>Laser:</b> toner (pó) e calor. <b>Jato de tinta:</b> cartucho líquido. <b>Matricial:</b> agulhas batem em uma fita, e por isso imprime em papel com cópias.</li></ul>`,
  banco: [
    [1, 'Qual destes é um dispositivo apenas de entrada?', 'Scanner', [['Projetor', 'Mostra imagem: é saída.'], ['Impressora', 'Coloca o resultado no papel: é saída.'], ['Multifuncional', 'Imprime e digitaliza: entrada e saída.']], ['Pergunte: o dado vai para o computador ou sai dele?', 'O scanner lê o papel e manda a imagem para o computador. É entrada.']],
    [1, 'A transmissão de dados na porta USB é', 'serial', [['paralela', 'Enviaria vários bits juntos, como a antiga porta LPT.'], ['analógica', 'O USB transmite sinais digitais.'], ['por luz', 'Isso é fibra óptica.']], ['O S de USB vem de Serial.', 'Serial significa um bit depois do outro.'], 'O S de USB é de Serial.'],
    [2, 'Em um cabo USB com pontas A e B, qual ponta vai na impressora?', 'A tipo B, quase quadrada', [['A tipo A, achatada', 'Ela vai no computador.'], ['Qualquer uma das duas', 'Os formatos são diferentes e só encaixam no lado certo.'], ['A tipo B, achatada', 'A tipo B é quase quadrada; a achatada é a tipo A.']], ['Tipo A: achatado, no computador.', 'Tipo B: quase quadrado, no periférico, como a impressora.'], 'A de Achatado, no PC. B de Bloquinho, na impressora.'],
    ce(2, 'A cor azul dentro da porta indica que o conector é do tipo B.', false, ['Tipo (A, B, C) é o formato do conector.', 'A cor pode dar uma pista da versão: o azul é recomendado para o USB 3.0 Tipo A, sem ser obrigatório.', 'São duas informações diferentes.'], 'Cor fala de versão. Formato fala de tipo.'),
    [2, 'Qual é a velocidade máxima do USB 2.0?', '480 Mbps', [['12 Mbps', 'É a do USB 1.1.'], ['5 Gbps', 'É a do USB 3.0.'], ['40 Gbps', 'É do USB4.']], ['Guarde a sequência: 1.1 = 12 Mbps, 2.0 = 480 Mbps, 3.0 = 5 Gbps.', 'Atenção à unidade: Mbps é bem menor que Gbps.']],
    [2, 'Qual conexão de vídeo é analógica?', 'VGA', [['HDMI', 'É digital e leva também o som.'], ['DisplayPort', 'É digital e leva também o som.'], ['USB-C', 'Quando leva vídeo, é em formato digital.']], ['O VGA é o conector antigo de 15 pinos, quase sempre azul.', 'Ele transmite sinal analógico e não leva áudio.']],
    [2, 'Qual impressora consegue imprimir em formulário de várias vias com carbono?', 'Matricial', [['Laser', 'Usa toner e calor, sem impacto no papel.'], ['Jato de tinta', 'Borrifa gotas, sem impacto no papel.'], ['Térmica', 'Aquece um papel especial, sem impacto.']], ['Para passar para a via de baixo é preciso bater no papel.', 'Das quatro opções, só a matricial é de impacto: as agulhas batem em uma fita.']],
    [3, 'Qual tipo de transferência USB é usado para áudio e vídeo em tempo real?', 'Isócrona', [['Bulk (em massa)', 'É para grandes volumes sem urgência, como em pendrives e impressoras.'], ['Interrupção', 'É para poucos dados com resposta rápida, como teclado e mouse.'], ['Controle', 'É para configurar o dispositivo quando ele é conectado.']], ['Áudio e vídeo precisam de ritmo constante, mesmo que se perca um dado.', 'A transferência isócrona reserva banda e não reenvia o que se perdeu.']],
    ce(2, 'Todo cabo USB com conector Tipo C transfere dados a pelo menos 5 Gbps.', false, ['Tipo C é o formato do conector, não a velocidade.', 'Há cabos Tipo C que são USB 2.0 e chegam a no máximo 480 Mbps.', 'A velocidade vem escrita na embalagem ou no próprio cabo.'], 'Formato é uma coisa, velocidade é outra.')
  ]
};

// ================= BIOS/UEFI =================
const bios = {
  id: 'bios', nome: 'BIOS, UEFI e boot',
  texto: `<p>Ao ligar o PC, a RAM está vazia. Quem dá os primeiros passos é o <b>firmware</b> da placa-mãe: a BIOS, nos PCs antigos, ou a UEFI, nos atuais.</p>
    ${tab(['Nome', 'O que é', 'Onde fica'], [['BIOS/UEFI', 'O programa que inicia o PC', 'Chip flash da placa-mãe'], ['POST', 'O autoteste ao ligar', 'Faz parte do firmware'], ['Setup', 'A tela de configuração', 'Faz parte do firmware'], ['CMOS', 'As configurações salvas (hora, ordem de boot)', 'Memória mantida por bateria']])}
    <p class="regra">Se a bateria acaba, perdem-se a <b>hora e as configurações</b>. O programa da BIOS/UEFI <b>não</b> se perde.</p>
    <h3>BIOS e UEFI</h3>
    ${tab(['', 'BIOS antiga', 'UEFI'], [['Tela', 'Texto e teclado', 'Gráfica, aceita mouse'], ['Partição do disco de boot', 'MBR', 'GPT'], ['Secure Boot', 'Não tem', 'Tem']])}
    <h3>MBR e GPT</h3>
    ${tab(['', 'MBR', 'GPT'], [['Partições', 'Até 4 primárias', 'Até 128 no Windows'], ['Tamanho', 'Até 2 TB', 'Bem acima de 2 TB'], ['Cópia da tabela', 'Não', 'Sim']])}
    <p><b>Secure Boot</b> só deixa iniciar carregadores com assinatura digital confiável. <b>TPM</b> cria e guarda chaves de criptografia e é usado pelo BitLocker. Pode ser um chip na placa-mãe ou vir dentro do processador, e às vezes chega desligado: ative no setup. O Windows 11 exige UEFI compatível com Secure Boot e TPM 2.0.</p>`,
  banco: [
    [1, 'O que é o POST?', 'O autoteste feito ao ligar o computador', [['O carregamento do sistema operacional', 'Isso é o boot, que vem depois.'], ['A bateria que mantém a hora', 'Essa é a bateria da CMOS.'], ['A tela de configuração do firmware', 'Essa é o setup.']], ['POST vem de Power-On Self-Test: autoteste ao ligar.', 'Ele verifica CPU, memória e vídeo antes de procurar o sistema.']],
    [1, 'A data e a hora voltam ao valor antigo sempre que o PC sai da tomada. Qual é a causa mais provável?', 'Bateria da placa-mãe fraca', [['Memória RAM com defeito', 'Causaria travamentos, bipes ou tela azul.'], ['HD com setores ruins', 'Causaria lentidão e erros de leitura.'], ['Vírus no sistema', 'Um vírus não apaga o relógio só quando falta energia.']], ['Com o PC na tomada, a fonte mantém o relógio.', 'Sem tomada, quem mantém é a bateria (CR2032).', 'Se ela está fraca, o relógio e as configurações se perdem.']],
    ce(2, 'Quando a bateria da placa-mãe acaba, o programa da BIOS/UEFI é apagado.', false, ['O firmware fica em um chip flash, que é não volátil.', 'A bateria só mantém as configurações e o relógio.']),
    [2, 'Quantas partições primárias um disco MBR aceita?', '4', [['2', 'O número 2 aparece no limite de 2 TB.'], ['8', 'Não é limite do MBR nem do GPT.'], ['128', 'É o limite do GPT no Windows.']], ['A tabela do MBR tem espaço para 4 entradas.', 'Para ter mais, uma delas vira estendida e recebe partições lógicas.'], 'MBR: 4 partições e 2 TB. GPT: 128 e muito mais.'],
    [2, 'Você vai instalar um disco de 4 TB e quer usar todo o espaço. Qual estilo de partição escolher?', 'GPT', [['MBR', 'Só alcança 2 TB.'], ['FAT32', 'É sistema de arquivos, não estilo de partição.'], ['NTFS', 'Também é sistema de arquivos.']], ['Separe os conceitos: MBR e GPT são estilos de partição; NTFS e FAT32 são sistemas de arquivos.', 'O MBR para em 2 TB. O GPT passa disso.']],
    [2, 'Para que serve o Secure Boot?', 'Impedir que carregadores sem assinatura confiável iniciem', [['Pedir senha antes de entrar no Windows', 'Isso é a tela de login do sistema.'], ['Criptografar todos os arquivos do disco', 'Isso é o BitLocker.'], ['Fazer backup do firmware a cada inicialização', 'Ele não faz cópias.']], ['Alguns malwares tentam rodar antes do sistema operacional.', 'O Secure Boot confere a assinatura digital do carregador e bloqueia o que não é confiável.', 'É um recurso da UEFI.']],
    ce(3, 'O Windows 11 pode ser instalado oficialmente em um PC sem TPM 2.0.', false, ['Os requisitos mínimos da Microsoft incluem UEFI compatível com Secure Boot e TPM 2.0.', 'Também pedem 4 GB de RAM, 64 GB de armazenamento e processador de 64 bits compatível com 2 ou mais núcleos.']),
    [3, 'Uma máquina virtual não inicia e avisa que a virtualização por hardware está desativada. Onde resolver?', 'No setup, ativando Intel VT-x ou AMD-V', [['No setup, ativando o Secure Boot', 'Ele trata da assinatura do carregador.'], ['No Windows, desfragmentando o disco', 'Não tem relação com virtualização.'], ['No gabinete, trocando a bateria da CMOS', 'A bateria só mantém as configurações.']], ['A mensagem fala de um recurso do processador que está desligado.', 'Esse recurso se liga no setup da BIOS/UEFI: VT-x na Intel, AMD-V (ou SVM) na AMD.']],
    [2, 'O Windows avisa que falta TPM 2.0, mas o PC é recente. O que verificar primeiro?', 'Se o TPM está desligado no setup', [['Se a memória RAM é DDR5', 'O tipo de RAM não tem relação com o TPM.'], ['Se o disco está em NTFS', 'Sistema de arquivos não tem relação com o TPM.'], ['Se o monitor usa cabo HDMI', 'O cabo de vídeo não tem relação com o TPM.']], ['Muitas placas-mãe vendidas avulsas vêm com o TPM desligado.', 'Ele se ativa no setup da UEFI. O nome da opção varia com o fabricante.', 'Só pense em trocar peça depois de conferir isso.']]
  ],
  extra(el) { TI.ordenar(el, 'Coloque o boot em ordem', ['A fonte liga e estabiliza a energia', 'A CPU começa a executar o firmware (BIOS/UEFI)', 'O POST testa CPU, memória e vídeo', 'O firmware procura o disco na ordem de boot', 'O carregador do sistema é executado', 'O sistema operacional vai para a RAM e assume']); }
};

// ================= DIAGNÓSTICO =================
const diagnostico = {
  id: 'diagnostico', nome: 'Diagnóstico de defeitos',
  texto: `<p>Resolver problema de computador é seguir um método, do mais simples para o mais complexo: cabo e tomada antes de trocar peça.</p>
    <ol><li><b>Identificar</b> o problema: conversar com o usuário e ver o que mudou.</li><li><b>Levantar uma teoria</b> da causa provável.</li><li><b>Testar</b> a teoria. Não confirmou? Nova teoria, ou encaminhar o caso.</li><li><b>Planejar e aplicar</b> a solução.</li><li><b>Verificar</b> se tudo funciona e prevenir.</li><li><b>Documentar</b> o que foi feito.</li></ol>
    <p class="regra">Mude <b>uma coisa por vez</b>. Se mudar três e funcionar, você não sabe qual era o defeito.</p>
    <h3>Sintoma e suspeita</h3>
    ${tab(['Sintoma', 'Comece por'], [['Não dá sinal nenhum', 'Tomada, cabo, chave da fonte e a fonte'], ['Liga, bipa e não mostra imagem', 'RAM: reencaixar e testar um módulo por vez'], ['Desliga sozinho em uso pesado', 'Temperatura: cooler, poeira e pasta térmica'], ['Estalos e lentidão ao abrir arquivos', 'HD falhando: faça backup antes de tudo'], ['Hora errada', 'Bateria da placa-mãe'], ['Tela de erro do Windows depois de instalar algo', 'Driver ou programa recente: modo de segurança']])}
    <p>A famosa <b>tela azul</b> mudou de cor: no Windows 11, da versão 24H2 em diante, ela é <b>preta</b>. O que ajuda na busca é o <b>código de parada</b>, que continua escrito nela.</p>
    <h3>Ferramentas do Windows</h3>
    <ul><li><code>chkdsk</code> verifica o disco e o sistema de arquivos. Sozinho, só mostra a situação; para corrigir, use <code>/f</code>.</li><li><code>sfc /scannow</code> verifica e repara arquivos do Windows.</li><li><b>Diagnóstico de Memória</b> (<code>mdsched</code>) testa a RAM.</li></ul>
    <p>Antes de abrir o gabinete, tire da tomada e descarregue a <b>eletricidade estática</b> (pulseira antiestática). <b>Não abra a fonte:</b> ela pode guardar carga capaz de matar, mesmo desligada há muito tempo.</p>`,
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

// ================= PARALELISMO =================
const paralelo = {
  id: 'paralelo', nome: 'Pipeline e paralelismo',
  texto: `<p>Para ganhar velocidade, não basta aumentar o clock: ele esbarra no calor. A saída é fazer <b>várias coisas ao mesmo tempo</b>.</p>
    <h3>Pipeline: a linha de montagem</h3>
    <p>Cada instrução passa por etapas: busca, decodificação, execução e escrita. Enquanto uma é executada, a próxima já é decodificada. Cada instrução leva o mesmo tempo, mas <b>terminam mais instruções por segundo</b>.</p>
    <p class="regra">Com pipeline ideal: ciclos = <b>etapas + instruções − 1</b>. Sem pipeline: etapas × instruções.</p>
    <p>O pipeline tropeça em conflitos, chamados <b>hazards</b>: uma instrução depende do resultado da outra (dados), um desvio muda o caminho (controle) ou duas querem a mesma peça (estrutural).</p>
    <h3>Ir além</h3>
    <ul><li><b>Superescalar:</b> mais de um pipeline no mesmo núcleo.</li><li><b>Multicore:</b> vários núcleos no mesmo chip.</li><li><b>GPU:</b> centenas ou milhares de núcleos simples, ótimos para repetir a mesma conta em muitos dados. Por isso serve para jogos e para inteligência artificial.</li></ul>
    <h3>Classificação de Flynn</h3>
    ${tab(['Sigla', 'Instruções', 'Dados', 'Exemplo'], [['SISD', 'Uma', 'Um', 'Processador antigo de um núcleo'], ['SIMD', 'Uma', 'Vários', 'Instruções vetoriais e a ideia por trás da GPU'], ['MISD', 'Várias', 'Um', 'Raro na prática'], ['MIMD', 'Várias', 'Vários', 'Processador multicore']])}
    <p><b>Lei de Amdahl:</b> a parte do programa que não pode ser dividida limita o ganho. Se 10% é sequencial, o programa nunca fica mais de 10 vezes mais rápido, com quantos núcleos for.</p>`,
  banco: [
    [1, 'O que o pipeline aumenta?', 'A quantidade de instruções concluídas por segundo', [['A velocidade de cada instrução isolada', 'Cada uma continua passando por todas as etapas.'], ['A capacidade da memória RAM', 'Pipeline é uma técnica interna do processador.'], ['O número de núcleos físicos do chip', 'O pipeline existe dentro de cada núcleo.']], ['Pense em uma linha de montagem: cada carro leva o mesmo tempo.', 'Mas saem mais carros por hora, porque vários são montados ao mesmo tempo.']],
    [2, 'Um processador com vários núcleos executando programas diferentes é classificado como', 'MIMD', [['SISD', 'É uma instrução e um dado por vez.'], ['SIMD', 'É a mesma instrução aplicada a vários dados.'], ['MISD', 'São várias instruções sobre o mesmo dado, algo raro.']], ['Vários núcleos: múltiplas instruções (MI).', 'Cada um com seus dados: múltiplos dados (MD).'], 'S = um, M = vários. I = instrução, D = dado.'],
    [2, 'Por que a GPU é boa para inteligência artificial?', 'Porque repete a mesma conta em muitos dados ao mesmo tempo', [['Porque tem o clock muito maior do que o da CPU', 'O clock da GPU costuma ser menor.'], ['Porque guarda os dados mesmo sem energia', 'A memória da GPU é volátil.'], ['Porque substitui o sistema operacional do computador', 'Ela trabalha a pedido da CPU e do sistema.']], ['Treinar um modelo exige milhões de multiplicações parecidas.', 'A GPU tem centenas ou milhares de núcleos simples que fazem isso em paralelo.']],
    ce(2, 'Dobrar o número de núcleos sempre dobra a velocidade do programa.', false, ['Só ganha a parte que pode ser dividida.', 'O trecho sequencial continua no mesmo ritmo. É a Lei de Amdahl.']),
    [3, 'Uma instrução precisa do resultado da anterior, que ainda não terminou. Que conflito de pipeline é esse?', 'De dados', [['De controle', 'Acontece com desvios, como o "se" de um programa.'], ['Estrutural', 'Acontece quando duas instruções disputam a mesma peça.'], ['De energia', 'Não é um tipo de conflito de pipeline.']], ['O que falta é um valor, ou seja, um dado.', 'O processador espera ou adianta o resultado internamente.']],
    [3, 'Metade de um programa não pode ser paralelizada. Qual é o ganho máximo com infinitos núcleos?', '2 vezes', [['Infinito', 'A parte sequencial nunca desaparece.'], ['50 vezes', 'Confundiu a porcentagem com o ganho.'], ['4 vezes', 'Mesmo zerando a metade paralela, sobra metade do tempo.']], ['Imagine um programa de 10 segundos: 5 sequenciais e 5 paralelos.', 'Com infinitos núcleos, a parte paralela tende a zero e restam 5 segundos.', '10 ÷ 5 = 2 vezes.']]
  ],
  geradores: [
    nv => { const k = nv === 1 ? 4 : rnd(4, 6), n = nv === 1 ? rnd(3, 6) : rnd(6, nv * 10), r = k + n - 1;
      return { nv: Math.max(2, nv), q: `Um pipeline ideal de ${k} etapas executa ${n} instruções em quantos ciclos?`, certa: `${r} ciclos`, erradas: [[`${k * n} ciclos`, 'Essa é a conta sem pipeline.'], [`${k + n} ciclos`, 'Faltou descontar 1: a primeira instrução já ocupa o primeiro ciclo.'], [`${n} ciclos`, 'Faltou o tempo para encher o pipeline.']],
        passos: [`A primeira instrução leva ${k} ciclos, passando por todas as etapas.`, `Depois termina uma por ciclo: faltam ${n - 1}.`, `${k} + ${n - 1} = <mark>${r} ciclos</mark> (sem pipeline seriam ${k * n})`], mac: 'Etapas + instruções − 1.' }; }
  ],
  extra(el) {
    const E = ['Busca', 'Decod.', 'Exec.', 'Escrita']; let com = true;
    const des = foco => { const n = 4, tot = com ? n + 3 : n * 4;
      el.innerHTML = `<h2>Com e sem linha de montagem</h2><p class="dica">Quatro instruções passando por quatro etapas.</p><div class="chips"><button type="button" aria-pressed="${com}">Com pipeline</button><button type="button" aria-pressed="${!com}">Sem pipeline</button></div><div class="rola"><table class="pipe"><thead><tr><th>Ciclo</th>${Array.from({ length: tot }, (_, i) => `<th>${i + 1}</th>`).join('')}</tr></thead><tbody>${Array.from({ length: n }, (_, l) => `<tr><th>I${l + 1}</th>${Array.from({ length: tot }, (_, c) => { const e = c - (com ? l : l * 4); return `<td class="${E[e] ? 'e' + e : ''}">${E[e] || ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div><div class="saida"><b>${tot} ciclos</b><p>${com ? 'As etapas se sobrepõem: 4 + 4 − 1 = 7.' : 'Cada instrução espera a anterior acabar: 4 × 4 = 16.'}</p></div>`;
      el.querySelectorAll('.chips button').forEach((b, i) => { b.onclick = () => { com = !i; des(i); }; if (foco === i) b.focus({ preventScroll: true }); }); };
    des();
  }
};

// ================= ENTRADA E SAÍDA =================
const es = {
  id: 'es', nome: 'Entrada, saída e interrupções',
  texto: `<p>O teclado é milhões de vezes mais lento que o processador. Como os dois conversam sem que a CPU fique parada esperando? Há três jeitos:</p>
    ${tab(['Técnica', 'Quem faz o trabalho', 'Compare com'], [['E/S programada', 'A CPU fica perguntando "já acabou?"', 'Olhar o forno a cada minuto'], ['Interrupção', 'O dispositivo avisa quando está pronto', 'Deixar o forno apitar'], ['DMA', 'Um controlador leva os dados direto para a memória e avisa no fim', 'Pedir para alguém cuidar do forno']])}
    <p class="regra"><b>Interrupção</b> é um sinal que faz a CPU pausar o que está fazendo, atender o pedido e voltar de onde parou.</p>
    <h3>Três ajudantes da velocidade</h3>
    <ul><li><b>Buffer:</b> área de espera entre um lado rápido e um lento. É o que carrega o vídeo antes de você assistir.</li><li><b>Cache:</b> guarda uma cópia do que é muito usado, para não buscar de novo.</li><li><b>Spool:</b> fila de trabalhos. É por isso que você manda imprimir três arquivos e continua usando o computador.</li></ul>
    <p><b>Plug and play</b> é o sistema reconhecer o dispositivo e configurá-lo sozinho. <b>Hot swap</b> é poder trocar a peça com tudo ligado.</p>`,
  banco: [
    [1, 'O que é uma interrupção?', 'Um sinal que pede a atenção da CPU', [['Uma falha que desliga o computador', 'É um mecanismo normal, que ocorre o tempo todo.'], ['Um programa que apaga arquivos temporários', 'Isso é um utilitário de limpeza.'], ['Um tipo de memória muito rápida', 'Isso descreve cache ou registradores.']], ['Você aperta uma tecla e o teclado precisa avisar.', 'Ele envia uma interrupção; a CPU pausa, lê a tecla e volta ao trabalho.']],
    [2, 'Qual técnica copia grandes blocos de dados para a RAM quase sem ocupar a CPU?', 'DMA', [['E/S programada', 'Nela a CPU acompanha tudo e fica ocupada.'], ['Spool', 'É uma fila de trabalhos, como a de impressão.'], ['Overclock', 'É aumentar a frequência do processador.']], ['DMA vem de Direct Memory Access: acesso direto à memória.', 'A CPU só dá a ordem e recebe um aviso no fim. Discos e placas de rede usam isso.']],
    [2, 'A fila de documentos esperando a impressora é um exemplo de', 'spool', [['cache', 'Guarda cópias do que é muito usado.'], ['DMA', 'É a transferência direta para a memória.'], ['firmware', 'É um software gravado no equipamento.']], ['A impressora é lenta e atende um trabalho por vez.', 'O spool guarda os trabalhos e entrega um a um, liberando você.']],
    ce(2, 'Na E/S programada, a CPU fica livre enquanto o dispositivo trabalha.', false, ['Na E/S programada, a CPU verifica o dispositivo repetidamente.', 'Esse tempo é desperdiçado. Quem libera a CPU é a interrupção e, mais ainda, o DMA.']),
    [2, 'Para que serve um buffer?', 'Compensar a diferença de velocidade entre dois lados', [['Guardar arquivos de forma permanente', 'O buffer é temporário.'], ['Aumentar o número de núcleos da CPU', 'Buffer é uma área de memória.'], ['Traduzir o código-fonte do programa', 'Isso é papel do compilador.']], ['Um lado produz mais rápido do que o outro consome.', 'O buffer guarda o excesso por um instante, como uma caixa d’água.']],
    [3, 'Ao copiar um arquivo com DMA, em que momento a CPU recebe a interrupção?', 'Quando a transferência do bloco termina', [['A cada byte que é copiado', 'Isso acontece na E/S por interrupção simples.'], ['Nunca, pois o DMA não usa interrupções', 'Ele usa uma para avisar que acabou.'], ['Apenas quando o computador é reiniciado', 'Não tem relação com a inicialização.']], ['A CPU diz ao controlador: de onde, para onde e quanto copiar.', 'O controlador trabalha sozinho e manda uma única interrupção no final do bloco.']]
  ],
  extra(el) { TI.classificar(el, 'Qual técnica é esta?', ['E/S programada', 'Interrupção', 'DMA', 'Spool', 'Buffer'], [['A CPU pergunta sem parar se o dispositivo terminou', 0, 'A CPU fica presa verificando.'], ['O teclado avisa que uma tecla foi apertada', 1, 'O dispositivo chama a CPU só quando precisa.'], ['O SSD envia um arquivo grande direto para a RAM', 2, 'O controlador faz a cópia; a CPU só é avisada no fim.'], ['Três documentos aguardam na fila da impressora', 3, 'É a fila de trabalhos.'], ['O vídeo carrega alguns segundos à frente', 4, 'Uma reserva cobre as oscilações da internet.']]); }
};

// ================= DAS, NAS E SAN =================
const storage = {
  id: 'storage', nome: 'DAS, NAS e SAN',
  texto: `<p>Quando várias pessoas ou servidores precisam dos mesmos dados, onde ficam os discos? A resposta está em <b>a que eles estão ligados</b>.</p>
    ${tab(['', 'DAS', 'NAS', 'SAN'], [['Ligado a', 'Um PC', 'Rede comum', 'Rede só de discos'], ['Entrega', 'Blocos', 'Arquivos', 'Blocos'], ['Como se usa', 'USB, SATA, SAS', 'SMB, NFS', 'Fibre Channel, iSCSI'], ['Custo', 'Baixo', 'Médio', 'Alto'], ['Exemplo', 'HD externo', 'Pastas do escritório', 'Data center']])}
    <h3>Bloco ou arquivo?</h3>
    <p>No nível de <b>arquivo</b>, o aparelho já organiza as pastas e você pede "relatório.docx". No nível de <b>bloco</b>, o servidor recebe um "disco cru" e cria nele o próprio sistema de arquivos.</p>
    <p>A tabela mostra o uso típico. Hoje, muitos NAS de empresa também entregam blocos, por iSCSI.</p>
    <p class="regra">Para lembrar a entrega: <b>B-A-B</b>. DAS = Bloco, NAS = Arquivo, SAN = Bloco.</p>
    <h3>Dentro da SAN</h3>
    <ul><li><b>Fibre Channel:</b> rede dedicada, muito rápida. O servidor usa uma placa chamada <b>HBA</b>.</li><li><b>iSCSI:</b> leva os comandos de disco pela rede TCP/IP comum. Sai mais barato.</li><li><b>LUN:</b> a "fatia" de armazenamento entregue a um servidor.</li><li><b>Zoneamento:</b> define quem enxerga quem, como uma VLAN da rede de discos.</li></ul>`,
  banco: [
    [1, 'Um HD externo ligado por USB a um computador é um exemplo de', 'DAS', [['NAS', 'Estaria ligado diretamente à rede.'], ['SAN', 'Seria uma rede dedicada a armazenamento.'], ['RAID', 'É uma forma de combinar discos, não de conectá-los.']], ['DAS vem de Direct Attached Storage: armazenamento ligado diretamente.', 'O disco pertence a um computador, e os outros só acessam passando por ele.']],
    [1, 'Um aparelho ligado à rede do escritório oferece pastas compartilhadas. O que ele é?', 'NAS', [['DAS', 'Estaria preso a um único computador.'], ['SAN', 'Entregaria blocos em uma rede dedicada, não pastas.'], ['DMA', 'É uma técnica de transferência para a memória.']], ['NAS vem de Network Attached Storage: ligado à rede.', 'Ele entrega arquivos prontos, em pastas.'], 'NAS: N de Network, a rede comum.'],
    [2, 'Qual tecnologia entrega dados em nível de arquivo?', 'NAS', [['DAS', 'Entrega blocos ao computador em que está ligado.'], ['SAN', 'Entrega blocos pela rede de armazenamento.'], ['iSCSI', 'É um protocolo de SAN, também em blocos.']], ['Lembre de B-A-B.', 'DAS = Bloco, NAS = Arquivo, SAN = Bloco.']],
    [2, 'O iSCSI permite montar uma SAN usando', 'a rede TCP/IP comum', [['somente cabos de fibra óptica dedicados', 'Isso lembra o Fibre Channel; o iSCSI funciona em Ethernet.'], ['apenas conexões USB entre servidores', 'USB é típico de DAS.'], ['a rede de telefonia celular', 'Não é o meio usado para isso.']], ['O iSCSI coloca os comandos de disco (SCSI) dentro de pacotes TCP/IP.', 'Assim, aproveita os switches e cabos que já existem.']],
    ce(2, 'SMB e NFS são protocolos típicos de NAS.', true, ['Os dois servem para compartilhar arquivos pela rede.', 'SMB é comum no Windows e NFS é comum no Linux.']),
    [3, 'Na SAN, o que é uma LUN?', 'Uma unidade lógica de armazenamento entregue a um servidor', [['Uma placa que liga o servidor à rede Fibre Channel', 'Essa placa é a HBA.'], ['Um protocolo para compartilhar pastas no Windows', 'Esse protocolo é o SMB.'], ['Um cabo de fibra usado entre dois switches', 'LUN é uma divisão lógica, não um cabo.']], ['O storage soma muitos discos e divide esse total em fatias.', 'Cada fatia é uma LUN. Para o servidor, ela parece um disco local.']],
    ce(3, 'Trocar um RAID por uma SAN dispensa o uso de RAID, porque os dois fazem a mesma coisa.', false, ['RAID combina discos para ganhar proteção ou velocidade.', 'SAN é a rede que leva o armazenamento até os servidores.', 'O normal é usar os dois juntos: discos em RAID dentro de uma SAN.'])
  ],
  extra(el) { TI.classificar(el, 'DAS, NAS ou SAN?', ['DAS', 'NAS', 'SAN'], [['Disco interno SATA do seu computador', 0, 'Está ligado direto ao computador.'], ['Aparelho na rede de casa com fotos da família', 1, 'Ligado à LAN e entrega arquivos.'], ['Rede Fibre Channel de um data center', 2, 'Rede exclusiva para armazenamento.'], ['Acesso por SMB a \\\\servidor\\documentos', 1, 'SMB compartilha arquivos: é NAS.'], ['Servidor que recebe uma LUN por iSCSI', 2, 'Entrega em blocos pela rede: é SAN.'], ['Pendrive no notebook', 0, 'Ligação direta, sem rede.']]); }
};

// ================= IMAGEM =================
const RES = [['HD', 1280, 720], ['Full HD', 1920, 1080], ['4K UHD', 3840, 2160]];
const imagem = {
  id: 'imagem', nome: 'Monitores, imagem e impressão',
  texto: `<p>Toda imagem na tela é feita de <b>pixels</b>, pontinhos coloridos. Cada pixel mistura vermelho, verde e azul: o padrão <b>RGB</b>.</p>
    <ul><li><b>Resolução:</b> quantidade de pixels, largura × altura.</li><li><b>Taxa de atualização:</b> quantas vezes por segundo a tela é redesenhada, em hertz (Hz).</li><li><b>Tamanho:</b> medido em polegadas, na diagonal.</li><li><b>Profundidade de cor:</b> bits por pixel. Com 24 bits são cerca de 16,7 milhões de cores.</li></ul>
    ${tab(['Nome', 'Pixels'], [...RES.map(([n, a, b]) => [n, `${fmt(a)} × ${fmt(b)}`]), ['8K UHD', '7.680 × 4.320']])}
    <p class="regra">4K tem <b>quatro vezes</b> os pixels do Full HD: o dobro na largura e o dobro na altura.</p>
    <h3>Tecnologias de tela</h3>
    <ul><li><b>LCD:</b> cristal líquido com uma luz atrás. As "telas LED" comuns são LCD com luz de LED.</li><li><b>OLED:</b> cada pixel acende sozinho. O preto é o pixel apagado, e por isso o contraste é maior.</li></ul>
    <h3>No papel</h3>
    <ul><li><b>DPI:</b> pontos por polegada. Mais pontos permitem mais detalhe, mas o papel e o ajuste de qualidade também contam.</li><li><b>PPM:</b> páginas por minuto, a velocidade.</li><li><b>CMYK:</b> ciano, magenta, amarelo e preto, as cores da impressora.</li><li><b>OCR:</b> transforma a imagem de um texto digitalizado em texto editável.</li><li><b>Térmica:</b> usa calor em papel especial, como no cupom fiscal. <b>Plotter:</b> imprime em grande formato, como plantas de engenharia.</li></ul>`,
  banco: [
    [1, 'O que é um pixel?', 'O menor ponto que forma a imagem na tela', [['A quantidade de cores do monitor', 'Isso é a profundidade de cor.'], ['A velocidade com que a tela é redesenhada', 'Isso é a taxa de atualização.'], ['O cabo que liga o monitor ao computador', 'Os cabos são HDMI, DisplayPort e outros.']], ['Aproxime uma foto ao máximo e verá quadradinhos.', 'Cada quadradinho é um pixel, com uma cor só.']],
    [1, 'A taxa de atualização de um monitor é medida em', 'hertz (Hz)', [['pontos por polegada (DPI)', 'Mede a nitidez da impressão.'], ['páginas por minuto (PPM)', 'Mede a velocidade da impressora.'], ['megabytes (MB)', 'Mede quantidade de dados.']], ['Hertz é "vezes por segundo".', 'Um monitor de 144 Hz redesenha a tela 144 vezes por segundo, e o movimento fica mais suave.']],
    [2, 'Você digitalizou uma página e quer editar o texto. O que usar?', 'OCR', [['CMYK', 'É o conjunto de cores da impressão.'], ['Plotter', 'É uma impressora de grande formato.'], ['RAID', 'É a combinação de discos.']], ['O scanner gera uma imagem: para o computador, são só pixels.', 'O OCR reconhece as letras na imagem e as transforma em texto.']],
    ce(2, 'Uma tela 4K UHD tem o dobro de pixels de uma tela Full HD.', false, ['Full HD: 1.920 × 1.080. 4K UHD: 3.840 × 2.160.', 'Dobrou a largura e dobrou a altura: 2 × 2 = 4 vezes mais pixels.']),
    [2, 'Por que o preto do OLED é mais profundo que o do LCD?', 'Porque o pixel preto fica apagado', [['Porque a tela OLED usa tinta preta', 'Telas emitem luz; não usam tinta.'], ['Porque a luz de fundo do OLED é mais forte', 'O OLED não tem luz de fundo.'], ['Porque o OLED tem sempre maior resolução', 'A resolução não define o preto.']], ['No LCD, há uma luz atrás da tela inteira, e um pouco dela vaza.', 'No OLED, cada pixel tem luz própria. Para mostrar preto, ele apaga.']],
    [1, 'Quais são as cores usadas pelas impressoras coloridas?', 'Ciano, magenta, amarelo e preto', [['Vermelho, verde e azul', 'São as cores da luz nas telas: RGB.'], ['Vermelho, amarelo e azul', 'São as primárias ensinadas em pintura.'], ['Preto, branco e cinza', 'É a impressão monocromática.']], ['Tela emite luz e usa RGB.', 'Papel recebe tinta e usa CMYK, em que o K é o preto.'], 'Tela: RGB. Papel: CMYK.'],
    [2, 'Qual impressora é usada em cupons fiscais, sem tinta nem toner?', 'Térmica', [['Laser', 'Usa toner.'], ['Jato de tinta', 'Usa cartucho ou tanque de tinta.'], ['Matricial', 'Usa fita com tinta e agulhas.']], ['O papel do cupom é sensível ao calor.', 'A cabeça aquece os pontos certos e eles escurecem. Por isso o cupom não dura: a impressão desbota com o tempo, e o calor e a luz escurecem o papel.']]
  ],
  geradores: [
    nv => { const b = pick(nv === 1 ? [8] : [8, 24, 32]), l = pick([200, 400, 500, 1000]), a = pick([100, 200, 300, 400]), r = l * a * b / 8;
      return { nv: Math.max(2, nv), q: `Uma imagem sem compressão tem ${fmt(l)} × ${fmt(a)} pixels e ${b} bits por pixel. Quantos bytes ela ocupa?`, certa: `${fmt(r)} bytes`, erradas: [[`${fmt(l * a * b)} bytes`, 'Esse é o total em bits; faltou dividir por 8.'], [`${fmt((l + a) * b)} bytes`, 'Somou os lados; é preciso multiplicar.'], [`${fmt(b === 8 ? r * 2 : l * a)} bytes`, b === 8 ? 'É o dobro do valor certo.' : 'Contou só os pixels, sem a profundidade de cor.']],
        passos: [`Pixels: ${fmt(l)} × ${fmt(a)} = ${fmt(l * a)}`, `Bits: ${fmt(l * a)} × ${b} = ${fmt(l * a * b)}`, `Bytes: ÷ 8 = <mark>${fmt(r)}</mark>`], mac: 'Largura × altura × bits ÷ 8.' }; },
    nv => { const b = nv === 1 ? rnd(2, 4) : rnd(3, 10);
      return { nv: Math.min(nv, 2), q: `Com ${b} bit${b > 1 ? 's' : ''} por pixel, quantas cores são possíveis?`, certa: fmt(2 ** b), erradas: [[fmt(2 ** (b + 1)), 'Esse valor é de um bit a mais.'], [fmt(b * 2 === 2 ** b ? b * 3 : b * 2), 'Multiplicou por 2; é preciso elevar 2 ao número de bits.'], [fmt(2 ** b + 1), 'Contou uma cor a mais.']],
        passos: ['Cada bit dobra a quantidade de combinações.', `2<sup>${b}</sup> = <mark>${fmt(2 ** b)} cores</mark>`] }; }
  ],
  extra(el) {
    let r = 1, b = 24, h = 60;
    const des = foco => { const [n, l, a] = RES[r], B = l * a * b / 8;
      el.innerHTML = `<h2>Quanto pesa uma imagem?</h2><div class="form"><label>Resolução<select id="ir">${RES.map((x, i) => `<option value="${i}"${i === r ? ' selected' : ''}>${x[0]}</option>`).join('')}</select></label><label>Bits por pixel<select id="ib">${[1, 8, 24].map(x => `<option${x === b ? ' selected' : ''}>${x}</option>`).join('')}</select></label><label>Quadros por segundo<select id="ih">${[30, 60, 144].map(x => `<option${x === h ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div><div class="saida" aria-live="polite"><b>${fmt(B / 1e6)} MB por imagem</b><p>${fmt(l)} × ${fmt(a)} = ${fmt(l * a)} pixels. × ${b} bits ÷ 8 = ${fmt(B)} bytes.</p><p>Em movimento, sem compressão: ${fmt(B * h / 1e6, 0)} MB por segundo. Por isso o vídeo é sempre compactado.</p></div>`;
      el.querySelector('#ir').onchange = e => { r = +e.target.value; des('#ir'); };
      el.querySelector('#ib').onchange = e => { b = +e.target.value; des('#ib'); };
      el.querySelector('#ih').onchange = e => { h = +e.target.value; des('#ih'); };
      if (foco) el.querySelector(foco).focus({ preventScroll: true }); };
    des();
  }
};

// Rodapé de cada assunto: nomes das fontes oficiais (os endereços estão no README)
const FONTES = {
  cpu: ['Intel, Hyper-Threading', 'Arm, conjunto de instruções A64', 'Microsoft, limites de memória do Windows'],
  paralelo: ['Lawrence Livermore National Laboratory, computação paralela', 'AMD, CPU e GPU'],
  memoria: ['Kingston, memória DDR5', 'Intel, história da EPROM', 'Computer History Museum, memórias ROM'],
  armazenamento: ['SATA-IO, SATA 6Gb/s e M.2', 'Microsoft, defrag', 'Microsoft, TRIM (fsutil)', 'Microsoft, desempenho de armazenamento', 'Seagate, S.M.A.R.T.'],
  raid: ['SNIA, níveis de RAID e dicionário', 'Intel, volumes RAID', 'Dell, níveis de RAID'],
  storage: ['IBM, NAS e SAN', 'Cisco, armazenamento e zoneamento'],
  placa: ['Intel, placas-mãe e soquetes', 'AMD, soquete AM5', 'Intel, vídeo integrado', 'Microsoft, PCI Express, PCI e AGP', 'SATA-IO, SATA e IDE', 'NPTEL, barramentos de dados, endereços e controle'],
  es: ['Microsoft, E/S programada e DMA'],
  portas: ['USB-IF, velocidades e cor do USB', 'Dell, cabos de vídeo', 'Microsoft, transferências USB'],
  imagem: ['Intel, monitores LCD e OLED', 'LG, resoluções HD, Full HD e 4K', 'HP e Epson, DPI e CMYK', 'Xerox, PPM', 'Adobe, OCR', 'Zebra, impressão térmica'],
  bios: ['Microsoft, MBR e GPT', 'Microsoft, Secure Boot', 'Microsoft, TPM', 'Microsoft, requisitos do Windows 11', 'Dell, bateria da CMOS'],
  diagnostico: ['CompTIA, método de diagnóstico', 'Microsoft, códigos de parada', 'Microsoft, chkdsk e sfc', 'Dell, proteção contra eletricidade estática', 'Lenovo e Corsair, segurança da fonte']
};
const comFontes = t => { if (FONTES[t.id]) t.fontes = FONTES[t.id]; return t; };
TI.modulo({ n: 2, nome: 'Hardware', topicos: [cpu, paralelo, memoria, armazenamento, raid, storage, placa, es, portas, imagem, bios, diagnostico].map(comFontes) });
}
