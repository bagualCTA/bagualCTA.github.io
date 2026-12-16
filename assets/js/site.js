/* Site do CTA: gráficos desenhados a partir de dados.js, menu que marca a seção atual e o fluxo que entra passo a
   passo. Sem dependências. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const D = window.DADOS;
  const NS = 'http://www.w3.org/2000/svg';
  const nf = (v, c = 0) => new Intl.NumberFormat('pt-BR', { minimumFractionDigits: c, maximumFractionDigits: c }).format(v);
  const $ = s => document.querySelector(s);
  function el(tag, at = {}, pai, txt) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(at)) e.setAttribute(k, v);
    if (txt != null) e.textContent = txt;
    if (pai) pai.appendChild(e);
    return e;
  }
  function sv(tag, at = {}, pai, txt) {
    const e = document.createElementNS(NS, tag);
    if (tag === 'text' && !('fill' in at)) e.setAttribute('fill', '#182f44');
    for (const [k, v] of Object.entries(at)) e.setAttribute(k, v);
    if (txt != null) e.textContent = txt;
    if (pai) pai.appendChild(e);
    return e;
  }
  function svg(pai, w, h, rotulo) {
    const s = sv('svg', { viewBox: `0 0 ${w} ${h}`, class: 'grafico', role: 'img', 'aria-label': rotulo || '' }, pai);
    return s;
  }
  const COR = { tinta: '#182f44', azul: '#234866', azulC: '#d5dee8', ia: '#c03d09', iaT: '#a33307', iaC: '#f6ddd0', cinza: '#55606b', fio: '#c9cbc6', cartao: '#fcfbf8' };

  /* ---- números soltos no texto ---- */
  document.querySelectorAll('[data-dado]').forEach(e => {
    const k = e.dataset.dado;
    if (k === 'data') e.textContent = D.rodada.data;
    if (k === 'declararamIA') e.textContent = `${D.rodada.declararamIA[0]} de ${D.rodada.declararamIA[1]}`;
  });

  /* ---- calendário da rodada de 2026: catorze dias vazios e os pareceres todos no último ---- */
  const cal = $('.calendario');
  if (cal) for (let i = 0; i < 14; i++) el('i', i === 13 ? { class: 'cheio' } : {}, cal);

  /* ---- 199 links, 14 perdidos (posições espalhadas por um gerador fixo, sempre as mesmas) ---- */
  const lk = $('#links');
  if (lk) {
    const L = D.levantamento;
    let semente = 7;
    const rnd = () => { semente = (semente * 1103515245 + 12345) % 2147483648; return semente / 2147483648; };
    const perdidos = new Set();
    while (perdidos.size < L.perdidos) perdidos.add(Math.floor(rnd() * L.comLink));
    for (let i = 0; i < L.comLink; i++) el('i', perdidos.has(i) ? { class: 'perdido', title: 'link que não abria' } : {}, lk);
  }

  /* ---- Delta-XMSS: 5,7 milhões contra cerca de 6,9 bilhões de ciclos, com quebra de escala ---- */
  const esc = $('#escala');
  if (esc) {
    const s = svg(esc, 640, 190, '');
    const x0 = 10, larg = 600;
    sv('text', { x: x0, y: 24, 'font-size': 18, 'font-weight': 600 }, s, 'Artigo');
    sv('rect', { x: x0, y: 34, width: 6, height: 34, rx: 3, fill: COR.tinta }, s);
    sv('text', { x: x0 + 18, y: 58, 'font-size': 22, 'font-weight': 800 }, s, '5,7 milhões de ciclos');
    sv('text', { x: x0, y: 106, 'font-size': 18, 'font-weight': 600, fill: COR.iaT }, s, 'Medido pela IA, com a compilação do README');
    sv('rect', { x: x0, y: 116, width: larg, height: 34, rx: 4, fill: COR.ia }, s);
    /* quebra: a barra seguiria muito além da largura */
    sv('path', { d: `M${x0 + larg - 70} 110 l14 0 l-10 46 l-14 0 z`, fill: COR.cartao }, s);
    sv('text', { x: x0 + 14, y: 141, 'font-size': 22, 'font-weight': 800, fill: '#fff' }, s, 'cerca de 6,9 bilhões de ciclos');
    sv('text', { x: x0, y: 182, 'font-size': 15, fill: COR.cinza }, s, 'escala linear; a barra laranja passa da largura do quadro');
  }

  /* ---- prova de conceito ---- */
  const poc = $('#poc');
  if (poc) D.poc.filter(p => p.nome !== 'Delta-XMSS').forEach(p => {
    const a = el('article', {}, poc);
    el('span', { class: 'poc-min' }, a, `${p.min} min`);
    const b = el('b', {}, a, p.nome + ' ');
    el('span', { class: 'origem' }, b, p.origem);
    el('p', {}, a, p.texto.charAt(0).toUpperCase() + p.texto.slice(1) + '.');
  });

  /* ---- funil: da turma ao parecer, com marcas contáveis ---- */
  const fu = $('#funil');
  if (fu) {
    const R = D.rodada;
    const etapas = [
      { n: R.alunos, rot: 'alunos na turma', tipo: 'pessoa', cor: COR.azul },
      { n: R.artefatos, rot: 'artefatos submetidos', tipo: 'caixa', cor: COR.tinta },
      { n: R.execucoes, rot: 'execuções da IA em VM', tipo: 'vm', cor: COR.ia },
      { n: R.pareceres, rot: 'pareceres de revisores', tipo: 'folha', cor: COR.azul },
      { n: R.versoesNovas, rot: 'artefatos com versão nova', tipo: 'v2', cor: COR.tinta },
    ];
    const W = 1200, H = 250, colW = W / etapas.length;
    const s = svg(fu, W, H, '');
    etapas.forEach((e, k) => {
      const cx = k * colW + 12;
      sv('text', { x: cx, y: 58, 'font-size': 58, 'font-weight': 900, 'font-stretch': '118%', fill: e.cor === COR.ia ? COR.iaT : e.cor, style: 'font-stretch:118%' }, s, String(e.n));
      sv('text', { x: cx, y: 88, 'font-size': 18, 'font-weight': 600 }, s, e.rot);
      const porLinha = 8, t = 20, g = 5;
      for (let i = 0; i < e.n; i++) {
        const x = cx + (i % porLinha) * (t + g), y = 108 + Math.floor(i / porLinha) * (t + g);
        if (e.tipo === 'pessoa') { sv('circle', { cx: x + t / 2, cy: y + 6, r: 5, fill: e.cor }, s); sv('path', { d: `M${x + 2} ${y + t} q${t / 2 - 2} -14 ${t - 4} 0`, fill: e.cor }, s); }
        else if (e.tipo === 'vm') { sv('rect', { x, y, width: t, height: t - 4, rx: 3, fill: COR.cartao, stroke: e.cor, 'stroke-width': 2.5 }, s); sv('path', { d: `M${x + 7} ${y + 4} l8 5 l-8 5 z`, fill: e.cor }, s); }
        else if (e.tipo === 'folha') { sv('rect', { x: x + 2, y, width: t - 4, height: t, rx: 2, fill: e.cor }, s); sv('path', { d: `M${x + 6} ${y + 7} h8 M${x + 6} ${y + 12} h8`, stroke: '#fff', 'stroke-width': 2 }, s); }
        else if (e.tipo === 'v2') { sv('rect', { x, y: y + 2, width: t, height: t - 4, rx: 4, fill: e.cor }, s); sv('text', { x: x + t / 2, y: y + 14, 'font-size': 10, 'font-weight': 800, fill: '#fff', 'text-anchor': 'middle' }, s, 'v2'); }
        else sv('rect', { x, y, width: t, height: t, rx: 4, fill: e.cor }, s);
      }
      if (k < etapas.length - 1) sv('path', { d: `M${(k + 1) * colW - 26} 40 l14 0 m-6 -6 l6 6 l-6 6`, stroke: COR.cinza, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' }, s);
    });
  }

  /* ---- concordância por selo ---- */
  const co = $('#concordancia');
  if (co) D.concordancia.forEach(c => {
    const col = el('div', { class: 'selo-col' }, co);
    const cab = el('div', { class: 'selo-cab' }, col);
    el('img', { src: `assets/img/selos/sbseg2027-selo-${c.selo}.png`, alt: '' }, cab);
    el('b', {}, cab, c.nome);
    [['ia', 'IA', 'revisor', c.ia], ['rev', 'revisor', 'revisor', c.rev]].forEach(([k, a, b, [iguais, total]]) => {
      const rot = el('div', { class: 'fileira-rot' }, col);
      const quem = el('span', {}, rot);
      el('span', { class: 'pil ' + (a === 'IA' ? 'pil-ia' : 'pil-h') }, quem, a);
      quem.appendChild(document.createTextNode(' e '));
      el('span', { class: 'pil pil-h' }, quem, b);
      el('span', { class: 'frac' }, rot, `${iguais} de ${total}`);
      const q = el('div', { class: 'quadros', role: 'img', 'aria-label': `${a} e ${b}: mesmo veredito em ${iguais} de ${total}` }, col);
      for (let i = 0; i < total; i++) el('i', i < iguais ? {} : { class: 'dif' }, q);
    });
    if (c.nota) el('p', { class: 'nota-selo' }, col, c.nota.charAt(0).toUpperCase() + c.nota.slice(1) + '.');
  });

  /* ---- execuções: um ponto por execução concluída, com a mediana ---- */
  const po = $('#pontos');
  if (po) {
    const W = 560, H = 150, x0 = 20, x1 = 540, max = 120;
    const X = m => x0 + (x1 - x0) * m / max;
    const s = svg(po, W, H, '');
    sv('line', { x1: x0, y1: 92, x2: x1, y2: 92, stroke: COR.tinta, 'stroke-width': 2.5 }, s);
    [0, 30, 60, 90, 120].forEach(m => { sv('line', { x1: X(m), y1: 92, x2: X(m), y2: 99, stroke: COR.tinta, 'stroke-width': 2 }, s); sv('text', { x: X(m), y: 120, 'font-size': 15, 'text-anchor': 'middle', fill: COR.cinza }, s, `${m} min`); });
    /* pontos empilhados quando caem perto */
    const usados = [];
    D.execucoes.map(e => e[0]).sort((a, b) => a - b).forEach(m => {
      const x = X(m); let y = 78;
      while (usados.some(([ux, uy]) => Math.abs(ux - x) < 13 && Math.abs(uy - y) < 13)) y -= 14;
      usados.push([x, y]);
      sv('circle', { cx: x, cy: y, r: 6.5, fill: COR.ia }, s);
    });
    const xm = X(D.medianaExec.min);
    sv('line', { x1: xm, y1: 6, x2: xm, y2: 92, stroke: COR.tinta, 'stroke-width': 2, 'stroke-dasharray': '4 4' }, s);
    sv('text', { x: xm + 8, y: 18, 'font-size': 16, 'font-weight': 800 }, s, `típica: ${nf(D.medianaExec.min, 1)} min`);
    sv('text', { x: x1, y: 146, 'font-size': 14, 'text-anchor': 'end', fill: COR.cinza }, s, `${D.rodada.concluidas} execuções concluídas`);
  }

  /* ---- custo da rodada ---- */
  const cu = $('#custo');
  if (cu) {
    const C = D.custoTotal, W = 560, H = 96, x0 = 0, larg = 560;
    const s = svg(cu, W, H, '');
    sv('text', { x: 0, y: 22, 'font-size': 18, 'font-weight': 800 }, s, `Rodada inteira: ${nf(C.total, 2)} dólares em preço de API`);
    const wl = larg * C.leituras / C.total;
    sv('rect', { x: x0, y: 34, width: wl - 3, height: 30, rx: 4, fill: COR.iaC, stroke: COR.ia, 'stroke-width': 2 }, s);
    sv('rect', { x: x0 + wl, y: 34, width: larg - wl, height: 30, rx: 4, fill: COR.ia }, s);
    sv('text', { x: 8, y: 55, 'font-size': 15, 'font-weight': 700, fill: COR.iaT }, s, `leituras ${nf(C.leituras, 2)}`);
    sv('text', { x: x0 + wl + 8, y: 55, 'font-size': 15, 'font-weight': 700, fill: '#fff' }, s, `execuções ${nf(C.execucoes, 2)}`);
    sv('text', { x: 0, y: 88, 'font-size': 14, fill: COR.cinza }, s, `${D.rodada.leituras} leituras prévias e ${D.rodada.concluidas} execuções; a conta usada foi a assinatura cedida pelo professor`);
  }

  /* ---- ritmo por dia ---- */
  const di = $('#dias');
  if (di) {
    const W = 560, H = 210, x0 = 10, y0 = 160, n = D.dias.length, passo = (W - 20) / n, esc = 22;
    const s = svg(di, W, H, '');
    D.dias.forEach(([dia, sub, par], i) => {
      const x = x0 + i * passo;
      if (sub) { sv('rect', { x, y: y0 - sub * esc, width: passo / 2 - 2, height: sub * esc, rx: 2, fill: COR.tinta }, s); sv('text', { x: x + passo / 4 - 1, y: y0 - sub * esc - 6, 'font-size': 13, 'font-weight': 800, 'text-anchor': 'middle' }, s, String(sub)); }
      if (par) { sv('rect', { x: x + passo / 2, y: y0 - par * esc, width: passo / 2 - 2, height: par * esc, rx: 2, fill: COR.azul, opacity: .55 }, s); sv('text', { x: x + passo * 3 / 4, y: y0 - par * esc - 6, 'font-size': 13, 'font-weight': 800, 'text-anchor': 'middle', fill: COR.azul }, s, String(par)); }
      if (i % 2 === 0) sv('text', { x: x + passo / 2, y: y0 + 20, 'font-size': 12, 'text-anchor': 'middle', fill: COR.cinza }, s, dia);
    });
    sv('line', { x1: x0, y1: y0, x2: W - 10, y2: y0, stroke: COR.tinta, 'stroke-width': 2 }, s);
    sv('rect', { x: x0, y: 192, width: 14, height: 14, rx: 2, fill: COR.tinta }, s); sv('text', { x: x0 + 20, y: 204, 'font-size': 14 }, s, 'submissões');
    sv('rect', { x: x0 + 130, y: 192, width: 14, height: 14, rx: 2, fill: COR.azul, opacity: .55 }, s); sv('text', { x: x0 + 150, y: 204, 'font-size': 14 }, s, 'pareceres');
  }

  /* ---- os números em lista (alternativa em texto aos gráficos) ---- */
  const ld = $('#lista-dados');
  if (ld) {
    const R = D.rodada, Q = R.reivindicacoes, V = R.desvios, L = D.levantamento;
    [
      [R.alunos, 'alunos na turma, cada um autor de um artigo do SBSeg 2026 e revisor de pelo menos dois artefatos'],
      [R.artefatos, 'artefatos submetidos'],
      [R.leituras, 'leituras prévias da IA (mediana de 2,5 min e 0,85 dólar)'],
      [R.execucoes, `execuções da IA em VM (${R.concluidas} concluídas; uma espera na fila porque pede 40 GB de RAM)`],
      [Q.ok + Q.parcial + Q.julgar + Q.fora, `reivindicações conferidas pela IA: ${Q.ok} conferem, ${Q.parcial} em parte, ${Q.julgar} pedem julgamento humano, ${Q.fora} fora da margem`],
      [V.D1 + V.D2 + V.D3, `desvios registrados pela IA: ${V.D1} correções triviais, ${V.D2} contornos, ${V.D3} insumos externos`],
      [R.pareceres, `pareceres enviados por ${R.revisoresComParecer} revisores`],
      [`${R.declararamIA[0]} de ${R.declararamIA[1]}`, 'pareceres em que o revisor declarou ter usado IA'],
      [R.versoesNovas, 'artefatos com versão nova durante a rodada'],
      [R.emails, 'e-mails do sistema (convites, entradas, instruções e lembretes)'],
      [`${L.perdidos} de ${L.comLink}`, `links de artefatos com selo que não abriam em ${L.data} (${L.eventos} eventos)`],
    ].forEach(([n, t]) => { el('dt', {}, ld, String(n)); el('dd', {}, ld, t); });
  }

  /* ---- fluxo: passos entram um a um quando aparecem ---- */
  const fl = $('#fluxos');
  if (fl) {
    fl.querySelectorAll('.fluxo').forEach(f => f.querySelectorAll('li').forEach((li, i) => li.style.setProperty('--i', i)));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { fl.classList.add('visivel'); io.disconnect(); } }), { threshold: 0.2 });
      io.observe(fl);
    } else fl.classList.add('visivel');
  }

  /* ---- menu: marca a seção atual ---- */
  const links = [...document.querySelectorAll('.menu a')];
  const alvos = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window && alvos.length) {
    const vis = new Map();
    const io2 = new IntersectionObserver(es => {
      es.forEach(e => vis.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0));
      let melhor = null, r = 0;
      alvos.forEach(a => { const v = vis.get(a.id) || 0; if (v > r) { r = v; melhor = a.id; } });
      links.forEach(a => a.setAttribute('aria-current', a.getAttribute('href') === '#' + melhor ? 'true' : 'false'));
    }, { threshold: [0, 0.15, 0.3, 0.5, 0.75, 1], rootMargin: '-80px 0px -35% 0px' });
    alvos.forEach(a => io2.observe(a));
  }
})();
