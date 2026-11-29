LAB.addUnit({
  id: 'm1', subject: 'math', title: 'Arithmetic Refresh', blurb: 'The toolkit everything else is built on: order of operations, negatives, fractions, decimals, percentages, powers and roots.',
  lessons: [
  {
    id: 'm1-order', title: 'Order of Operations', mins: 15,
    video: { id: 'dAgfnK528RA', title: 'Math Antics – Order Of Operations', channel: 'mathantics', len: '9:40' },
    learn: `
<p>When an expression mixes several operations, everyone must evaluate it the same way — otherwise $3 + 4 \\times 2$ could be 14 or 11. The agreed order is <b>PEMDAS</b>:</p>
<ol>
<li><b>P</b>arentheses — work inside brackets first (innermost first).</li>
<li><b>E</b>xponents — powers and roots.</li>
<li><b>M</b>ultiplication and <b>D</b>ivision — together, from left to right.</li>
<li><b>A</b>ddition and <b>S</b>ubtraction — together, from left to right.</li>
</ol>
<p>Key traps: multiplication is <i>not</i> always before division (they share a level, go left to right), and an exponent applies only to what it touches: $-3^2 = -9$ but $(-3)^2 = 9$.</p>
<p class="tip">How to write steps in this app: each line is the whole expression after doing <b>one</b> level of work. You can also chain: <code>3+4*2 = 3+8 = 11</code>.</p>`,
    example: { start: '20 - 3 \\cdot (2 + 4)^2 \\div 9', lines: [['20 - 3 \\cdot 6^2 \\div 9', 'Parentheses first: 2 + 4 = 6'], ['20 - 3 \\cdot 36 \\div 9', 'Exponent: 6² = 36'], ['20 - 108 \\div 9', 'Left to right: 3·36 = 108'], ['20 - 12', '108 ÷ 9 = 12'], ['8', 'Finally subtract']] },
    hint: 'Scan for the highest-priority operation: parentheses, then powers, then × and ÷ (left to right), then + and −.',
    problems: [
      { type: 'expr', start: '3 + 4*2', answer: '11', steps: [['3 + 8', 'Multiply before adding'], ['11', 'Add']] },
      { type: 'expr', start: '18 - 6/2 + 1', answer: '16', steps: [['18 - 3 + 1', 'Division first'], ['15 + 1', 'Left to right'], ['16', '']] },
      { type: 'expr', start: '(5 + 3)*2 - 4', answer: '12', steps: [['8*2 - 4', 'Parentheses'], ['16 - 4', 'Multiply'], ['12', 'Subtract']] },
      { type: 'expr', start: '2*3^2', answer: '18', steps: [['2*9', 'Exponent before multiplication'], ['18', '']], traps: [{ v: '36', m: 'You multiplied 2·3 first and then squared. The exponent belongs only to the 3: 3² = 9, then 2·9.' }] },
      { type: 'expr', start: '24/4*2', answer: '12', steps: [['6*2', '× and ÷ share a level: go left to right'], ['12', '']], traps: [{ v: '3', m: 'Multiplication and division have the SAME priority — go left to right. 24 ÷ 4 = 6 first, then 6 × 2.' }] },
      { type: 'expr', start: '-2^2 + 10', answer: '6', steps: [['-4 + 10', 'The exponent applies to 2 only: −(2²)'], ['6', '']] },
      { type: 'expr', start: '7 + 2*(9 - 3^2 + 4)', answer: '15', steps: [['7 + 2*(9 - 9 + 4)', 'Exponent inside the parentheses'], ['7 + 2*4', 'Finish the parentheses'], ['7 + 8', 'Multiply'], ['15', '']] },
    ]
  },
  {
    id: 'm1-neg', title: 'Negative Numbers', mins: 15,
    video: { id: '_BgblvF90UE', title: 'Math Antics – Adding & Subtracting Integers', channel: 'mathantics', len: '11:23' },
    extra: { id: 'K_tPbVPfHgk', title: 'Math Antics – Integer Multiplication & Division', channel: 'mathantics', len: '9:51' },
    learn: `
<p>Think of a number line: positive to the right, negative to the left.</p>
<ul>
<li><b>Adding a negative</b> = moving left: $5 + (-8) = 5 - 8 = -3$.</li>
<li><b>Subtracting a negative</b> = adding: $4 - (-6) = 4 + 6 = 10$. ("Minus minus is plus.")</li>
<li><b>Multiplying / dividing</b>: same signs → positive, different signs → negative. $(-3)(-4) = 12$, $(-12) \\div 3 = -4$.</li>
<li>Count the minus signs in a product: even number → positive, odd → negative.</li>
</ul>
<p class="tip">Most algebra mistakes later are sign mistakes. Slow down whenever you see two signs next to each other, like $-\\,(-$.</p>`,
    example: { start: '-6 - (-2) \\cdot 5', lines: [['-6 - (-10)', 'Multiply first: (−2)·5 = −10'], ['-6 + 10', 'Subtracting a negative = adding'], ['4', '']] },
    hint: 'Rewrite every "− (−a)" as "+ a" and every "+ (−a)" as "− a" before calculating. For products, count minus signs.',
    problems: [
      { type: 'expr', start: '-7 + 12', answer: '5', steps: [['5', 'Start at −7, move 12 right']] },
      { type: 'expr', start: '4 - (-9)', answer: '13', steps: [['4 + 9', 'Minus a negative is plus'], ['13', '']] },
      { type: 'expr', start: '-3 - 8', answer: '-11', steps: [['-11', 'Both move left']] , traps: [{ v: '-5', m: 'From −3, subtracting 8 moves 8 places further LEFT on the number line: −3 − 8 = −11.' }, { v: '5', m: '−3 − 8: both parts push you left on the number line, so the answer is negative.' }] },
      { type: 'expr', start: '(-4)*(-6)', answer: '24', steps: [['24', 'Same signs → positive']] },
      { type: 'expr', start: '-36/(-4) + (-2)*5', answer: '-1', steps: [['9 + (-2)*5', 'Same signs → positive 9'], ['9 + (-10)', 'Different signs → negative'], ['9 - 10', ''], ['-1', '']] },
      { type: 'expr', start: '-2*(-3)*(-5)', answer: '-30', steps: [['6*(-5)', 'Left to right'], ['-30', 'Three minus signs → negative']] },
      { type: 'expr', start: '5 - (3 - 10)', answer: '12', steps: [['5 - (-7)', 'Parentheses first'], ['5 + 7', ''], ['12', '']] },
    ]
  },
  {
    id: 'm1-fracadd', title: 'Fractions: Add & Subtract', mins: 20,
    video: { id: '5juto2ze8Lg', title: 'Math Antics – Adding and Subtracting Fractions', channel: 'mathantics', len: '4:22' },
    extra: { id: 'N-Y0Kvcnw8g', title: 'Math Antics – Common Denominator', channel: 'mathantics', len: '5:07' },
    learn: `
<p>A fraction $\\frac{a}{b}$ means "$a$ pieces of size $\\frac{1}{b}$". You can only add pieces of the <b>same size</b>, so:</p>
<ol>
<li>Find a <b>common denominator</b> (the least common multiple of the bottoms is neatest).</li>
<li>Rewrite each fraction: multiply top and bottom by the same number.</li>
<li>Add/subtract the <b>numerators only</b>; keep the denominator.</li>
<li>Simplify: divide top and bottom by their greatest common factor.</li>
</ol>
<p>The classic mistake: $\\frac{1}{2} + \\frac{1}{3} \\neq \\frac{2}{5}$. Correct: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$.</p>
<p class="tip">Type fractions with "/" — e.g. <code>3/6 + 2/6</code>. Or tap the <b>fraction key</b> (two stacked boxes) to fill in a top and a bottom box.</p>`,
    example: { start: '\\frac{3}{4} - \\frac{1}{6}', lines: [['\\frac{9}{12} - \\frac{2}{12}', 'LCD of 4 and 6 is 12'], ['\\frac{7}{12}', 'Subtract numerators']] },
    hint: 'Find the smallest number both denominators divide into, rewrite both fractions with it, then combine only the numerators.',
    problems: [
      { type: 'expr', form: 'fraction', start: '1/2 + 1/3', answer: '5/6', steps: [['3/6 + 2/6', 'Common denominator 6'], ['5/6', 'Add numerators']] },
      { type: 'expr', form: 'fraction', start: '3/4 - 1/6', answer: '7/12', steps: [['9/12 - 2/12', 'LCD 12'], ['7/12', '']] },
      { type: 'expr', form: 'fraction', start: '2/5 + 3/10', answer: '7/10', steps: [['4/10 + 3/10', '10 is already a multiple of 5'], ['7/10', '']] },
      { type: 'expr', form: 'fraction', start: '5/6 + 1/4', answer: '13/12', steps: [['10/12 + 3/12', 'LCD 12'], ['13/12', 'An improper fraction is fine']] },
      { type: 'expr', form: 'fraction', start: '7/8 - 3/8', answer: '1/2', steps: [['4/8', 'Same denominator already'], ['1/2', 'Simplify by 4']] },
      { type: 'expr', form: 'fraction', start: '2 + 3/5', answer: '13/5', steps: [['10/5 + 3/5', 'Write 2 as 10/5'], ['13/5', '']] },
      { type: 'expr', form: 'fraction', start: '1/3 - 3/4', answer: '-5/12', steps: [['4/12 - 9/12', 'LCD 12'], ['-5/12', 'A negative result is fine']] },
    ]
  },
  {
    id: 'm1-fracmul', title: 'Fractions: Multiply & Divide', mins: 15,
    video: { id: 'qmfXyR7Z6Lk', title: 'Math Antics – Multiplying Fractions', channel: 'mathantics', len: '5:42' },
    extra: { id: '4lkq3DgvmJo', title: 'Math Antics – Dividing Fractions', channel: 'mathantics', len: '5:13' },
    learn: `
<p><b>Multiply:</b> top × top, bottom × bottom — no common denominator needed: $\\frac{2}{3} \\cdot \\frac{5}{7} = \\frac{10}{21}$.</p>
<p><b>Divide:</b> multiply by the <b>reciprocal</b> (flip the second fraction): $\\frac{3}{4} \\div \\frac{2}{5} = \\frac{3}{4} \\cdot \\frac{5}{2} = \\frac{15}{8}$.</p>
<p><b>Cancel first</b> to keep numbers small: in $\\frac{4}{9}\\cdot\\frac{3}{8}$, 4 cancels with 8 and 3 with 9 → $\\frac{1}{6}$.</p>
<p>A whole number $n$ is $\\frac{n}{1}$.</p>`,
    example: { start: '\\frac{5}{6} \\div \\frac{10}{9}', lines: [['\\frac{5}{6} \\cdot \\frac{9}{10}', 'Flip the divisor'], ['\\frac{45}{60}', 'Multiply across'], ['\\frac{3}{4}', 'Simplify by 15']] },
    hint: 'Multiplication: straight across. Division: keep the first, change ÷ to ×, flip the second.',
    problems: [
      { type: 'expr', form: 'fraction', start: '2/3 * 5/7', answer: '10/21', steps: [['10/21', 'Top×top, bottom×bottom']] },
      { type: 'expr', form: 'fraction', start: '3/4 / (2/5)', answer: '15/8', steps: [['3/4 * 5/2', 'Multiply by the reciprocal'], ['15/8', '']] },
      { type: 'expr', form: 'fraction', start: '4/9 * 3/8', answer: '1/6', steps: [['12/72', ''], ['1/6', 'Simplify by 12']] },
      { type: 'expr', form: 'fraction', start: '6 * 2/9', answer: '4/3', steps: [['6/1 * 2/9', 'Whole number over 1'], ['12/9', ''], ['4/3', 'Simplify by 3']] },
      { type: 'expr', form: 'fraction', start: '5/6 / (10/9)', answer: '3/4', steps: [['5/6 * 9/10', 'Flip'], ['45/60', ''], ['3/4', '']] , traps: [{ v: '50/54', m: "You multiplied without flipping. Dividing by a fraction = multiplying by its reciprocal: 5/6 · 9/10." }, { v: '25/27', m: "You multiplied without flipping. Dividing by a fraction = multiplying by its reciprocal: 5/6 · 9/10." }] },
      { type: 'expr', form: 'fraction', start: '(-2/5) * 15/4', answer: '-3/2', steps: [['-30/20', 'Different signs → negative'], ['-3/2', 'Simplify by 10']] },
    ]
  },
  {
    id: 'm1-dec', title: 'Decimals', mins: 15,
    video: { id: 'kwh4SD1ToFc', title: 'Math Antics – Decimal Arithmetic', channel: 'mathantics', len: '12:15' },
    learn: `
<p>Decimals are fractions with denominators 10, 100, 1000…: $0.25 = \\frac{25}{100} = \\frac{1}{4}$.</p>
<ul>
<li><b>Add/subtract:</b> line up the decimal points. $3.5 + 0.27 = 3.77$.</li>
<li><b>Multiply:</b> ignore the points, multiply, then the answer has as many decimal places as both factors together: $0.3 \\times 0.02 = 0.006$ (1 + 2 = 3 places).</li>
<li><b>Divide:</b> shift the point in both numbers until the divisor is whole: $1.2 \\div 0.04 = 120 \\div 4 = 30$.</li>
<li>×10 moves the point one place right; ÷10 one place left.</li>
</ul>`,
    example: { start: '2.4 \\div 0.06', lines: [['240 \\div 6', 'Shift both points 2 places right'], ['40', '']] },
    hint: 'Turn the problem into whole numbers (shift decimal points), compute, then put the point back.',
    problems: [
      { type: 'expr', start: '3.5 + 0.27', answer: '3.77', steps: [['3.77', 'Line up the points']] },
      { type: 'expr', start: '0.3 * 0.02', answer: '0.006', steps: [['3*2/1000', '1 + 2 = 3 decimal places'], ['0.006', '']] },
      { type: 'expr', start: '1.2 / 0.04', answer: '30', steps: [['120 / 4', 'Shift both 2 places'], ['30', '']] },
      { type: 'expr', start: '5 - 1.75', answer: '3.25', steps: [['5.00 - 1.75', 'Pad with zeros'], ['3.25', '']] },
      { type: 'expr', start: '0.5*8 + 1.2*10', answer: '16', steps: [['4 + 12', 'Multiply first'], ['16', '']] },
      { type: 'expr', start: '2.4 / 0.06', answer: '40', steps: [['240 / 6', ''], ['40', '']] },
    ]
  },
  {
    id: 'm1-pct', title: 'Percentages', mins: 20,
    video: { id: 'rR95Cbcjzus', title: 'Math Antics – Finding A Percent Of A Number', channel: 'mathantics', len: '7:32' },
    extra: { id: 'JeVSmq1Nrpw', title: 'Math Antics – What Are Percentages?', channel: 'mathantics', len: '8:53' },
    learn: `
<p>"Percent" = "per hundred": $15\\% = \\frac{15}{100} = 0.15$.</p>
<ul>
<li><b>Percent of a number:</b> $15\\%$ of 80 $= 0.15 \\times 80 = 12$.</li>
<li><b>Increase by $p\\%$:</b> multiply by $(1 + \\frac{p}{100})$. 200 increased by 15% $= 200 \\times 1.15 = 230$.</li>
<li><b>Decrease by $p\\%$:</b> multiply by $(1 - \\frac{p}{100})$. 250 after a 20% discount $= 250 \\times 0.8 = 200$.</li>
<li><b>What percent is A of B?</b> $\\frac{A}{B} \\times 100$.</li>
</ul>
<p class="tip">You can type <code>15%</code> directly — the app reads it as 0.15.</p>`,
    example: { start: '\\text{240 increased by } 25\\%', lines: [['240 \\cdot 1.25', 'Increase → multiply by 1 + 0.25'], ['300', '']] },
    hint: 'Convert the percent to a decimal (divide by 100), then multiply. For increases use 1 + p, for decreases 1 − p.',
    problems: [
      { type: 'expr', prompt: 'Find 15% of 80.', start: '15% * 80', answer: '12', steps: [['0.15*80', 'Percent → decimal'], ['12', '']] },
      { type: 'expr', prompt: 'A price of 200 rises by 15%. New price?', start: '200 * (1 + 15%)', answer: '230', steps: [['200*1.15', ''], ['230', '']] },
      { type: 'expr', prompt: 'A 250 jacket is 20% off. Sale price?', start: '250 * (1 - 20%)', answer: '200', steps: [['250*0.8', ''], ['200', '']] },
      { type: 'expr', prompt: 'What percent is 18 of 72? (answer as a number of percent)', start: '18/72 * 100', answer: '25', steps: [['0.25*100', '18 ÷ 72 = 0.25'], ['25', '= 25%']] },
      { type: 'expr', prompt: 'Find 7.5% of 400.', start: '7.5% * 400', answer: '30', steps: [['0.075*400', ''], ['30', '']] },
      { type: 'expr', prompt: 'Up 10%, then down 10%, starting from 100. Final value?', start: '100 * 1.1 * 0.9', answer: '99', steps: [['110*0.9', 'First the increase'], ['99', 'Not back to 100!']] },
    ]
  },
  {
    id: 'm1-pow', title: 'Powers & Exponent Rules', mins: 20,
    video: { id: 'ZtTO8uUGy2Y', title: 'Introduction to Exponents', channel: 'The Organic Chemistry Tutor', len: '10:33' },
    extra: { id: 'kAOuvdxv7Wg', title: 'Exponent Rules – Formulas', channel: 'The Organic Chemistry Tutor', len: '3:04' },
    learn: `
<p>$a^n$ means $a$ multiplied by itself $n$ times: $2^5 = 32$. The rules (same base $a$):</p>
<ul>
<li>$a^m \\cdot a^n = a^{m+n}$ &nbsp;(multiply → add exponents)</li>
<li>$\\dfrac{a^m}{a^n} = a^{m-n}$ &nbsp;(divide → subtract)</li>
<li>$(a^m)^n = a^{mn}$ &nbsp;(power of a power → multiply)</li>
<li>$(ab)^n = a^n b^n$, &nbsp; $a^0 = 1$, &nbsp; $a^{-n} = \\dfrac{1}{a^n}$</li>
</ul>
<p>Trap: $a^m + a^n$ has <b>no</b> rule — you can't add exponents when adding.</p>`,
    example: { start: '\\dfrac{x^5 \\cdot x^3}{x^2}', lines: [['\\dfrac{x^8}{x^2}', 'Multiply → add: 5 + 3'], ['x^6', 'Divide → subtract: 8 − 2']] },
    hint: 'Same base multiplied → add the exponents; divided → subtract; raised to a power → multiply.',
    problems: [
      { type: 'expr', start: '2^3 * 2^2', answer: '32', steps: [['2^5', 'Add exponents'], ['32', '']] },
      { type: 'expr', vars: ['x'], start: 'x^3 * x^4', answer: 'x^7', steps: [['x^(3+4)', 'Same base: add exponents'], ['x^7', '']], traps: [{ v: 'x^12', m: 'When multiplying powers with the same base you ADD the exponents (x³·x⁴ = x⁷). Multiplying exponents is for a power of a power, (x³)⁴.' }] },
      { type: 'expr', vars: ['x'], start: 'x^9 / x^4', answer: 'x^5', steps: [['x^(9-4)', 'Divide: subtract exponents'], ['x^5', '']] },
      { type: 'expr', vars: ['x'], start: '(x^2)^5', answer: 'x^10', steps: [['x^(2*5)', 'Power of a power: multiply'], ['x^10', '']], traps: [{ v: 'x^7', m: 'A power of a power MULTIPLIES the exponents: (x²)⁵ = x^(2·5).' }] },
      { type: 'expr', vars: ['x'], start: '(3x^2)^2', answer: '9x^4', steps: [['3^2 * (x^2)^2', 'Square each factor'], ['9x^4', '']], traps: [{ v: '3x^4', m: 'The power applies to EVERY factor inside: (3x²)² = 3²·(x²)² — don\'t forget to square the 3.' }] },
      { type: 'expr', form: 'fraction', start: '2^(-3)', answer: '1/8', steps: [['1/2^3', 'Negative exponent → reciprocal'], ['1/8', '']], traps: [{ v: '-8', m: 'A negative exponent does not make the number negative — it means reciprocal: 2⁻³ = 1/2³.' }, { v: '-6', m: '2⁻³ is not 2·(−3). A negative exponent means reciprocal: 1/2³.' }] },
      { type: 'expr', start: '5^0 + 4^2/4', answer: '5', steps: [['1 + 16/4', 'Anything⁰ = 1'], ['1 + 4', ''], ['5', '']] },
    ]
  },
  {
    id: 'm1-roots', title: 'Square Roots', mins: 20,
    video: { id: 'cw3mp8oNASk', title: 'Simplifying square roots', channel: 'Khan Academy', len: '3:09' },
    extra: { id: 'mbc3_e5lWw0', title: 'Introduction to square roots', channel: 'Khan Academy', len: '5:23' },
    learn: `
<p>$\\sqrt{a}$ is the non-negative number whose square is $a$: $\\sqrt{49} = 7$. Know the perfect squares 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144.</p>
<ul>
<li>$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ and $\\sqrt{\\frac{a}{b}} = \\frac{\\sqrt a}{\\sqrt b}$</li>
<li><b>Simplify</b> by pulling out a perfect-square factor: $\\sqrt{50} = \\sqrt{25 \\cdot 2} = 5\\sqrt{2}$.</li>
<li>Trap: $\\sqrt{a + b} \\neq \\sqrt a + \\sqrt b$. &nbsp; $\\sqrt{9+16} = \\sqrt{25} = 5$, not $3 + 4 = 7$.</li>
<li>Like roots add like terms: $2\\sqrt3 + 5\\sqrt3 = 7\\sqrt3$.</li>
</ul>
<p class="tip">Type roots as <code>sqrt(50)</code> or with the √ key; <code>5sqrt(2)</code> means $5\\sqrt2$.</p>`,
    example: { start: '\\sqrt{72}', lines: [['\\sqrt{36 \\cdot 2}', 'Largest perfect square factor: 36'], ['\\sqrt{36}\\sqrt{2}', ''], ['6\\sqrt{2}', '']] },
    hint: 'Look for the largest perfect square (4, 9, 16, 25, 36, …) that divides the number under the root.',
    problems: [
      { type: 'expr', start: 'sqrt(144)', answer: '12', steps: [['12', '12² = 144']] },
      { type: 'expr', form: 'surd', start: 'sqrt(50)', answer: '5sqrt(2)', steps: [['sqrt(25*2)', '25 is a perfect square'], ['sqrt(25)*sqrt(2)', ''], ['5sqrt(2)', '']] },
      { type: 'expr', form: 'surd', start: 'sqrt(72)', answer: '6sqrt(2)', steps: [['sqrt(36*2)', ''], ['6sqrt(2)', '']] },
      { type: 'expr', start: 'sqrt(9 + 16)', answer: '5', steps: [['sqrt(25)', 'Add under the root first'], ['5', '']], traps: [{ v: '7', m: '√(a+b) is NOT √a + √b. Add first: √(9+16) = √25.' }] },
      { type: 'expr', form: 'surd', start: '2sqrt(3) + 5sqrt(3)', answer: '7sqrt(3)', steps: [['7sqrt(3)', 'Like terms: 2 + 5 of the same √3']] },
      { type: 'expr', start: 'sqrt(12) * sqrt(3)', answer: '6', steps: [['sqrt(36)', '√a·√b = √(ab)'], ['6', '']] },
    ]
  },
  ]
});
