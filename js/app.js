/* Binny's Lab — app shell */
(function () {
  'use strict';
  const KEY = 'binnylab.v1';
  const DAY = 86400000;
  const INTERVALS = [1, 3, 7, 14, 30];
  const $ = (s, el) => (el || document).querySelector(s);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

  // ---------- state ----------
  function blank() { return { v: 1, theme: 'auto', strict: false, kb: true, subject: 'math', days: {}, lessons: {}, last: null }; }
  let S;
  try { S = Object.assign(blank(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = blank(); }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('Could not save progress (storage full?)'); } };
  const LS = id => (S.lessons[id] = S.lessons[id] || { learn: false, video: false, p: {}, box: 0, next: 0, last: 0 });
  const PS = (lid, i) => { const l = LS(lid); return (l.p[i] = l.p[i] || { lines: [], state: {}, solved: false, hints: 0, mistakes: 0 }); };
  function touchDay() { const d = today(); S.days[d] = (S.days[d] || 0) + 1; }
  function streak() {
    let n = 0; const d = new Date(); if (!S.days[today()]) d.setDate(d.getDate() - 1);
    for (;;) { const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); if (S.days[k]) { n++; d.setDate(d.getDate() - 1); } else break; }
    return n;
  }
  function pScore(ps) { return ps && ps.solved ? Math.max(0.2, 1 - 0.2 * ps.hints - 0.1 * ps.mistakes) : 0; }
  function lessonStats(L) {
    const st = S.lessons[L.id]; const n = L.problems.length;
    let solved = 0, score = 0, hints = 0, mistakes = 0, tried = 0;
    for (let i = 0; i < n; i++) { const ps = st && st.p[i]; if (!ps) continue; if (ps.lines.length || ps.mistakes) tried++; if (ps.solved) solved++; score += pScore(ps); hints += ps.hints; mistakes += ps.mistakes; }
    return { n, solved, pct: Math.round(100 * solved / n), mastery: solved ? score / solved : 0, overall: score / n, hints, mistakes, tried, started: !!(st && (st.learn || st.video || tried)) };
  }
  function isDue(L) {
    const st = S.lessons[L.id]; if (!st) return false; const ls = lessonStats(L);
    if (ls.solved < Math.ceil(ls.n / 2)) return false;
    return (ls.mastery < 0.7) || (st.next && Date.now() >= st.next);
  }
  function scheduleLesson(L, reviewScore) {
    const st = LS(L.id);
    if (reviewScore == null) { const ls = lessonStats(L); if (ls.solved === ls.n && !st.next) { st.box = ls.mastery >= 0.8 ? 1 : 0; st.next = Date.now() + INTERVALS[st.box] * DAY; } return; }
    st.box = reviewScore >= 0.8 ? Math.min(st.box + 1, INTERVALS.length - 1) : 0;
    st.next = Date.now() + INTERVALS[st.box] * DAY;
  }

  // ---------- theme ----------
  function applyTheme() {
    const t = S.theme === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : S.theme;
    document.documentElement.setAttribute('data-theme', t);
    const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = t === 'dark' ? '#0f1320' : '#f5f6fa';
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener && matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyTheme);

  // ---------- render helpers ----------
  function K(tex, display) { try { return katex.renderToString(tex, { throwOnError: false, displayMode: !!display }); } catch (e) { return esc(tex); } }
  let curVars = [];
  function texOf(line) { const t = LabChecker.tex(line, curVars); return t == null ? null : t; }
  function KL(line) { const t = texOf(line); return t == null ? '<span class="mono">' + esc(line) + '</span>' : K(t); }
  function renderMathIn(el) { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }], throwOnError: false }); }
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); }
  function confirmBox(title, body, okText, danger) {
    return new Promise(res => {
      const m = document.createElement('div'); m.className = 'modal';
      m.innerHTML = `<div class="card" role="dialog" aria-modal="true"><h3>${esc(title)}</h3><p class="muted">${body}</p><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-a="0">Cancel</button><button class="btn ${danger ? 'danger' : ''}" data-a="1">${esc(okText || 'OK')}</button></div></div>`;
      m.addEventListener('click', e => { const a = e.target.getAttribute('data-a'); if (a != null || e.target === m) { m.remove(); res(a === '1'); } });
      document.body.appendChild(m);
    });
  }
  function graphSVG(g) {
    const W = 320, H = 200, P = 36; const xs = g.pts.map(p => p[0]), ys = g.pts.map(p => p[1]);
    const xmax = Math.max(...xs) * 1.15 || 1, ymin = Math.min(0, ...ys), ymax = Math.max(...ys) * 1.2 || 1;
    const X = x => P + (x / xmax) * (W - P - 12), Y = y => H - P - ((y - ymin) / (ymax - ymin)) * (H - P - 12);
    let grid = ''; for (let i = 0; i <= 4; i++) { const yy = ymin + (ymax - ymin) * i / 4; grid += `<line x1="${P}" x2="${W - 12}" y1="${Y(yy)}" y2="${Y(yy)}" stroke="var(--line)"/>`; }
    const pts = g.pts.map(p => `${X(p[0])},${Y(p[1])}`).join(' ');
    const lab = g.pts.map(p => `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="4" fill="var(--acc)"/><text x="${X(p[0]) + 6}" y="${Y(p[1]) - 7}">(${p[0]}, ${p[1]})</text>`).join('');
    return `<svg class="graph" viewBox="0 0 ${W} ${H}" role="img" aria-label="graph">${grid}<line x1="${P}" y1="${H - P}" x2="${W - 8}" y2="${H - P}" stroke="var(--muted)"/><line x1="${P}" y1="${H - P}" x2="${P}" y2="8" stroke="var(--muted)"/>${ymin < 0 ? `<line x1="${P}" x2="${W - 12}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--muted)" stroke-dasharray="3 3"/>` : ''}<polyline points="${pts}" fill="none" stroke="var(--acc)" stroke-width="3"/>${lab}<text x="${W - 50}" y="${H - P + 24}">${esc(g.x)}</text><text x="4" y="14">${esc(g.y)}</text></svg>`;
  }

  // ---------- router ----------
  const app = $('#app');
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  window.addEventListener('hashchange', route);
  function route() {
    closeScratch();
    const h = location.hash.replace(/^#\/?/, '');
    const [view, a, b] = h.split('/');
    window.scrollTo(0, 0);
    if (view === 'lesson' && LAB.lesson(a)) return lessonView(LAB.lesson(a), b || 'learn');
    if (view === 'settings') return settingsView();
    if (view === 'review') return reviewView();
    return homeView();
  }
  function topbar(inner) {
    return `<header class="top"><div class="in">${inner}</div></header>`;
  }
  function homeTop() {
    const s = streak();
    return topbar(`<a class="brand" href="#/"><img src="icons/icon-192.png" alt="">Binny's Lab</a><span class="sp"></span><span class="streak" title="Day streak">🔥 ${s} day${s === 1 ? '' : 's'}</span><a class="iconbtn" href="#/settings" aria-label="Settings">⚙︎</a>`);
  }

  // ---------- home ----------
  function homeView() {
    const all = LAB.allLessons();
    const tot = all.reduce((a, L) => { const s = lessonStats(L); a.n += s.n; a.s += s.solved; return a; }, { n: 0, s: 0 });
    const pct = tot.n ? Math.round(100 * tot.s / tot.n) : 0;
    let cont = S.last && LAB.lesson(S.last);
    if (!cont || lessonStats(cont).pct === 100) cont = all.find(L => lessonStats(L).pct < 100) || all[0];
    const cs = lessonStats(cont);
    const due = all.filter(isDue);
    const weak = all.map(L => ({ L, s: lessonStats(L) })).filter(x => x.s.solved > 0 && x.s.mastery < 0.75).sort((a, b) => a.s.mastery - b.s.mastery).slice(0, 3);
    const subj = LAB.SUBJECTS.find(s => s.id === S.subject) || LAB.SUBJECTS[0];
    let html = homeTop() + `<main class="wrap">
      <h1>Hi Binny 👋</h1><p class="muted" style="margin-top:0">High-school math & physics, one checked step at a time.</p>
      <div class="card hero"><div class="ring" style="--p:${pct}"><span>${pct}%</span></div>
        <div class="grow"><div class="small muted">${cs.started ? 'Continue' : 'Start here'} · ${esc(LAB.units[cont.unit].title)}</div><h3 style="margin:2px 0 8px">${esc(cont.title)}</h3><div class="bar"><i style="width:${cs.pct}%"></i></div><div class="small muted" style="margin-top:4px">${cs.solved}/${cs.n} problems solved · ${tot.s}/${tot.n} overall</div></div>
        <a class="btn" href="#/lesson/${cont.id}/${cs.started ? 'practice' : 'learn'}">${cs.started ? 'Continue' : 'Start'} →</a></div>`;
    if (due.length || weak.length) {
      html += `<div class="grid two" style="margin-top:14px">`;
      if (due.length) html += `<div class="card"><h3>🔁 Review due</h3><p class="muted small" style="margin:0 0 10px">${due.length} topic${due.length > 1 ? 's' : ''} ready for spaced review: ${due.slice(0, 3).map(L => esc(L.title)).join(', ')}${due.length > 3 ? '…' : ''}</p><a class="btn sm" href="#/review">Start review (${Math.min(6, due.length * 2)} problems)</a></div>`;
      if (weak.length) html += `<div class="card"><h3>🎯 Weak spots</h3>${weak.map(x => `<a class="lrow" style="margin-top:6px;min-height:0" href="#/lesson/${x.L.id}/practice"><div class="t"><b>${esc(x.L.title)}</b><span class="small muted">mastery ${Math.round(x.s.mastery * 100)}% · ${x.s.mistakes} mistakes · ${x.s.hints} hints</span></div>›</a>`).join('')}</div>`;
      html += `</div>`;
    }
    html += `<div style="margin-top:22px" class="seg" role="tablist">${LAB.SUBJECTS.map(s => `<button data-subj="${s.id}" class="${s.id === subj.id ? 'on' : ''}">${s.icon} ${s.title}</button>`).join('')}</div>`;
    subj.units.forEach((cu, ui) => {
      const u = LAB.units[cu.id];
      if (!u) {
        html += `<section class="unit card locked"><div class="unit-h"><span class="badge" style="background:var(--muted)">🔒</span><div><div class="small muted">Unit ${ui + 1} · coming soon</div><h3 style="margin:0">${esc(cu.title)}</h3></div></div><p class="small muted" style="margin:8px 0 0">Planned: ${(cu.plan || []).map(esc).join(' · ')}</p></section>`;
        return;
      }
      const ls = u.lessons.map(lessonStats); const up = Math.round(ls.reduce((a, s) => a + s.solved, 0) * 100 / ls.reduce((a, s) => a + s.n, 0));
      html += `<section class="unit card"><div class="unit-h"><span class="badge" style="background:${subj.color}">${subj.icon}</span><div style="flex:1"><div class="small muted">Unit ${ui + 1} · ${u.lessons.length} lessons · ${up}%</div><h3 style="margin:0">${esc(u.title)}</h3></div></div><p class="small muted" style="margin:6px 0 0">${esc(u.blurb)}</p><div class="lessons">`;
      u.lessons.forEach((L, i) => {
        const s = ls[i]; const due = isDue(L);
        html += `<a class="lrow" href="#/lesson/${L.id}/${s.started ? 'practice' : 'learn'}"><span class="num ${s.pct === 100 ? 'done' : ''}">${s.pct === 100 ? '✓' : i + 1}</span><div class="t"><b>${esc(L.title)}</b><span class="small muted">${L.mins} min · ${s.solved}/${s.n} solved${s.solved ? ' · mastery ' + Math.round(s.mastery * 100) + '%' : ''}</span>${due ? ' <span class="pill warn">review</span>' : ''}<div class="bar"><i style="width:${s.pct}%"></i></div></div></a>`;
      });
      html += `</div></section>`;
    });
    html += `<footer class="small muted">Works offline · progress saved on this device · <a href="#/settings">export / reset</a></footer></main>`;
    app.innerHTML = html;
    app.querySelectorAll('[data-subj]').forEach(b => b.onclick = () => { S.subject = b.dataset.subj; save(); homeView(); });
  }

  // ---------- lesson ----------
  let cur = null; // {L, i}
  function lessonView(L, tab) {
    S.last = L.id; save();
    const u = LAB.units[L.unit]; const st = LS(L.id);
    const tabs = [['learn', '📖 Learn'], ['video', '▶︎ Video'], ['practice', '✏️ Practice']];
    let html = topbar(`<button class="back" onclick="location.hash='#/'">‹ Home</button><span class="sp"></span><span class="small muted" style="text-align:right">${esc(u.title)} · ${L.index + 1}/${u.lessons.length}</span><a class="iconbtn" href="#/settings" aria-label="Settings">⚙︎</a>`);
    html += `<main class="wrap"><h1>${esc(L.title)}</h1><div class="tabs"><div class="seg">${tabs.map(([k, t]) => `<button class="${k === tab ? 'on' : ''}" data-tab="${k}">${t}</button>`).join('')}</div></div><div id="pane"></div></main>`;
    app.innerHTML = html;
    app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { history.replaceState(null, '', `#/lesson/${L.id}/${b.dataset.tab}`); lessonView(L, b.dataset.tab); });
    const pane = $('#pane');
    if (tab === 'learn') {
      const ex = L.example;
      pane.innerHTML = `<article class="card learn">${L.learn}</article>` +
        (ex ? `<section class="card ex"><h3>Worked example</h3><div class="exline"><span>${K(ex.start)}</span><span class="why">start</span></div>${ex.lines.map(([t, w]) => `<div class="exline"><span>${K(t)}</span><span class="why">${esc(w)}</span></div>`).join('')}</section>` : '') +
        `<div class="row" style="margin-top:16px"><a class="btn ghost" href="#/lesson/${L.id}/video">▶︎ Watch the video</a><a class="btn" href="#/lesson/${L.id}/practice">Start practice →</a></div>`;
      renderMathIn(pane); st.learn = true; save();
    } else if (tab === 'video') {
      const v = L.video, x = L.extra;
      pane.innerHTML = `<div class="card"><div class="video" id="vid"><button class="poster" style="background-image:url('https://i.ytimg.com/vi/${v.id}/hqdefault.jpg')" aria-label="Play video"><span>▶︎ Play</span></button></div>
        <h3 style="margin-top:12px">${esc(v.title)}</h3><div class="small muted">${esc(v.channel)} · ${esc(v.len)}</div>
        <div class="row" style="margin-top:12px"><a class="btn ghost sm" href="https://www.youtube.com/watch?v=${v.id}" target="_blank" rel="noopener">Open in YouTube ↗</a><button class="btn sm ${st.video ? 'ok' : ''}" id="watched">${st.video ? '✓ Watched' : 'Mark as watched'}</button></div>
        ${x ? `<p class="small" style="margin-top:14px">Want more? <a href="https://www.youtube.com/watch?v=${x.id}" target="_blank" rel="noopener">${esc(x.title)}</a> <span class="muted">(${esc(x.channel)}, ${esc(x.len)})</span></p>` : ''}</div>
        <div class="row" style="margin-top:16px"><a class="btn" href="#/lesson/${L.id}/practice">Start practice →</a></div>`;
      $('.poster', pane).onclick = () => { $('#vid').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`; };
      $('#watched').onclick = () => { st.video = !st.video; save(); lessonView(L, 'video'); };
    } else {
      let i = L.problems.findIndex((p, k) => !PS(L.id, k).solved); if (i < 0) i = 0;
      if (cur && cur.L === L) i = cur.i;
      cur = { L, i };
      practice(pane, L, i);
    }
  }

  // ---------- practice ----------
  const KEYS_MATH = [['(', '('], [')', ')'], ['x', 'x'], ['y', 'y'], ['^', '^'], ['x²', '^2'], ['√', 'sqrt()', -1], ['FRAC'], ['π', 'pi'], ['=', '='], ['<', '<'], ['>', '>'], ['≤', '<='], ['≥', '>='], ['−', '-'], ['×', '*'], ['÷', '/'], ['%', '%'], ['×10ⁿ', '*10^']];
  const KEYS_PHYS = [['(', '('], [')', ')'], ['^', '^'], ['x²', '^2'], ['√', 'sqrt()', -1], ['FRAC'], ['½', '1/2*'], ['=', '='], ['−', '-'], ['×', '*'], ['÷', '/'], ['×10ⁿ', '*10^'], ['sin', 'sin()', -1], ['cos', 'cos()', -1], ['tan⁻¹', 'atan()', -1], ['°', '°']];
  const UNITS = ['m', 's', 'kg', 'N', 'm/s', 'm/s^2', 'km', 'km/h', 'hr', 'J'];
  function insertAt(inp, text, back) {
    const s = inp.selectionStart ?? inp.value.length, e = inp.selectionEnd ?? inp.value.length;
    inp.setRangeText(text, s, e, 'end');
    if (back) { const p = inp.selectionStart + back; inp.setSelectionRange(p, p); }
    inp.dispatchEvent(new Event('input'));
  }
  function practice(pane, L, i, opts) {
    opts = opts || {};
    const p = L.problems[i]; const ps = opts.ps || PS(L.id, i); const isPhys = p.type === 'phys';
    const inkBase = (opts.ps ? 'tmp:review:' : '') + L.id + ':' + i;
    curVars = [...Object.keys(p.given || {}), ...Object.keys(p.inter || {}), ...Object.keys(p.alias || {}), p.target, ...(p.vars || []), p.var || 'x', 'x', 'y'].filter(Boolean);
    const nav = opts.nav !== undefined ? opts.nav : `<div class="probnav">${L.problems.map((q, k) => { const s = PS(L.id, k); return `<button data-k="${k}" class="${k === i ? 'cur' : ''} ${s.solved ? 'solved' : (s.lines.length || s.mistakes ? 'tried' : '')}" aria-label="Problem ${k + 1}">${k + 1}</button>`; }).join('')}</div>`;
    const typeLabel = { expr: 'Calculate / simplify', eq: 'Solve for x', ineq: 'Solve the inequality', sys: 'Solve the system', phys: 'Physics problem' }[p.type];
    let head = `<div class="small muted">${opts.label || `Problem ${i + 1} of ${L.problems.length}`} · ${typeLabel}</div>`;
    if (p.prompt) head += `<div class="prompt">${esc(p.prompt)}</div>`;
    if (p.graph) head += graphSVG(p.graph);
    if (isPhys) {
      curVars = curVars;
      head += `<div class="given">${Object.entries(p.given || {}).map(([k, v]) => `<button class="chip" data-ins="${esc(k)}" title="tap to insert">${KL(k + ' = ' + v)}</button>`).join('')}</div><div class="find">Find: ${KL(p.target)}${p.unit ? ` <span class="small muted">(in ${esc(p.unit)})</span>` : ''}</div>`;
    } else if (!p.prompt) {
      head += `<div class="prompt">${{ expr: 'Work it out step by step:', eq: 'Solve, one operation per line:', ineq: 'Solve, one operation per line:', sys: 'Find x and y:' }[p.type]}</div>`;
    }
    pane.innerHTML = `${nav}<section class="card" id="pcard">${head}<div class="work" id="work"></div><div id="fb"></div>
      <div id="inarea"><div class="inrow"><input id="inp" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go" placeholder="${isPhys ? 'e.g. v = v0 + a*t' : p.type === 'sys' ? 'e.g. 2x = 12' : p.type === 'expr' ? 'next line…' : 'e.g. 2x = 8'}" aria-label="Your next step"><button class="btn" id="chk">Check</button></div>
      <div class="fracb" id="fracb" hidden><div class="small muted" id="fbpath">Fraction</div>
        <div class="fbox"><input id="fnum" class="fin" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" placeholder="top" aria-label="Numerator"><div class="fline"></div><input id="fden" class="fin" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" placeholder="bottom" aria-label="Denominator"></div>
        <div class="row" style="justify-content:center"><button class="btn sm" id="fdone">Insert fraction</button><button class="btn ghost sm" id="fcancel">Cancel</button></div>
        <div class="small muted" style="text-align:center">Tap a box to edit it · Enter moves to the bottom box · the fraction key inside a box makes a nested fraction</div></div>
      <div class="preview" id="pv"></div>
      <div class="kb" id="kb" ${S.kb ? '' : 'hidden'}>${(isPhys ? KEYS_PHYS : KEYS_MATH).map(([l, t, b]) => l === 'FRAC' ? `<button class="op kf" data-act="frac" aria-label="Insert fraction" title="Fraction: top over bottom"><span class="kfrac"><i></i><b></b><i></i></span></button>` : `<button class="op" data-t="${esc(t)}" data-b="${b || 0}">${esc(l)}</button>`).join('')}${isPhys ? UNITS.map(u => `<button class="u" data-t=" ${u}">${u.replace('^2', '²')}</button>`).join('') : ''}<button class="op" data-act="left">←</button><button class="op" data-act="right">→</button><button class="op" data-act="del">⌫</button></div>
      <div class="wbwrap"><div class="wbhead"><b>✍️ Working-out</b><span class="small muted" id="wbfor"></span><span class="sp"></span><button class="btn ghost sm" id="wbtoggle">${S.board === false ? 'Show board' : 'Hide board'}</button></div><div id="wbhost" ${S.board === false ? 'hidden' : ''}></div></div></div>
      <div class="tools"><button class="btn ghost sm" id="hint">💡 Hint</button><button class="btn ghost sm" id="scr">⛶ Full-screen board</button><button class="btn ghost sm" id="kbt">⌨︎ Keys</button><button class="btn ghost sm" id="undo">↶ Undo line</button><button class="btn ghost sm" id="restart">⟲ Restart</button></div>
      <div class="hintbox" id="hb"></div></section>
      ${opts.footer || `<div class="row" style="margin-top:14px;justify-content:space-between"><button class="btn ghost sm" id="prev" ${i === 0 ? 'disabled' : ''}>‹ Previous</button><span class="small muted" id="pstat"></span><button class="btn ghost sm" id="next">${i === L.problems.length - 1 ? 'Finish' : 'Next ›'}</button></div>`}`;
    const work = $('#work', pane), fb = $('#fb', pane), inp = $('#inp', pane), pv = $('#pv', pane), hb = $('#hb', pane);
    let lastBad = null;
    function drawWork() {
      let h = '';
      if (p.type !== 'phys') h += `<div class="wl start"><span class="ic">0</span><div class="m">${p.start ? (p.type === 'sys' ? K('\\begin{cases}' + p.start.split(',').map(s => LabChecker.tex(s) || esc(s)).join('\\\\') + '\\end{cases}') : KL(p.start)) : '<span class="muted">Write the equation from the story</span>'}</div></div>`;
      ps.lines.forEach((l, k) => { const ink = LabInk.Store.has(inkBase + ':L' + k); h += `<div class="wl ok"><span class="ic">✓</span><div class="m">${KL(l)}${ink ? `<div class="inkthumb" data-thumb="${k}" hidden><canvas></canvas></div>` : ''}</div>${ink ? `<button class="inkbtn" data-ink="${k}" aria-label="Show handwriting for line ${k + 1}">✎ working</button>` : ''}</div>`; });
      if (lastBad) h += `<div class="wl bad"><span class="ic">✗</span><div class="m">${KL(lastBad)}<div class="raw">${esc(lastBad)}</div></div></div>`;
      if (p.type === 'phys' && !ps.lines.length && !lastBad) h += `<div class="wl start"><span class="ic">·</span><div class="m small muted">Start with a formula using the given names, e.g. ${KL(LabChecker.refsOf(p)[0].split('=')[0].trim() + ' = …')}</div></div>`;
      work.innerHTML = h;
      work.querySelectorAll('[data-ink]').forEach(b => b.onclick = () => { const k = b.dataset.ink; const box = work.querySelector(`[data-thumb="${k}"]`); box.hidden = !box.hidden; b.classList.toggle('on', !box.hidden); if (!box.hidden) LabInk.thumb(box.querySelector('canvas'), LabInk.Store.get(inkBase + ':L' + k), Math.min(520, work.clientWidth - 70)); });
      const wf = $('#wbfor', pane); if (wf) wf.textContent = ` · for line ${ps.lines.length + 1} (moves to that line when it's accepted)`;
      const solved = ps.solved;
      $('#inarea', pane).hidden = solved;
      if (solved) fb.innerHTML = `<div class="solved-banner"><b>✓ Solved!</b> <span class="small muted">${ps.mistakes} mistake${ps.mistakes === 1 ? '' : 's'} · ${ps.hints} hint${ps.hints === 1 ? '' : 's'}</span>${ps.note ? `<div class="small" style="margin-top:6px">${esc(ps.note)}</div>` : ''}<div class="row" style="margin-top:10px">${opts.onSolvedNext ? '' : `<button class="btn ok sm" id="go-next">${i === L.problems.length - 1 ? 'Finish lesson' : 'Next problem →'}</button>`}<button class="btn ghost sm" id="again">Try again</button></div></div>` + (ps.skip ? fbBox('warn', 'About that jump', ps.skip) : '');
      const ps2 = $('#pstat', pane); if (ps2) { const s = lessonStats(L); ps2.textContent = `${s.solved}/${s.n} solved`; }
      const gn = $('#go-next', pane); if (gn) gn.onclick = nextProblem;
      const ag = $('#again', pane); if (ag) ag.onclick = () => { clearInk(); ps.lines = []; ps.state = {}; ps.solved = false; ps.skip = null; ps.note = null; persist(); lastBad = null; fb.innerHTML = ''; hb.innerHTML = ''; drawWork(); };
      if (solved && opts.onSolvedNext) opts.onSolvedNext();
    }
    function fbBox(kind, title, body, sugg) { return `<div class="fb ${kind}"><b class="h">${esc(title)}</b>${body}${sugg && sugg.length ? `<div style="margin-top:6px">${sugg.map(s => KL(s)).join('<br>')}</div>` : ''}</div>`; }
    function persist() { if (!opts.ps) save(); }
    function md(s) { const d = document.createElement('div'); d.innerHTML = esc(s); renderMathIn(d); return d.innerHTML; }
    function check() {
      if (fstack.length && !commitAllFractions()) return;
      const raw = inp.value.trim(); if (!raw) { inp.focus(); return; }
      const res = LabChecker.check(p, ps.lines, raw, ps.state);
      touchDay();
      if (res.status === 'invalid') { lastBad = null; fb.innerHTML = fbBox('info', "Can't read that yet", md(res.msg)); drawWork(); persist(); return; }
      if (res.status === 'wrong') {
        ps.mistakes++; lastBad = raw; ps.lastErr = res.kind;
        fb.innerHTML = fbBox('bad', ps.lines.length || p.type === 'phys' ? `Line ${ps.lines.length + 1} is wrong` : 'This first step is wrong', md(res.msg) + `<div class="small muted" style="margin-top:6px">${ps.lines.length ? 'Your previous lines are still fine — fix this one and check again.' : 'Fix this line and check again.'} Stuck? Tap 💡 Hint.</div>`);
        drawWork(); persist(); inp.select(); return;
      }
      if (res.skip && S.strict && res.status !== 'final' || res.skip && S.strict && res.status === 'final' && !ps.lines.length && LabChecker.refsOf(p).length > 3) {
        lastBad = null; fb.innerHTML = fbBox('warn', 'Correct, but too big a jump (strict mode)', esc(res.skip.msg), res.skip.suggest); drawWork(); return;
      }
      lastBad = null; ps.lines.push(raw); ps.state = res.state || ps.state; inp.value = ''; pv.innerHTML = '';
      if (board && LabInk.visible(board.strokes).length) { LabInk.Store.set(inkBase + ':L' + (ps.lines.length - 1), LabInk.visible(board.strokes)); board.setStrokes([]); }
      let out = '';
      if (res.note) out += fbBox('info', res.status === 'final' ? 'Note' : 'Good step', md(res.note));
      if (res.skip && res.status !== 'final') out += fbBox('warn', 'Correct — but you skipped steps', esc(res.skip.msg), res.skip.suggest);
      if (res.status === 'final') { ps.solved = true; ps.skip = res.skip ? esc(res.skip.msg) + '<div style="margin-top:6px">' + res.skip.suggest.map(s => KL(s)).join('<br>') + '</div>' : null; ps.note = null; if (!opts.ps) { LS(L.id).last = Date.now(); scheduleLesson(L); } }
      fb.innerHTML = res.status === 'final' ? '' : (out || fbBox('ok', '✓ Correct', 'Keep going — next line.'));
      persist(); drawWork(); if (!ps.solved) inp.focus();
    }
    function nextProblem() {
      if (i < L.problems.length - 1) { cur = { L, i: i + 1 }; practice(pane, L, i + 1); window.scrollTo(0, 0); }
      else { const s = lessonStats(L); if (s.solved === s.n) { toast('Lesson complete! 🎉'); go('#/'); } else { const k = L.problems.findIndex((q, k) => !PS(L.id, k).solved); cur = { L, i: k }; practice(pane, L, k); toast(`${s.n - s.solved} problem(s) left in this lesson`); } }
    }
    function showHint() {
      const lvl = Math.min(3, (ps.hintShown || 0) + 1);
      const go = () => {
        ps.hintShown = lvl; if (lvl > ps.hints) ps.hints = lvl; persist();
        let h = `<div class="fb info"><b class="h">Hint 1 · How to think</b>${md(p.hint || L.hint || 'Ask yourself what single operation brings you one step closer to the goal.')}</div>`;
        if (lvl >= 2) { const nr = LabChecker.nextRef(p, ps.state); if (nr) h += `<div class="fb info"><b class="h">Hint 2 · A good next line</b>${KL(nr[0])}${nr[1] ? `<div class="small muted">${esc(nr[1])}</div>` : ''}</div>`; }
        if (lvl >= 3) { const refs = LabChecker.refsOf(p); const whys = (p.steps || []).map(s => s[1] || ''); const off = refs.length - whys.length; h += `<div class="fb warn"><b class="h">Hint 3 · Full worked solution</b>${refs.map((r, k) => r ? `<div class="exline"><span>${KL(r)}</span><span class="why">${esc(whys[k - off] || (k === 0 ? 'start' : ''))}</span></div>` : '').join('')}<div class="small muted" style="margin-top:6px">Now type the lines yourself — understanding them is the point.</div></div>`; }
        hb.innerHTML = h; $('#hint', pane).textContent = lvl < 3 ? `💡 Hint ${lvl + 1}` : '💡 Hints shown';
      };
      if (lvl === 3 && (ps.hintShown || 0) < 3) confirmBox('Show the full solution?', 'Seeing the full solution lowers this problem\'s mastery score. Try hint 2 first if you haven\'t.', 'Show it').then(ok => ok && go()); else go();
    }
    // wire
    pane.querySelectorAll('.probnav [data-k]').forEach(b => b.onclick = () => { cur = { L, i: +b.dataset.k }; practice(pane, L, +b.dataset.k); });
    $('#chk', pane).onclick = check;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    inp.addEventListener('input', () => updatePreview());
    // ----- active field (main input or a fraction box) -----
    const fnum = $('#fnum', pane), fden = $('#fden', pane), fracb = $('#fracb', pane);
    let field = inp; [inp, fnum, fden].forEach(el => el.addEventListener('focus', () => { field = el; }));
    pane.querySelectorAll('#kb button').forEach(b => {
      b.addEventListener('pointerdown', e => e.preventDefault());
      b.onclick = () => { const a = b.dataset.act, f = field; if (a === 'frac') openFraction(); else if (a === 'del') { const st = f.selectionStart; if (st > 0 && st === f.selectionEnd) f.setRangeText('', st - 1, st, 'end'); else f.setRangeText('', f.selectionStart, f.selectionEnd, 'end'); f.dispatchEvent(new Event('input')); } else if (a === 'left' || a === 'right') { const st = Math.max(0, Math.min(f.value.length, f.selectionStart + (a === 'left' ? -1 : 1))); f.setSelectionRange(st, st); } else insertAt(f, b.dataset.t, +b.dataset.b); };
    });
    // ----- fraction builder: visual top/bottom boxes -> "(top)/(bottom)" in the line -----
    const fstack = []; // levels: {tgt:'inp'|'fnum'|'fden', s, e, num, den}
    function fracStr(n, d, before, after) { const f = `(${n})/(${d})`; return (/[\^\/]/.test(before || '') || /^\s*\^/.test(after || '')) ? `(${f})` : f; }
    function hostText(k) { const lv = fstack[k]; return lv.tgt === 'inp' ? inp.value : (lv.tgt === 'fnum' ? fstack[k - 1].num : fstack[k - 1].den); }
    function composed() {
      let n = fnum.value.trim(), d = fden.value.trim();
      for (let k = fstack.length - 1; k >= 0; k--) {
        const lv = fstack[k], host = hostText(k) || '';
        const merged = host.slice(0, lv.s) + fracStr(n || 'BOX', d || 'BOX', host[lv.s - 1], host.slice(lv.e)) + host.slice(lv.e);
        if (lv.tgt === 'inp') return merged;
        const par = fstack[k - 1]; if (lv.tgt === 'fnum') { n = merged; d = par.den; } else { n = par.num; d = merged; }
      }
      return inp.value;
    }
    function fracPath() { $('#fbpath', pane).textContent = 'Fraction' + fstack.slice(1).map(lv => lv.tgt === 'fnum' ? ' › inside the top' : ' › inside the bottom').join(''); }
    function openFraction() {
      const tgt = field === fnum ? 'fnum' : field === fden ? 'fden' : 'inp'; const el = field;
      if (tgt === 'inp' && fstack.length) { fnum.focus(); return; }
      if (tgt !== 'inp') { const top = fstack[fstack.length - 1]; top.num = fnum.value; top.den = fden.value; }
      fstack.push({ tgt, s: el.selectionStart ?? el.value.length, e: el.selectionEnd ?? el.value.length });
      fnum.value = ''; fden.value = ''; fracb.hidden = false; fracPath(); fnum.focus(); updatePreview();
    }
    function closeLevel(insert) {
      const n = fnum.value.trim(), d = fden.value.trim();
      if (insert && (!n || !d)) { toast(!n ? 'Fill in the top box' : 'Fill in the bottom box'); (!n ? fnum : fden).focus(); return false; }
      const lv = fstack.pop();
      if (lv.tgt === 'inp') {
        fracb.hidden = true;
        if (insert) { const str = fracStr(n, d, inp.value[lv.s - 1], inp.value.slice(lv.e)); inp.setRangeText(str, lv.s, lv.e, 'end'); }
        field = inp; inp.focus(); updatePreview(); return true;
      }
      const par = fstack[fstack.length - 1]; fnum.value = par.num || ''; fden.value = par.den || '';
      const box = lv.tgt === 'fnum' ? fnum : fden;
      if (insert) { const str = fracStr(n, d, box.value[lv.s - 1], box.value.slice(lv.e)); box.setRangeText(str, lv.s, lv.e, 'end'); }
      fracPath(); box.focus(); updatePreview(); return true;
    }
    function commitAllFractions() { while (fstack.length) if (!closeLevel(true)) return false; return true; }
    function updatePreview() { const v = (fstack.length ? composed() : inp.value).trim(); if (!v) { pv.innerHTML = ''; return; } const t = texOf(v); pv.innerHTML = t ? K(t) : '<span class="small">…</span>'; }
    [fnum, fden].forEach(el => el.addEventListener('input', updatePreview));
    fnum.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); fden.focus(); } else if (e.key === 'Escape') closeLevel(false); });
    fden.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); closeLevel(true); } else if (e.key === 'ArrowUp') { e.preventDefault(); fnum.focus(); } else if (e.key === 'Escape') closeLevel(false); });
    $('#fdone', pane).onclick = () => closeLevel(true);
    $('#fcancel', pane).onclick = () => closeLevel(false);
    // ----- handwriting board (working-out for the current line) -----
    let board = null;
    function mountBoard() { if (board || S.board === false) return; board = new LabInk.Board($('#wbhost', pane), { key: inkBase + ':cur', height: 210, heightBig: 340, hint: 'Write with Apple Pencil (pressure-sensitive) or a finger. This is your working-out only — the app checks the typed line, not the handwriting.' }); }
    function clearInk() { LabInk.Store.clearPrefix(inkBase + ':'); if (board) board.setKey(inkBase + ':cur'); }
    $('#wbtoggle', pane).onclick = () => { S.board = S.board === false; save(); $('#wbhost', pane).hidden = S.board === false; $('#wbtoggle', pane).textContent = S.board === false ? 'Show board' : 'Hide board'; mountBoard(); };
    mountBoard();
    pane.querySelectorAll('[data-ins]').forEach(b => { b.addEventListener('pointerdown', e => e.preventDefault()); b.onclick = () => insertAt(field, b.dataset.ins); });
    $('#hint', pane).onclick = showHint;
    $('#scr', pane).onclick = () => openScratch(inkBase + ':pad', p.prompt || p.start || '');
    $('#kbt', pane).onclick = () => { S.kb = !S.kb; save(); $('#kb', pane).hidden = !S.kb; };
    $('#undo', pane).onclick = () => { if (ps.solved) return; if (lastBad) { lastBad = null; } else if (ps.lines.length) { const lk = inkBase + ':L' + (ps.lines.length - 1); const back = LabInk.Store.get(lk); if (back && board && !LabInk.visible(board.strokes).length) board.setStrokes(back); LabInk.Store.set(lk, null); ps.lines.pop(); const replay = []; let st = {}; for (const l of ps.lines) { const r = LabChecker.check(p, replay, l, st); replay.push(l); st = r.state || st; } ps.state = st; persist(); } fb.innerHTML = ''; drawWork(); };
    $('#restart', pane).onclick = () => confirmBox('Restart this problem?', 'Your lines will be cleared. Mistake and hint counts stay.', 'Restart').then(ok => { if (!ok) return; clearInk(); ps.lines = []; ps.state = {}; ps.solved = false; ps.hintShown = 0; ps.skip = null; persist(); lastBad = null; fb.innerHTML = ''; hb.innerHTML = ''; drawWork(); });
    const pb = $('#prev', pane); if (pb) pb.onclick = () => { cur = { L, i: i - 1 }; practice(pane, L, i - 1); };
    const nb = $('#next', pane); if (nb) nb.onclick = nextProblem;
    if (ps.hintShown) { const k = ps.hintShown; ps.hintShown = k - 1; showHint(); }
    drawWork();
  }

  // ---------- review ----------
  function reviewView() {
    const due = LAB.allLessons().filter(isDue);
    if (!due.length) { app.innerHTML = homeTop() + `<main class="wrap"><h1>Review</h1><div class="card"><p>Nothing is due right now. 👌 Topics come back for review 1, 3, 7, 14 and 30 days after you master them, and sooner if mastery is low.</p><a class="btn" href="#/">Home</a></div></main>`; return; }
    const queue = [];
    due.forEach(L => { const order = L.problems.map((q, k) => ({ k, w: (PS(L.id, k).mistakes + PS(L.id, k).hints * 2) + Math.random() })).sort((a, b) => b.w - a.w); order.slice(0, 2).forEach(o => queue.push({ L, k: o.k })); });
    const Q = queue.slice(0, 6); let idx = 0; const results = {};
    function show() {
      if (idx >= Q.length) {
        Object.entries(results).forEach(([lid, arr]) => scheduleLesson(LAB.lesson(lid), arr.reduce((a, b) => a + b, 0) / arr.length)); save();
        app.innerHTML = homeTop() + `<main class="wrap"><h1>Review done ✓</h1><div class="card">${Object.entries(results).map(([lid, arr]) => `<p><b>${esc(LAB.lesson(lid).title)}</b> — ${Math.round(100 * arr.reduce((a, b) => a + b, 0) / arr.length)}% · next review in ${INTERVALS[LS(lid).box]} day(s)</p>`).join('')}<a class="btn" href="#/">Home</a></div></main>`; return;
      }
      LabInk.Store.clearPrefix('tmp:'); const { L, k } = Q[idx]; const temp = { lines: [], state: {}, solved: false, hints: 0, mistakes: 0 };
      app.innerHTML = homeTop() + `<main class="wrap"><h1>Spaced review</h1><p class="muted">${esc(L.title)} · ${idx + 1} of ${Q.length}</p><div id="pane"></div></main>`;
      practice($('#pane'), L, k, { ps: temp, nav: '', label: `Review ${idx + 1}/${Q.length}`, footer: `<div class="row" style="margin-top:14px;justify-content:flex-end"><button class="btn ghost sm" id="skipr">Skip</button></div>`,
        onSolvedNext: () => { const f = $('#fb'); const b = document.createElement('button'); b.className = 'btn ok sm'; b.textContent = idx === Q.length - 1 ? 'Finish review' : 'Next →'; b.style.marginTop = '10px'; b.onclick = () => { (results[L.id] = results[L.id] || []).push(pScore(temp)); idx++; show(); }; f.appendChild(b); } });
      $('#skipr').onclick = () => { (results[L.id] = results[L.id] || []).push(0); idx++; show(); };
    }
    show();
  }

  // ---------- settings ----------
  function settingsView() {
    const units = Object.values(LAB.units); const lessons = LAB.allLessons();
    app.innerHTML = topbar(`<button class="back" onclick="history.length>1?history.back():location.hash='#/'">‹ Back</button><span class="sp"></span><b>Settings</b><span class="sp"></span>`) + `<main class="wrap"><h1>Settings</h1>
      <section class="card"><h3>Appearance & practice</h3>
        <div class="setrow"><span>Theme</span><div class="seg">${['auto', 'light', 'dark'].map(t => `<button data-theme-set="${t}" class="${S.theme === t ? 'on' : ''}">${t[0].toUpperCase() + t.slice(1)}</button>`).join('')}</div></div>
        <div class="setrow"><span>Strict steps<br><span class="small muted">Reject big jumps until you write the intermediate line (otherwise: accept and flag).</span></span><div class="seg"><button data-strict="0" class="${!S.strict ? 'on' : ''}">Flag</button><button data-strict="1" class="${S.strict ? 'on' : ''}">Strict</button></div></div>
        <div class="setrow"><span>Math keyboard shown by default</span><div class="seg"><button data-kb="1" class="${S.kb ? 'on' : ''}">On</button><button data-kb="0" class="${!S.kb ? 'on' : ''}">Off</button></div></div>
      </section>
      <section class="card" style="margin-top:14px"><h3>Progress</h3>
        <div class="stats" style="margin:8px 0 6px"><div class="stat"><b>${lessons.reduce((a, L) => a + lessonStats(L).solved, 0)}</b><span class="small muted">problems solved</span></div><div class="stat"><b>${streak()}</b><span class="small muted">day streak</span></div><div class="stat"><b>${Object.keys(S.days).length}</b><span class="small muted">active days</span></div></div>
        <div class="setrow"><span>Export progress (JSON backup)</span><button class="btn ghost sm" id="exp">⬇︎ Export</button></div>
        <div class="setrow"><span>Import progress</span><label class="btn ghost sm">⬆︎ Import<input type="file" id="imp" accept="application/json,.json" hidden></label></div>
      </section>
      <section class="card" style="margin-top:14px"><h3>Reset</h3>
        <div class="setrow"><select id="rl">${lessons.map(L => `<option value="${L.id}">${esc(L.title)}</option>`).join('')}</select><button class="btn ghost sm" id="rlb">Reset lesson</button></div>
        <div class="setrow"><select id="ru">${units.map(u => `<option value="${u.id}">${esc(u.title)}</option>`).join('')}</select><button class="btn ghost sm" id="rub">Reset unit</button></div>
        <div class="setrow"><span>Everything (progress, streak, settings)</span><button class="btn danger sm" id="rall">Reset all</button></div>
      </section>
      <section class="card" style="margin-top:14px"><h3>About</h3><p class="small muted">Binny's Lab checks each line you write against the previous one (math.js does the algebra; equivalence is tested numerically and by solution sets). It recognises common mistakes — sign slips, distribution, order of operations, one-side-only operations, inequality flips, unit and conversion errors — and flags big jumps. Content lives in <span class="mono">content/*.js</span>; new units can be added without touching the app. Videos are YouTube links (nocookie embed). Version 1.0.</p></section>
      </main>`;
    app.querySelectorAll('[data-theme-set]').forEach(b => b.onclick = () => { S.theme = b.dataset.themeSet; save(); applyTheme(); settingsView(); });
    app.querySelectorAll('[data-strict]').forEach(b => b.onclick = () => { S.strict = b.dataset.strict === '1'; save(); settingsView(); });
    app.querySelectorAll('[data-kb]').forEach(b => b.onclick = () => { S.kb = b.dataset.kb === '1'; save(); settingsView(); });
    $('#exp').onclick = () => { const blob = new Blob([JSON.stringify({ app: 'binnys-lab', exported: new Date().toISOString(), data: S, ink: LabInk.Store.load() })], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `binnys-lab-progress-${today()}.json`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); toast('Progress exported'); };
    $('#imp').onchange = e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { const j = JSON.parse(r.result); const d = j.data || j; if (!d || typeof d.lessons !== 'object') throw new Error('bad'); confirmBox('Import progress?', 'This replaces the progress on this device with the file.', 'Import', true).then(ok => { if (!ok) return; S = Object.assign(blank(), d); if (j.ink && typeof j.ink === 'object') { try { localStorage.setItem('binnylab.ink.v1', JSON.stringify(j.ink)); } catch (er) { toast('Handwriting too large to import; progress imported'); } } save(); applyTheme(); toast('Progress imported'); settingsView(); }); } catch (err) { toast("That file isn't a Binny's Lab backup"); } }; r.readAsText(f); };
    $('#rlb').onclick = () => { const L = LAB.lesson($('#rl').value); confirmBox('Reset lesson?', `All progress and handwriting in “${esc(L.title)}” will be deleted.`, 'Reset', true).then(ok => { if (ok) { delete S.lessons[L.id]; LabInk.Store.clearPrefix(L.id + ':'); save(); toast('Lesson reset'); settingsView(); } }); };
    $('#rub').onclick = () => { const u = LAB.units[$('#ru').value]; confirmBox('Reset unit?', `All progress and handwriting in the ${u.lessons.length} lessons of “${esc(u.title)}” will be deleted.`, 'Reset unit', true).then(ok => { if (ok) { u.lessons.forEach(L => { delete S.lessons[L.id]; LabInk.Store.clearPrefix(L.id + ':'); }); save(); toast('Unit reset'); settingsView(); } }); };
    $('#rall').onclick = () => confirmBox('Reset everything?', 'All progress, handwriting, streak and settings on this device will be deleted. Consider exporting first.', 'Reset all', true).then(ok => { if (ok) { S = blank(); LabInk.Store.clearAll(); save(); applyTheme(); toast('Everything reset'); settingsView(); } });
  }

  // ---------- full-screen board ----------
  let fullBoard = null;
  function openScratch(key, ref) {
    closeScratch();
    const sc = document.createElement('div'); sc.id = 'scratch'; sc.className = 'scratch on';
    sc.innerHTML = `<div class="bar2"><b>Full-screen board</b><span class="ref" id="sref"></span><span class="sp"></span><button class="btn sm" id="sclose">Done</button></div><div class="sbody" id="sbody"></div>`;
    document.body.appendChild(sc);
    $('#sref').innerHTML = ref ? KL(ref) : '';
    fullBoard = new LabInk.Board($('#sbody'), { key, full: true, hint: 'Apple Pencil, finger or mouse. Saved with this problem. Not checked by the app.' });
    $('#sclose').onclick = closeScratch;
  }
  function closeScratch() { const sc = $('#scratch'); if (fullBoard) { fullBoard.destroy(); fullBoard = null; } if (sc) sc.remove(); }

  // ---------- boot ----------
  applyTheme();
  route();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => {});
  window.__lab = { state: () => S };
})();
