# RF / ENGINEERED

Portfolio of **Raynier Rohit Fernando**, graduate mechanical engineer (reliability, maintenance, rotating equipment, asset management).
Concept: *The Anatomy of Reliability*, in a Precision Noir art direction. Built with Next.js 16, React 19 and TypeScript, as a static export.

> **Before launch:** read `docs/CONTENT-REVIEW.md` (items to confirm) and set your domain in `content/site.ts`.

## Routes
| Route | Purpose |
|---|---|
| `/` | Hero with an exploded pump drawing, philosophy, featured work, Lab teaser, skills linked to evidence, experience, education, findings, role pathways |
| `/work/` | Drawing register of all case studies, filterable by pathway (`/work/#reliability`, `#mechanical`, `#asset`) |
| `/work/[slug]/` | Five case studies, each with the 15-section structure (overview → related work) |
| `/reliability-lab/` | Interactive PC-pump exhibit: components, ten failure modes, FMECA ranking, conceptual RPN calculator. Deep links: `/reliability-lab/#FM-05` |
| `/profile/` | 60-second recruiter view, competency-to-evidence explorer, print view, PDF download |
| `/brand/` | Identity system and downloadable assets (not indexed) |

## Run locally
Requires Node 20+.
```bash
npm install
npm run dev          # http://localhost:3000 (shows REVIEW tags on copy to confirm)
npm run build        # static site in ./out
npm start            # serve ./out on http://localhost:3000
```

## Editing content
All facts live in `/content`, so components never need editing to change text:
- `site.ts`: name, email, LinkedIn, phone visibility, domain, résumé path
- `projects.ts`: case studies, pathways, key figures
- `failureModes.ts`: the ten capstone failure modes and Lab component catalogue
- `profile.ts`: education, experience, skills (each linked to evidence), software, standards, tickets

After changing facts, regenerate the résumé so the PDF matches: `npm run resume`.

## Asset scripts (Python 3 + `pip install fonttools brotli reportlab`)
- `npm run brand:svg` writes the monogram, lockups and nav mark to `public/brand/` (type converted to outlines)
- `npm run brand:images` renders the OG card, LinkedIn banner and favicons with headless Chrome (`CHROME=/path/to/chrome`)
- `npm run resume` writes `public/Raynier Fernando Resume.pdf` (public version, no phone number)

## Quality checks
```bash
npm run build && (npm start &) && BASE=http://localhost:3000 npm run check
```
`scripts/check.mjs` loads every route in headless Chrome and reports broken internal links, axe-core WCAG 2.1 AA and best-practice violations, console errors, and horizontal overflow at 390 px. `npm run shots` saves full-page screenshots at 1440 px and 390 px for visual review.

## Deploy
The build is plain static files in `out/`, so any static host works.

**Vercel (recommended)**
1. Push this folder to a GitHub repository.
2. At vercel.com choose *Add New → Project*, import the repo and accept the detected Next.js settings. Vercel uses `output: "export"` automatically.
3. Add your domain under *Settings → Domains*, then set `site.url` in `content/site.ts` and push.

**Netlify:** build command `npm run build`, publish directory `out`.

**GitHub Pages:** a user/organisation site (`username.github.io`) works as is. For a project site at `/repo-name/`, add `basePath: "/repo-name"` to `next.config.ts`. Then build and publish `out/` (e.g. with the `actions/deploy-pages` workflow).

**Any web host / S3 / cPanel:** upload the contents of `out/`.

## Architecture notes
- **No 3D runtime or animation library.** The pump is hand-built SVG (`components/PumpDrawing.tsx`). Motion is CSS transitions plus one IntersectionObserver, all disabled under `prefers-reduced-motion`.
- **Accessibility:** skip link, landmarks, visible focus, every interactive control is a real `<button>`/`<a>`, the Lab has keyboard-operable component buttons alongside the drawing hotspots (on mobile the hotspots are hidden and the buttons are primary), `aria-live` detail panels, and text alternatives for every diagram.
- **SEO:** per-page metadata, canonical URLs, `sitemap.xml`, `robots.txt`, JSON-LD `Person`, Open Graph image.
- **Fonts:** Archivo (variable width axis) and IBM Plex Mono, self-hosted via Fontsource under the SIL Open Font License. No third-party requests.
- **Security:** static output, no forms, no cookies, no third-party scripts. External links use `rel="noopener"`.
