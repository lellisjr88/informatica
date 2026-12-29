/* Telas: página inicial (trilha) e módulo (Aprender, Praticar, Simulado, Meus erros).
   Aula: /informatica/nome-da-aula/ (nomes em enderecos.js). Outros modos: /informatica/#m1-praticar-assunto, #m1-simulado, #m1-erros.
   Os endereços antigos (#m1-aprender-assunto) continuam funcionando e viram o endereço novo. */
'use strict';
{
const $ = id => document.getElementById(id);
const BASE = '/informatica/', aula = id => BASE + ENDERECOS[id] + '/';
function abrir(url) { if (url === location.pathname + location.hash) return; history.pushState(null, '', url); rota(); window.scrollTo(0, 0); }
// Para liberar um módulo: crie js/moduloN.js, chame TI.modulo({ n: N, ... }) e inclua o script no index.html.
const TRILHA = [
  ['Básico', [
    [1, 'Fundamentos da computação', 'Como o computador funciona, história, software, bits, binário, códigos, portas lógicas e compiladores.'],
    [2, 'Hardware', 'Processador, memórias, discos, RAID, NAS e SAN, placa-mãe, portas, imagem, BIOS/UEFI e diagnóstico.'],
    [3, 'Energia e Windows', 'Eletricidade, fontes, nobreak, instalação, arquivos, permissões, proteção, impressoras, CMD, PowerShell e recuperação.'],
    [4, 'Redes: fundamentos', 'Tipos, intranet, topologias, cabos, cabeamento estruturado, Ethernet, modelo OSI, TCP/IP, equipamentos, banda e latência.']]],
  ['Intermediário', [
    [5, 'Protocolos, IPv4 e sub-redes', 'Portas, HTTP, proxy, DNS, DHCP, máscaras, sub-redes, VLSM, MTU, NAT, comandos de rede e SNMP.'],
    [6, 'Linux', 'Diretórios, comandos, usuários, permissões, processos e serviços.'],
    [7, 'Segurança e backup', 'Princípios, malware, golpes, firewall, criptografia, certificados e cópias de segurança.'],
    [8, 'Suporte ao usuário', 'Office, navegadores, e-mail, atendimento e solução de problemas.']]],
  ['Avançado', [
    [9, 'Redes avançadas', 'Wi-Fi, VLAN, roteamento, OSPF, BGP, QoS e IPv6.'],
    [10, 'Servidores e serviços', 'Active Directory, LDAP, servidores web, e-mail, arquivos, impressão e VoIP.'],
    [11, 'Virtualização e nuvem', 'Hypervisors, máquinas virtuais, IaaS, PaaS, SaaS, AWS, Azure e Google Cloud.'],
    [12, 'Banco de dados e SQL', 'Modelo relacional, chaves, integridade, consultas e NoSQL.']]],
  ['Desenvolvimento e gestão', [
    [13, 'Programação', 'Lógica, orientação a objetos, HTML, CSS, JavaScript, Python, Java, Git, celular e UX.'],
    [14, 'Engenharia e arquitetura de software', 'Requisitos, UML, testes, métodos ágeis, padrões de projeto, APIs e DevOps.'],
    [15, 'Dados e inteligência artificial', 'Big data, mineração de dados e conceitos de IA.'],
    [16, 'Governança e gestão de TI', 'ITIL, COBIT, PMBOK, CMMI e processos de negócio.']]]
];
const MODOS = [['aprender', 'Aprender'], ['praticar', 'Praticar'], ['simulado', 'Simulado'], ['erros', 'Meus erros']];

function inicio() {
  $('topo').innerHTML = '<a class="voltar" href="/"><span aria-hidden="true">←</span>Voltar às matérias</a><h1>ELNY Informática</h1><p>Aprenda informática e TI do zero ao avançado, passo a passo e de graça. Para curiosos, estudantes, quem trabalha na área e quem faz provas.</p>';
  const pr = Object.values(TI.guarda.get('progresso', {})), a = pr.reduce((s, x) => s + x.a, 0), n = pr.reduce((s, x) => s + x.a + x.e + x.ns, 0), er = TI.listaErros().length;
  $('tela').innerHTML = `${n ? `<section class="card painel" aria-label="Seu progresso"><div class="num"><b>${n}</b>questões feitas</div><div class="num"><b>${Math.round(a / n * 100)}%</b>de acerto</div><div class="num"><b>${er}</b>${er ? '<a href="#m1-erros">para revisar</a>' : 'para revisar'}</div></section>` : ''}
    ${TRILHA.map(([f, ms]) => `<h2 class="faixa">${f}</h2><ol class="trilha">${ms.map(([k, nome, d]) => {
      const m = TI.modulos.find(x => x.n === k); if (!m) return `<li><div class="off"><span class="n">${k}</span><div><h3>${nome}</h3><p>${d}</p><span class="tag">Em breve</span></div></div></li>`;
      const feitos = m.topicos.filter(t => { const p = TI.pct(t.id); return p && p.n >= 8 && p.p >= 80; }).length;
      return `<li><a href="${aula(m.topicos[0].id)}"><span class="n">${k}</span><div><h3>${nome}</h3><p>${d}</p><span class="tag">${m.topicos.length} assuntos · ${feitos} dominado${feitos === 1 ? '' : 's'}</span></div></a></li>`;
    }).join('')}</ol>`).join('')}
    <p class="dica">Um assunto conta como dominado com pelo menos 8 respostas e 80% de acerto.</p>`;
}

// rodapé da aula: nomes das fontes oficiais (campo fontes do assunto); sem fontes, não aparece
function rodape(t) {
  return t.fontes && t.fontes.length ? `<p class="fontes"><b>Fontes oficiais:</b> ${t.fontes.join('; ')}.</p>` : '';
}

function tela(m, modo, id) {
  const T = m.topicos, k = Math.max(0, T.findIndex(t => t.id === id)), top = T[k];
  const ir = (mo, t) => abrir(mo === 'aprender' ? aula(t) : `${BASE}#m${m.n}-${mo}` + (mo === 'praticar' ? '-' + t : ''));
  $('topo').innerHTML = `<a class="voltar" href="${BASE}"><span aria-hidden="true">←</span>Voltar aos módulos</a><h1>${m.nome}</h1><div class="tabs" role="tablist" aria-label="Modo de estudo">${MODOS.map(([v, t]) => `<button role="tab" data-m="${v}" aria-selected="${v === modo}">${t}${v === 'erros' ? '<span id="qe"></span>' : ''}</button>`).join('')}</div>`;
  $('topo').querySelector('.tabs').onclick = e => { const b = e.target.closest('button'); if (b) ir(b.dataset.m, top.id); };
  const comTopicos = modo === 'aprender' || modo === 'praticar';
  $('tela').innerHTML = `${comTopicos ? '<section class="card"><h2>Assuntos, na ordem de estudo</h2><div class="chips" id="chips"></div></section>' : ''}${modo === 'aprender' ? '<section class="card texto" id="texto"></section><section class="card" id="extra"></section>' : ''}<section class="card" id="area"></section>`;
  const conta = () => { const n = TI.listaErros().length; $('qe').textContent = n ? ` (${n})` : ''; };
  const chips = () => { $('chips').innerHTML = T.map((t, i) => { const p = TI.pct(t.id); const d = `${i + 1}. ${t.nome}${p ? `<small>${p.p}%</small>` : ''}`; return modo === 'aprender' ? `<a href="${aula(t.id)}"${t === top ? ' aria-current="page"' : ''}>${d}</a>` : `<button type="button" data-t="${t.id}" aria-pressed="${t === top}">${d}</button>`; }).join(''); const s = $('chips').querySelector('[aria-pressed=true],[aria-current]'); $('chips').scrollLeft = s.offsetLeft - $('chips').offsetLeft - 12; };
  const area = $('area'); conta();
  if (comTopicos) { chips(); $('chips').onclick = e => { const b = e.target.closest('button'); if (b) ir(modo, b.dataset.t); }; }
  if (modo === 'aprender') {
    $('texto').innerHTML = `<h2>${top.nome}</h2>${top.texto}${rodape(top)}`;
    $('extra').hidden = !top.extra; if (top.extra) top.extra($('extra'));
    area.innerHTML = `<h2>Questão resolvida passo a passo</h2><div id="ex"></div><div class="acts"><button type="button" class="go" id="agora">Praticar ${top.nome}</button></div>`;
    TI.exemplo($('ex'), () => top.geradores && Math.random() < .6 ? TI.gerada(top, 2) : TI.pick(top.banco));
    $('agora').onclick = () => ir('praticar', top.id);
  } else if (modo === 'praticar') {
    const roda = () => TI.praticar(area, { lista: TI.sortear(top, 8), titulo: top.nome, novo: roda, fim: () => { chips(); conta();
      if (T[k + 1]) { const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Próximo assunto: ' + T[k + 1].nome; b.onclick = () => ir('aprender', T[k + 1].id); area.querySelector('.acts').append(b); } } });
    roda();
  } else if (modo === 'simulado') {
    const gerar = () => { const um = t => t.geradores && Math.random() < .6 ? TI.gerada(t, TI.rnd(1, 3)) : TI.pick(t.banco), out = [], ids = new Set();
      const poe = t => { for (let i = 0; i < 40; i++) { const q = um(t); if (!ids.has(q.id)) { ids.add(q.id); out.push(q); return; } } };
      TI.embaralhar(T).forEach(poe); TI.embaralhar(T).slice(0, Math.max(0, 15 - T.length)).forEach(poe); return TI.embaralhar(out).slice(0, 15); };
    TI.simulado(area, { gerar, chave: 'mod' + m.n, irPara: t => ir('aprender', t), fim: conta });
  } else {
    const roda = () => { const l = TI.listaErros().slice(0, 10); conta();
      if (!l.length) { area.innerHTML = '<h2>Meus erros</h2><p>Nada para revisar agora. As questões que você errar ou marcar como "não sei" aparecem aqui e só saem depois de 2 acertos.</p>'; return; }
      TI.praticar(area, { lista: l, titulo: 'Revisão dos erros', novo: roda, rotulo: 'Continuar a revisão', fim: conta }); };
    roda();
  }
}

function rota() {
  ultimo = location.href;
  const [a, modo, id] = location.hash.slice(1).split('-'), tem = (x, t) => x.topicos.some(y => y.id === t);
  const m = TI.modulos.find(x => 'm' + x.n === a && (!id || tem(x, id))) || (id && TI.modulos.find(x => tem(x, id)));
  if (m && modo !== 'aprender' && MODOS.some(x => x[0] === modo)) {
    if (location.pathname !== BASE) history.replaceState(null, '', BASE + location.hash);
    document.title = `${m.nome} | ELNY Informática`; tela(m, modo, id);
  } else {
    const nome = location.pathname.slice(BASE.length).split('/')[0];
    const t = m && modo === 'aprender' ? id || m.topicos[0].id : Object.keys(ENDERECOS).find(k => ENDERECOS[k] === nome), mt = t && TI.modulos.find(x => tem(x, t));
    if (mt) {
      if (location.pathname + location.hash !== aula(t)) history.replaceState(null, '', aula(t));
      document.title = `${mt.topicos.find(x => x.id === t).nome} | ${mt.nome} | ELNY Informática`; tela(mt, 'aprender', t);
    } else { document.title = 'ELNY Informática'; inicio(); }
  }
  ultimo = location.href;
}
let ultimo = '';
const mudou = () => { if (location.href !== ultimo) { rota(); window.scrollTo(0, 0); } };
window.addEventListener('popstate', mudou);
window.addEventListener('hashchange', mudou);
// links para aulas e para a lista de módulos abrem sem recarregar a página
document.addEventListener('click', e => {
  const l = e.target.closest && e.target.closest('a[href^="' + BASE + '"]');
  if (!l || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || l.target) return;
  e.preventDefault(); abrir(l.getAttribute('href'));
});
rota();
}
