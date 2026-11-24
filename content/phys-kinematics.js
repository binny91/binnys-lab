LAB.addUnit({
  id: 'p2', subject: 'physics', title: 'Kinematics: Motion in 1D', blurb: 'Describing motion: displacement, velocity, acceleration, the equations of motion, free fall and motion graphs.',
  lessons: [
  {
    id: 'p2-disp', title: 'Position, Distance & Displacement', mins: 15,
    video: { id: 'BiOX2MxGdSY', title: 'Distance vs. Displacement & Speed vs. Velocity', channel: 'INTEGRAL PHYSICS', len: '7:22' },
    learn: `
<p>Put the motion on a number line (an $x$-axis) with an origin and a positive direction. <b>Position</b> $x$ is where the object is.</p>
<ul>
<li><b>Displacement</b> (vector): $\\Delta x = x_f - x_i$ — final minus initial. It can be negative.</li>
<li><b>Distance</b> (scalar): the total path length travelled. Never negative.</li>
</ul>
<p>Run one lap of a 400 m track: distance 400 m, displacement 0 m.</p>
<p class="tip">"Δ" (delta) means "change in". Type it as <code>dx</code>, or use the Δ key.</p>`,
    example: { start: 'x_i = 3\\,\\text{m},\\ x_f = -5\\,\\text{m}', lines: [['\\Delta x = x_f - x_i', 'Final minus initial'], ['\\Delta x = -5 - 3', ''], ['\\Delta x = -8\\ \\text{m}', '8 m in the negative direction']] },
    hint: 'Displacement = final position − initial position (with signs). Distance = add up the lengths of each leg, all positive.',
    problems: [
      { type: 'phys', prompt: 'A soldier moves from x = 3 m to x = −5 m. Displacement Δx?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { xi: '3 m', xf: '-5 m' }, answer: '-8 m', steps: [['dx = xf - xi', ''], ['dx = -5 - 3', ''], ['dx = -8 m', '']] },
      { type: 'phys', prompt: 'A car goes from x = 20 m to x = 150 m. Displacement Δx?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { xi: '20 m', xf: '150 m' }, answer: '130 m', steps: [['dx = xf - xi', ''], ['dx = 150 - 20', ''], ['dx = 130 m', '']] },
      { type: 'phys', prompt: 'A runner goes 60 m forward and then 25 m back. Total distance s?', target: 's', given: { d1: '60 m', d2: '25 m' }, answer: '85 m', steps: [['s = d1 + d2', ''], ['s = 60 + 25', ''], ['s = 85 m', '']] },
      { type: 'phys', prompt: 'Same runner (60 m forward, 25 m back). Displacement Δx (forward = +)?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { d1: '60 m', d2: '25 m' }, answer: '35 m', steps: [['dx = d1 - d2', 'Back is negative'], ['dx = 60 - 25', ''], ['dx = 35 m', '']] },
      { type: 'phys', prompt: 'A drone flies 2 laps of a 400 m circuit and lands where it started. Displacement Δx?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { L: '400 m' }, answer: '0 m', steps: [['dx = 0 m', 'Same start and end point']], noSkipNote: true },
    ]
  },
  {
    id: 'p2-vel', title: 'Speed & Velocity', mins: 20,
    video: { id: 'R8m9VJfwYrc', title: 'What Are Speed and Velocity? | Physics in Motion', channel: 'GPB Education', len: '8:23' },
    learn: `
<p><b>Average speed</b> $= \\dfrac{\\text{distance}}{\\text{time}}$ (scalar). <b>Average velocity</b> $\\bar v = \\dfrac{\\Delta x}{\\Delta t}$ (vector, has a sign).</p>
<p>Units: m/s (SI) or km/h. Rearranging $v = \\frac{d}{t}$ gives $d = v\\,t$ and $t = \\frac{d}{v}$.</p>
<p>The triangle trick: cover the quantity you want — $d$ on top, $v$ and $t$ at the bottom.</p>
<p>Careful with mixed units: if $v$ is in km/h, time must be in hours (or convert everything to m and s).</p>
<p class="tip">You can keep units inside formulas — <code>v = 100 m / 12.5 s</code> — and the app tracks them for you.</p>`,
    example: { start: '\\text{150 km in 2 h}', lines: [['v = \\dfrac{d}{t}', ''], ['v = \\dfrac{150}{2}', ''], ['v = 75\\ \\text{km/h}', '']] },
    hint: 'Write v = d/t, then rearrange for the unknown. Check that the units of distance and time match the unit you want.',
    problems: [
      { type: 'phys', prompt: 'A sprinter runs 100 m in 12.5 s. Average speed v?', target: 'v', given: { d: '100 m', t: '12.5 s' }, answer: '8 m/s', steps: [['v = d/t', ''], ['v = 100/12.5', ''], ['v = 8 m/s', '']] },
      { type: 'phys', prompt: 'A convoy covers 150 km in 2 h. Average speed in km/h?', target: 'v', given: { d: '150 km', t: '2 hr' }, answer: '75 km/h', unit: 'km/h', steps: [['v = d/t', ''], ['v = 150/2', ''], ['v = 75 km/h', '']] },
      { type: 'phys', prompt: 'How far does a car at 25 m/s go in 8 s?', target: 'd', given: { v: '25 m/s', t: '8 s' }, answer: '200 m', steps: [['d = v*t', ''], ['d = 25*8', ''], ['d = 200 m', '']] },
      { type: 'phys', prompt: 'How long does it take to march 12 km at 4 km/h?', target: 't', given: { d: '12 km', v: '4 km/h' }, answer: '3 hr', unit: 'hr', steps: [['t = d/v', ''], ['t = 12/4', ''], ['t = 3 hr', 'Type the unit as hr (h = hour too)']] },
      { type: 'phys', prompt: 'A cyclist goes 6 km east in 0.25 h, then 2 km west in 0.25 h. Average VELOCITY (east +) in km/h?', target: 'v', given: { dx: '4 km', t: '0.5 hr' }, answer: '8 km/h', unit: 'km/h', steps: [['v = dx/t', 'Net displacement 6 − 2 = 4 km over 0.5 h'], ['v = 4/0.5', ''], ['v = 8 km/h', '']] },
      { type: 'phys', prompt: 'Same trip (6 km east, 2 km west, 0.5 h total). Average SPEED in km/h?', target: 'v', given: { d: '8 km', t: '0.5 hr' }, answer: '16 km/h', unit: 'km/h', steps: [['v = d/t', 'Total distance 8 km'], ['v = 8/0.5', ''], ['v = 16 km/h', '']] },
    ]
  },
  {
    id: 'p2-acc', title: 'Acceleration', mins: 20,
    video: { id: 'P0UYC8S4kUI', title: 'Physics – Acceleration & Velocity – One Dimensional Motion', channel: 'The Organic Chemistry Tutor', len: '18:58' },
    learn: `
<p><b>Acceleration</b> is how fast velocity changes:</p>
<p>$$a = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t}$$</p>
<p>Unit: (m/s)/s = <b>m/s²</b>. $a = 3\\,\\text{m/s}^2$ means the velocity grows by 3 m/s every second.</p>
<p>Sign matters: if the object moves in the + direction and slows down, $a$ is <b>negative</b> (deceleration). Negative $a$ does not always mean slowing — it means acceleration points in the − direction.</p>
<p>Watch the units: 0 → 100 km/h in 10 s: convert first, $100\\,\\text{km/h} \\approx 27.8\\,\\text{m/s}$, so $a \\approx 2.78\\,\\text{m/s}^2$.</p>`,
    example: { start: 'v_0 = 20\\,\\text{m/s} \\to v = 0 \\text{ in } 4\\,\\text{s}', lines: [['a = \\dfrac{v - v_0}{t}', ''], ['a = \\dfrac{0 - 20}{4}', ''], ['a = -5\\ \\text{m/s}^2', 'Braking: negative']] },
    hint: 'a = (final velocity − initial velocity) / time. Get all speeds in m/s first.',
    problems: [
      { type: 'phys', prompt: 'A car goes from rest to 27 m/s in 9 s. Acceleration a?', target: 'a', given: { v0: '0 m/s', v: '27 m/s', t: '9 s' }, answer: '3 m/s^2', steps: [['a = (v - v0)/t', ''], ['a = (27 - 0)/9', ''], ['a = 3 m/s^2', '']] },
      { type: 'phys', prompt: 'A truck brakes from 20 m/s to 0 in 4 s. Acceleration a?', target: 'a', given: { v0: '20 m/s', v: '0 m/s', t: '4 s' }, answer: '-5 m/s^2', steps: [['a = (v - v0)/t', ''], ['a = (0 - 20)/4', ''], ['a = -5 m/s^2', '']] },
      { type: 'phys', prompt: 'A jeep accelerates from 0 to 100 km/h in 10 s. Acceleration in m/s²?', target: 'a', given: { v0: '0 km/h', v: '100 km/h', t: '10 s' }, answer: '2.778 m/s^2', unit: 'm/s^2', steps: [['a = (v - v0)/t', ''], ['a = (100/3.6)/10', 'Convert km/h → m/s'], ['a = 2.78 m/s^2', '']] },
      { type: 'phys', prompt: 'A train speeds up from 10 m/s to 25 m/s in 30 s. Acceleration a?', target: 'a', given: { v0: '10 m/s', v: '25 m/s', t: '30 s' }, answer: '0.5 m/s^2', steps: [['a = (v - v0)/t', ''], ['a = 15/30', ''], ['a = 0.5 m/s^2', '']] },
      { type: 'phys', prompt: 'How long does it take to reach 30 m/s from rest at a = 2.5 m/s²?', target: 't', given: { v0: '0 m/s', v: '30 m/s', a: '2.5 m/s^2' }, answer: '12 s', steps: [['t = (v - v0)/a', 'Rearrange a = Δv/t'], ['t = 30/2.5', ''], ['t = 12 s', '']] },
    ]
  },
  {
    id: 'p2-vat', title: 'Equation 1: v = v₀ + at', mins: 20,
    video: { id: '24x235Nputs', title: 'The Kinematic Equations (Physics)', channel: 'Dan the Tutor', len: '5:12' },
    learn: `
<p>For <b>constant acceleration</b>, four equations describe everything. The first is just the definition of acceleration rearranged:</p>
<p>$$v = v_0 + a\\,t$$</p>
<p>The kinematics routine (use it for every problem from now on):</p>
<ol>
<li>List knowns with signs and units: $v_0, v, a, t, \\Delta x$.</li>
<li>Mark the unknown.</li>
<li>Choose the equation that contains the unknown and only knowns.</li>
<li>Rearrange <b>symbolically</b> first, then substitute.</li>
</ol>
<p class="tip">"From rest" means $v_0 = 0$. "Comes to a stop" means $v = 0$.</p>`,
    example: { start: 'v_0 = 5,\\ a = 2,\\ t = 3', lines: [['v = v_0 + a t', ''], ['v = 5 + 2 \\cdot 3', ''], ['v = 11\\ \\text{m/s}', '']] },
    hint: 'List v₀, a and t (with units). The equation v = v₀ + a·t has exactly one unknown — rearrange for it if needed.',
    problems: [
      { type: 'phys', prompt: 'v₀ = 5 m/s, a = 2 m/s², t = 3 s. Final velocity v?', target: 'v', given: { v0: '5 m/s', a: '2 m/s^2', t: '3 s' }, answer: '11 m/s', steps: [['v = v0 + a*t', ''], ['v = 5 + 2*3', ''], ['v = 11 m/s', '']] },
      { type: 'phys', prompt: 'A motorbike starts from rest with a = 4 m/s². Velocity after 6 s?', target: 'v', given: { v0: '0 m/s', a: '4 m/s^2', t: '6 s' }, answer: '24 m/s', steps: [['v = v0 + a*t', ''], ['v = 0 + 4*6', ''], ['v = 24 m/s', '']] },
      { type: 'phys', prompt: 'A car at 30 m/s brakes with a = −6 m/s². Velocity after 3 s?', target: 'v', given: { v0: '30 m/s', a: '-6 m/s^2', t: '3 s' }, answer: '12 m/s', steps: [['v = v0 + a*t', ''], ['v = 30 + (-6)*3', ''], ['v = 12 m/s', '']] },
      { type: 'phys', prompt: 'Same car (30 m/s, a = −6 m/s²). How long until it stops?', target: 't', given: { v0: '30 m/s', v: '0 m/s', a: '-6 m/s^2' }, answer: '5 s', steps: [['t = (v - v0)/a', ''], ['t = (0 - 30)/(-6)', ''], ['t = 5 s', '']] },
      { type: 'phys', prompt: 'After 8 s of constant acceleration at 1.5 m/s², a bus moves at 20 m/s. Initial velocity v₀?', target: 'v0', given: { v: '20 m/s', a: '1.5 m/s^2', t: '8 s' }, answer: '8 m/s', steps: [['v0 = v - a*t', ''], ['v0 = 20 - 1.5*8', ''], ['v0 = 8 m/s', '']] },
    ]
  },
  {
    id: 'p2-dx', title: 'Equation 2: Δx = v₀t + ½at²', mins: 25,
    video: { id: 'lQbXXmyf2xc', title: 'Kinematics Part 4: Practice Problems and Strategy', channel: 'Professor Dave Explains', len: '6:46' },
    learn: `
<p>Displacement under constant acceleration:</p>
<p>$$\\Delta x = v_0 t + \\tfrac{1}{2} a t^2$$</p>
<p>Two companions that are often quicker:</p>
<ul>
<li>$\\Delta x = \\dfrac{v_0 + v}{2}\\, t$ &nbsp;(average velocity × time — only valid for constant $a$)</li>
<li>From rest ($v_0 = 0$): $\\Delta x = \\tfrac12 a t^2$</li>
</ul>
<p>Common mistakes: forgetting the ½, or squaring $at$ instead of only $t$: $\\tfrac12 a t^2 \\ne \\tfrac12 (at)^2$.</p>`,
    example: { start: 'v_0 = 4,\\ a = 2,\\ t = 5', lines: [['\\Delta x = v_0 t + \\tfrac12 a t^2', ''], ['\\Delta x = 4\\cdot5 + 0.5\\cdot2\\cdot5^2', ''], ['\\Delta x = 20 + 25 = 45\\ \\text{m}', '']] },
    hint: 'Which quantities do you have? If v₀, a and t → Δx = v₀t + ½at². If v₀, v and t → Δx = (v₀+v)/2 · t.',
    problems: [
      { type: 'phys', prompt: 'From rest, a = 3 m/s² for 4 s. Displacement Δx?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v0: '0 m/s', a: '3 m/s^2', t: '4 s' }, answer: '24 m', steps: [['dx = v0*t + 1/2*a*t^2', ''], ['dx = 0 + 0.5*3*4^2', ''], ['dx = 24 m', '']] },
      { type: 'phys', prompt: 'v₀ = 4 m/s, a = 2 m/s², t = 5 s. Displacement Δx?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v0: '4 m/s', a: '2 m/s^2', t: '5 s' }, answer: '45 m', steps: [['dx = v0*t + 1/2*a*t^2', ''], ['dx = 4*5 + 0.5*2*25', ''], ['dx = 45 m', '']] },
      { type: 'phys', prompt: 'A car slows uniformly from 20 m/s to 10 m/s in 5 s. Distance covered?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v0: '20 m/s', v: '10 m/s', t: '5 s' }, answer: '75 m', steps: [['dx = (v0 + v)/2*t', 'Average velocity × time'], ['dx = (20 + 10)/2*5', ''], ['dx = 75 m', '']] },
      { type: 'phys', prompt: 'A jet on a runway: v₀ = 10 m/s, a = 5 m/s², for 6 s. Δx?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v0: '10 m/s', a: '5 m/s^2', t: '6 s' }, answer: '150 m', steps: [['dx = v0*t + 1/2*a*t^2', ''], ['dx = 60 + 90', ''], ['dx = 150 m', '']] },
      { type: 'phys', prompt: 'From rest, a car reaches 12 m/s with a = 3 m/s². How far did it travel? (Find t first.)', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v0: '0 m/s', a: '3 m/s^2', v: '12 m/s' }, inter: { t: '4 s' }, answer: '24 m', steps: [['t = (v - v0)/a', ''], ['t = 4 s', ''], ['dx = 1/2*a*t^2', ''], ['dx = 24 m', '']] },
    ]
  },
  {
    id: 'p2-v2', title: 'Equation 3: v² = v₀² + 2aΔx', mins: 25,
    video: { id: '6L1A3iDOVIk', title: 'Quick Tip: Choosing the Right Kinematic Equation', channel: 'JHughesPhysics', len: '3:46' },
    extra: { id: '_Af1DhYVNf8', title: 'One Dimensional Motion – Solving Problems with the Kinematic Equations', channel: 'Physics for College Students', len: '33:48' },
    learn: `
<p>When <b>time is not given and not asked</b>, use the timeless equation:</p>
<p>$$v^2 = v_0^2 + 2a\\,\\Delta x$$</p>
<p>Solving for $v$: $v = \\sqrt{v_0^2 + 2a\\Delta x}$ — don't forget the square root at the end.</p>
<p>Solving for braking distance (final $v = 0$): $\\Delta x = \\dfrac{-v_0^2}{2a}$ (with $a$ negative, $\\Delta x$ comes out positive).</p>
<p><b>Choosing an equation:</b> find the one quantity you neither know nor want, and pick the equation without it:</p>
<table class="tbl"><tr><th>Missing</th><th>Use</th></tr><tr><td>$\\Delta x$</td><td>$v = v_0 + at$</td></tr><tr><td>$v$</td><td>$\\Delta x = v_0t + \\frac12at^2$</td></tr><tr><td>$t$</td><td>$v^2 = v_0^2 + 2a\\Delta x$</td></tr><tr><td>$a$</td><td>$\\Delta x = \\frac{v_0+v}{2}t$</td></tr></table>
<p class="tip">You can write <code>v^2 = v0^2 + 2*a*dx</code> as a line; the app will remind you to take the root.</p>`,
    example: { start: 'v_0 = 0,\\ a = 2,\\ \\Delta x = 25', lines: [['v^2 = v_0^2 + 2a\\Delta x', ''], ['v^2 = 0 + 2\\cdot2\\cdot25 = 100', ''], ['v = 10\\ \\text{m/s}', 'Square root']] },
    hint: 'No time anywhere? Then v² = v₀² + 2aΔx. Isolate the unknown, and remember the square root if you solved for v².',
    problems: [
      { type: 'phys', prompt: 'From rest, a = 2 m/s² over 25 m. Final speed v?', target: 'v', given: { v0: '0 m/s', a: '2 m/s^2', dx: '25 m' }, answer: '10 m/s', steps: [['v^2 = v0^2 + 2*a*dx', ''], ['v = sqrt(0 + 2*2*25)', ''], ['v = 10 m/s', '']] },
      { type: 'phys', prompt: 'A car at 20 m/s brakes at a = −5 m/s². Braking distance Δx?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v0: '20 m/s', v: '0 m/s', a: '-5 m/s^2' }, answer: '40 m', steps: [['dx = (v^2 - v0^2)/(2*a)', ''], ['dx = (0 - 400)/(-10)', ''], ['dx = 40 m', '']] },
      { type: 'phys', prompt: 'v₀ = 6 m/s, a = 4 m/s², Δx = 8 m. Final speed v?', target: 'v', given: { v0: '6 m/s', a: '4 m/s^2', dx: '8 m' }, answer: '10 m/s', steps: [['v = sqrt(v0^2 + 2*a*dx)', ''], ['v = sqrt(36 + 64)', ''], ['v = 10 m/s', '']] },
      { type: 'phys', prompt: 'A bullet leaves a 0.5 m barrel at 400 m/s (from rest). Acceleration a?', target: 'a', given: { v0: '0 m/s', v: '400 m/s', dx: '0.5 m' }, answer: '160000 m/s^2', steps: [['a = (v^2 - v0^2)/(2*dx)', ''], ['a = 160000/1', ''], ['a = 160000 m/s^2', '1.6×10⁵ m/s²']] },
      { type: 'phys', prompt: 'A plane needs 60 m/s to take off and accelerates at 3 m/s² from rest. Minimum runway length?', target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v0: '0 m/s', v: '60 m/s', a: '3 m/s^2' }, answer: '600 m', steps: [['dx = (v^2 - v0^2)/(2*a)', ''], ['dx = 3600/6', ''], ['dx = 600 m', '']] },
    ]
  },
  {
    id: 'p2-free', title: 'Free Fall', mins: 25,
    video: { id: 'BVgemK1Y2wA', title: 'Free Fall Physics Problems – Acceleration Due To Gravity', channel: 'The Organic Chemistry Tutor', len: '23:43' },
    learn: `
<p>Near Earth, ignoring air resistance, everything falls with the same acceleration $g = 9.8\\,\\text{m/s}^2$ (downwards). Free fall is just constant-acceleration motion, so the same equations apply with $a = g$.</p>
<ul>
<li><b>Dropped</b> (from rest), taking <b>down as positive</b>: $v = g t$, &nbsp; $d = \\tfrac12 g t^2$, &nbsp; $v^2 = 2 g d$.</li>
<li><b>Thrown up</b> with speed $v_0$: it slows by 9.8 m/s each second. At the top $v = 0$: $t_{top} = \\dfrac{v_0}{g}$, &nbsp; $H = \\dfrac{v_0^2}{2g}$.</li>
</ul>
<p>Mass doesn't matter (Galileo): a hammer and a feather fall together in a vacuum.</p>
<p class="tip">Use <code>g</code> (given as 9.8 m/s²) in your formulas. Answers with g = 9.81 are also accepted.</p>`,
    example: { start: '\\text{dropped, } t = 3\\,\\text{s}', lines: [['d = \\tfrac12 g t^2', ''], ['d = 0.5 \\cdot 9.8 \\cdot 9', ''], ['d = 44.1\\ \\text{m}', '']] },
    hint: 'Free fall = constant acceleration g. Choose down (or up) as positive and use the same kinematic equations with a = g.',
    problems: [
      { type: 'phys', prompt: 'A stone is dropped from rest. Speed after 2 s?', target: 'v', given: { g: '9.8 m/s^2', t: '2 s' }, answer: '19.6 m/s', steps: [['v = g*t', ''], ['v = 9.8*2', ''], ['v = 19.6 m/s', '']] },
      { type: 'phys', prompt: 'Same stone. How far did it fall in those 2 s? (call it d)', target: 'd', alias: { dx: 'd', y: 'd', h: 'd' }, given: { g: '9.8 m/s^2', t: '2 s' }, answer: '19.6 m', steps: [['d = 1/2*g*t^2', ''], ['d = 0.5*9.8*2^2', ''], ['d = 19.6 m', '']] },
      { type: 'phys', prompt: 'How long does a dropped object take to fall 45 m?', target: 't', given: { g: '9.8 m/s^2', d: '45 m' }, answer: '3.03 s', steps: [['t = sqrt(2*d/g)', 'From d = ½gt²'], ['t = sqrt(90/9.8)', ''], ['t = 3.03 s', '']] },
      { type: 'phys', prompt: 'A ball is thrown straight up at 14.7 m/s. Time to reach the top?', target: 't', given: { g: '9.8 m/s^2', v0: '14.7 m/s' }, answer: '1.5 s', steps: [['t = v0/g', 'At the top v = 0'], ['t = 14.7/9.8', ''], ['t = 1.5 s', '']] },
      { type: 'phys', prompt: 'Same ball (14.7 m/s up). Maximum height H?', target: 'H', given: { g: '9.8 m/s^2', v0: '14.7 m/s' }, answer: '11.025 m', steps: [['H = v0^2/(2*g)', ''], ['H = 216.09/19.6', ''], ['H = 11.03 m', '']] },
      { type: 'phys', prompt: 'A dropped object falls 20 m. Speed on impact?', target: 'v', given: { g: '9.8 m/s^2', d: '20 m' }, answer: '19.8 m/s', steps: [['v = sqrt(2*g*d)', ''], ['v = sqrt(392)', ''], ['v = 19.8 m/s', '']] },
    ]
  },
  {
    id: 'p2-graph', title: 'Motion Graphs (x–t and v–t)', mins: 25,
    video: { id: 'bqf8m7xNvLg', title: 'Position/Velocity/Acceleration Part 2: Graphical Analysis', channel: 'Professor Dave Explains', len: '8:02' },
    extra: { id: 'nUb7xfkc0Ac', title: 'Velocity Time Graphs, Acceleration & Position Time Graphs', channel: 'The Organic Chemistry Tutor', len: '31:01' },
    learn: `
<p>Graphs carry the same information as the equations — learn to read them two ways: <b>slope</b> and <b>area</b>.</p>
<ul>
<li><b>Position–time (x–t):</b> slope = velocity. A straight line = constant velocity; a flat line = at rest; a curve = changing velocity.</li>
<li><b>Velocity–time (v–t):</b> slope = acceleration. <b>Area under the line = displacement.</b></li>
</ul>
<p>Slope $= \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{y_2 - y_1}{t_2 - t_1}$. Areas are rectangles ($b\\cdot h$), triangles ($\\tfrac12 b h$) or trapezoids ($\\tfrac{a+b}{2}h$).</p>`,
    example: { start: 'v\\text{–}t: 0 \\to 12\\,\\text{m/s in } 6\\,\\text{s}', lines: [['\\Delta x = \\tfrac12 \\cdot 6 \\cdot 12', 'Area of a triangle'], ['\\Delta x = 36\\ \\text{m}', '']] },
    hint: 'On an x–t graph the slope is velocity. On a v–t graph the slope is acceleration and the area under the line is displacement.',
    problems: [
      { type: 'phys', prompt: 'The x–t graph is a straight line from (0 s, 2 m) to (4 s, 14 m). Velocity v?', graph: { x: 't (s)', y: 'x (m)', pts: [[0, 2], [4, 14]] }, target: 'v', given: { x1: '2 m', x2: '14 m', t1: '0 s', t2: '4 s' }, answer: '3 m/s', steps: [['v = (x2 - x1)/(t2 - t1)', 'Slope'], ['v = 12/4', ''], ['v = 3 m/s', '']] },
      { type: 'phys', prompt: 'The v–t graph rises linearly from 0 to 12 m/s in 6 s. Acceleration a?', graph: { x: 't (s)', y: 'v (m/s)', pts: [[0, 0], [6, 12]] }, target: 'a', given: { v1: '0 m/s', v2: '12 m/s', t: '6 s' }, answer: '2 m/s^2', steps: [['a = (v2 - v1)/t', 'Slope of v–t'], ['a = 12/6', ''], ['a = 2 m/s^2', '']] },
      { type: 'phys', prompt: 'Same v–t graph (0 → 12 m/s in 6 s). Displacement Δx?', graph: { x: 't (s)', y: 'v (m/s)', pts: [[0, 0], [6, 12]] }, target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v2: '12 m/s', t: '6 s' }, answer: '36 m', steps: [['dx = 1/2*t*v2', 'Triangle area'], ['dx = 0.5*6*12', ''], ['dx = 36 m', '']], traps: [] },
      { type: 'phys', prompt: 'A v–t graph is flat at 8 m/s from 0 to 5 s. Displacement Δx?', graph: { x: 't (s)', y: 'v (m/s)', pts: [[0, 8], [5, 8]] }, target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v: '8 m/s', t: '5 s' }, answer: '40 m', steps: [['dx = v*t', 'Rectangle area'], ['dx = 8*5', ''], ['dx = 40 m', '']] },
      { type: 'phys', prompt: 'A v–t graph goes in a straight line from 4 m/s at 0 s to 10 m/s at 3 s. Displacement Δx?', graph: { x: 't (s)', y: 'v (m/s)', pts: [[0, 4], [3, 10]] }, target: 'dx', alias: { x: 'dx', d: 'dx' }, given: { v1: '4 m/s', v2: '10 m/s', t: '3 s' }, answer: '21 m', steps: [['dx = (v1 + v2)/2*t', 'Trapezoid area'], ['dx = 14/2*3', ''], ['dx = 21 m', '']] },
      { type: 'phys', prompt: 'An x–t graph goes from (0 s, 30 m) down to (5 s, 5 m). Velocity v?', graph: { x: 't (s)', y: 'x (m)', pts: [[0, 30], [5, 5]] }, target: 'v', given: { x1: '30 m', x2: '5 m', t1: '0 s', t2: '5 s' }, answer: '-5 m/s', steps: [['v = (x2 - x1)/(t2 - t1)', ''], ['v = (5 - 30)/5', ''], ['v = -5 m/s', 'Negative slope → moving backwards']] },
    ]
  },
  ]
});
