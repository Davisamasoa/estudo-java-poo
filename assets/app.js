/* Estudo Java POO: motor do site (sem dependências) */
(function () {
  'use strict';

  const MODULES = window.MODULES || [];
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || '';
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ejp:' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ejp:' + k, JSON.stringify(v)); } catch (e) {} }
  };
  window.EJP_STORE = store;

  /* ---------- tema ---------- */
  const savedTheme = store.get('tema', null);
  if (savedTheme) document.documentElement.dataset.theme = savedTheme;
  else if (matchMedia('(prefers-color-scheme: dark)').matches) document.documentElement.dataset.theme = 'dark';

  /* ---------- utilidades ---------- */
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const modBySlug = s => MODULES.find(m => m.slug === s);

  /* ---------- realce de sintaxe Java ---------- */
  const KW = 'abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|extends|final|finally|float|for|if|implements|import|instanceof|int|interface|long|native|new|package|private|protected|public|return|short|static|super|switch|synchronized|this|throw|throws|transient|try|void|volatile|while|var|record|null|true|false';
  const RX = new RegExp('(\\/\\/.*$|\\/\\*[\\s\\S]*?\\*\\/)|("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])+\')|(@\\w+)|\\b(\\d+(?:\\.\\d+)?[fFdDL]?)\\b|\\b(' + KW + ')\\b|\\b([A-Z][A-Za-z0-9_]*)\\b', 'gm');
  function highlight(src) {
    let out = '', last = 0, m;
    RX.lastIndex = 0;
    while ((m = RX.exec(src))) {
      out += esc(src.slice(last, m.index));
      const cls = m[1] ? 'c' : m[2] ? 's' : m[3] ? 'a' : m[4] ? 'n' : m[5] ? 'k' : 't';
      out += '<span class="' + cls + '">' + esc(m[0]) + '</span>';
      last = m.index + m[0].length;
    }
    return out + esc(src.slice(last));
  }
  function highlightAll(scope) {
    (scope || document).querySelectorAll('pre > code:not(.hl)').forEach(el => {
      if (el.classList.contains('plain')) return;
      el.innerHTML = highlight(el.textContent.replace(/^\n/, '').replace(/\s+$/, ''));
      el.classList.add('hl');
    });
  }
  window.EJP_HL = highlight;

  /* ---------- barra superior ---------- */
  function topbar() {
    const links = [
      ['provas.html', 'Provas', 'provas'],
      ['simulado.html', 'Simulado', 'simulado'],
      ['flashcards.html', 'Flashcards', 'flash'],
      ['plano.html', 'Plano 2 dias', 'plano']
    ];
    const CHEV = '<svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
    const modsMenu = '<div class="nav-mods"><button type="button" class="nav-mods-btn"' + (modBySlug(page) ? ' data-current="1"' : '') + ' aria-expanded="false" aria-controls="painel-modulos">Módulos' + CHEV + '</button>' +
      '<div class="mods-panel" id="painel-modulos" hidden><p class="mods-panel-title">Os 10 módulos, na ordem do curso</p><ol>' +
      MODULES.map((m, i) => {
        const st = topicStats(m.slug);
        return '<li><a href="' + root + 'modulos/' + m.slug + '.html"' + (page === m.slug ? ' aria-current="page"' : '') + '><span class="n">' + String(i + 1).padStart(2, '0') + '</span><span class="t">' + esc(m.title) + '</span>' +
          (st ? '<span class="p' + (st.done === st.total ? ' ok' : '') + '">' + st.done + '/' + st.total + '</span>' : '') + '</a></li>';
      }).join('') + '</ol><a class="mods-panel-all" href="' + root + 'index.html#modulos">Ver todos com descrição' + ICON_ARROW + '</a></div></div>';
    const main = document.querySelector('main');
    if (main && !main.id) main.id = 'conteudo';
    const bar = document.createElement('header');
    bar.className = 'topbar';
    bar.innerHTML = '<a class="brand" href="' + root + 'index.html"><span class="mark" aria-hidden="true">{ }</span>Java POO</a>' +
      '<nav id="nav-principal" aria-label="Principal">' + modsMenu +
      links.map(l => '<a href="' + root + l[0] + '"' + (page === l[2] ? ' aria-current="page"' : '') + '>' + l[1] + '</a>').join('') +
      '</nav><button class="icon-btn" id="tema" title="Alternar tema claro ou escuro" aria-label="Alternar tema claro ou escuro"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></button>' +
      '<button class="icon-btn menu-btn" aria-expanded="false" aria-controls="nav-principal" aria-label="Abrir menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>';
    document.body.prepend(bar);
    const skip = document.createElement('a'); skip.className = 'skip'; skip.href = '#conteudo'; skip.textContent = 'Pular para o conteúdo';
    document.body.prepend(skip);
    const setH = () => document.documentElement.style.setProperty('--bar-h', bar.offsetHeight + 'px');
    setH(); addEventListener('resize', setH);
    const pb = document.createElement('div'); pb.className = 'progress-bar'; document.body.prepend(pb);
    addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      pb.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    }, { passive: true });
    bar.querySelector('#tema').onclick = () => {
      const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = t; store.set('tema', t);
    };
    const mb = bar.querySelector('.menu-btn');
    const ICON_MENU = mb.innerHTML;
    const ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    const setMenu = open => {
      bar.classList.toggle('open', open); document.body.classList.toggle('menu-open', open);
      mb.setAttribute('aria-expanded', open); mb.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      mb.innerHTML = open ? ICON_X : ICON_MENU;
      bar.querySelector('.mods-panel').hidden = !open;
      bar.querySelector('.nav-mods-btn').setAttribute('aria-expanded', open);
    };
    mb.onclick = () => setMenu(!bar.classList.contains('open'));
    bar.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => { setMenu(false); setMods(false); }));
    const modsBtn = bar.querySelector('.nav-mods-btn'), modsPanel = bar.querySelector('.mods-panel');
    const setMods = open => { modsPanel.hidden = !open; modsBtn.setAttribute('aria-expanded', open); };
    modsBtn.onclick = () => setMods(modsPanel.hidden);
    document.addEventListener('click', e => { if (!modsPanel.hidden && !bar.classList.contains('open') && !e.target.closest('.nav-mods')) setMods(false); });
    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (bar.classList.contains('open')) { setMenu(false); mb.focus(); }
      else if (!modsPanel.hidden) { setMods(false); modsBtn.focus(); }
    });
    matchMedia('(min-width: 761px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
    const f = document.createElement('footer'); f.className = 'footer';
    f.innerHTML = 'Material de estudo feito a partir dos slides da disciplina. Seu progresso fica salvo só neste navegador. <a href="' + root + 'metodo.html">Como este site ensina</a>';
    document.body.append(f);
  }

  /* ---------- checklist de tópicos ---------- */
  const VER = ((document.currentScript && document.currentScript.src.match(/[?&]v=(\w+)/)) || [])[1] || '0';
  const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
  const ICON_ARROW = '<svg class="arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  const topicKey = (slug, id) => 'topico:' + slug + ':' + id;
  const topicDone = (slug, id) => store.get(topicKey(slug, id), false) === true;
  function topicStats(slug) {
    const c = store.get('topicos:' + slug, null);
    if (!c || !Array.isArray(c.l)) return null;
    const done = c.l.filter(t => topicDone(slug, t[0])).length;
    return { list: c.l, total: c.l.length, done, next: c.l.find(t => !topicDone(slug, t[0])) || null };
  }
  const headings = () => [...document.querySelectorAll('.content h2')].map((h, i) => { if (!h.id) h.id = 's' + i; return h; });
  const isModule = !!modBySlug(page);
  let paintTopics = () => {};

  function topics() {
    if (!isModule) return;
    const hs = headings();
    if (!hs.length) return;
    const list = hs.map(h => [h.id, h.textContent.trim()]);
    store.set('topicos:' + page, { v: VER, l: list });
    const checks = hs.map(h => {
      const head = document.createElement('div'); head.className = 'topic-head';
      h.before(head); head.append(h);
      const lab = document.createElement('label'); lab.className = 'topic-check';
      lab.innerHTML = '<input type="checkbox"><span class="ui">' + ICON_CHECK + '</span><span class="t">Estudei</span>';
      const inp = lab.querySelector('input');
      inp.setAttribute('aria-describedby', h.id);
      inp.checked = topicDone(page, h.id);
      inp.onchange = () => { store.set(topicKey(page, h.id), inp.checked); store.set('ultimo', page); paintTopics(); };
      inp.dataset.t = h.id;
      head.append(lab);
      return { h, inp, t: lab.querySelector('.t') };
    });
    const bar = document.createElement('div'); bar.className = 'resume-bar'; bar.setAttribute('aria-live', 'polite');
    const anchor = document.querySelector('.content > .lead') || document.querySelector('.content > h1');
    if (anchor) anchor.after(bar);
    paintTopics = () => {
      const st = topicStats(page);
      checks.forEach(c => c.t.textContent = c.inp.checked ? 'Estudado' : 'Estudei');
      const pct = st.total ? st.done / st.total : 0;
      let msg, href, label;
      if (st.done === 0) { msg = '<b>' + st.total + ' tópicos neste módulo.</b> Marque "Estudei" ao terminar cada um e o site guarda onde você parou.'; href = '#' + st.list[0][0]; label = 'Começar pelo primeiro tópico'; }
      else if (st.next) { msg = '<b>' + st.done + ' de ' + st.total + ' tópicos estudados.</b> Próximo: ' + esc(st.next[1]) + '.'; href = '#' + st.next[0]; label = 'Continuar de onde parei'; }
      else { msg = '<b>Todos os ' + st.total + ' tópicos estudados.</b> Refaça o quiz amanhã para fixar.'; href = document.querySelector('#quiz') ? '#quiz' : '#' + st.list[0][0]; label = 'Ir para o quiz'; }
      bar.innerHTML = '<div class="info"><p>' + msg + '</p><div class="meter" role="progressbar" aria-label="Tópicos estudados" aria-valuemin="0" aria-valuemax="' + st.total + '" aria-valuenow="' + st.done + '"><i style="transform:scaleX(' + pct + ')"></i></div></div>' +
        '<a class="btn" href="' + href + '"><span>' + label + '</span>' + ICON_ARROW + '</a>';
      const toc = document.querySelector('.toc');
      if (toc) {
        toc.querySelectorAll('a[data-t]').forEach(a => a.classList.toggle('done', topicDone(page, a.dataset.t)));
        toc.querySelectorAll('button.tick').forEach(b => { const d = topicDone(page, b.dataset.t); b.setAttribute('aria-pressed', d); b.classList.toggle('done', d); });
        const cnt = toc.querySelector('.count'); if (cnt) cnt.textContent = st.done + '/' + st.total;
        const m = toc.querySelector('.toc-meter i'); if (m) m.style.transform = 'scaleX(' + pct + ')';
        const go = toc.querySelector('.toc-continue');
        if (go) { go.hidden = !(st.done && st.next); if (st.next) go.href = '#' + st.next[0]; }
      }
    };
  }


  /* ---------- checklist das questões das provas ---------- */
  function provasCheck() {
    if (page !== 'provas') return;
    const provas = [...document.querySelectorAll('.content h2[id^="prova-"]')];
    if (!provas.length) return;
    const all = [];
    provas.forEach(h2 => {
      const qs = [];
      let el = h2.nextElementSibling;
      while (el && el.tagName !== 'H2') {
        if (el.tagName === 'H3' && /^Questão/.test(el.textContent.trim())) qs.push(el);
        el = el.nextElementSibling;
      }
      const nome = h2.textContent.replace(/\s*\(.*\)\s*$/, '').trim();
      const badge = document.createElement('span'); badge.className = 'prova-badge'; h2.append(badge);
      const info = { h2, nome, badge, items: [] };
      qs.forEach((h, i) => {
        if (!h.id) h.id = h2.id + '-q' + (i + 1);
        const key = 'provaq:' + h.id;
        const head = document.createElement('div'); head.className = 'topic-head q';
        h.before(head); head.append(h);
        const lab = document.createElement('label'); lab.className = 'topic-check';
        lab.innerHTML = '<input type="checkbox"><span class="ui">' + ICON_CHECK + '</span><span class="t"></span>';
        const inp = lab.querySelector('input');
        inp.setAttribute('aria-describedby', h.id);
        inp.checked = store.get(key, false) === true;
        inp.onchange = () => { store.set(key, inp.checked); paint(); };
        head.append(lab);
        const it = { h, inp, t: lab.querySelector('.t'), info };
        info.items.push(it); all.push(it);
      });
      info.total = qs.length;
      provasInfo.push(info);
    });
    const bar = document.createElement('div'); bar.className = 'resume-bar'; bar.setAttribute('aria-live', 'polite');
    const anchor = document.querySelector('.content > .lead');
    if (anchor) anchor.after(bar);
    function paint() {
      all.forEach(it => it.t.textContent = it.inp.checked ? 'Feita' : 'Fiz esta');
      provasInfo.forEach(pi => {
        const d = pi.items.filter(it => it.inp.checked).length;
        pi.badge.textContent = d + '/' + pi.total;
        pi.badge.classList.toggle('ok', d === pi.total);
        const a = document.querySelector('.toc a[data-t="' + pi.h2.id + '"]');
        if (a) {
          let n = a.querySelector('.n');
          if (!n) { n = document.createElement('span'); n.className = 'n'; a.append(n); }
          n.textContent = d + '/' + pi.total; n.classList.toggle('ok', d === pi.total);
        }
      });
      const done = all.filter(it => it.inp.checked).length;
      const next = all.find(it => !it.inp.checked);
      const pct = all.length ? done / all.length : 0;
      let msg, href, label;
      if (!done) { msg = '<b>' + all.length + ' questões nas 5 provas.</b> Depois de fazer uma no papel, marque "Fiz esta" e o site guarda onde você parou.'; href = '#' + all[0].h.id; label = 'Começar pela Prova 1'; }
      else if (next) { msg = '<b>' + done + ' de ' + all.length + ' questões feitas.</b> Próxima: ' + esc(next.info.nome) + ', ' + esc(next.h.textContent.split(':')[0]) + '.'; href = '#' + next.h.id; label = 'Continuar de onde parei'; }
      else { msg = '<b>Você fez todas as ' + all.length + ' questões.</b> Agora treine com questões novas no mesmo estilo.'; href = '#treino'; label = 'Ir para o treino'; }
      bar.innerHTML = '<div class="info"><p>' + msg + '</p><div class="meter" role="progressbar" aria-label="Questões feitas" aria-valuemin="0" aria-valuemax="' + all.length + '" aria-valuenow="' + done + '"><i style="transform:scaleX(' + pct + ')"></i></div></div>' +
        '<a class="btn" href="' + href + '"><span>' + label + '</span>' + ICON_ARROW + '</a>';
    }
    paint();
  }
  const provasInfo = [];

  /* ---------- sumário automático ---------- */
  function toc() {
    const holder = document.querySelector('.toc');
    if (!holder) return;
    const hs = headings();
    holder.setAttribute('aria-label', 'Sumário');
    const rows = hs.map(h => isModule
      ? '<div class="toc-row"><button type="button" class="tick" data-t="' + h.id + '" aria-pressed="false" aria-label="Estudei: ' + esc(h.textContent.trim()).replace(/"/g, '&quot;') + '" title="Marcar ou desmarcar como estudado">' + ICON_CHECK + '</button><a href="#' + h.id + '" data-t="' + h.id + '"><span>' + esc(h.textContent) + '</span></a></div>'
      : '<a href="#' + h.id + '" data-t="' + h.id + '"><span>' + esc(h.textContent) + '</span></a>').join('');
    const num = i => String(i + 1).padStart(2, '0');
    holder.innerHTML = isModule
      ? '<div class="toc-head"><b>Módulos</b><a class="toc-all" href="../index.html#modulos">Ver todos</a></div>' +
        MODULES.map((m, i) => m.slug === page
          ? '<div class="toc-mod cur"><div class="toc-mod-title"><span class="n">' + num(i) + '</span><span>' + esc(m.title) + '</span></div>' +
            '<div class="toc-mod-body"><div class="toc-sub"><span>Tópicos</span><span class="count"></span></div><div class="toc-meter" aria-hidden="true"><i style="transform:scaleX(0)"></i></div><a class="toc-continue" href="#" hidden>Continuar de onde parei' + ICON_ARROW + '</a>' + rows + '</div></div>'
          : '<a class="toc-mod" href="' + m.slug + '.html"><span class="n">' + num(i) + '</span><span>' + esc(m.title) + '</span></a>').join('')
      : '<div class="toc-head"><b>Nesta página</b></div>' + rows;
    const cur = holder.querySelector('.toc-mod.cur');
    if (cur) holder.scrollTop = Math.max(0, cur.offsetTop - 60);
    holder.querySelectorAll('button.tick').forEach(b => b.onclick = () => {
      const inp = document.querySelector('.topic-check input[data-t="' + b.dataset.t + '"]');
      if (inp) { inp.checked = !inp.checked; inp.onchange(); }
    });
    const as = [...holder.querySelectorAll('a[data-t]')];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { as.forEach(a => a.classList.toggle('on', a.dataset.t === e.target.id)); }
    }), { rootMargin: '-20% 0px -70% 0px' });
    hs.forEach(h => io.observe(h));
  }

  /* ---------- quiz ---------- */
  function renderQuestion(q, idx, onAnswer, label) {
    const card = document.createElement('div');
    card.className = 'qcard';
    const order = shuffle(q.ops.map((o, i) => i));
    card.innerHTML = '<div class="qnum">' + (label || 'Questão ' + (idx + 1)) + '</div><div class="qtext">' + inline(q.q) + '</div>' +
      (q.code ? '<pre><code>' + esc(q.code) + '</code></pre>' : '') +
      '<div class="opts">' + order.map(i => '<button class="opt" data-i="' + i + '">' + inline(q.ops[i]) + '</button>').join('') + '</div>';
    highlightAll(card);
    card.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const chosen = +b.dataset.i, ok = chosen === q.c;
      card.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (+x.dataset.i === q.c) x.classList.add('right'); });
      if (!ok) b.classList.add('wrong');
      const e = document.createElement('div'); e.className = 'exp' + (ok ? '' : ' bad');
      e.innerHTML = (ok ? '<b>Isso!</b> ' : '<b>Não foi dessa vez.</b> ') + inline(q.exp || '');
      card.append(e);
      onAnswer && onAnswer(ok, q);
    });
    return card;
  }
  window.EJP_RENDERQ = renderQuestion;

  function logErro(q, ok) {
    const id = q._id; if (!id) return;
    const erros = store.get('erros', {});
    if (ok) delete erros[id]; else erros[id] = (erros[id] || 0) + 1;
    store.set('erros', erros);
  }

  function quizzes() {
    document.querySelectorAll('.quiz[data-mod]').forEach(box => {
      const slug = box.dataset.mod;
      const qs = (window.QUIZ && QUIZ[slug]) || [];
      qs.forEach((q, i) => q._id = slug + ':' + i);
      let answered = 0, right = 0;
      const head = document.createElement('p');
      head.innerHTML = '<b>' + qs.length + ' questões.</b> Responda <i>antes</i> de olhar as anotações: o esforço de lembrar é o que fixa o conteúdo. A ordem das alternativas muda a cada visita.';
      box.append(head);
      const score = document.createElement('div'); score.className = 'score'; score.hidden = true;
      qs.forEach((q, i) => box.append(renderQuestion(q, i, ok => {
        answered++; if (ok) right++; logErro(q, ok);
        if (answered === qs.length) {
          const best = Math.max(store.get('quiz:' + slug, 0), Math.round(100 * right / qs.length));
          store.set('quiz:' + slug, best);
          score.hidden = false;
          score.innerHTML = 'Você acertou ' + right + ' de ' + qs.length + ' (' + Math.round(100 * right / qs.length) + '%). ' +
            (right === qs.length ? 'Excelente. Volte amanhã e refaça para consolidar.' : 'Releia as seções das questões que errou e refaça o quiz amanhã (repetição espaçada).');
        }
      })));
      box.append(score);
    });
  }

  /* ---------- página de módulo ---------- */
  function modulePage() {
    const m = modBySlug(page);
    if (!m) return;
    const i = MODULES.indexOf(m);
    const np = document.querySelector('.nextprev');
    if (np) {
      const prev = MODULES[i - 1], next = MODULES[i + 1];
      np.innerHTML = (prev ? '<a class="btn ghost" href="' + prev.slug + '.html"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>' + esc(prev.title) + '</a>' : '<span></span>') +
        (next ? '<a class="btn" href="' + next.slug + '.html">' + esc(next.title) + ICON_ARROW + '</a>' : '<a class="btn" href="../simulado.html">Fazer o simulado' + ICON_ARROW + '</a>');
    }
    const done = document.querySelector('#concluir');
    if (done) {
      const sync = () => { const d = store.get('done:' + page, false); done.textContent = d ? 'Módulo concluído' : 'Marcar módulo como estudado'; done.classList.toggle('ghost', d); };
      done.onclick = () => { store.set('done:' + page, !store.get('done:' + page, false)); sync(); };
      sync();
    }
  }

  /* ---------- início ---------- */
  function home() {
    const g = document.querySelector('#lista-modulos');
    if (!g) return;
    const card = document.querySelector('#retomar');
    function paint() {
      const st = MODULES.map(m => Object.assign({ m }, topicStats(m.slug) || { total: 0, done: 0, next: null, list: [] }));
      const started = s => s.done > 0 && s.next;
      const ult = st.find(s => s.m.slug === store.get('ultimo', null));
      const cur = (ult && started(ult)) ? ult : st.find(started) || null;
      const anyDone = st.some(s => s.done > 0);
      let doneMods = 0, tDone = 0, tAll = 0;
      g.innerHTML = st.map((s, i) => {
        const m = s.m;
        const d = store.get('done:' + m.slug, false) || (s.total > 0 && s.done === s.total);
        if (d) doneMods++;
        tDone += s.done; tAll += s.total;
        const q = store.get('quiz:' + m.slug, null);
        const isCur = cur && cur.m === m;
        const href = 'modulos/' + m.slug + '.html' + (s.done && s.next ? '#' + s.next[0] : '');
        const PESO = { alto: ['Cai muito', 'alto'], medio: ['Cai pouco', 'medio'], baixo: ['Não caiu', 'baixo'] }[m.peso] || ['', ''];
        return '<li><a class="mrow' + (d ? ' is-done' : '') + (isCur ? ' is-current' : '') + '" href="' + href + '">' +
          '<span class="num">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="txt"><span class="ttl">' + esc(m.title) + (isCur ? ' <span class="chip cur">Em andamento</span>' : '') + (d ? ' <span class="chip done">' + ICON_CHECK + ' Estudado</span>' : '') + '</span><span class="dsc">' + esc(m.desc) + '</span></span>' +
          '<span class="peso ' + PESO[1] + '">' + PESO[0] + '</span>' +
          '<span class="prog">' + (s.total ? '<span class="meter" aria-hidden="true"><i style="transform:scaleX(' + (s.done / s.total) + ')"></i></span><span class="pn"><b>' + s.done + '</b>/' + s.total + (q !== null ? ' · quiz ' + q + '%' : '') + '</span>' : '') + '</span>' +
          ICON_ARROW + '</a></li>';
      }).join('');
      const p = document.querySelector('#progresso');
      if (p) p.textContent = tAll ? tDone + ' de ' + tAll + ' tópicos estudados' : doneMods + ' de ' + MODULES.length + ' módulos estudados';
      if (!card) return;
      if (cur) {
        const i = MODULES.indexOf(cur.m);
        card.innerHTML = '<p class="label"><span>Você parou aqui</span><span>Módulo ' + (i + 1) + '</span></p><h3>' + esc(cur.m.title) + '</h3>' +
          '<p class="next">Próximo tópico: <b>' + esc(cur.next[1]) + '</b></p>' +
          '<div class="meter" role="progressbar" aria-label="Tópicos estudados no módulo" aria-valuemin="0" aria-valuemax="' + cur.total + '" aria-valuenow="' + cur.done + '"><i style="transform:scaleX(' + (cur.done / cur.total) + ')"></i></div>' +
          '<p class="count">' + cur.done + ' de ' + cur.total + ' tópicos deste módulo</p>' +
          '<a class="btn" href="modulos/' + cur.m.slug + '.html#' + cur.next[0] + '">Continuar de onde parei' + ICON_ARROW + '</a>';
      } else if (anyDone && tAll && tDone === tAll) {
        card.innerHTML = '<p class="label"><span>Tudo marcado</span><span>' + tDone + ' tópicos</span></p><h3>Você passou por todos os módulos</h3><p class="next">Agora treine misturando os assuntos, como na prova.</p><a class="btn" href="simulado.html">Fazer o simulado' + ICON_ARROW + '</a>';
      } else {
        const nx = anyDone ? st.find(s => s.done < s.total) : st[0];
        const i = MODULES.indexOf(nx.m);
        card.innerHTML = '<p class="label"><span>' + (anyDone ? 'Próximo módulo' : 'Por onde começar') + '</span><span>Módulo ' + (i + 1) + '</span></p><h3>' + esc(nx.m.title) + '</h3>' +
          '<p class="next">Marque "Estudei" ao fim de cada tópico. O site guarda onde você parou e mostra aqui o caminho de volta.</p>' +
          '<a class="btn" href="modulos/' + nx.m.slug + '.html">Abrir o Módulo ' + (i + 1) + ICON_ARROW + '</a>';
      }
    }
    paint();
    const stale = MODULES.filter(m => { const c = store.get('topicos:' + m.slug, null); return !c || c.v !== VER; });
    if (stale.length && location.protocol !== 'file:') {
      Promise.all(stale.map(m => fetch('modulos/' + m.slug + '.html?v=' + VER)
        .then(r => r.ok ? r.text() : Promise.reject(r.status))
        .then(t => {
          const d = new DOMParser().parseFromString(t, 'text/html');
          const l = [...d.querySelectorAll('.content h2')].map((h, i) => [h.id || 's' + i, h.textContent.trim()]);
          if (l.length) store.set('topicos:' + m.slug, { v: VER, l });
        }).catch(() => {}))).then(paint);
    }
  }

  /* ---------- plano (checkboxes) ---------- */
  function plano() {
    document.querySelectorAll('.day input[type=checkbox]').forEach((c, i) => {
      c.checked = store.get('plano:' + i, false);
      c.onchange = () => store.set('plano:' + i, c.checked);
    });
  }

  /* ---------- flashcards com caixas de Leitner ---------- */
  function flashcards() {
    const stage = document.querySelector('#flash');
    if (!stage) return;
    const all = (window.CARDS || []).map((c, i) => Object.assign({ id: 'c' + i }, c));
    const INTERVAL = [0, 0, 1, 2, 4]; // dias até rever, por caixa (1..5)
    const today = Math.floor(Date.now() / 864e5);
    const state = store.get('leitner', {});
    const sel = document.querySelector('#flash-mod');
    sel.innerHTML = '<option value="">Todos os módulos</option>' + MODULES.map(m => '<option value="' + m.slug + '">' + esc(m.title) + '</option>').join('');
    let queue = [], cur = null;
    const face = stage.querySelector('.flash');
    const fr = stage.querySelector('.front .txt'), bk = stage.querySelector('.back .txt');
    const lab = stage.querySelector('.front small');
    const stats = document.querySelector('#leitner');

    function due(c) { const s = state[c.id]; return !s || s.next <= today; }
    function build() {
      const f = sel.value;
      const pool = all.filter(c => !f || c.m === f);
      queue = shuffle(pool.filter(due));
      const boxes = [0, 0, 0, 0, 0];
      pool.forEach(c => boxes[((state[c.id] || {}).box || 1) - 1]++);
      stats.innerHTML = boxes.map((n, i) => '<span>Caixa ' + (i + 1) + ': ' + n + '</span>').join('') + '<span><b>Para hoje: ' + queue.length + '</b></span>';
      next();
    }
    function render(md) {
      // suporta blocos ```código```
      return md.split('```').map((part, i) => i % 2 ? '<pre><code>' + esc(part.replace(/^[a-z]*\n/, '')) + '</code></pre>' : '<div>' + inline(part).replace(/\n/g, '<br>') + '</div>').join('');
    }
    function next() {
      face.classList.remove('flipped');
      cur = queue.shift();
      document.querySelector('#flash-ctl').hidden = true;
      if (!cur) {
        lab.textContent = '';
        fr.innerHTML = '<b>Tudo revisado por hoje neste filtro.</b><br>Volte amanhã: os cartões que você errou voltam antes dos que acertou.';
        bk.innerHTML = '';
        return;
      }
      const m = modBySlug(cur.m);
      lab.textContent = (m ? m.title : '') + '  ·  caixa ' + ((state[cur.id] || {}).box || 1);
      setTimeout(() => { fr.innerHTML = render(cur.f); bk.innerHTML = render(cur.v); highlightAll(stage); }, face.classList.contains('flipped') ? 200 : 0);
    }
    face.onclick = () => { if (!cur) return; face.classList.toggle('flipped'); document.querySelector('#flash-ctl').hidden = false; };
    document.querySelector('#btn-errei').onclick = () => {
      state[cur.id] = { box: 1, next: today }; store.set('leitner', state);
      queue.push(cur); next();
    };
    document.querySelector('#btn-acertei').onclick = () => {
      const b = Math.min(5, ((state[cur.id] || {}).box || 1) + 1);
      state[cur.id] = { box: b, next: today + INTERVAL[b - 1] + (b > 1 ? 1 : 0) }; store.set('leitner', state);
      next();
    };
    document.querySelector('#btn-reset').onclick = () => {
      if (!confirm('Zerar todo o progresso dos flashcards?')) return;
      Object.keys(state).forEach(k => delete state[k]); store.set('leitner', state); build();
    };
    addEventListener('keydown', e => {
      if (e.target.tagName === 'SELECT') return;
      if (e.code === 'Space') { e.preventDefault(); face.click(); }
      if (!document.querySelector('#flash-ctl').hidden) {
        if (e.key === '1') document.querySelector('#btn-errei').click();
        if (e.key === '2') document.querySelector('#btn-acertei').click();
      }
    });
    sel.onchange = build;
    build();
  }

  /* ---------- simulado intercalado ---------- */
  function simulado() {
    const box = document.querySelector('#simulado');
    if (!box) return;
    const all = [];
    Object.keys(window.QUIZ || {}).forEach(slug => QUIZ[slug].forEach((q, i) => all.push(Object.assign({ _id: slug + ':' + i, _m: slug }, q))));
    const go = (mode) => {
      const n = +document.querySelector('#sim-n').value;
      let pool;
      if (mode === 'erros') {
        const erros = store.get('erros', {});
        pool = shuffle(all.filter(q => erros[q._id]));
        if (!pool.length) { alert('Você ainda não tem questões erradas registradas. Faça os quizzes dos módulos primeiro.'); return; }
      } else {
        // intercalado: distribui as questões entre os módulos
        const byMod = {};
        shuffle(all).forEach(q => (byMod[q._m] = byMod[q._m] || []).push(q));
        pool = []; const keys = shuffle(Object.keys(byMod));
        while (pool.length < n && keys.some(k => byMod[k].length)) keys.forEach(k => { if (byMod[k].length && pool.length < n) pool.push(byMod[k].shift()); });
        pool = shuffle(pool);
      }
      pool = pool.slice(0, n);
      const out = document.querySelector('#sim-out'); out.innerHTML = '';
      let answered = 0, right = 0; const missed = {};
      const t0 = Date.now();
      pool.forEach((q, i) => {
        const m = modBySlug(q._m);
        out.append(renderQuestion(q, i, ok => {
          answered++; if (ok) right++; else missed[q._m] = (missed[q._m] || 0) + 1;
          logErro(q, ok);
          if (answered === pool.length) {
            const min = Math.round((Date.now() - t0) / 60000);
            const r = document.createElement('div'); r.className = 'score';
            const weak = Object.entries(missed).sort((a, b) => b[1] - a[1]);
            r.innerHTML = 'Resultado: ' + right + '/' + pool.length + ' (' + Math.round(100 * right / pool.length) + '%) em ~' + min + ' min.' +
              (weak.length ? '<br>Revise primeiro: ' + weak.map(([s, c]) => '<a href="modulos/' + s + '.html">' + esc(modBySlug(s).title) + '</a> (' + c + ' erro' + (c > 1 ? 's' : '') + ')').join(', ') : '<br>Nenhum erro. Aumente o número de questões ou volte amanhã.');
            out.append(r); r.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 'Questão ' + (i + 1) + ' · ' + (m ? m.title : '')));
      });
      out.scrollIntoView({ behavior: 'smooth' });
    };
    document.querySelector('#sim-go').onclick = () => go('mix');
    document.querySelector('#sim-erros').onclick = () => go('erros');
    const nErr = Object.keys(store.get('erros', {})).length;
    document.querySelector('#sim-erros').textContent = 'Refazer só as que errei (' + nErr + ')';
    document.querySelector('#sim-total').textContent = all.length;
  }

  /* ---------- início ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    topbar(); highlightAll(); topics(); toc(); provasCheck(); paintTopics(); quizzes(); modulePage(); home(); plano(); flashcards(); simulado();
  });
})();
