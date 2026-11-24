LAB.addUnit({
  id: 'p1', subject: 'physics', title: 'Units, Measurement & Vectors', blurb: 'The language of physics: SI units, conversions, scientific notation, and quantities that have a direction.',
  lessons: [
  {
    id: 'p1-si', title: 'SI Units & Prefixes', mins: 15,
    video: { id: '0KiBYgx-30U', title: 'The Metric System – Basic Introduction', channel: 'The Organic Chemistry Tutor', len: '20:03' },
    learn: `
<p>Physics uses the <b>SI</b> (International System). The base units you'll use most:</p>
<table class="tbl"><tr><th>Quantity</th><th>Unit</th><th>Symbol</th></tr>
<tr><td>length</td><td>metre</td><td>m</td></tr><tr><td>mass</td><td>kilogram</td><td>kg</td></tr><tr><td>time</td><td>second</td><td>s</td></tr><tr><td>electric current</td><td>ampere</td><td>A</td></tr></table>
<p>Everything else is built from these: speed in m/s, acceleration in m/s², force in newtons $\\text{N} = \\text{kg·m/s}^2$.</p>
<p><b>Prefixes</b> scale a unit by powers of 10:</p>
<table class="tbl"><tr><th>prefix</th><th>symbol</th><th>factor</th></tr>
<tr><td>mega</td><td>M</td><td>$10^6$</td></tr><tr><td>kilo</td><td>k</td><td>$10^3$</td></tr><tr><td>centi</td><td>c</td><td>$10^{-2}$</td></tr><tr><td>milli</td><td>m</td><td>$10^{-3}$</td></tr><tr><td>micro</td><td>µ</td><td>$10^{-6}$</td></tr></table>
<p>To convert, multiply by a fraction equal to 1: $2.5\\,\\text{km} \\times \\frac{1000\\,\\text{m}}{1\\,\\text{km}} = 2500\\,\\text{m}$.</p>
<p class="tip">Type units after the number: <code>2500 m</code>, <code>0.35 kg</code>, <code>2700 s</code>. You can write the whole conversion in one line: <code>2.5*1000 m</code>.</p>`,
    example: { start: '350\\,\\text{g} \\to \\text{kg}', lines: [['350 \\div 1000\\ \\text{kg}', '1 kg = 1000 g, so divide'], ['0.35\\ \\text{kg}', '']] },
    hint: 'Ask: is the new unit bigger or smaller? Converting to a bigger unit gives a smaller number (divide); to a smaller unit, a bigger number (multiply).',
    problems: [
      { type: 'phys', prompt: 'Convert 2.5 km to metres.', target: 'L', given: { L0: '2.5 km' }, answer: '2500 m', unit: 'm', steps: [['L = 2.5*1000 m', '1 km = 1000 m'], ['L = 2500 m', '']], noSkipNote: true },
      { type: 'phys', prompt: 'Convert 350 g to kilograms.', target: 'm', given: { m0: '350 g' }, answer: '0.35 kg', unit: 'kg', steps: [['m = 350/1000 kg', ''], ['m = 0.35 kg', '']], noSkipNote: true },
      { type: 'phys', prompt: 'Convert 45 minutes to seconds.', target: 't', given: { t0: '45 minute' }, answer: '2700 s', unit: 's', steps: [['t = 45*60 s', '1 min = 60 s'], ['t = 2700 s', '']], noSkipNote: true },
      { type: 'phys', prompt: 'Convert 4.2 cm to metres.', target: 'L', given: { L0: '4.2 cm' }, answer: '0.042 m', unit: 'm', steps: [['L = 4.2/100 m', '1 m = 100 cm'], ['L = 0.042 m', '']], noSkipNote: true },
      { type: 'phys', prompt: 'Convert 3.6 MJ (megajoules) to joules.', target: 'E', given: { E0: '3.6 MJ' }, answer: '3600000 J', unit: 'J', steps: [['E = 3.6*10^6 J', 'mega = 10⁶'], ['E = 3600000 J', '']], noSkipNote: true },
      { type: 'phys', prompt: 'Convert 250 ms (milliseconds) to seconds.', target: 't', given: { t0: '250 ms' }, answer: '0.25 s', unit: 's', steps: [['t = 250/1000 s', ''], ['t = 0.25 s', '']], noSkipNote: true },
    ]
  },
  {
    id: 'p1-conv', title: 'Unit Conversion (km/h, m/s, area)', mins: 20,
    video: { id: 'AMGRQR_ANCU', title: 'How To Convert From km/h to m/s and m/s to km/h', channel: 'The Organic Chemistry Tutor', len: '10:43' },
    extra: { id: 'HRe1mire4Gc', title: 'Unit Conversion the Easy Way (Dimensional Analysis)', channel: 'ketzbook', len: '6:14' },
    learn: `
<p><b>Dimensional analysis:</b> multiply by conversion fractions so the unwanted units cancel.</p>
<p>$$72\\,\\frac{\\text{km}}{\\text{h}} \\times \\frac{1000\\,\\text{m}}{1\\,\\text{km}} \\times \\frac{1\\,\\text{h}}{3600\\,\\text{s}} = \\frac{72000}{3600}\\,\\frac{\\text{m}}{\\text{s}} = 20\\,\\text{m/s}$$</p>
<p>Shortcut: <b>km/h ÷ 3.6 = m/s</b>, and <b>m/s × 3.6 = km/h</b>.</p>
<p><b>Squared and cubed units:</b> convert the factor squared/cubed. $1\\,\\text{m} = 100\\,\\text{cm}$, so $1\\,\\text{m}^2 = 100^2 = 10\\,000\\,\\text{cm}^2$ and $1\\,\\text{m}^3 = 10^6\\,\\text{cm}^3$. One litre is $1000\\,\\text{cm}^3 = 10^{-3}\\,\\text{m}^3$.</p>`,
    example: { start: '15\\,\\text{m/s} \\to \\text{km/h}', lines: [['15 \\times 3.6\\ \\text{km/h}', 'm/s → km/h: multiply by 3.6'], ['54\\ \\text{km/h}', '']] },
    hint: 'Write the conversion factors as fractions and check that the units cancel. For km/h ↔ m/s use the factor 3.6.',
    problems: [
      { type: 'phys', prompt: 'A car drives at 72 km/h. Express it in m/s.', target: 'v', given: { v0: '72 km/h' }, answer: '20 m/s', unit: 'm/s', steps: [['v = 72*1000/3600 m/s', 'km → m, h → s'], ['v = 20 m/s', '']], noSkipNote: true },
      { type: 'phys', prompt: 'A sprinter runs at 10 m/s. Express it in km/h.', target: 'v', given: { v0: '10 m/s' }, answer: '36 km/h', unit: 'km/h', steps: [['v = 10*3.6 km/h', ''], ['v = 36 km/h', '']], noSkipNote: true },
      { type: 'phys', prompt: 'Express 90 km/h in m/s.', target: 'v', given: { v0: '90 km/h' }, answer: '25 m/s', unit: 'm/s', steps: [['v = 90/3.6 m/s', ''], ['v = 25 m/s', '']], noSkipNote: true },
      { type: 'phys', prompt: 'Convert 1.2 m² to cm².', target: 'A', given: { A0: '1.2 m^2' }, answer: '12000 cm^2', unit: 'cm^2', steps: [['A = 1.2*100^2 cm^2', 'Square the factor 100'], ['A = 12000 cm^2', '']], noSkipNote: true, traps: [] },
      { type: 'phys', prompt: 'A 1.5-hour patrol. How many seconds?', target: 't', given: { t0: '1.5 h' }, answer: '5400 s', unit: 's', steps: [['t = 1.5*3600 s', '1 h = 3600 s'], ['t = 5400 s', '']], noSkipNote: true },
      { type: 'phys', prompt: 'A jerrycan holds 20 L. Express in m³.', target: 'V', given: { V0: '20 L' }, answer: '0.02 m^3', unit: 'm^3', steps: [['V = 20/1000 m^3', '1 m³ = 1000 L'], ['V = 0.02 m^3', '']], noSkipNote: true },
    ]
  },
  {
    id: 'p1-sci', title: 'Scientific Notation', mins: 15,
    video: { id: 'bXkewQ7WEdI', title: 'Math Antics – Scientific Notation', channel: 'mathantics', len: '14:28' },
    learn: `
<p>Physics deals with huge and tiny numbers, so we write them as $a \\times 10^n$ with $1 \\le a < 10$.</p>
<ul>
<li>$45\\,000 = 4.5 \\times 10^4$ (point moved 4 places left → positive power)</li>
<li>$0.00032 = 3.2 \\times 10^{-4}$ (moved 4 places right → negative power)</li>
<li>Multiply: multiply the fronts, <b>add</b> the powers: $(3\\times10^4)(2\\times10^3) = 6 \\times 10^7$.</li>
<li>Divide: divide the fronts, <b>subtract</b> the powers.</li>
<li>Then fix the front if needed: $20 \\times 10^8 = 2.0 \\times 10^9$.</li>
</ul>
<p class="tip">Type <code>4.5*10^4</code> (or use the ×10ⁿ key).</p>`,
    example: { start: '(5\\times10^3)(4\\times10^5)', lines: [['20 \\times 10^{8}', '5·4 = 20; 3 + 5 = 8'], ['2 \\times 10^{9}', 'Front must be < 10: 20 = 2×10¹']] },
    hint: 'Count how many places the decimal point moves. Left → positive power, right → negative. Keep the front number between 1 and 10.',
    problems: [
      { type: 'expr', form: 'sci', start: '45000', answer: '4.5*10^4', steps: [['4.5*10^4', 'Point moves 4 places']] },
      { type: 'expr', form: 'sci', start: '0.00032', answer: '3.2*10^-4', steps: [['3.2*10^-4', '4 places to the right']] },
      { type: 'expr', form: 'sci', start: '(3*10^4)*(2*10^3)', answer: '6*10^7', steps: [['6*10^7', 'Multiply fronts, add powers']] },
      { type: 'expr', form: 'sci', start: '(8*10^6)/(4*10^2)', answer: '2*10^4', steps: [['2*10^4', 'Divide fronts, subtract powers']] },
      { type: 'expr', form: 'sci', start: '(5*10^3)*(4*10^5)', answer: '2*10^9', steps: [['20*10^8', ''], ['2*10^9', 'Normalise the front']] },
      { type: 'expr', form: 'sci', start: '(6*10^-3)*(5*10^8)', answer: '3*10^6', steps: [['30*10^5', '−3 + 8 = 5'], ['3*10^6', '']] },
    ]
  },
  {
    id: 'p1-vec', title: 'Scalars vs Vectors', mins: 15,
    video: { id: 'rcDXQ-5H8mk', title: 'Scalars and Vectors', channel: 'The Organic Chemistry Tutor', len: '11:21' },
    learn: `
<p>A <b>scalar</b> has only size (magnitude): mass, time, distance, speed, energy. A <b>vector</b> has size <b>and direction</b>: displacement, velocity, acceleration, force.</p>
<p><b>In one dimension</b>, direction is just a sign: choose a positive direction (e.g. east = +), then west is −. Walking 5 m east then 3 m west: displacement $= +5 + (-3) = +2$ m, but distance walked $= 5 + 3 = 8$ m.</p>
<p><b>Perpendicular vectors</b> combine with Pythagoras: 3 km north then 4 km east gives a displacement of magnitude $\\sqrt{3^2 + 4^2} = 5$ km.</p>
<p class="tip">Each physics problem lists the given quantities by name. Write a formula using those names (e.g. <code>R = sqrt(a^2 + b^2)</code>), then substitute numbers, then the answer with its unit.</p>`,
    example: { start: '\\text{8 km north, 6 km east: } |R|', lines: [['R = \\sqrt{a^2 + b^2}', 'Perpendicular → Pythagoras'], ['R = \\sqrt{8^2 + 6^2}', ''], ['R = 10\\ \\text{km}', '']] },
    hint: 'Pick a positive direction and give every vector a sign. For perpendicular vectors, use Pythagoras.',
    problems: [
      { type: 'phys', prompt: 'You walk 5 m east, then 3 m west. Take east as positive. Find your displacement Δx.', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { d1: '5 m', d2: '-3 m' }, answer: '2 m', steps: [['dx = d1 + d2', 'Add with signs'], ['dx = 5 + (-3)', ''], ['dx = 2 m', '']] },
      { type: 'phys', prompt: 'Same walk (5 m east, 3 m west). Find the total DISTANCE s walked.', target: 's', given: { a: '5 m', b: '3 m' }, answer: '8 m', steps: [['s = a + b', 'Distance ignores direction'], ['s = 5 + 3', ''], ['s = 8 m', '']] },
      { type: 'phys', prompt: 'A patrol drives 3 km north, then 4 km east. Find the magnitude R of its displacement.', target: 'R', given: { a: '3 km', b: '4 km' }, answer: '5 km', steps: [['R = sqrt(a^2 + b^2)', ''], ['R = sqrt(3^2 + 4^2)', ''], ['R = 5 km', '']], traps: [] },
      { type: 'phys', prompt: 'A plane flies 120 km north then 50 km east. Displacement magnitude R?', target: 'R', given: { a: '120 km', b: '50 km' }, answer: '130 km', steps: [['R = sqrt(a^2 + b^2)', ''], ['R = sqrt(120^2 + 50^2)', ''], ['R = 130 km', '']] },
      { type: 'phys', prompt: 'A ball moving at +10 m/s bounces back at −10 m/s. Find the change in velocity Δv = v2 − v1.', target: 'dv', given: { v1: '10 m/s', v2: '-10 m/s' }, answer: '-20 m/s', steps: [['dv = v2 - v1', ''], ['dv = -10 - 10', ''], ['dv = -20 m/s', 'Not zero — direction changed!']] },
    ]
  },
  {
    id: 'p1-comp', title: 'Vector Components (sin & cos)', mins: 25,
    video: { id: 'dC4cudpxVQw', title: 'How To Find The Components of a Vector Given Magnitude and Direction', channel: 'The Organic Chemistry Tutor', len: '8:40' },
    learn: `
<p>Any vector in a plane can be split into an $x$-part and a $y$-part. If a vector of size $F$ makes angle $\\theta$ with the $x$-axis:</p>
<p>$$F_x = F\\cos\\theta \\qquad F_y = F\\sin\\theta$$</p>
<p>Memory aid: the component <b>adjacent</b> to the angle gets <b>cos</b>; the opposite one gets <b>sin</b> (SOH-CAH-TOA).</p>
<p>Going back: $F = \\sqrt{F_x^2 + F_y^2}$ and $\\theta = \\tan^{-1}\\!\\left(\\dfrac{F_y}{F_x}\\right)$.</p>
<p>Useful values: $\\cos 30° \\approx 0.866$, $\\sin 30° = 0.5$, $\\cos 60° = 0.5$, $\\sin 60° \\approx 0.866$, $\\cos 45° = \\sin 45° \\approx 0.707$.</p>
<p class="tip">Angles in this app are in degrees: <code>cos(30)</code> or <code>cos(30°)</code>. Use the name <code>theta</code> (or θ) for the given angle. Rounded answers (2–3 significant figures) are accepted.</p>`,
    example: { start: 'F = 10\\,\\text{N at } 30°: F_x', lines: [['F_x = F\\cos\\theta', 'x is adjacent to the angle'], ['F_x = 10\\cos 30°', ''], ['F_x \\approx 8.66\\ \\text{N}', '']] },
    hint: 'Draw the right triangle. The side next to the angle is F·cos θ; the side across from it is F·sin θ.',
    problems: [
      { type: 'phys', prompt: 'A force of 10 N acts at 30° above the x-axis. Find Fx.', target: 'Fx', given: { F: '10 N', theta: '30 deg' }, answer: '8.66 N', steps: [['Fx = F*cos(theta)', ''], ['Fx = 10*cos(30)', ''], ['Fx = 8.66 N', '']] },
      { type: 'phys', prompt: 'Same force (10 N at 30°). Find Fy.', target: 'Fy', given: { F: '10 N', theta: '30 deg' }, answer: '5 N', steps: [['Fy = F*sin(theta)', ''], ['Fy = 10*sin(30)', ''], ['Fy = 5 N', '']] },
      { type: 'phys', prompt: 'A projectile is launched at 20 m/s, 53° above horizontal. Vertical component vy?', target: 'vy', given: { v: '20 m/s', theta: '53 deg' }, answer: '15.97 m/s', steps: [['vy = v*sin(theta)', ''], ['vy = 20*sin(53)', ''], ['vy = 16 m/s', '≈ 15.97']] },
      { type: 'phys', prompt: 'A rope pulls with 50 N at 60° to the ground. Horizontal component Fx?', target: 'Fx', given: { F: '50 N', theta: '60 deg' }, answer: '25 N', steps: [['Fx = F*cos(theta)', ''], ['Fx = 50*cos(60)', ''], ['Fx = 25 N', '']] },
      { type: 'phys', prompt: 'A vector has components Ax = 4 m and Ay = 3 m. Find its angle θ above the x-axis (degrees).', target: 'theta', given: { Ax: '4 m', Ay: '3 m' }, answer: '36.87 deg', unit: 'deg', steps: [['theta = atan(Ay/Ax)', ''], ['theta = atan(3/4)', ''], ['theta = 36.87 deg', '']] },
      { type: 'phys', prompt: 'Vector components Fx = 6 N, Fy = 8 N. Magnitude F?', target: 'F', given: { Fx: '6 N', Fy: '8 N' }, answer: '10 N', steps: [['F = sqrt(Fx^2 + Fy^2)', ''], ['F = sqrt(36 + 64)', ''], ['F = 10 N', '']] },
    ]
  },
  {
    id: 'p1-add', title: 'Adding Vectors by Components', mins: 25,
    video: { id: 'xS-gdFgZel0', title: 'Addition of Vectors By Means of Components', channel: 'The Organic Chemistry Tutor', len: '15:21' },
    learn: `
<p>To add vectors that point in different directions, <b>never add magnitudes directly</b>. Instead:</p>
<ol>
<li>Break each vector into components ($x$ and $y$, with signs).</li>
<li>Add all the $x$-components: $R_x = A_x + B_x$. Add all the $y$-components: $R_y = A_y + B_y$.</li>
<li>Rebuild: $R = \\sqrt{R_x^2 + R_y^2}$, direction $\\theta = \\tan^{-1}(R_y / R_x)$.</li>
</ol>
<p>Example: $\\vec A = (3, 4)$ m and $\\vec B = (1, -6)$ m → $\\vec R = (4, -2)$ m, $|R| = \\sqrt{20} \\approx 4.47$ m.</p>
<p class="tip">Multi-step problems: first find the intermediate quantities (e.g. <code>Rx = …</code>, <code>Ry = …</code>), then the final one. Each named result becomes available for the next lines.</p>`,
    example: { start: '\\vec A=(3,4),\\ \\vec B=(1,-6)', lines: [['R_x = 3 + 1 = 4', ''], ['R_y = 4 + (-6) = -2', ''], ['R = \\sqrt{4^2 + (-2)^2} \\approx 4.47', '']] },
    hint: 'Do x and y separately. Then use Pythagoras on the totals.',
    problems: [
      { type: 'phys', prompt: 'A = (3, 4) m and B = (1, −6) m. Find Rx, the x-component of A + B.', target: 'Rx', given: { Ax: '3 m', Ay: '4 m', Bx: '1 m', By: '-6 m' }, answer: '4 m', steps: [['Rx = Ax + Bx', ''], ['Rx = 3 + 1', ''], ['Rx = 4 m', '']] },
      { type: 'phys', prompt: 'Same vectors. Find the magnitude R of A + B. (Find Rx and Ry first.)', target: 'R', given: { Ax: '3 m', Ay: '4 m', Bx: '1 m', By: '-6 m' }, inter: { Rx: '4 m', Ry: '-2 m' }, answer: '4.47 m', steps: [['Rx = Ax + Bx', ''], ['Rx = 4 m', ''], ['Ry = Ay + By', ''], ['Ry = -2 m', ''], ['R = sqrt(Rx^2 + Ry^2)', ''], ['R = 4.47 m', '√20']] },
      { type: 'phys', prompt: 'Two forces act on a box: 30 N east and 40 N north. Magnitude of the net force F?', target: 'F', given: { F1: '30 N', F2: '40 N' }, answer: '50 N', steps: [['F = sqrt(F1^2 + F2^2)', ''], ['F = sqrt(900 + 1600)', ''], ['F = 50 N', '']] },
      { type: 'phys', prompt: 'Same forces (30 N east, 40 N north). Angle θ of the net force north of east?', target: 'theta', given: { F1: '30 N', F2: '40 N' }, answer: '53.13 deg', unit: 'deg', steps: [['theta = atan(F2/F1)', ''], ['theta = atan(40/30)', ''], ['theta = 53.13 deg', '']] },
      { type: 'phys', prompt: 'A hiker walks 10 km at 30° north of east, then 5 km north. Find the total north component Ry.', target: 'Ry', given: { A: '10 km', theta: '30 deg', B: '5 km' }, answer: '10 km', steps: [['Ry = A*sin(theta) + B', ''], ['Ry = 10*sin(30) + 5', ''], ['Ry = 10 km', '']] },
      { type: 'phys', prompt: 'Same hike. Find the total east component Rx.', target: 'Rx', given: { A: '10 km', theta: '30 deg', B: '5 km' }, answer: '8.66 km', steps: [['Rx = A*cos(theta)', 'The northward leg has no x-part'], ['Rx = 10*cos(30)', ''], ['Rx = 8.66 km', '']] },
    ]
  },
  ]
});
