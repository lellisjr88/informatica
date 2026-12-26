/* Motor de questões — ELNY Informática
   Questão (item): { id, top, nv:1..3, q:html, alts:[{t, c:true} | {t, p:'por que está errada'}], passos:[html], mac:'para memorizar' }
   As alternativas são embaralhadas ao mostrar: nunca escreva "a alternativa B" num comentário.
   As chaves do localStorage começam com "ti-", para não misturar com o app de matemática (mesmo endereço no GitHub Pages). */
'use strict';
const TI = (() => {
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[rnd(0, a.length - 1)];
  const embaralhar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmt = (n, k = 2) => n.toLocaleString('pt-BR', { maximumFractionDigits: k });
  // certo ou errado aparece sempre nessa ordem; as demais alternativas são embaralhadas
  const mistura = alts => alts.length === 2 ? alts.slice().sort((a, b) => a.t.localeCompare(b.t)) : embaralhar(alts);
  const mmss = s => String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');

  const memoria = {}; // reserva quando o navegador bloqueia o armazenamento
  const guarda = {
    get(k, d) { let v = null; try { v = JSON.parse(localStorage.getItem('ti-' + k)); } catch (e) { /* sem armazenamento */ } if (v == null) v = memoria[k]; return v == null ? d : v; }, // sem "??": navegadores antigos não abrem o script
    set(k, v) { memoria[k] = v; try { localStorage.setItem('ti-' + k, JSON.stringify(v)); } catch (e) { } }
  };

  // ---------- módulos ----------
  // O "1-" no código da questão é fixo: assim o assunto pode mudar de módulo sem perder o progresso de ninguém.
  const modulos = [];
  function modulo(m) {
    m.topicos.forEach(t => {
      t.banco = (t.banco || []).map(([nv, q, certa, erradas, passos, mac], i) => ({
        id: `1-${t.id}-${i + 1}`, top: t.id, nv, q, passos, mac,
        alts: [{ t: certa, c: true }, ...erradas.map(([t, p]) => ({ t, p }))]
      }));
    });
    modulos.push(m);
  }
  const topico = id => modulos.flatMap(m => m.topicos).find(t => t.id === id);
  const questao = id => modulos.flatMap(m => m.topicos).flatMap(t => t.banco).find(q => q.id === id);

  // questão de cálculo: o gerador entrega { nv, q, certa, erradas:[[texto, porquê]], passos, mac }
  function gerada(t, nv) {
    const g = pick(t.geradores)(nv), vistos = new Set([g.certa]), er = [];
    for (const e of g.erradas) if (!vistos.has(e[0]) && er.length < 3) { vistos.add(e[0]); er.push({ t: e[0], p: e[1] }); }
    return { id: 'g-' + t.id + '-' + g.q.replace(/<[^>]+>/g, '').replace(/\s+/g, ' '), top: t.id, nv, q: g.q, passos: g.passos, mac: g.mac, alts: [{ t: g.certa, c: true }, ...er], gerada: true };
  }

  // ---------- sorteio: primeiro as erradas e as nunca vistas, depois as já acertadas; do fácil ao difícil ----------
  function sortear(t, n) {
    const vistas = guarda.get('vistas', {}), erros = guarda.get('erros', {});
    const peso = q => erros[q.id] ? 0 : !vistas[q.id] ? 1 : 2;
    const banco = embaralhar(t.banco).sort((a, b) => peso(a) - peso(b));
    const g = t.geradores ? Math.max(n - banco.length, Math.round(n * .6)) : 0;
    const out = banco.slice(0, n - g), ids = new Set();
    for (let i = 0, k = 0; i < g && k < 400; k++) { const q = gerada(t, 1 + Math.floor(i * 3 / g)); if (ids.has(q.id)) continue; ids.add(q.id); out.push(q); i++; }
    return out.sort((a, b) => a.nv - b.nv);
  }

  // ---------- progresso ----------
  // r: 'ok' | 'erro' | 'ns' (não sei)
  function registrar(it, r) {
    const p = guarda.get('progresso', {}), t = p[it.top] || { a: 0, e: 0, ns: 0 };
    t[r === 'ok' ? 'a' : r === 'erro' ? 'e' : 'ns']++; p[it.top] = t; guarda.set('progresso', p);
    if (!it.gerada) { const v = guarda.get('vistas', {}); v[it.id] = 1; guarda.set('vistas', v); }
    const e = guarda.get('erros', {});
    if (r !== 'ok') e[it.id] = { falta: 2, em: Date.now(), ...(it.gerada ? { it } : {}) };
    else if (e[it.id] && --e[it.id].falta <= 0) delete e[it.id];
    guarda.set('erros', e);
  }
  const pct = id => { const t = guarda.get('progresso', {})[id]; const n = t ? t.a + t.e + t.ns : 0; return n ? { p: Math.round(t.a / n * 100), n } : null; };
  const listaErros = () => Object.entries(guarda.get('erros', {})).sort((a, b) => a[1].em - b[1].em).map(([id, v]) => v.it || questao(id)).filter(Boolean);

  // ---------- desenho da questão ----------
  const L = 'ABCDE';
  let uid = 0;
  const alternativas = (alts, nome) => `<fieldset class="alts"><legend hidden>Alternativas</legend>${alts.map((a, i) =>
    `<label class="alt"><input type="radio" name="${nome}" value="${i}"><b>${L[i]}</b><span>${a.t}</span></label>`).join('')}</fieldset>`;
  // alternativas já corrigidas; esc = índice escolhido (ou -1)
  const corrigidas = (alts, esc) => `<div class="alts">${alts.map((a, i) =>
    `<div class="alt fim ${a.c ? 'certa' : i === esc ? 'errada' : ''}"><span aria-hidden="true">${a.c ? '✓' : i === esc ? '✗' : ''}</span><b>${L[i]}</b><span>${a.t}${a.c ? ' <em>(correta)</em>' : `${i === esc ? ' <em>(sua resposta)</em>' : ''}<small>${a.p}</small>`}</span></div>`).join('')}</div>`;
  const comentario = it => `<ol class="pp">${it.passos.map(p => `<li>${p}</li>`).join('')}</ol>${it.mac ? `<p class="macete"><b>Para memorizar:</b> ${it.mac}</p>` : ''}`;
  const topoTela = el => { const y = el.getBoundingClientRect().top; if (y < 0) window.scrollTo({ top: y + scrollY - 12 }); };

  // ---------- diagnóstico por assunto ----------
  function diagnostico(resp) {
    const m = new Map();
    resp.forEach(({ it, r }) => { const x = m.get(it.top) || { ok: 0, ns: 0, n: 0 }; x.n++; if (r === 'ok') x.ok++; if (r === 'ns') x.ns++; m.set(it.top, x); });
    return [...m].map(([id, x]) => ({ id, nome: topico(id).nome, ...x, p: Math.round(x.ok / x.n * 100) })).sort((a, b) => a.p - b.p);
  }
  const barras = d => `<div class="diag">${d.map(x => `<div><b>${x.nome}</b><span>${x.ok}/${x.n}${x.ns ? ` · ${x.ns} não sei` : ''}</span><div class="bar ${x.p < 50 ? 'f' : x.p < 80 ? 'm' : 'b'}"><i style="width:${Math.max(x.p, 3)}%"></i></div></div>`).join('')}</div>`;

  // ---------- PRATICAR: uma questão por vez, com comentário na hora ----------
  function praticar(el, { lista, titulo, novo, rotulo = 'Mais questões', fim }) {
    let i = 0; const resp = [];
    const pergunta = () => {
      const it = lista[i], alts = mistura(it.alts), nome = 'q' + (++uid);
      el.innerHTML = `<div class="topoq"><span>${titulo}</span><span>${i + 1} de ${lista.length}</span></div>
        <div class="bar"><i style="width:${i / lista.length * 100}%"></i></div>
        <form><p class="enun">${it.q}</p>${alternativas(alts, nome)}
        <div class="acts"><button class="go">Responder</button><button type="button" class="ns">Não sei</button></div>
        <p class="msg mau" role="alert"></p></form>`;
      const f = el.querySelector('form');
      const corrige = (r, esc) => {
        resp.push({ it, r }); registrar(it, r);
        const ult = i + 1 === lista.length;
        f.innerHTML = `<p class="enun">${it.q}</p>${corrigidas(alts, esc)}
          <div class="coment" tabindex="-1"><h3 class="${r === 'ok' ? 'bom' : r === 'erro' ? 'mau' : ''}">${r === 'ok' ? 'Acertou!' : r === 'erro' ? 'Errou. Veja o raciocínio:' : 'Tudo bem não saber. Vamos por partes:'}</h3>${comentario(it)}
          <div class="acts"><button type="button" class="go">${ult ? 'Ver resultado' : 'Próxima questão'}</button></div></div>`;
        f.querySelector('.go').onclick = () => { i++; ult ? resultado() : pergunta(); topoTela(el); };
        f.querySelector('.coment').focus({ preventScroll: true });
        f.querySelector('.coment').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      };
      f.onsubmit = e => { e.preventDefault(); const c = f.querySelector('input:checked'); if (!c) { const m = f.querySelector('.msg'); if (m) m.textContent = 'Escolha uma alternativa ou toque em "Não sei".'; return; } corrige(alts[+c.value].c ? 'ok' : 'erro', +c.value); };
      f.querySelector('.ns').onclick = () => corrige('ns', -1);
    };
    const resultado = () => {
      const ok = resp.filter(x => x.r === 'ok').length, ns = resp.filter(x => x.r === 'ns').length, n = resp.length;
      el.innerHTML = `<h2>Resultado</h2><div class="placar"><span class="big">${ok}/${n}</span><p>${ok === n ? 'Perfeito! Pode ir para o próximo assunto.' : ok >= n * .8 ? 'Muito bem. Revise só o que errou.' : ok >= n * .5 ? 'Está no caminho. Releia o Aprender e faça outra rodada.' : 'Volte ao Aprender deste assunto antes de seguir. A base vem primeiro.'}${ns ? ` Você marcou "não sei" em ${ns}.` : ''}</p></div>
        ${new Set(resp.map(x => x.it.top)).size > 1 ? barras(diagnostico(resp)) : ''}
        ${ok < n ? `<p class="dica">O que você errou ou não sabia foi para a aba Meus erros e só sai de lá depois de 2 acertos.</p>` : ''}
        <div class="acts"><button type="button" class="go">${rotulo}</button></div>`;
      el.querySelector('.go').onclick = novo; if (fim) fim();
    };
    pergunta();
  }

  // ---------- SIMULADO: cronômetro, correção e diagnóstico só no fim ----------
  function simulado(el, { gerar, chave, irPara, fim }) {
    const rec = guarda.get('simulado', {})[chave];
    el.innerHTML = `<h2>Simulado do módulo</h2><p>15 questões de todos os assuntos, com cronômetro. A correção e o diagnóstico aparecem só no fim. Se não souber, marque "Não sei": o diagnóstico fica mais honesto do que com chute.</p>
      ${rec ? `<p>Seu melhor resultado: <b>${rec.ok}/${rec.n}</b> em <b>${mmss(rec.s)}</b>.</p>` : ''}<div class="acts"><button type="button" class="go">Começar</button></div>`;
    el.querySelector('.go').onclick = () => {
      const lista = gerar().map(it => ({ it, alts: mistura(it.alts) })), n = lista.length, resp = [], ini = Date.now();
      const seg = () => Math.floor((Date.now() - ini) / 1000);
      const timer = setInterval(() => { const r = el.querySelector('.relogio'); if (!r) return clearInterval(timer); r.textContent = mmss(seg()); }, 500);
      const pergunta = () => {
        const i = resp.length, { it, alts } = lista[i];
        el.innerHTML = `<div class="topoq"><span>Questão ${i + 1} de ${n}</span><span class="relogio">${mmss(seg())}</span></div><div class="bar"><i style="width:${i / n * 100}%"></i></div>
          <form><p class="enun">${it.q}</p>${alternativas(alts, 's' + (++uid))}<div class="acts"><button class="go">${i + 1 < n ? 'Próxima' : 'Terminar'}</button><button type="button" class="ns">Não sei</button></div><p class="msg mau" role="alert"></p></form>`;
        const segue = (r, esc) => { resp.push({ it, alts, r, esc }); resp.length < n ? pergunta() : termina(); topoTela(el); };
        el.querySelector('form').onsubmit = e => { e.preventDefault(); const c = el.querySelector('input:checked'); if (!c) { el.querySelector('.msg').textContent = 'Escolha uma alternativa ou toque em "Não sei".'; return; } segue(alts[+c.value].c ? 'ok' : 'erro', +c.value); };
        el.querySelector('.ns').onclick = () => segue('ns', -1);
      };
      const termina = () => {
        clearInterval(timer); const s = seg();
        resp.forEach(x => registrar(x.it, x.r));
        const ok = resp.filter(x => x.r === 'ok').length, ns = resp.filter(x => x.r === 'ns').length, d = diagnostico(resp);
        const fr = d.filter(x => x.p < 50), fo = d.filter(x => x.p >= 80);
        const todos = guarda.get('simulado', {}), melhor = !rec || ok > rec.ok || (ok === rec.ok && s < rec.s);
        if (melhor) { todos[chave] = { ok, n, s }; guarda.set('simulado', todos); }
        el.innerHTML = `<h2>Diagnóstico</h2><div class="placar"><span class="big">${ok}/${n}</span><p>Tempo: <b>${mmss(s)}</b> (${mmss(Math.round(s / n))} por questão). Erros: ${n - ok - ns}. Não sei: ${ns}.${melhor && rec ? ' <b>Novo recorde!</b>' : ''}</p></div>
          <p><b>Pontos fortes:</b> ${fo.map(x => x.nome).join('; ') || 'nenhum assunto com 80% ou mais ainda'}.</p>
          <p><b>Revisar primeiro:</b> ${fr.map(x => x.nome).join('; ') || 'nada abaixo de 50%'}.</p>${barras(d)}
          <div class="acts">${fr[0] ? `<button type="button" class="go rev">Revisar ${fr[0].nome}</button>` : ''}<button type="button" class="nv">Novo simulado</button></div>
          <h3 style="margin-top:22px">Correção comentada</h3>${resp.map((x, k) => `<details><summary>${x.r === 'ok' ? '✓' : x.r === 'ns' ? '–' : '✗'} Questão ${k + 1}: ${topico(x.it.top).nome}</summary><p class="enun">${x.it.q}</p>${corrigidas(x.alts, x.esc)}<div class="coment">${comentario(x.it)}</div></details>`).join('')}`;
        const r = el.querySelector('.rev'); if (r) r.onclick = () => irPara(fr[0].id);
        el.querySelector('.nv').onclick = () => simulado(el, { gerar, chave, irPara, fim });
        if (fim) fim();
      };
      pergunta();
    };
  }

  // ---------- APRENDER: questão resolvida, um passo de cada vez ----------
  function exemplo(el, gerar) {
    let it, alts, k;
    const des = () => {
      const fim = k >= it.passos.length;
      el.innerHTML = `<p class="enun">${it.q}</p>${fim ? corrigidas(alts, -1) : `<div class="alts">${alts.map((a, i) => `<div class="alt fim"><span></span><b>${L[i]}</b><span>${a.t}</span></div>`).join('')}</div>`}
        <ol class="pp" aria-live="polite" style="margin-top:14px">${it.passos.slice(0, k).map((p, i) => `<li${i === k - 1 ? ' class="novo"' : ''}>${p}</li>`).join('')}</ol>${fim && it.mac ? `<p class="macete"><b>Para memorizar:</b> ${it.mac}</p>` : ''}
        <div class="acts">${fim ? '' : `<button type="button" class="go">${k ? 'Próximo passo' : 'Mostrar o 1º passo'}</button>`}<button type="button" class="outro">Outro exemplo</button></div>`;
      const g = el.querySelector('.go'); if (g) g.onclick = () => { k++; des(); (el.querySelector('.go') || el.querySelector('.outro')).focus({ preventScroll: true }); };
      el.querySelector('.outro').onclick = novo;
    };
    const novo = () => { const ant = it && it.id; for (let t = 0; t < 20; t++) { it = gerar(); if (it.id !== ant) break; } alts = mistura(it.alts); k = 0; des(); };
    novo();
  }

  // ---------- recurso: classificar itens em grupos ----------
  // itens: [[texto, índice do grupo, explicação]...]
  function classificar(el, titulo, grupos, itens) {
    const fila = embaralhar(itens); let i = 0, ok = 0;
    const des = () => {
      if (i === fila.length) { el.innerHTML = `<h2>${titulo}</h2><p><b>${ok} de ${fila.length}</b> na primeira tentativa.</p><button type="button" class="btn">Jogar de novo</button>`; el.querySelector('.btn').onclick = () => classificar(el, titulo, grupos, itens); return; }
      const [t, g, ex] = fila[i];
      el.innerHTML = `<h2>${titulo}</h2><p class="dica">Item ${i + 1} de ${fila.length}. Toque no grupo certo.</p><p class="enun">${t}</p><div class="chips">${grupos.map((x, k) => `<button type="button" data-k="${k}">${x}</button>`).join('')}</div><p class="msg" role="status"></p>`;
      el.querySelector('.chips').onclick = e => {
        const b = e.target.closest('button'); if (!b) return; const certo = +b.dataset.k === g; if (certo) ok++;
        el.querySelector('.chips').outerHTML = '';
        const m = el.querySelector('.msg'); m.className = 'msg ' + (certo ? 'bom' : 'mau'); m.textContent = certo ? 'Certo: ' + grupos[g] + '.' : 'Não: é ' + grupos[g] + '.';
        m.insertAdjacentHTML('afterend', `<p>${ex}</p><button type="button" class="btn go">${i + 1 < fila.length ? 'Próximo item' : 'Ver resultado'}</button>`);
        const p = el.querySelector('.btn'); p.onclick = () => { i++; des(); }; p.focus({ preventScroll: true });
      };
    };
    des();
  }

  // ---------- atalhos para escrever os módulos ----------
  // questão de certo ou errado
  const ce = (nv, frase, certo, passos, mac) => [nv, `Certo ou errado? ${frase}`, certo ? 'Certo' : 'Errado', [[certo ? 'Errado' : 'Certo', certo ? 'A frase está correta. Veja o raciocínio abaixo.' : 'A frase tem um erro. Veja o raciocínio abaixo.']], passos, mac];
  const tab = (cab, lin) => `<div class="rola"><table><thead><tr>${cab.map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${lin.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  // ---------- recurso: tocar nas etapas na ordem certa ----------
  function ordenar(el, titulo, etapas) {
    let prox = 0;
    el.innerHTML = `<h2>${titulo}</h2><p class="dica">Toque nas etapas na ordem em que acontecem.</p><div class="ordem">${embaralhar(etapas.map((t, i) => [t, i])).map(([t, i]) => `<button type="button" data-i="${i}"><span></span><span>${t}</span></button>`).join('')}</div><p class="msg" role="status"></p><button type="button" class="btn">Embaralhar de novo</button>`;
    const msg = el.querySelector('.msg');
    el.querySelector('.ordem').onclick = e => {
      const b = e.target.closest('button'); if (!b || b.classList.contains('ok')) return;
      el.querySelectorAll('.nao').forEach(x => x.classList.remove('nao'));
      if (+b.dataset.i === prox) { b.classList.add('ok'); b.firstChild.textContent = ++prox + 'º'; msg.className = 'msg bom'; msg.textContent = prox === etapas.length ? 'Sequência completa!' : ''; }
      else { b.classList.add('nao'); msg.className = 'msg mau'; msg.textContent = 'Ainda não: falta uma etapa antes dessa.'; }
    };
    el.querySelector('.btn').onclick = () => ordenar(el, titulo, etapas);
  }

  return { rnd, pick, embaralhar, fmt, guarda, modulo, modulos, topico, gerada, sortear, pct, listaErros, praticar, simulado, exemplo, ordenar, classificar, ce, tab };
})();
if (typeof module !== 'undefined') module.exports = TI;
