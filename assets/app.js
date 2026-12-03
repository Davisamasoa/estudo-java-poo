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
      ['index.html', 'Início', 'home'],
      ['plano.html', 'Plano 2 dias', 'plano'],
      ['provas.html', 'Provas', 'provas'],
      ['flashcards.html', 'Flashcards', 'flash'],
      ['simulado.html', 'Simulado', 'simulado'],
      ['metodo.html', 'Como estudar', 'metodo', 'hide-sm']
    ];
    const bar = document.createElement('header');
    bar.className = 'topbar';
    bar.innerHTML = '<a class="brand" href="' + root + 'index.html">Java<span>.</span>POO</a><nav>' +
      links.map(l => '<a class="' + (l[3] || '') + (page === l[2] ? ' on' : '') + '" href="' + root + l[0] + '">' + l[1] + '</a>').join('') +
      '</nav><button class="icon-btn" id="tema" title="Alternar tema claro/escuro" aria-label="Alternar tema"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></button>';
    document.body.prepend(bar);
    const pb = document.createElement('div'); pb.className = 'progress-bar'; document.body.prepend(pb);
    addEventListener('scroll', () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      pb.style.transform = 'scaleX(' + (h > 0 ? scrollY / h : 0) + ')';
    }, { passive: true });
    bar.querySelector('#tema').onclick = () => {
      const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = t; store.set('tema', t);
    };
    const f = document.createElement('footer'); f.className = 'footer';
    f.textContent = 'Material de estudo feito a partir dos slides da disciplina. Seu progresso fica salvo só neste navegador.';
    document.body.append(f);
  }

  /* ---------- sumário automático ---------- */
  function toc() {
    const holder = document.querySelector('.toc');
    if (!holder) return;
    const hs = [...document.querySelectorAll('.content h2')];
    holder.innerHTML = '<b>Nesta página</b>' + hs.map((h, i) => {
      if (!h.id) h.id = 's' + i;
      return '<a href="#' + h.id + '">' + esc(h.textContent) + '</a>';
    }).join('');
    const as = [...holder.querySelectorAll('a')];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { as.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }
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
      np.innerHTML = (prev ? '<a class="btn ghost" href="' + prev.slug + '.html">← ' + esc(prev.title) + '</a>' : '<span></span>') +
        (next ? '<a class="btn" href="' + next.slug + '.html">' + esc(next.title) + ' →</a>' : '<a class="btn" href="../simulado.html">Fazer o simulado →</a>');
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
    const g = document.querySelector('#modulos');
    if (!g) return;
    let done = 0;
    g.innerHTML = MODULES.map((m, i) => {
      const d = store.get('done:' + m.slug, false); if (d) done++;
      const q = store.get('quiz:' + m.slug, null);
      return '<a class="mod' + (d ? ' is-done' : '') + '" href="modulos/' + m.slug + '.html"><span class="done"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg> estudado</span><div class="num">' + String(i + 1).padStart(2, '0') + '</div><h3>' + esc(m.title) + '</h3><p>' + esc(m.desc) + '</p>' +
        (q !== null ? '<p style="margin-top:.5rem"><b>Melhor quiz: ' + q + '%</b></p>' : '') + '</a>';
    }).join('');
    const p = document.querySelector('#progresso');
    if (p) p.textContent = done + ' de ' + MODULES.length + ' módulos estudados';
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
    topbar(); highlightAll(); toc(); quizzes(); modulePage(); home(); plano(); flashcards(); simulado();
  });
})();
