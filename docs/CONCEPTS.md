# Creative concepts: evaluation and decision

Three substantially different directions were developed against the brief. Each was scored 1–5 on the five criteria in the brief.

## A. "Drawing Register": the portfolio as a set of engineering sheets
Warm drafting paper, ink linework, title blocks, sheet numbers, dimension lines and balloon callouts. Every page is a numbered sheet, and the hero is an exploded general-arrangement drawing that assembles itself.

## B. "Condition Monitor": a control-room HMI
Dark dashboards, live-looking trend lines, vibration spectra and alarm states. The candidate is presented as a monitoring console.

## C. "Failure Atlas": fractography and wear surfaces
Macro photography of worn bearings, cracked welds and eroded elastomers, in an editorial serif layout like a materials journal.

| Criterion | A. Drawing Register | B. Condition Monitor | C. Failure Atlas |
|---|---|---|---|
| Originality | 4 | 3 (an overused "tech dashboard" look) | 5 |
| Engineering credibility | 5 (the drawing conventions are authentic) | 2 (implies live data streams that do not exist) | 3 |
| Recruitment effectiveness | 5 (sheet index = clear navigation) | 3 (dense, slow to scan) | 3 (imagery-first, slower to the facts) |
| Accessibility | 5 (high-contrast linework, text-first) | 2 (low-contrast HMI palette, motion-heavy) | 4 |
| Feasibility | 5 (pure SVG, no assets needed) | 4 | 1 (needs real failure photographs Raynier does not have, and they cannot be fabricated) |
| **Total** | **24** | **14** | **16** |

## Decision
**A won**, but the consolidated brief then set the art direction as **Precision Noir**. The final build keeps A's structure (sheets, title blocks, the exploded drawing, balloons, dash-dot centrelines) and renders it on an obsidian ground with warm-white editorial sheets and one accent, engineered copper. Copper was chosen over amber, orange and cobalt because it has a material association (bearing cages, windings, bronze bushes), contrasts at AA against obsidian (about 7:1), and avoids the neon-blue tech cliché.

C was rejected even though it was the most original, because it depends on photographs. The brief forbids fabricating photographs, and stock images of other people's failures would weaken the credibility the site is built on.

## Technical choices that follow from the concept
- **No WebGL / Three.js.** The pump is hand-built SVG: about 10 KB, crisp at any size, readable by screen readers, printable, and free of the main-thread cost of a 3D runtime on mobile. A 3D model would add visual interest but no engineering information the half-section doesn't already show.
- **No animation library.** All motion is CSS transitions plus one IntersectionObserver, and all of it switches off under `prefers-reduced-motion`.
- **Static export.** No server, so nothing to patch and nothing to attack beyond static files.
