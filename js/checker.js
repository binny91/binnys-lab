/* Binny's Lab step checker. Works in the browser (window.math) and in Node (require('mathjs')). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('mathjs'));
  else root.LabChecker = factory(root.math);
})(typeof self !== 'undefined' ? self : this, function (M) {
  'use strict';
  const EPS = 1e-9;
  const FUNCS = new Set(['sqrt', 'cbrt', 'abs', 'sin', 'cos', 'tan', 'asin', 'acos', 'atan', 'log', 'ln', 'exp', 'nthRoot', 'pi', 'e', 'deg', 'rad']);

  // ---------- input normalisation ----------
  function normalize(s) {
    if (s == null) return '';
    s = String(s).trim()
      .replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/[−–—]/g, '-')
      .replace(/≤|=</g, '<=').replace(/≥|=>/g, '>=').replace(/≠/g, '!=')
      .replace(/π/g, 'pi').replace(/θ/g, 'theta').replace(/²/g, '^2').replace(/³/g, '^3')
      .replace(/[₀]/g, '0').replace(/[₁]/g, '1').replace(/[₂]/g, '2')
      .replace(/Δ\s*([a-zA-Z])/g, 'd$1')
      .replace(/\b([a-zA-Z])_\{?(\w)\}?/g, '$1$2')
      .replace(/√\s*\(/g, 'sqrt(').replace(/√\s*([0-9.]+|[a-zA-Z]\w*)/g, 'sqrt($1)')
      .replace(/(\d)\s*°/g, '$1 deg').replace(/°/g, ' deg')
      .replace(/\bln\(/g, 'log(')
      .replace(/\bm\/s2\b/g, 'm/s^2')
      .replace(/\bkm\/hr\b/g, 'km/h').replace(/\bkmh\b/g, 'km/h')
      .replace(/(\d),(\d{3})(?!\d)/g, '$1$2')
      ;
    s = stripParens(s);
    s = s.replace(/(^|[^a-zA-Z_])([a-zA-Z])\s*\(/g, '$1$2*(');
    return s;
  }

  // "(3)/(4)" (from the fraction builder) -> "3/4": drop brackets around a lone non-negative number or single letter,
  // unless the bracket belongs to a function call or touches a digit/letter that would merge with it.
  function stripParens(s) {
    const re = /\((\s*)(\d+(?:\.\d+)?|[a-zA-Z])(\s*)\)/g;
    let out = s, changed = true, guard = 0;
    while (changed && guard++ < 50) {
      changed = false; re.lastIndex = 0; let m;
      while ((m = re.exec(out))) {
        const before = out[m.index - 1] || '', after = out[m.index + m[0].length] || '';
        if (/[a-zA-Z_0-9.]/.test(before) || /[a-zA-Z_0-9.(]/.test(after)) continue;
        out = out.slice(0, m.index) + m[2] + out.slice(m.index + m[0].length); changed = true; break;
      }
    }
    return out;
  }

  // split on a single top-level relation; returns {rel, parts:[...]} (parts may be >2 for chains of '=')
  function splitRelation(s) {
    const parts = []; const rels = []; let depth = 0, cur = '';
    for (let i = 0; i < s.length; i++) {
      const c = s[i], n = s[i + 1];
      if (c === '(' || c === '[') depth++;
      if (c === ')' || c === ']') depth--;
      if (depth === 0) {
        if ((c === '<' || c === '>') && n === '=') { parts.push(cur); rels.push(c + '='); cur = ''; i++; continue; }
        if (c === '!' && n === '=') { parts.push(cur); rels.push('!='); cur = ''; i++; continue; }
        if (c === '<' || c === '>' || c === '=') { parts.push(cur); rels.push(c); cur = ''; continue; }
      }
      cur += c;
    }
    parts.push(cur);
    return { parts: parts.map(p => p.trim()), rels };
  }

  function parse(s) { return M.parse(s); }
  function symbolsOf(node) {
    const out = new Set();
    node.traverse((n, path, parent) => {
      if (n.isSymbolNode && !(parent && parent.isFunctionNode && parent.fn === n) && !FUNCS.has(n.name)) out.add(n.name);
    });
    return out;
  }
  function complexity(node) { let c = 0; node.traverse(n => { if (!n.isParenthesisNode) c++; }); return c; }
  function num(v) {
    if (typeof v === 'number') return v;
    if (v && typeof v === 'object') {
      if (v.isFraction) return v.valueOf();
      if (v.isBigNumber) return v.toNumber();
      if (v.isComplex) return Math.abs(v.im) < 1e-10 ? v.re : NaN;
      if (v.isUnit) return NaN;
    }
    if (typeof v === 'boolean') return NaN;
    return Number(v);
  }
  function near(a, b, rel) {
    rel = rel || 1e-9;
    if (!isFinite(a) || !isFinite(b)) return false;
    return Math.abs(a - b) <= rel * Math.max(1, Math.abs(a), Math.abs(b));
  }
  function evalNum(node, scope) { try { return num(node.evaluate(Object.assign({}, scope))); } catch (e) { return NaN; } }
  const GREEK = { theta: '\\theta', pi: '\\pi', alpha: '\\alpha', omega: '\\omega' };
  function symTex(name) {
    if (GREEK[name]) return GREEK[name];
    let m;
    if ((m = name.match(/^d([a-zA-Z])$/)) && name !== 'deg') return '\\Delta ' + m[1];
    if ((m = name.match(/^([a-zA-Z])(\d+)$/))) return m[1] + '_{' + m[2] + '}';
    if ((m = name.match(/^([a-zA-Z])([a-z])$/)) && name !== 'hr') return m[1] + '_{' + m[2] + '}';
    if ((m = name.match(/^([A-Z])([xy])$/))) return m[1] + '_{' + m[2] + '}';
    return name.length > 1 ? '\\mathrm{' + name + '}' : name;
  }
  function unitTex(u) { if (u.trim() === 'deg') return '^{\\circ}'; return '\\mathrm{' + u.replace(/\s+/g, '').replace(/\*/g, '\\cdot ').replace(/\^(-?\d+)/g, '^{$1}').replace(/deg/g, '^{\\circ}') + '}'; }
  function partTex(p, vars) {
    vars = vars || new Set();
    const isUnit = n => !vars.has(n) && isUnitName(n) && !/^[xy]$/.test(n);
    // trailing unit, e.g. "20 m/s^2" or "(5+6) m/s"
    const m = p.match(/^(.*?[\d).\s])\s*([a-zA-Z]+(?:\^-?\d+)?(?:\s*[*\/]\s*[a-zA-Z]+(?:\^-?\d+)?)*)\s*$/);
    if (m && m[1].trim() && m[2].match(/[a-zA-Z]+/g).every(isUnit) && /[\d).]$/.test(m[1].trim())) {
      return partTex(m[1].trim(), vars) + (m[2].trim() === 'deg' ? '' : '\\,') + unitTex(m[2]);
    }
    const handler = (node, options) => {
      if (node.isOperatorNode && node.op === '/' && node.args.length === 2) {
        const un = a => (a.isParenthesisNode ? a.content : a).toTex(options);
        return '\\frac{' + un(node.args[0]) + '}{' + un(node.args[1]) + '}';
      }
      if (node.isSymbolNode && node.name === 'BOX') return '\\square ';
      if (node.isSymbolNode) { if (node.name === 'deg') return '{}^{\\circ}'; if (isUnit(node.name) && !GREEK[node.name]) return '{\\mathrm{' + node.name + '}}'; return '{' + symTex(node.name) + '}'; }
    };
    return M.parse(p).toTex({ parenthesis: 'keep', implicit: 'hide', handler }).replace(/(\d)~(?=[a-zA-Z\\({])(?!\{\\mathrm)/g, '$1').replace(/~/g, '\\,');
  }
  function tex(s, vars) {
    try {
      const sp = splitRelation(normalize(s));
      const T = { '<=': ' \\le ', '>=': ' \\ge ', '<': ' < ', '>': ' > ', '=': ' = ', '!=': ' \\ne ' };
      const V = new Set(vars || []);
      return sp.parts.map(p => p === '' ? '' : partTex(p, V)).reduce((acc, p, i) => i === 0 ? p : acc + T[sp.rels[i - 1]] + p, '');
    } catch (e) { return null; }
  }
  const SAMPLES = [1.37, 2.71, 0.53, 3.91, 1.83, 4.47];
  function scopeFor(vars, k) { const s = {}; vars.forEach((v, i) => { s[v] = SAMPLES[(k + i * 2) % SAMPLES.length] + i * 0.31; }); return s; }
  function sameExpr(a, b, vars) {
    let tested = 0;
    for (let k = 0; k < 5; k++) {
      const sc = scopeFor(vars, k);
      const va = evalNum(a, sc), vb = evalNum(b, sc);
      if (isNaN(va) && isNaN(vb)) continue;
      if (!near(va, vb, 1e-8)) return false;
      tested++;
    }
    return tested > 0;
  }

  // ---------- linear analysis ----------
  function linear1(hNode, v) { // h(x) = k x + b ?
    const f = x => evalNum(hNode, { [v]: x });
    const pts = [0, 1, 2, -1, 3.5].map(f);
    if (pts.some(p => !isFinite(p))) {
      // try avoiding 0 (e.g. x in denominator)
      const q = [0.5, 1.5, 2.5].map(f);
      if (q.some(p => !isFinite(p))) return null;
      const k = q[1] - q[0];
      if (!near(q[2] - q[1], k, 1e-7)) return { nonlinear: true, f };
      return { k, b: q[0] - 0.5 * k, f };
    }
    const k = pts[1] - pts[0], b = pts[0];
    const lin = near(pts[2], 2 * k + b, 1e-7) && near(pts[3], -k + b, 1e-7) && near(pts[4], 3.5 * k + b, 1e-7);
    if (!lin) return { nonlinear: true, f };
    return { k, b, f };
  }
  function linear2(hNode, vx, vy) {
    const f = (x, y) => evalNum(hNode, { [vx]: x, [vy]: y });
    const c = f(0, 0), a = f(1, 0) - c, b = f(0, 1) - c;
    if (![c, a, b].every(isFinite)) return null;
    const ok = near(f(2, 3), 2 * a + 3 * b + c, 1e-7) && near(f(-1.5, 2.5), -1.5 * a + 2.5 * b + c, 1e-7);
    return ok ? { a, b, c } : { nonlinear: true };
  }
  function solveSet(L, R, rel, v) { // linear (in)equation -> {type:'point'|'all'|'none'|'ray', r, dir}
    const h = new M.OperatorNode('-', 'subtract', [L, R]);
    const lin = linear1(h, v);
    if (!lin) return { type: 'bad' };
    if (lin.nonlinear) return { type: 'nonlinear', f: lin.f };
    const { k, b } = lin;
    if (Math.abs(k) < 1e-10) {
      const truth = { '=': Math.abs(b) < 1e-9, '<': b < -1e-9, '>': b > 1e-9, '<=': b <= 1e-9, '>=': b >= -1e-9 }[rel];
      return { type: truth ? 'all' : 'none' };
    }
    const r = -b / k;
    if (rel === '=') return { type: 'point', r };
    let dir = rel; // h = k(x - r);  h rel 0
    if (k < 0) dir = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[rel];
    return { type: 'ray', r, dir };
  }
  function fmt(x) { if (!isFinite(x)) return String(x); const r = Math.round(x * 1e6) / 1e6; const f = M.fraction ? null : null; return String(r); }
  function niceNum(x) {
    if (Number.isInteger(Math.round(x * 1e9) / 1e9)) return String(Math.round(x));
    try { const fr = M.fraction(x); if (fr.d <= 100) return (fr.s < 0 ? '-' : '') + fr.n + '/' + fr.d; } catch (e) {}
    return fmt(x);
  }

  // ---------- error-pattern helpers ----------
  function distributionVariants(node) {
    const out = [];
    // k*(a+b) -> k*a + b   ;  -(a-b) -> -a - b  ; a - (b + c) -> a - b + c
    const t1 = node.transform(n => {
      if (n.isOperatorNode && n.op === '*' && n.args.length === 2) {
        const [A, B] = n.args; const P = B.isParenthesisNode ? B.content : null;
        if (P && P.isOperatorNode && (P.op === '+' || P.op === '-') && P.args.length === 2)
          return new M.OperatorNode(P.op, P.fn, [new M.OperatorNode('*', 'multiply', [A, P.args[0]]), P.args[1]]);
      }
      return n;
    });
    out.push(t1);
    const t2 = node.transform(n => {
      if (n.isOperatorNode && n.op === '-' && n.args.length === 2 && n.args[1].isParenthesisNode) {
        const P = n.args[1].content;
        if (P.isOperatorNode && (P.op === '+' || P.op === '-') && P.args.length === 2)
          return new M.OperatorNode(P.op, P.fn, [new M.OperatorNode('-', 'subtract', [n.args[0], P.args[0]]), P.args[1]]);
      }
      if (n.isOperatorNode && n.op === '-' && n.args.length === 1 && n.args[0].isParenthesisNode) {
        const P = n.args[0].content;
        if (P.isOperatorNode && (P.op === '+' || P.op === '-') && P.args.length === 2)
          return new M.OperatorNode(P.op, P.fn, [new M.OperatorNode('-', 'unaryMinus', [P.args[0]]), P.args[1]]);
      }
      if (n.isOperatorNode && n.op === '*' && n.args.length === 2 && n.args[1].isParenthesisNode) {
        const A = n.args[0]; const P = n.args[1].content; const kv = evalNum(A, {});
        if (isFinite(kv) && kv < 0 && P.isOperatorNode && (P.op === '+' || P.op === '-') && P.args.length === 2) {
          const absA = new M.ConstantNode(-kv);
          return new M.OperatorNode(P.op, P.fn, [new M.OperatorNode('*', 'multiply', [A, P.args[0]]), new M.OperatorNode('*', 'multiply', [absA, P.args[1]])]);
        }
      }
      return n;
    });
    out.push(t2);
    return out;
  }
  function fractionAddVariant(node) { // a/b + c/d -> (a+c)/(b+d)
    return node.transform(n => {
      if (n.isOperatorNode && (n.op === '+' || n.op === '-') && n.args.length === 2) {
        const [A, B] = n.args.map(x => x.isParenthesisNode ? x.content : x);
        if (A.isOperatorNode && A.op === '/' && B.isOperatorNode && B.op === '/')
          return new M.OperatorNode('/', 'divide', [new M.ParenthesisNode(new M.OperatorNode(n.op, n.fn, [A.args[0], B.args[0]])), new M.ParenthesisNode(new M.OperatorNode('+', 'add', [A.args[1], B.args[1]]))]);
      }
      return n;
    });
  }
  function leftToRight(str) { // evaluate + - * / strictly left to right (no parentheses)
    if (/[()^a-zA-Z]/.test(str)) return NaN;
    const toks = str.replace(/\s+/g, '').match(/(\d*\.?\d+|[+\-*/])/g);
    if (!toks) return NaN;
    let i = 0; let acc; let sign = 1;
    if (toks[0] === '-') { sign = -1; i++; }
    acc = sign * parseFloat(toks[i++]);
    while (i < toks.length) { const op = toks[i++]; const v = parseFloat(toks[i++]); if (isNaN(v)) return NaN; acc = op === '+' ? acc + v : op === '-' ? acc - v : op === '*' ? acc * v : acc / v; }
    return acc;
  }
  function powerBeforeVariant(node) { // a*b^c -> (a*b)^c ; -a^2 -> (-a)^2
    return node.transform(n => {
      if (n.isOperatorNode && n.op === '^' && n.args[0].isConstantNode) return n;
      if (n.isOperatorNode && n.op === '-' && n.args.length === 1 && n.args[0].isOperatorNode && n.args[0].op === '^')
        return new M.OperatorNode('^', 'pow', [new M.ParenthesisNode(new M.OperatorNode('-', 'unaryMinus', [n.args[0].args[0]])), n.args[0].args[1]]);
      return n;
    });
  }

  // ---------- reference-step matching (detect skipped steps) ----------
  function canon(s, mode) {
    try {
      const sp = splitRelation(normalize(s));
      return sp.parts.map(p => M.simplify(p).toString({ implicit: 'hide' }).replace(/\s+/g, '')).join(sp.rels[0] || '');
    } catch (e) { return null; }
  }
  function rawCanon(s) { try { return M.parse(normalize(s)).toString({ implicit: 'show' }).replace(/\s+/g, ''); } catch (e) { return s; } }
  function refsOf(p) {
    const st = (p.steps || []).map(s => Array.isArray(s) ? s[0] : s);
    if (p.type === 'phys') return st;
    if (st.length && p.start && rawCanon(st[0]) === rawCanon(p.start)) return st;
    return [p.start || '', ...st];
  }
  function refPos(problem, raw, prevPos) {
    const refs = refsOf(problem);
    if (!refs.length) return null;
    const c = canon(raw);
    if (c == null) return null;
    for (let j = refs.length - 1; j > prevPos; j--) {
      const r = canon(refs[j]);
      if (r && r === c) return j;
      // swapped sides of an equation
      if (r && r.includes('=') && c.includes('=')) { const [a, b] = r.split('='); if (b + '=' + a === c) return j; }
    }
    return null;
  }

  // ---------- per-type checks ----------
  function relOf(input) { const sp = splitRelation(input); return sp; }
  function msg(status, text, extra) { return Object.assign({ status, msg: text }, extra || {}); }

  function checkExpr(p, prevRaw, raw, ctx) {
    const vars = p.vars || [];
    let A, B;
    try { A = parse(normalize(prevRaw)); } catch (e) { return msg('invalid', 'Internal: cannot read previous line.'); }
    try { B = parse(normalize(raw)); } catch (e) { return msg('invalid', "I couldn't read that line. Check the brackets and operators."); }
    const unknown = [...symbolsOf(B)].filter(s => !vars.includes(s));
    if (unknown.length) return msg('invalid', `I don't recognise "${unknown[0]}" here.` + (vars.length ? ` Use ${vars.join(', ')}.` : ' This problem only uses numbers.'));
    if (sameExpr(A, B, vars.length ? vars : ['_'])) return null; // equivalent; caller decides final/skip
    // ---- diagnose
    const sc = scopeFor(vars, 0);
    const vb = evalNum(B, sc), va = evalNum(A, sc);
    for (const t of (p.traps || [])) {
      try { const T = parse(normalize(t.v)); if (sameExpr(T, B, vars.length ? vars : ['_'])) return msg('wrong', t.m, { kind: 'trap' }); } catch (e) {}
    }
    if (near(vb, -va, 1e-8) && Math.abs(va) > 1e-12) return msg('wrong', 'Sign error: your line has the opposite sign of the previous one. Check each minus sign — especially "minus times minus = plus" and subtracting a negative.', { kind: 'sign' });
    const ltr = leftToRight(normalize(prevRaw));
    if (isFinite(ltr) && near(ltr, vb, 1e-8) && !near(ltr, va, 1e-8)) return msg('wrong', 'Order of operations (PEMDAS): you worked strictly left to right. Multiplication and division must be done before addition and subtraction.', { kind: 'order' });
    try { const pv = powerBeforeVariant(A); if (near(evalNum(pv, sc), vb, 1e-8) && !near(evalNum(pv, sc), va, 1e-8)) return msg('wrong', 'Powers come before multiplication and before the minus sign: $-3^2 = -9$, while $(-3)^2 = 9$. Apply the exponent only to what it touches.', { kind: 'power' }); } catch (e) {}
    try { const fv = fractionAddVariant(A); if (near(evalNum(fv, sc), vb, 1e-8)) return msg('wrong', "Fractions: you can't add the tops and the bottoms separately. First rewrite both fractions with a common denominator, then add only the numerators.", { kind: 'fraction' }); } catch (e) {}
    for (const dv of distributionVariants(A)) { if (near(evalNum(dv, sc), vb, 1e-8) && !near(evalNum(dv, sc), va, 1e-8)) return msg('wrong', 'Distribution error: the number (and its sign) in front of the parentheses multiplies EVERY term inside. $-2(x-3) = -2x + 6$.', { kind: 'distribute' }); }
    return msg('wrong', vars.length ? "This line isn't equivalent to the previous one — try plugging in a number for the variable to compare both lines." : "This line doesn't have the same value as the previous one. Re-do just the last operation you changed.", { kind: 'generic' });
  }

  function exprIsFinal(p, raw) {
    const B = parse(normalize(raw));
    const ans = parse(normalize(p.answer));
    if (p.form === 'fraction') {
      const n = B.isParenthesisNode ? B.content : B;
      const v = evalNum(B, {});
      if (Number.isInteger(Math.round(v * 1e9) / 1e9) && (n.isConstantNode || (n.isOperatorNode && n.fn === 'unaryMinus' && n.args[0].isConstantNode))) return { final: true };
      let N = n, neg = false; if (N.isOperatorNode && N.fn === 'unaryMinus') { neg = true; N = N.args[0]; }
      if (N.isOperatorNode && N.op === '/' && N.args.every(a => a.isConstantNode || (a.isOperatorNode && a.fn === 'unaryMinus' && a.args[0].isConstantNode))) {
        const a = Math.abs(evalNum(N.args[0], {})), b = Math.abs(evalNum(N.args[1], {}));
        if (!Number.isInteger(a) || !Number.isInteger(b)) return { final: false, note: 'Write the result as a fraction of whole numbers.' };
        const g = M.gcd(a, b); if (g !== 1) return { final: false, note: `Correct value — but not fully simplified: both numbers divide by ${g}.` };
        return { final: true };
      }
      if (/\./.test(raw)) return { final: false, note: 'Correct value as a decimal. This problem wants the answer as a simplified fraction.' };
      return { final: false };
    }
    if (p.start && rawCanon(raw) === rawCanon(p.start)) return { final: false };
    if (p.form === 'surd') {
      const t = normalize(raw).replace(/\s+/g, '');
      if (/^-?\d+$/.test(t)) return { final: true };
      const m = t.match(/^(-?\d*)\*?sqrt\((\d+)\)$/);
      if (!m) return { final: false, note: 'Correct value — now write it as one simplified root, like 5√2.' };
      const n = parseInt(m[2], 10);
      for (let k = 2; k * k <= n; k++) if (n % (k * k) === 0) return { final: false, note: `Correct, but √${n} can still be simplified: ${k * k} is a perfect-square factor.` };
      return { final: true };
    }
    if (p.form === 'sci') {
      const m = normalize(raw).replace(/\s+/g, '').match(/^(-?\d+(?:\.\d+)?)\*10\^\(?(-?\d+)\)?$/);
      if (!m) return { final: false, note: 'Correct value — now write it in scientific notation: a × 10^n with 1 ≤ a < 10.' };
      const a = Math.abs(parseFloat(m[1]));
      if (a < 1 || a >= 10) return { final: false, note: `Correct value, but the front number must be between 1 and 10 (you have ${m[1]}). Shift the decimal point and adjust the power.` };
      return { final: true };
    }
    const cB = complexity(B), cA = complexity(ans);
    if (cB <= cA) return { final: true };
    // plain number when answer is number
    if (!symbolsOf(B).size && B.isConstantNode) return { final: true };
    return { final: false };
  }

  function sideNodes(raw) {
    const sp = splitRelation(normalize(raw));
    if (sp.rels.length !== 1) return null;
    return { L: parse(sp.parts[0] || 'NaN'), R: parse(sp.parts[1] || 'NaN'), rel: sp.rels[0], parts: sp.parts };
  }
  function linearParts(node, v) { const l = linear1(node, v); return l && !l.nonlinear ? l : null; }

  function checkEq(p, prevRaw, raw) {
    const v = p.var || 'x';
    let P, U;
    try { P = sideNodes(prevRaw); } catch (e) { return msg('invalid', 'Internal: cannot read previous line.'); }
    try { U = sideNodes(raw); } catch (e) { return msg('invalid', "I couldn't read that line. Check brackets and operators."); }
    const isIneq = p.type === 'ineq';
    if (!U) return msg('invalid', isIneq ? 'Write an inequality, with one sign (<, >, ≤ or ≥).' : 'Each line should be an equation with exactly one "=" sign.');
    if (!isIneq && U.rel !== '=') return msg('invalid', 'This is an equation — use "=".');
    if (isIneq && U.rel === '=') return msg('invalid', 'Keep the inequality sign (<, >, ≤, ≥) — don\'t switch to "=".');
    const unknown = [...new Set([...symbolsOf(U.L), ...symbolsOf(U.R)])].filter(s => s !== v);
    if (unknown.length) return msg('invalid', `Use only the variable ${v} (I see "${unknown[0]}").`);
    const sP = solveSet(P.L, P.R, P.rel, v), sU = solveSet(U.L, U.R, U.rel, v);
    if (sU.type === 'bad') return msg('invalid', "I couldn't evaluate that line.");
    if (sU.type === 'nonlinear' && sP.type === 'point') {
      if (Math.abs(sU.f(sP.r)) < 1e-7) return { status: 'ok', note: 'Careful: this line is no longer linear (did you multiply by an expression with ' + v + '?). It still holds for the solution, so I accept it.' };
      return msg('wrong', "This line isn't true for the solution of the previous line. Undo the last operation.");
    }
    const same = (sP.type === sU.type) && (sP.type === 'all' || sP.type === 'none' || (near(sP.r, sU.r, 1e-8) && (sP.type === 'point' || sP.dir === sU.dir)));
    if (same) return null;
    if (sU.type === 'all') return msg('wrong', `Your line is always true (${v} disappeared without leaving a statement to solve). You probably did something to only one side, or cancelled ${v} by mistake.`);
    if (sU.type === 'none') return msg('wrong', `Your line can never be true (e.g. 0 = 5). Check the last operation — something was applied to only one side.`);
    // inequality direction
    if (isIneq && sU.type === 'ray' && sP.type === 'ray' && near(sP.r, sU.r, 1e-8))
      return msg('wrong', 'Same boundary number, but the inequality sign points the wrong way. Rule: when you multiply or divide both sides by a NEGATIVE number, flip the sign (< becomes >).', { kind: 'flip' });
    const s = sP.r, r = sU.r;
    for (const t of (p.traps || [])) if (t.root != null && near(t.root, r, 1e-8)) return msg('wrong', t.m, { kind: 'trap' });
    for (const side of ['L', 'R']) {
      for (const dv of distributionVariants(P[side])) {
        const other = side === 'L' ? P.R : P.L;
        const st = side === 'L' ? solveSet(dv, other, P.rel, v) : solveSet(other, dv, P.rel, v);
        if (st.type === 'point' || st.type === 'ray') if (near(st.r, r, 1e-8) && !near(st.r, s, 1e-8)) return msg('wrong', 'Distribution error: the number in front of the parentheses (with its sign!) multiplies EVERY term inside. Example: $-3(x-2) = -3x + 6$.', { kind: 'distribute' });
      }
    }
    if (near(r, -s, 1e-8) && Math.abs(s) > 1e-12) return msg('wrong', `Sign error: your line leads to ${v} = ${niceNum(r)}, the opposite sign of what the previous line gives. When a term moves across the "=" it changes sign.`, { kind: 'sign' });
    const lp = linearParts(P.L, v), rp = linearParts(P.R, v);
    if (lp && rp) {
      const a1 = lp.k, b1 = lp.b, a2 = rp.k, b2 = rp.b;
      if (Math.abs(a1 - a2) > 1e-10 && near(r, (b1 + b2) / (a1 - a2), 1e-8)) return msg('wrong', 'When you move a number to the other side, its sign flips: "+5" on the left becomes "−5" on the right. It looks like a number crossed the "=" without changing sign.', { kind: 'move' });
      if (Math.abs(a1 + a2) > 1e-10 && near(r, (b2 - b1) / (a1 + a2), 1e-8)) return msg('wrong', `When you move a ${v}-term to the other side, its sign flips (e.g. "3${v}" on the right becomes "−3${v}" on the left).`, { kind: 'move' });
      // k x = c  -> wrong undo
      const k = a1 - a2, c = b2 - b1;
      if (Math.abs(k) > 1e-10 && Math.abs(k - 1) > 1e-10) {
        if (near(r, c - k, 1e-8)) return msg('wrong', `To undo "${niceNum(k)}·${v}" you must DIVIDE both sides by ${niceNum(k)}, not subtract it.`, { kind: 'divide' });
        if (near(r, c * k, 1e-8)) return msg('wrong', `You multiplied by ${niceNum(k)} instead of dividing. "${niceNum(k)}${v} = ${niceNum(c)}" → ${v} = ${niceNum(c)} ÷ ${niceNum(k)}.`, { kind: 'divide' });
        if (Math.abs(c) > 1e-10 && near(r, k / c, 1e-8)) return msg('wrong', `The division is upside down: from "${niceNum(k)}${v} = ${niceNum(c)}" we get ${v} = ${niceNum(c)}/${niceNum(k)}, not ${niceNum(k)}/${niceNum(c)}.`, { kind: 'divide' });
      }
    }
    // one side only
    const vars = [v];
    const Lsame = sameExpr(P.L, U.L, vars), Rsame = sameExpr(P.R, U.R, vars);
    const LsameR = sameExpr(P.L, U.R, vars), RsameL = sameExpr(P.R, U.L, vars);
    if ((Lsame && !Rsame) || (Rsame && !Lsame) || (LsameR && !RsameL) || (RsameL && !LsameR))
      return msg('wrong', 'You changed only one side of the equation. Whatever you add, subtract, multiply or divide on one side, you must do to the other side too.', { kind: 'oneside' });
    if (sU.type === 'point' || sU.type === 'ray') return msg('wrong', `This line isn't equivalent to the previous one: it would give ${v} ${sU.type === 'ray' ? sU.dir : '='} ${niceNum(r)}, but the previous line has a different solution. Re-check just your last operation.`, { kind: 'generic' });
    return msg('wrong', "This line isn't equivalent to the previous one.");
  }

  function eqIsFinal(p, raw) {
    const v = p.var || 'x';
    const U = sideNodes(raw);
    const isVar = n => n.isSymbolNode && n.name === v;
    const isNum = n => !symbolsOf(n).size;
    if (!(isVar(U.L) && isNum(U.R)) && !(isVar(U.R) && isNum(U.L))) return { final: false };
    const numSide = isVar(U.L) ? U.R : U.L;
    const nc = numSide.isParenthesisNode ? numSide.content : numSide;
    const simpleNum = nc.isConstantNode || (nc.isOperatorNode && nc.fn === 'unaryMinus' && nc.args[0].isConstantNode) ||
      (nc.isOperatorNode && nc.op === '/' && nc.args.every(a => a.isConstantNode || (a.isOperatorNode && a.fn === 'unaryMinus' && a.args[0].isConstantNode)));
    if (!simpleNum) return { final: false, note: `Almost — now calculate the right-hand side to a single number.` };
    if (nc.isOperatorNode && nc.op === '/') {
      const a = Math.abs(evalNum(nc.args[0], {})), b = Math.abs(evalNum(nc.args[1], {}));
      if (Number.isInteger(a) && Number.isInteger(b)) { const g = M.gcd(a, b); if (g === b) return { final: false, note: `Almost — now calculate ${a}/${b} to a single number.` }; if (g > 1) return { final: false, note: `Correct — now simplify the fraction (divide top and bottom by ${g}).` }; }
    }
    if (U.L.isSymbolNode === false && isVar(U.R) && U.rel !== '=') return { final: true, note: `Tip: it's clearer to write it with ${v} on the left.` };
    return { final: true };
  }

  // systems of two linear equations in x, y
  function checkSys(p, prevRaw, raw, state) {
    const [vx, vy] = p.vars || ['x', 'y'];
    const sol = p.solution; // {x:.., y:..}
    const pieces = normalize(raw).split(/[,;]|\band\b/).map(s => s.trim()).filter(Boolean);
    if (!pieces.length) return msg('invalid', 'Type an equation.');
    const learned = {};
    for (const piece of pieces) {
      let U; try { U = sideNodes(piece); } catch (e) { return msg('invalid', "I couldn't read that line. Check brackets and operators."); }
      if (!U || U.rel !== '=') return msg('invalid', 'Each line should be an equation with one "=" (you can enter two at once separated by a comma).');
      const unknown = [...new Set([...symbolsOf(U.L), ...symbolsOf(U.R)])].filter(s => s !== vx && s !== vy);
      if (unknown.length) return msg('invalid', `Use only ${vx} and ${vy} (I see "${unknown[0]}").`);
      const h = new M.OperatorNode('-', 'subtract', [U.L, U.R]);
      const lin = linear2(h, vx, vy);
      if (!lin) return msg('invalid', "I couldn't evaluate that line.");
      if (lin.nonlinear) return msg('wrong', 'This line is not linear any more — check for a multiplication between two variables.');
      if (Math.abs(lin.a) < 1e-10 && Math.abs(lin.b) < 1e-10) return msg('wrong', Math.abs(lin.c) < 1e-9 ? 'Both variables cancelled and you got something like 0 = 0. Check your elimination — you may have subtracted an equation from itself.' : 'Both variables cancelled and you got a false statement. Check the multiplication before eliminating.');
      const val = lin.a * sol[vx] + lin.b * sol[vy] + lin.c;
      if (Math.abs(val) > 1e-7 * Math.max(1, Math.abs(lin.a), Math.abs(lin.b), Math.abs(lin.c))) {
        for (const t of (p.traps || [])) if (t.test && (() => { try { return near(evalNum(h, t.test), 0, 1e-8); } catch (e) { return false; } })()) return msg('wrong', t.m, { kind: 'trap' });
        if (Math.abs(lin.b) < 1e-10 || Math.abs(lin.a) < 1e-10) {
          const one = Math.abs(lin.b) < 1e-10 ? vx : vy; const coef = one === vx ? lin.a : lin.b; const got = -lin.c / coef; const tru = sol[one];
          if (near(got, -tru, 1e-8)) return msg('wrong', `Sign error: you get ${one} = ${niceNum(got)}, which has the wrong sign. Check the signs when you subtracted/added the equations or moved terms.`, { kind: 'sign' });
        }
        return msg('wrong', "This equation doesn't follow from the system. Common causes: substituting without parentheses (write 3(2y+1), not 3·2y+1), multiplying only part of an equation, or subtracting the equations with a sign slip.", { kind: 'generic' });
      }
      const solved = (U.L.isSymbolNode && !symbolsOf(U.R).size) || (U.R.isSymbolNode && !symbolsOf(U.L).size);
      if (solved && Math.abs(lin.b) < 1e-10) learned[vx] = true;
      if (solved && Math.abs(lin.a) < 1e-10) learned[vy] = true;
    }
    return { status: 'ok', learned };
  }

  // physics: quantity with units
  function makeScope(p, extra) {
    const sc = {};
    for (const [k, v] of Object.entries(p.given || {})) sc[k] = M.evaluate(normalize(v));
    for (const [k, v] of Object.entries(extra || {})) sc[k] = v;
    return sc;
  }
  function degTrig(node) {
    return node.transform(n => {
      if (n.isFunctionNode && ['sin', 'cos', 'tan'].includes(n.fn.name) && n.args.length === 1) {
        const a = n.args[0]; let hasDeg = false; a.traverse(x => { if (x.isSymbolNode && (x.name === 'deg' || x.name === 'rad')) hasDeg = true; });
        if (!hasDeg && !symbolsOf(a).size) return new M.FunctionNode(n.fn, [new M.OperatorNode('*', 'multiply', [a, new M.SymbolNode('deg')])]);
      }
      if (n.isFunctionNode && ['atan', 'asin', 'acos'].includes(n.fn.name) && n.args.length === 1)
        return new M.ParenthesisNode(new M.OperatorNode('*', 'multiply', [n, new M.SymbolNode('rad')]));
      return n;
    });
  }
  function qtyOf(v) { // returns {si:number, unit:Unit|null}
    if (v && v.isUnit) { return { si: v.value == null ? NaN : v.toSI().toNumber(), unit: v }; }
    return { si: num(v), unit: null };
  }
  function unitText(u) { try { return u.formatUnits(); } catch (e) { return ''; } }
  function checkPhys(p, raw, state) {
    // state: {current: symbol, known: {sym: Unit}}
    let s = normalize(raw);
    const sp = splitRelation(s);
    if (sp.rels.some(r => r !== '=')) return msg('invalid', 'Use "=" only.');
    let lhs = null; let rhsParts = sp.parts;
    const allowed = new Set([...Object.keys(p.given || {}), ...Object.keys(state.known || {})]);
    const isSymbolName = t => /^[a-zA-Z]\w*$/.test(t);
    let pw = 1;
    if (sp.parts.length >= 2 && isSymbolName(sp.parts[0])) { lhs = sp.parts[0]; rhsParts = sp.parts.slice(1); }
    else if (sp.parts.length >= 2 && /^[a-zA-Z]\w*\s*\^\s*2$/.test(sp.parts[0])) { lhs = sp.parts[0].split('^')[0].trim(); pw = 2; rhsParts = sp.parts.slice(1); }
    const targets = Object.assign({}, p.inter || {}, { [p.target]: p.answer });
    const aliases = p.alias || {};
    if (lhs && aliases[lhs]) lhs = aliases[lhs];
    let qty = lhs && targets[lhs] ? lhs : (lhs && (p.given || {})[lhs] ? lhs : null);
    if (lhs && !qty) {
      // unknown name on the left: treat as the target
      qty = state.current || p.target;
    }
    if (!qty) qty = state.current || p.target;
    if ((p.given || {})[qty] && !targets[qty]) return msg('invalid', `${qty} is already given (${p.given[qty]}). Write a line for the quantity you're looking for (${p.target}).`);
    let expected = M.evaluate(normalize(targets[qty]));
    if (pw === 2) expected = M.multiply(expected, expected);
    const expQ = qtyOf(expected);
    const tol = p.tol || 0.005;
    const nearP = (g, w, absTol) => isFinite(g) && isFinite(w) && Math.abs(g - w) <= Math.max(tol * Math.max(Math.abs(g), Math.abs(w)), absTol || 0, 1e-12);
    const roundTol = node => { // a lone number like 15.97 or 16 may be rounded in its last digit
      const cs = []; node.traverse((n, path, parent) => { if (n.isConstantNode && !(parent && parent.isOperatorNode && parent.op === '^' && parent.args[1] === n)) cs.push(n); });
      if (cs.length !== 1 || [...symbolsOf(node)].some(x => !isUnitName(x) || (x in scope))) return 0;
      const str = String(cs[0].value); if (/e/i.test(str)) return 0; const d = (str.split('.')[1] || '').length;
      const lead = Math.abs(Number(str)); return lead >= 10 || d > 0 ? 0.5 * Math.pow(10, -d) * 1.0001 : 0;
    };
    const scope = makeScope(p, state.known);
    let lastFinal = null;
    for (const part of rhsParts) {
      let node;
      try { node = degTrig(parse(part)); } catch (e) { return msg('invalid', "I couldn't read that line. Check brackets, operators and unit names (m, s, kg, km/h, m/s^2)."); }
      const syms = [...symbolsOf(node)];
      const unknown = syms.filter(x => !(x in scope) && !isUnitName(x));
      if (unknown.length) {
        const known = Object.keys(scope).join(', ');
        return msg('invalid', `I don't know the value of "${unknown[0]}". Known quantities: ${known || 'none'}. Use those names, numbers, or units.`);
      }
      let val;
      try { val = node.evaluate(Object.assign({}, scope)); }
      catch (e) {
        if (/Units do not match|Unit .* not match|dimension/i.test(e.message)) return msg('wrong', 'Unit clash: you are adding or subtracting quantities with different units (e.g. m/s + s). Only like units can be added — check the formula.', { kind: 'unit' });
        return msg('invalid', "I couldn't calculate that line (" + e.message.replace(/\(.*$/, '') + ').');
      }
      const q = qtyOf(val);
      const usedSymbols = syms.some(x => x in scope);
      if (q.unit) {
        if (!expected.isUnit || !q.unit.equalBase(expected)) {
          const want = expected.isUnit ? unitText(expected) : 'no unit';
          return msg('wrong', `Unit error: this line comes out in ${unitText(q.unit)}, but ${qty} should be measured in ${want}. Check the formula — or a unit conversion.`, { kind: 'unit' });
        }
        let inUser = NaN, expUser = NaN; try { const ut = unitText(q.unit); inUser = q.unit.toNumber(ut); expUser = expected.toNumber(ut); } catch (e) {}
        if (!nearP(q.si, expQ.si) && !nearP(inUser, expUser, roundTol(node))) return physDiagnose(p, q.si, expQ.si, qty);
      } else {
        // unitless: compare to expected value expressed in the problem's working unit
        const wu = (p.units || {})[qty] || p.unit || (expected.isUnit ? unitText(expected) : null);
        let ev = expQ.si;
        if (wu && expected.isUnit) { try { ev = expected.toNumber(wu); } catch (e) {} }
        if (usedSymbols) {
          // symbols that carry units were mixed with plain numbers -> value mismatch likely; compare anyway
        }
        if (!nearP(q.si, ev, roundTol(node))) {
          // maybe user typed SI number when working unit differs
          if (expected.isUnit && nearP(q.si, expQ.si, roundTol(node))) { /* fine */ }
          else return physDiagnose(p, q.si, ev, qty);
        }
      }
      lastFinal = { node, q, usedSymbols, part };
    }
    if (!lastFinal) return msg('invalid', 'Write a formula, a substitution, or a value.');
    const isNumeric = !lastFinal.usedSymbols;
    const res = { status: 'ok', qty, numeric: isNumeric };
    if (pw === 2) { if (isNumeric) res.note = `Correct: ${qty}² = ${M.format(lastFinal.q.unit || lastFinal.q.si, { precision: 4 })}. Now take the square root to get ${qty}.`; return res; }
    if (isNumeric && qty !== p.target && (p.inter || {})[qty]) {
      res.learn = { [qty]: expected };
      res.note = `Good — ${qty} = ${M.format(expected, { precision: 4 })}. Now use it to find ${p.target}.`;
    }
    if (isNumeric && qty === p.target) {
      let consts = 0; lastFinal.node.traverse((n, path, parent) => { if (n.isConstantNode && !(parent && parent.isOperatorNode && parent.op === '^' && parent.args[1] === n)) consts++; });
      const simple = consts <= 1;
      if (!lastFinal.q.unit && expected.isUnit) { res.note = `Correct number! Now write it with its unit (${p.unit || unitText(expected)}).`; return res; }
      if (!simple) { res.note = 'Correct so far — now calculate it to a single number with its unit.'; return res; }
      if (p.unit && lastFinal.q.unit) {
        const want = M.unit('1 ' + p.unit); const got = lastFinal.q.unit;
        let same = false; try { same = near(M.unit('1 ' + unitText(got)).toSI().toNumber(), want.toSI().toNumber(), 1e-9) && M.unit('1 ' + unitText(got)).equalBase(want); } catch (e) {}
        if (!same) { res.note = `Correct quantity — but the question asks for it in ${p.unit}. Convert it.`; return res; }
      }
      res.final = true;
    }
    return res;
  }
  const UNIT_CACHE = {};
  function isUnitName(x) {
    if (x in UNIT_CACHE) return UNIT_CACHE[x];
    let ok = false; try { ok = !!M.Unit.isValuelessUnit(x); } catch (e) { ok = false; }
    return (UNIT_CACHE[x] = ok);
  }
  function physDiagnose(p, got, want, qty) {
    if (!isFinite(got)) return msg('wrong', "That line doesn't evaluate to a number.");
    const r = got / want;
    const F = [[3.6, 'Looks like a km/h ↔ m/s slip (factor 3.6). km/h → m/s: divide by 3.6. m/s → km/h: multiply by 3.6.'], [1000, 'Off by a factor of 1000 — check a kilo/milli conversion (km↔m, g↔kg, ms↔s).'], [60, 'Off by a factor of 60 — check minutes ↔ seconds (or hours ↔ minutes).'], [3600, 'Off by 3600 — check hours ↔ seconds.'], [100, 'Off by a factor of 100 — check cm ↔ m or a percentage.'], [1e6, 'Off by a million — remember area/volume prefixes are squared/cubed, or check mega/micro.']];
    for (const [f, m] of F) if (near(r, f, 0.01) || near(r, 1 / f, 0.01)) return msg('wrong', m, { kind: 'conversion' });
    if (near(r, -1, 0.01)) return msg('wrong', 'Right size, wrong sign. Decide which direction is positive and keep it consistent (e.g. up = +, so g = −9.8 m/s²; slowing down means negative acceleration).', { kind: 'sign' });
    if (near(r, 2, 0.01) || near(r, 0.5, 0.01)) return msg('wrong', 'Off by a factor of 2. Check for a missing or extra ½ (e.g. ½·a·t²) or an average that should be (v₀+v)/2.', { kind: 'factor2' });
    if (near(got, want * want, 0.01) || near(got * got, want, 0.01)) return msg('wrong', 'It looks like a square or square root is missing — e.g. from v² = … you still need to take the square root.', { kind: 'sqrt' });
    return msg('wrong', `That doesn't give the right ${qty}. Check the formula you chose and the values you substituted (with units).`, { kind: 'generic' });
  }

  // ---------- main entry ----------
  // problem: {type:'expr'|'eq'|'ineq'|'sys'|'phys', start, answer, steps, ...}
  // history: array of accepted raw lines (excluding start). state: opaque object kept by caller.
  function check(problem, history, raw, state) {
    state = state || {};
    raw = String(raw || '').trim();
    if (!raw) return msg('invalid', 'Type a step first.');
    const t = problem.type;
    const prevRaw = history.length ? history[history.length - 1] : (problem.start || problem.answer);
    const prevPos = state.pos || 0;
    let res;
    try {
      if (t === 'phys') {
        res = checkPhys(problem, raw, state);
        if (res.status !== 'ok') return res;
        const out = { status: res.final ? 'final' : 'ok', note: res.note, state: Object.assign({}, state, { current: res.qty, known: Object.assign({}, state.known || {}, res.learn || {}), steps: (state.steps || 0) + 1, sawSymbolic: state.sawSymbolic || !res.numeric }) };
        if (res.final && !state.sawSymbolic && !res.note && (problem.steps || []).length >= 3 && !problem.noSkipNote) out.skip = { msg: 'Correct! But you jumped straight to the number. Writing the formula and the substitution line first is what prevents mistakes on harder problems.', suggest: refsOf(problem).slice(0, 2) };
        return out;
      }
      if (t === 'sys') {
        res = checkSys(problem, prevRaw, raw, state);
        if (res.status !== 'ok') return res;
        const learned = Object.assign({}, state.learned || {}, res.learned || {});
        const done = learned[problem.vars ? problem.vars[0] : 'x'] && learned[problem.vars ? problem.vars[1] : 'y'];
        const out = { status: done ? 'final' : 'ok', state: Object.assign({}, state, { learned }) };
        const pos = refPos(problem, raw, prevPos);
        if (pos != null) out.state.pos = pos;
        if (Object.keys(res.learned || {}).length === 1 && !done) out.note = `You found ${Object.keys(res.learned)[0]}. Now substitute it back to find the other variable.`;
        return out;
      }
      if (t === 'expr') {
        const chain = splitRelation(normalize(raw));
        if (chain.rels.some(r => r !== '=')) return msg('invalid', 'This is a calculation — no <, > signs.');
        let prev = prevRaw, last = null;
        for (const part of chain.parts) {
          if (!part) return msg('invalid', 'Something is missing around the "=".');
          const r = checkExpr(problem, prev, part);
          if (r) return r;
          prev = part; last = part;
        }
        raw = last;
      } else if (t === 'eq' || t === 'ineq') {
        const r = checkEq(problem, prevRaw, raw);
        if (r && r.status !== 'ok') return r;
        res = r;
      }
    } catch (e) {
      return msg('invalid', "I couldn't read that line. Check brackets and operators.");
    }
    // equivalent: final? skip?
    const fin = t === 'expr' ? exprIsFinal(problem, raw) : eqIsFinal(problem, raw);
    const refs = refsOf(problem);
    let pos = refPos(problem, raw, prevPos);
    const out = { status: fin.final ? 'final' : 'ok', note: (res && res.note) || fin.note, state: Object.assign({}, state) };
    if (fin.final) pos = refs.length - 1;
    if (pos == null) pos = Math.min(prevPos + 1, Math.max(0, refs.length - 2));
    if (refs.length && pos - prevPos >= 3 && !problem.noSkipNote) {
      const mid = refs.slice(prevPos + 1, pos);
      out.skip = { msg: `Correct, but that's a big jump (${mid.length} steps at once). On harder problems this is where mistakes hide. A good intermediate line would be:`, suggest: mid.slice(0, 2) };
    }
    out.state.pos = pos;
    return out;
  }

  function nextRef(problem, state) { // returns [line, why]
    const refs = refsOf(problem); const whys = (problem.steps || []).map(s => Array.isArray(s) ? s[1] : '');
    const off = refs.length - whys.length;
    const pos = problem.type === 'phys' ? ((state && state.steps) ? Math.min(state.steps, refs.length - 1) : 0) : (((state && state.pos) || 0) + 1);
    const i = Math.min(pos, refs.length - 1);
    return refs[i] ? [refs[i], whys[i - off] || ''] : null;
  }

  return { check, stripParens, normalize, tex, nextRef, refsOf, splitRelation, _internal: { solveSet, sameExpr, leftToRight, canon, refPos } };
});
