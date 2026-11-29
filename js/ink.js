/* Handwriting boards for Binny's Lab: Apple Pencil / touch / mouse via Pointer Events.
   Strokes are stored as vectors (coordinates in a 1000-unit-wide space) so they survive resizes and are cheap to save.
   The app does NOT read or check handwriting — it is working-out only. */
(function () {
  'use strict';
  const KEY = 'binnylab.ink.v1';
  const W = 1000; // logical width
  const COLORS = [['ink', 'var(--ink)'], ['blue', '#2f6fde'], ['red', '#d6333b'], ['green', '#169b5a']];
  const SIZES = { S: 2.2, M: 4, L: 7 };
  let penSeenAt = 0; // palm rejection: after a pen is used, touches don't draw (for 60 s since last pen contact)
  const penRecently = () => Date.now() - penSeenAt < 60000;

  // ---------- storage ----------
  const Store = {
    mem: {},
    load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } },
    get(k) { if (k.startsWith('tmp:')) return this.mem[k] || null; const d = this.load(); return d[k] ? d[k].s : null; },
    set(k, strokes) {
      if (k.startsWith('tmp:')) { this.mem[k] = strokes; return; }
      const d = this.load();
      if (!strokes || !strokes.length) delete d[k]; else d[k] = { t: Date.now(), s: strokes };
      for (let tries = 0; tries < 40; tries++) {
        try { localStorage.setItem(KEY, JSON.stringify(d)); return true; }
        catch (e) { // quota: drop the oldest drawings first
          const ks = Object.keys(d).filter(x => x !== k).sort((a, b) => d[a].t - d[b].t);
          if (!ks.length) return false; delete d[ks[0]];
        }
      }
      return false;
    },
    move(from, to) { const s = this.get(from); this.set(to, s); this.set(from, null); },
    clearPrefix(prefix) { const d = this.load(); let n = 0; for (const k of Object.keys(d)) if (k.startsWith(prefix)) { delete d[k]; n++; } try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} for (const k of Object.keys(this.mem)) if (k.startsWith(prefix) || k.startsWith('tmp:' + prefix)) delete this.mem[k]; return n; },
    clearAll() { try { localStorage.removeItem(KEY); } catch (e) {} this.mem = {}; },
    has(k) { const s = this.get(k); return !!(s && s.length); },
  };

  // ---------- drawing ----------
  function cssColor(c, el) {
    if (c && c.startsWith('var(')) return getComputedStyle(el || document.documentElement).getPropertyValue(c.slice(4, -1)).trim() || '#000';
    return c;
  }
  function drawStroke(ctx, st, scale, el) {
    const p = st.p; if (!p || p.length < 3) return;
    ctx.strokeStyle = cssColor(st.c, el); ctx.fillStyle = ctx.strokeStyle; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const wAt = i => Math.max(0.6, st.w * (st.pen ? 0.35 + 1.3 * (p[i + 2] / 100) : 1)) * scale;
    if (p.length === 3) { ctx.beginPath(); ctx.arc(p[0] * scale, p[1] * scale, wAt(0) / 2, 0, Math.PI * 2); ctx.fill(); return; }
    // smooth with quadratic curves through midpoints; width varies per segment (pressure)
    let px = p[0], py = p[1];
    for (let i = 3; i < p.length; i += 3) {
      const x = p[i], y = p[i + 1];
      const mx = (px + x) / 2, my = (py + y) / 2;
      ctx.beginPath(); ctx.lineWidth = wAt(i);
      if (i === 3) { ctx.moveTo(p[0] * scale, p[1] * scale); ctx.lineTo(mx * scale, my * scale); }
      else { const pmx = (p[i - 6] + px) / 2, pmy = (p[i - 5] + py) / 2; ctx.moveTo(pmx * scale, pmy * scale); ctx.quadraticCurveTo(px * scale, py * scale, mx * scale, my * scale); }
      ctx.stroke(); px = x; py = y;
    }
    ctx.beginPath(); ctx.lineWidth = wAt(p.length - 3); ctx.moveTo(((p[p.length - 6] + px) / 2) * scale, ((p[p.length - 5] + py) / 2) * scale); ctx.lineTo(px * scale, py * scale); ctx.stroke();
  }
  function renderTo(canvas, strokes, cssW, cssH) {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(cssW * dpr); canvas.height = Math.round(cssH * dpr);
    const ctx = canvas.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height);
    const scale = (cssW / W) * dpr;
    (strokes || []).forEach(s => drawStroke(ctx, s, scale, canvas));
  }

  // ---------- Board ----------
  // new Board(host, {key, height, compact, onChange, title})
  function Board(host, opt) {
    this.opt = Object.assign({ height: 220 }, opt || {});
    this.key = this.opt.key; this.strokes = Store.get(this.key) || []; this.redo = [];
    this.tool = 'pen'; this.color = 'ink'; this.size = 'M';
    const big = matchMedia('(min-width: 700px)').matches;
    host.innerHTML = `<div class="board ${this.opt.full ? 'full' : ''}">
      <div class="btools" role="toolbar" aria-label="Whiteboard tools">
        <button class="bt on" data-tool="pen" aria-label="Pen">✏️<span>Pen</span></button><button class="bt" data-tool="eraser" aria-label="Eraser">🧽<span>Eraser</span></button>
        <span class="bsep"></span>${COLORS.map(([n, c]) => `<button class="sw ${n === 'ink' ? 'on' : ''}" data-color="${n}" style="--c:${c}" aria-label="${n} ink"></button>`).join('')}
        <span class="bsep"></span>${Object.keys(SIZES).map(k => `<button class="bt sz ${k === 'M' ? 'on' : ''}" data-size="${k}" aria-label="Size ${k}">${k}</button>`).join('')}
        <span class="bsep"></span><button class="bt" data-act="undo" aria-label="Undo stroke">↶<span>Undo</span></button><button class="bt" data-act="clear" aria-label="Clear board">🗑<span>Clear</span></button>
        ${this.opt.extra || ''}
      </div>
      <canvas class="bcanvas" aria-label="Handwriting area" style="height:${this.opt.full ? '100%' : (big ? this.opt.heightBig || 320 : this.opt.height) + 'px'}"></canvas>
      <div class="bhint small muted">${this.opt.hint || 'Write with Apple Pencil or your finger. Working-out only — not checked.'}</div></div>`;
    this.el = host.firstElementChild; this.cv = this.el.querySelector('canvas'); this.ctx = this.cv.getContext('2d');
    this.el.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => this.setTool(b.dataset.tool));
    this.el.querySelectorAll('[data-color]').forEach(b => b.onclick = () => { this.color = b.dataset.color; this.setTool('pen'); this.el.querySelectorAll('[data-color]').forEach(x => x.classList.toggle('on', x === b)); });
    this.el.querySelectorAll('[data-size]').forEach(b => b.onclick = () => { this.size = b.dataset.size; this.el.querySelectorAll('[data-size]').forEach(x => x.classList.toggle('on', x === b)); });
    this.el.querySelector('[data-act=undo]').onclick = () => this.undo();
    this.el.querySelector('[data-act=clear]').onclick = () => this.clear();
    this.bind();
    this.ro = new ResizeObserver(() => this.redraw()); this.ro.observe(this.cv);
    this.redraw();
  }
  Board.prototype.setTool = function (t) { this.tool = t; this.el.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === t)); };
  Board.prototype.redraw = function () { const r = this.cv.getBoundingClientRect(); if (!r.width) return; this.cssW = r.width; this.cssH = r.height; renderTo(this.cv, this.strokes, r.width, r.height); };
  Board.prototype.save = function () { Store.set(this.key, this.strokes); if (this.opt.onChange) this.opt.onChange(this.strokes); };
  Board.prototype.undo = function () { if (!this.strokes.length) return; const s = this.strokes.pop(); if (s.erased) { this.strokes.push(...s.erased); delete s.erased; } this.redraw(); this.save(); };
  Board.prototype.clear = function () { if (!this.strokes.length) return; this.strokes = []; this.redraw(); this.save(); };
  Board.prototype.setKey = function (k) { this.key = k; this.strokes = Store.get(k) || []; this.redraw(); };
  Board.prototype.setStrokes = function (s) { this.strokes = s || []; this.redraw(); this.save(); };
  Board.prototype.bind = function () {
    const cv = this.cv; let cur = null, active = null;
    const toLogical = e => { const r = cv.getBoundingClientRect(); const k = W / r.width; return [Math.round((e.clientX - r.left) * k * 10) / 10, Math.round((e.clientY - r.top) * k * 10) / 10, Math.round((e.pointerType === 'pen' ? (e.pressure || 0.5) : 0.5) * 100)]; };
    const dpr = () => window.devicePixelRatio || 1;
    const eraseAt = (x, y) => {
      const R = 14 * (W / (this.cssW || W)) + 6; const hit = [];
      this.strokes = this.strokes.filter(s => { for (let i = 0; i < s.p.length; i += 3) if (Math.hypot(s.p[i] - x, s.p[i + 1] - y) < R + s.w) { hit.push(s); return false; } return true; });
      return hit;
    };
    let erasedNow = [];
    cv.addEventListener('pointerdown', e => {
      if (e.pointerType === 'pen') penSeenAt = Date.now();
      else if (e.pointerType === 'touch' && penRecently()) return; // palm rejection
      if (active != null) return; // one stroke at a time (ignore 2nd finger)
      e.preventDefault(); active = e.pointerId; try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      const pt = toLogical(e);
      if (this.tool === 'eraser' || e.button === 5) { erasedNow = eraseAt(pt[0], pt[1]); cur = { eraser: true }; if (erasedNow.length) this.redraw(); return; }
      cur = { c: COLORS.find(c => c[0] === this.color)[1], w: SIZES[this.size] * (W / Math.max(320, this.cssW || W)) * 1.6, pen: e.pointerType === 'pen' ? 1 : 0, p: pt.slice() };
      this.strokes.push(cur); this.redraw();
    });
    cv.addEventListener('pointermove', e => {
      if (e.pointerId !== active || !cur) return;
      e.preventDefault();
      const evs = (e.getCoalescedEvents && e.getCoalescedEvents().length) ? e.getCoalescedEvents() : [e];
      if (cur.eraser) { let changed = false; evs.forEach(ev => { const pt = toLogical(ev); const h = eraseAt(pt[0], pt[1]); if (h.length) { erasedNow.push(...h); changed = true; } }); if (changed) this.redraw(); return; }
      if (e.pointerType === 'pen') penSeenAt = Date.now();
      const ctx = this.ctx; const scale = (this.cssW / W) * dpr(); const startLen = cur.p.length;
      evs.forEach(ev => { const pt = toLogical(ev); const n = cur.p.length; if (Math.hypot(pt[0] - cur.p[n - 3], pt[1] - cur.p[n - 2]) >= 0.8) cur.p.push(...pt); });
      if (cur.p.length > startLen) { // incremental draw of the newest part
        const tail = { c: cur.c, w: cur.w, pen: cur.pen, p: cur.p.slice(Math.max(0, startLen - 6)) };
        drawStroke(ctx, tail, scale, cv);
      }
    });
    const end = e => {
      if (e.pointerId !== active) return; active = null;
      if (cur && cur.eraser) { if (erasedNow.length) { this.strokes.push({ c: 'transparent', w: 0, p: [], erased: erasedNow }); } erasedNow = []; cur = null; this.redraw(); this.save(); return; }
      if (cur) { cur = null; this.redraw(); this.save(); }
    };
    cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end); cv.addEventListener('lostpointercapture', end);
    // iOS: stop the page from scrolling/zooming while writing on the canvas
    cv.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
    cv.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
  };
  Board.prototype.destroy = function () { try { this.ro.disconnect(); } catch (e) {} };
  // erase-marker strokes (for undo of an erase) are invisible: keep them out of the "has ink" test
  const visible = s => (s || []).filter(x => x.p && x.p.length);

  // small read-only preview of saved ink (for an accepted step)
  function thumb(canvas, strokes, cssW) {
    const vs = visible(strokes); if (!vs.length) return;
    let maxY = 0; vs.forEach(s => { for (let i = 1; i < s.p.length; i += 3) maxY = Math.max(maxY, s.p[i]); });
    const cssH = Math.max(60, Math.min(420, (maxY + 30) * cssW / W));
    canvas.style.width = cssW + 'px'; canvas.style.height = cssH + 'px';
    renderTo(canvas, vs, cssW, cssH);
  }

  window.LabInk = { Board, Store, thumb, visible, penRecently };
})();
