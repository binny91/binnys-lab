/* Content registry. Each content/*.js file calls LAB.addUnit({...}). Units listed in CATALOG without a loaded file show as "coming soon". */
window.LAB = {
  units: {},
  addUnit(u) { u.lessons.forEach((l, i) => { l.unit = u.id; l.index = i; }); this.units[u.id] = u; },
  SUBJECTS: [
    { id: 'math', title: 'Math', icon: '∑', color: 'var(--math)', units: [
      { id: 'm1', title: 'Arithmetic Refresh' },
      { id: 'm2', title: 'Algebra Foundations' },
      { id: 'm3', title: 'Functions & Graphs', plan: ['What is a function', 'Linear functions & slope', 'y = mx + b from two points', 'Reading graphs', 'Intersections'] },
      { id: 'm4', title: 'Quadratics', plan: ['Factoring', 'Solving by factoring', 'The quadratic formula', 'The parabola: vertex & roots', 'Word problems'] },
      { id: 'm5', title: 'Geometry & Trigonometry', plan: ['Angles & triangles', 'Pythagoras', 'Area & volume', 'sin, cos, tan', 'Solving right triangles'] },
      { id: 'm6', title: 'Sequences', plan: ['Arithmetic sequences', 'Geometric sequences', 'Sums of sequences'] },
      { id: 'm7', title: 'Probability', plan: ['Basic probability', 'Combined events', 'Tree diagrams', 'Expected value'] },
    ] },
    { id: 'physics', title: 'Physics', icon: '⚛', color: 'var(--phys)', units: [
      { id: 'p1', title: 'Units, Measurement & Vectors' },
      { id: 'p2', title: 'Kinematics: Motion in 1D' },
      { id: 'p3', title: "Newton's Laws & Forces", plan: ['Force & free-body diagrams', 'Newton 1 & 2: F = ma', 'Weight & normal force', 'Friction', 'Newton 3'] },
      { id: 'p4', title: 'Work, Energy & Power', plan: ['Work', 'Kinetic energy', 'Potential energy', 'Conservation of energy', 'Power'] },
      { id: 'p5', title: 'Momentum', plan: ['Momentum & impulse', 'Conservation of momentum', 'Collisions'] },
      { id: 'p6', title: 'Intro to Electricity', plan: ['Charge & current', 'Voltage', "Ohm's law", 'Series & parallel circuits', 'Electric power'] },
    ] },
  ],
  lesson(id) { for (const u of Object.values(this.units)) for (const l of u.lessons) if (l.id === id) return l; return null; },
  allLessons() { const out = []; for (const s of this.SUBJECTS) for (const cu of s.units) { const u = this.units[cu.id]; if (u) out.push(...u.lessons); } return out; },
};
