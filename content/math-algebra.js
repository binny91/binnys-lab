LAB.addUnit({
  id: 'm2', subject: 'math', title: 'Algebra Foundations', blurb: 'Expressions, linear equations, inequalities and systems — the core language of high-school math and physics.',
  lessons: [
  {
    id: 'm2-terms', title: 'Expressions & Like Terms', mins: 15,
    video: { id: 'DKC74YKJpNY', title: 'Algebra Basics: Simplifying Polynomials – Math Antics', channel: 'mathantics', len: '10:43' },
    learn: `
<p>A <b>variable</b> (like $x$) stands for a number. A <b>term</b> is a number, a variable, or their product: $5x$, $-3$, $2x^2$. The number in front is the <b>coefficient</b>.</p>
<p><b>Like terms</b> have exactly the same variable part: $3x$ and $-7x$ are alike; $3x$ and $3x^2$ are not. You combine like terms by adding their coefficients:</p>
<p>$$3x + 2 - x + 5 = (3 - 1)x + (2 + 5) = 2x + 7$$</p>
<p>The sign in front of a term belongs to it: in $4 - 2x$, the term is $-2x$. A lone $x$ has coefficient 1, and $-x$ has coefficient $-1$.</p>`,
    example: { start: '4a + 3b - a + 2b - 6', lines: [['4a - a + 3b + 2b - 6', 'Group like terms (keep each sign)'], ['3a + 5b - 6', 'Add coefficients']] },
    hint: 'Underline each term WITH its sign. Group the x-terms, the x²-terms and the plain numbers, then add coefficients inside each group.',
    problems: [
      { type: 'expr', vars: ['x'], start: '3x + 2 - x + 5', answer: '2x + 7', steps: [['3x - x + 2 + 5', 'Group like terms'], ['2x + 7', '']] },
      { type: 'expr', vars: ['x'], start: '5x - 8x + 4', answer: '-3x + 4', steps: [['-3x + 4', '5 − 8 = −3']] },
      { type: 'expr', vars: ['a', 'b'], start: '4a + 3b - a + 2b - 6', answer: '3a + 5b - 6', steps: [['4a - a + 3b + 2b - 6', ''], ['3a + 5b - 6', '']] },
      { type: 'expr', vars: ['x'], start: '2x^2 + 3x - x^2 + x', answer: 'x^2 + 4x', steps: [['2x^2 - x^2 + 3x + x', 'x² and x are different kinds'], ['x^2 + 4x', '']], traps: [{ v: '5x^2', m: 'x² and x are NOT like terms. Combine x² with x² and x with x separately.' }, { v: '5x^3', m: 'x² and x are NOT like terms — keep them separate.' }] },
      { type: 'expr', vars: ['y'], start: '7 - 2y + 3 - 5y', answer: '10 - 7y', steps: [['7 + 3 - 2y - 5y', ''], ['10 - 7y', '']] },
      { type: 'expr', vars: ['x'], start: 'x + x + x - 4 + 1', answer: '3x - 3', steps: [['3x - 4 + 1', ''], ['3x - 3', '']] },
    ]
  },
  {
    id: 'm2-dist', title: 'The Distributive Property', mins: 20,
    video: { id: 'ewEorPD4kdA', title: 'Distributive property with algebraic expressions', channel: 'Khan Academy', len: '5:39' },
    learn: `
<p>$$a(b + c) = ab + ac$$</p>
<p>The factor outside multiplies <b>every</b> term inside — and its sign comes along:</p>
<ul>
<li>$3(x + 4) = 3x + 12$</li>
<li>$-2(x - 3) = -2x + 6$ &nbsp;(negative × negative = positive)</li>
<li>$-(x - 5) = -x + 5$ &nbsp;(a minus in front of brackets flips every sign inside)</li>
</ul>
<p>Expand first, then combine like terms: $2(x+1) - 3(x-2) = 2x + 2 - 3x + 6 = -x + 8$.</p>`,
    example: { start: '5 - 2(3x - 4)', lines: [['5 - 6x + 8', '−2 multiplies both 3x and −4'], ['13 - 6x', 'Combine numbers']] },
    hint: 'Draw arrows from the factor outside to EACH term inside. Multiply including signs.',
    problems: [
      { type: 'expr', vars: ['x'], start: '3(x + 4)', answer: '3x + 12', steps: [['3x + 12', 'Multiply both terms']], traps: [{ v: '3x + 4', m: 'The 3 must multiply the 4 too: 3(x + 4) = 3x + 3·4.' }] },
      { type: 'expr', vars: ['x'], start: '-2(x - 3)', answer: '-2x + 6', steps: [['-2x + 6', '(−2)(−3) = +6']] },
      { type: 'expr', vars: ['x'], start: '-(x - 5)', answer: '-x + 5', steps: [['-x + 5', 'Flip every sign']] },
      { type: 'expr', vars: ['x'], start: '5 - 2(3x - 4)', answer: '13 - 6x', steps: [['5 - 6x + 8', ''], ['13 - 6x', '']] },
      { type: 'expr', vars: ['x'], start: '2(x + 1) - 3(x - 2)', answer: '-x + 8', steps: [['2x + 2 - 3x + 6', 'Expand both brackets'], ['-x + 8', '']] },
      { type: 'expr', vars: ['x'], start: '4x(x - 2) + 3x', answer: '4x^2 - 5x', steps: [['4x^2 - 8x + 3x', ''], ['4x^2 - 5x', '']] },
      { type: 'expr', vars: ['x'], start: '(x + 2)(x + 3)', answer: 'x^2 + 5x + 6', steps: [['x(x + 3) + 2(x + 3)', 'Distribute each term of the first bracket'], ['x^2 + 3x + 2x + 6', ''], ['x^2 + 5x + 6', '']], traps: [{ v: 'x^2 + 6', m: 'Multiply EVERY term by every term: x·x, x·3, 2·x and 2·3. You dropped the middle terms.' }] },
    ]
  },
  {
    id: 'm2-lin', title: 'Solving Linear Equations', mins: 20,
    video: { id: 'LDIiYKYvvdA', title: 'Algebra Basics: Solving 2-Step Equations – Math Antics', channel: 'mathantics', len: '10:29' },
    extra: { id: 'l3XzepN03KQ', title: 'Algebra Basics: Solving Basic Equations Part 1', channel: 'mathantics', len: '11:08' },
    learn: `
<p>An equation is a balance. You may do <b>anything</b> to it as long as you do the <b>same thing to both sides</b>. The goal is to get $x$ alone.</p>
<p>Undo operations in reverse order: first undo addition/subtraction, then multiplication/division.</p>
<p>$$2x + 5 = 13 \\;\\xrightarrow{-5}\\; 2x = 8 \\;\\xrightarrow{\\div 2}\\; x = 4$$</p>
<p>Shortcut language: "move the 5 to the other side and flip its sign" is the same as subtracting 5 from both sides.</p>
<p><b>Always check:</b> plug the answer back: $2(4) + 5 = 13$ ✓.</p>
<p class="tip">Write one operation per line. The checker accepts any correct path, and points out the line where the balance broke.</p>`,
    example: { start: '\\frac{x}{3} - 4 = 2', lines: [['\\frac{x}{3} = 6', 'Add 4 to both sides'], ['x = 18', 'Multiply both sides by 3']] },
    hint: 'What is being done to x? Undo the + or − first (on both sides), then undo the × or ÷.',
    problems: [
      { type: 'eq', start: '2x + 5 = 13', answer: 'x = 4', steps: [['2x = 8', 'Subtract 5 from both sides'], ['x = 4', 'Divide both sides by 2']] },
      { type: 'eq', start: '3x - 7 = 11', answer: 'x = 6', steps: [['3x = 18', 'Add 7 to both sides'], ['x = 6', '÷3']] },
      { type: 'eq', start: 'x/3 - 4 = 2', answer: 'x = 18', steps: [['x/3 = 6', '+4'], ['x = 18', '×3']] },
      { type: 'eq', start: '5 - x = 8', answer: 'x = -3', steps: [['-x = 3', 'Subtract 5'], ['x = -3', 'Multiply by −1']] },
      { type: 'eq', start: '-4x + 1 = 21', answer: 'x = -5', steps: [['-4x = 20', '−1'], ['x = -5', '÷(−4)']] },
      { type: 'eq', start: '7 = 2x - 9', answer: 'x = 8', steps: [['16 = 2x', '+9'], ['8 = x', '÷2'], ['x = 8', '']] },
      { type: 'eq', start: '0.5x + 3 = 4.5', answer: 'x = 3', steps: [['0.5x = 1.5', ''], ['x = 3', '÷0.5']] },
    ]
  },
  {
    id: 'm2-both', title: 'Variables on Both Sides', mins: 20,
    video: { id: 'f15zA0PhSek', title: 'Intro to solving equations with variables on both sides', channel: 'Khan Academy', len: '8:53' },
    learn: `
<p>Strategy:</p>
<ol>
<li><b>Expand</b> any brackets.</li>
<li><b>Simplify</b> each side (combine like terms).</li>
<li><b>Collect</b> $x$-terms on one side, numbers on the other (subtract from both sides).</li>
<li><b>Divide</b> by the coefficient of $x$.</li>
</ol>
<p>$$3(x-2) = 2x + 4 \\Rightarrow 3x - 6 = 2x + 4 \\Rightarrow x - 6 = 4 \\Rightarrow x = 10$$</p>
<p>Tip: move the <i>smaller</i> $x$-term to avoid negative coefficients.</p>
<p>Special cases: if $x$ disappears and you get a true statement ($5 = 5$), every number is a solution; a false one ($0 = 7$) means no solution.</p>`,
    example: { start: '5x + 3 = 2x + 18', lines: [['3x + 3 = 18', 'Subtract 2x from both sides'], ['3x = 15', 'Subtract 3'], ['x = 5', 'Divide by 3']] },
    hint: 'First expand and tidy each side. Then subtract the smaller x-term from both sides so x is only on one side.',
    problems: [
      { type: 'eq', start: '5x + 3 = 2x + 18', answer: 'x = 5', steps: [['3x + 3 = 18', '−2x'], ['3x = 15', '−3'], ['x = 5', '÷3']] },
      { type: 'eq', start: '3(x - 2) = 2x + 4', answer: 'x = 10', steps: [['3x - 6 = 2x + 4', 'Expand'], ['x - 6 = 4', '−2x'], ['x = 10', '+6']] },
      { type: 'eq', start: '7x - 4 = 3x + 12', answer: 'x = 4', steps: [['4x - 4 = 12', '−3x'], ['4x = 16', '+4'], ['x = 4', '÷4']] },
      { type: 'eq', start: '2(x + 5) = 4x - 2', answer: 'x = 6', steps: [['2x + 10 = 4x - 2', 'Expand'], ['10 = 2x - 2', '−2x'], ['12 = 2x', '+2'], ['x = 6', '÷2']] },
      { type: 'eq', start: '4 - (x - 3) = 2x + 1', answer: 'x = 2', steps: [['4 - x + 3 = 2x + 1', 'Minus flips signs inside'], ['7 - x = 2x + 1', ''], ['7 = 3x + 1', '+x'], ['6 = 3x', '−1'], ['x = 2', '÷3']] },
      { type: 'eq', start: '6x - 2(x + 1) = 3x + 5', answer: 'x = 7', steps: [['6x - 2x - 2 = 3x + 5', ''], ['4x - 2 = 3x + 5', ''], ['x - 2 = 5', '−3x'], ['x = 7', '+2']] },
    ]
  },
  {
    id: 'm2-frac', title: 'Equations with Fractions', mins: 20,
    video: { id: 'GYNK6NDNEFk', title: 'How To Solve Linear Equations With Fractions', channel: 'The Organic Chemistry Tutor', len: '5:36' },
    learn: `
<p>Fractions make equations look scary, but there's one trick: <b>multiply every term on both sides by the LCD</b> (least common denominator). The fractions disappear.</p>
<p>$$\\frac{x}{3} + \\frac{1}{2} = \\frac{5}{6} \\quad\\xrightarrow{\\times 6}\\quad 2x + 3 = 5$$</p>
<p>Every term means every term — including whole numbers: in $\\frac{x}{4} + 2 = 5$, multiplying by 4 gives $x + 8 = 20$, not $x + 2 = 20$.</p>
<p>When a numerator has several terms, keep it in brackets: $\\frac{x+1}{3}\\cdot 6 = 2(x+1)$.</p>`,
    example: { start: '\\frac{x+1}{3} = \\frac{x}{2}', lines: [['2(x+1) = 3x', 'Multiply both sides by 6'], ['2x + 2 = 3x', 'Expand'], ['2 = x', 'Subtract 2x']] },
    hint: 'Find the LCD of all denominators and multiply EVERY term (on both sides) by it. Keep multi-term numerators in parentheses.',
    problems: [
      { type: 'eq', start: 'x/3 + 1/2 = 5/6', answer: 'x = 1', steps: [['2x + 3 = 5', 'Multiply everything by 6'], ['2x = 2', ''], ['x = 1', '']] },
      { type: 'eq', start: 'x/4 + 2 = 5', answer: 'x = 12', steps: [['x + 8 = 20', '×4 (every term!)'], ['x = 12', '']], traps: [{ root: 18, m: 'When you multiply by 4, multiply EVERY term — the 2 becomes 8: x + 8 = 20.' }] },
      { type: 'eq', start: '(x + 1)/3 = x/2', answer: 'x = 2', steps: [['2(x + 1) = 3x', '×6'], ['2x + 2 = 3x', ''], ['2 = x', ''], ['x = 2', '']] },
      { type: 'eq', start: '2x/5 - 1 = 3', answer: 'x = 10', steps: [['2x - 5 = 15', '×5'], ['2x = 20', ''], ['x = 10', '']] },
      { type: 'eq', start: 'x/2 - x/3 = 4', answer: 'x = 24', steps: [['3x - 2x = 24', '×6'], ['x = 24', '']] },
      { type: 'eq', start: '(x - 2)/4 + 1 = (x + 4)/6', answer: 'x = 2', steps: [['3(x - 2) + 12 = 2(x + 4)', '×12'], ['3x - 6 + 12 = 2x + 8', ''], ['3x + 6 = 2x + 8', ''], ['x + 6 = 8', ''], ['x = 2', '']] },
    ]
  },
  {
    id: 'm2-ineq', title: 'Linear Inequalities', mins: 20,
    video: { id: 'DrZJKdXlZ3I', title: 'How To Solve Linear Inequalities – Basic Introduction', channel: 'The Organic Chemistry Tutor', len: '6:24' },
    learn: `
<p>Inequalities ($<, >, \\le, \\ge$) are solved exactly like equations, with <b>one extra rule</b>:</p>
<p class="key">When you multiply or divide both sides by a <b>negative</b> number, <b>flip</b> the inequality sign.</p>
<p>Why? $2 < 5$, but $-2 > -5$. Multiplying by −1 reverses the order.</p>
<p>$$-2x + 3 > 11 \\Rightarrow -2x > 8 \\Rightarrow x < -4$$</p>
<p>The answer is a <b>range</b>: every number less than −4. Adding/subtracting (even negatives) never flips the sign.</p>
<p class="tip">Type ≤ as <code>&lt;=</code> and ≥ as <code>&gt;=</code>, or use the keyboard keys.</p>`,
    example: { start: '5 - 3x \\le 20', lines: [['-3x \\le 15', 'Subtract 5'], ['x \\ge -5', 'Divide by −3 → flip!']] },
    hint: 'Solve like an equation. Each time you multiply or divide by a negative number, flip the sign.',
    problems: [
      { type: 'ineq', start: '2x + 1 < 9', answer: 'x < 4', steps: [['2x < 8', '−1'], ['x < 4', '÷2 (positive, no flip)']] },
      { type: 'ineq', start: '-2x + 3 > 11', answer: 'x < -4', steps: [['-2x > 8', '−3'], ['x < -4', '÷(−2) → flip']] },
      { type: 'ineq', start: '5 - 3x <= 20', answer: 'x >= -5', steps: [['-3x <= 15', ''], ['x >= -5', 'flip']] },
      { type: 'ineq', start: '4x - 7 >= 2x + 3', answer: 'x >= 5', steps: [['2x - 7 >= 3', ''], ['2x >= 10', ''], ['x >= 5', '']] },
      { type: 'ineq', start: 'x/(-3) > 2', answer: 'x < -6', steps: [['x < -6', '×(−3) → flip']] },
      { type: 'ineq', start: '3(x - 1) < 5x + 7', answer: 'x > -5', steps: [['3x - 3 < 5x + 7', ''], ['-2x - 3 < 7', ''], ['-2x < 10', ''], ['x > -5', 'flip']] },
    ]
  },
  {
    id: 'm2-sub', title: 'Systems: Substitution', mins: 25,
    video: { id: 'oKqtgz2eo-Y', title: 'Solving Systems of Equations By Elimination & Substitution', channel: 'The Organic Chemistry Tutor', len: '10:27' },
    extra: { id: 'livec_C9sVM', title: 'Substitution Method to Solve a System of Equations', channel: "Mario's Math Tutoring", len: '3:47' },
    learn: `
<p>A <b>system</b> is two equations that must both be true. With two unknowns you need two equations; the solution is a pair $(x, y)$ — geometrically, where two lines cross.</p>
<p><b>Substitution:</b></p>
<ol>
<li>Isolate one variable in one equation (pick the easiest, e.g. $y = 2x + 1$).</li>
<li>Substitute that expression into the <b>other</b> equation — <b>in parentheses</b>.</li>
<li>Solve the one-variable equation.</li>
<li>Plug back in to get the second variable.</li>
</ol>
<p>$$\\begin{cases} y = 2x + 1 \\\\ 3x + y = 11 \\end{cases} \\Rightarrow 3x + (2x + 1) = 11 \\Rightarrow x = 2,\\; y = 5$$</p>
<p class="tip">In this app each line can be any equation that follows from the system. Finish by writing <code>x = …</code> and <code>y = …</code> (or both: <code>x = 2, y = 5</code>).</p>`,
    example: { start: 'x - 2y = 1,\\; 2x + y = 7', lines: [['x = 2y + 1', 'Isolate x in the first equation'], ['2(2y + 1) + y = 7', 'Substitute into the second'], ['5y + 2 = 7', ''], ['y = 1', ''], ['x = 3', 'Back-substitute: x = 2(1) + 1']] },
    hint: 'Pick an equation where a variable has coefficient 1. Isolate it, then replace it in the OTHER equation using parentheses.',
    problems: [
      { type: 'sys', start: 'y = 2x + 1, 3x + y = 11', solution: { x: 2, y: 5 }, steps: [['3x + (2x + 1) = 11', 'Substitute y'], ['5x + 1 = 11', ''], ['x = 2', ''], ['y = 5', 'y = 2(2) + 1']] },
      { type: 'sys', start: 'x = 3y, x + y = 8', solution: { x: 6, y: 2 }, steps: [['3y + y = 8', ''], ['4y = 8', ''], ['y = 2', ''], ['x = 6', '']] },
      { type: 'sys', start: 'x - 2y = 1, 2x + y = 7', solution: { x: 3, y: 1 }, steps: [['x = 2y + 1', ''], ['2(2y + 1) + y = 7', ''], ['5y + 2 = 7', ''], ['y = 1', ''], ['x = 3', '']], traps: [{ test: { x: 0, y: 1.2 }, m: 'Use parentheses when substituting: 2(2y + 1), and multiply both terms.' }] },
      { type: 'sys', start: 'y = x - 4, 2x + 3y = 13', solution: { x: 5, y: 1 }, steps: [['2x + 3(x - 4) = 13', ''], ['5x - 12 = 13', ''], ['x = 5', ''], ['y = 1', '']] },
      { type: 'sys', start: 'y = -x + 6, y = 2x - 3', solution: { x: 3, y: 3 }, steps: [['-x + 6 = 2x - 3', 'Both equal y → set them equal'], ['9 = 3x', ''], ['x = 3', ''], ['y = 3', '']] },
    ]
  },
  {
    id: 'm2-elim', title: 'Systems: Elimination', mins: 25,
    video: { id: 'HL2fDIOMLJ0', title: 'Elimination Method For Solving Systems of Linear Equations', channel: 'The Organic Chemistry Tutor', len: '10:21' },
    learn: `
<p><b>Elimination</b> adds or subtracts whole equations so that one variable cancels.</p>
<ol>
<li>Line up the equations ($x$ under $x$, $y$ under $y$).</li>
<li>If needed, multiply one (or both) equations — <b>every term</b> — so a variable has opposite (or equal) coefficients.</li>
<li>Add (opposites) or subtract (equals) the equations. One variable disappears.</li>
<li>Solve, then back-substitute.</li>
</ol>
<p>$$\\begin{cases} x + y = 10 \\\\ x - y = 2 \\end{cases} \\xrightarrow{\\text{add}} 2x = 12 \\Rightarrow x = 6,\\ y = 4$$</p>
<p>Subtracting is where sign errors live: subtract <b>each</b> term, including the right-hand side.</p>`,
    example: { start: '3x + 2y = 16,\\; x - y = 2', lines: [['2x - 2y = 4', 'Multiply the 2nd equation by 2'], ['5x = 20', 'Add to the 1st: y cancels'], ['x = 4', ''], ['y = 2', 'From x − y = 2']] },
    hint: 'Look for a variable with opposite coefficients (add) or equal ones (subtract). If none, multiply one equation so they match.',
    problems: [
      { type: 'sys', start: 'x + y = 10, x - y = 2', solution: { x: 6, y: 4 }, steps: [['2x = 12', 'Add the equations'], ['x = 6', ''], ['6 + y = 10', ''], ['y = 4', '']] },
      { type: 'sys', start: '3x + 2y = 16, x - y = 2', solution: { x: 4, y: 2 }, steps: [['2x - 2y = 4', '×2'], ['5x = 20', 'Add'], ['x = 4', ''], ['y = 2', '']] },
      { type: 'sys', start: '2x + 3y = 12, 2x + y = 8', solution: { x: 3, y: 2 }, steps: [['2y = 4', 'Subtract: 2x cancels'], ['y = 2', ''], ['2x + 2 = 8', ''], ['x = 3', '']] },
      { type: 'sys', start: '4x - 3y = 1, 2x + 5y = 7', solution: { x: 1, y: 1 }, steps: [['4x + 10y = 14', '×2 the second'], ['13y = 13', 'Subtract the first'], ['y = 1', ''], ['x = 1', '']] },
      { type: 'sys', start: '5x + 2y = 3, 3x - 4y = 7', solution: { x: 1, y: -1 }, steps: [['10x + 4y = 6', '×2 the first'], ['13x = 13', 'Add'], ['x = 1', ''], ['y = -1', '']] },
    ]
  },
  {
    id: 'm2-word', title: 'Word Problems → Equations', mins: 25,
    video: { id: 'jOJLfQq9ktw', title: 'Algebraic Word Problems', channel: 'Professor Dave Explains', len: '5:38' },
    learn: `
<p>The hard part of word problems is translation. A reliable routine:</p>
<ol>
<li><b>Name the unknown:</b> "Let $x$ = …" (with units).</li>
<li><b>Translate</b> phrases: "is" → $=$, "more than" → $+$, "less than" → $-$ (careful with order: "5 less than $x$" is $x - 5$), "times / of" → $\\times$, "per" → $\\div$.</li>
<li><b>Write one equation</b> that says the same thing twice.</li>
<li><b>Solve</b> and <b>check</b> against the story.</li>
</ol>
<p>Example: "A taxi charges 12 ₪ plus 4 ₪ per km. A ride cost 52 ₪. How many km?" Let $x$ = km. $12 + 4x = 52 \\Rightarrow x = 10$ km.</p>
<p class="tip">Your first line here is the equation you build from the story (in $x$). The checker accepts any correct equation.</p>`,
    example: { start: '\\text{Taxi: 12 + 4 per km, total 52}', lines: [['12 + 4x = 52', 'Let x = number of km'], ['4x = 40', ''], ['x = 10', '10 km']] },
    hint: 'Write "Let x = …". Then express the total described in the story using x, and set it equal to the number given.',
    problems: [
      { type: 'eq', setup: true, prompt: 'A taxi charges 12 ₪ plus 4 ₪ per km. A ride cost 52 ₪. Let x = km driven. Write an equation and solve.', answer: 'x = 10', steps: [['12 + 4x = 52', 'fixed + per-km × km = total'], ['4x = 40', ''], ['x = 10', '']] },
      { type: 'eq', setup: true, prompt: 'Three times a number, minus 7, equals 20. Let x = the number.', answer: 'x = 9', steps: [['3x - 7 = 20', ''], ['3x = 27', ''], ['x = 9', '']] },
      { type: 'eq', setup: true, prompt: 'Dana is 4 years older than Avi. Together they are 30. Let x = Avi\'s age.', answer: 'x = 13', steps: [['x + (x + 4) = 30', 'Avi + Dana'], ['2x + 4 = 30', ''], ['x = 13', '']] },
      { type: 'eq', setup: true, prompt: 'A rectangle is 3 cm longer than it is wide; its perimeter is 26 cm. Let x = width (cm).', answer: 'x = 5', steps: [['2x + 2(x + 3) = 26', 'P = 2·width + 2·length'], ['4x + 6 = 26', ''], ['x = 5', '']] },
      { type: 'eq', setup: true, prompt: 'After a 20% discount a phone costs 1,600 ₪. Let x = original price.', answer: 'x = 2000', steps: [['0.8x = 1600', '100% − 20% = 80%'], ['x = 2000', '']] },
      { type: 'eq', setup: true, prompt: 'Two trucks leave the same base in opposite directions at 60 km/h and 80 km/h. After how many hours x are they 350 km apart?', answer: 'x = 2.5', steps: [['60x + 80x = 350', 'distance = speed × time, both add up'], ['140x = 350', ''], ['x = 2.5', '2.5 hours']] },
    ]
  },
  ]
});
