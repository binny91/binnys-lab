# Binny's Lab

A personal, offline-capable PWA for high-school math & physics with a **step-by-step checker**.

* Open on iPhone/iPad in Safari → Share → **Add to Home Screen**.
* Progress is stored on the device (localStorage). Use Settings → Export/Import to move it.

## Adding content
Each unit is a data file in `content/` that calls `LAB.addUnit({...})` (see `content/math-algebra.js`).
1. Create `content/<unit>.js` with the unit `id` used in `js/lab.js` (`SUBJECTS` → units; units without a file show as "coming soon").
2. Add a `<script src="content/<unit>.js">` line in `index.html`.
3. Regenerate the offline cache list: `python3 build_sw.py` (in the source folder), then run the tests.

Problem types: `expr` (calculate/simplify; `form: 'fraction'|'surd'|'sci'`), `eq`, `ineq` (one variable, linear),
`sys` (2×2 linear, `solution: {x, y}`), `phys` (`given`, `target`, `answer` with units, optional `inter`, `unit`, `alias`).
`steps` = reference solution `[line, why]` (used for hints and jump detection); `traps` = known wrong results with a custom message.

Vendored: math.js (Apache-2.0), KaTeX (MIT).
