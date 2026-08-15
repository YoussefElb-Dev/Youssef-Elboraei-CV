# Youssef Elboraei — Curriculum Vitae

An interactive CV built from scratch in **HTML, CSS and vanilla JavaScript**. No frameworks, no build
step, no dependencies, no CDN requests — clone it and open `index.html`.

**Live:** https://youssef-elboraei-cv.vercel.app

---

## About

STEM Researcher · Software Developer · Aviation, Robotics & Biomedical Technology — Queens, New York.

2026 National Recognition Program Awardee and honors student with a 4.0 GPA. Funded aeronautics
research supported by The Port Authority of New York & New Jersey, Delta Air Lines, American
Airlines, JFK Millennium Partners, The New Terminal One JFK, and York College of CUNY. College
coursework in aeronautics (York College, AVIA 250) and human anatomy & physiology (Plaza College),
alongside 195 hours of ROV training and a MATE ROV regional second place with international
qualification.

## What's in here

The site covers the full CV — profile, education, skills, research, projects, experience,
certificates, honors, athletics, freelance services and contact — with the reference-heavy sections
rendered from data structures in `assets/js/main.js` so they can be filtered and searched.

### Interactive features

| | |
|---|---|
| **Command palette** | <kbd>Ctrl</kbd>+<kbd>K</kbd> — fuzzy search across every section, skill, project and certificate |
| **Winglet lab** | Toggle a blended winglet and watch induced drag, vortex intensity and fuel burn respond — built around the ~3.4% fuel-consumption reduction documented in the research |
| **CSTC circuit diagram** | Hover or tab through the cortico-striato-thalamo-cortical loop from the Tourette syndrome research |
| **Certificate lightbox** | All 9 certificates full size, with zoom, drag-pan, swipe, and <kbd>←</kbd>/<kbd>→</kbd> navigation |
| **Skills explorer** | 54 skills across 5 domains, filterable and searchable, with a canvas radar chart |
| **Dive depth gauge** | Scroll position rendered as ocean depth, from the sunlight zone to the midnight zone |
| **Deep-dive theme** | Ocean-and-white by default, deep-ocean dark mode — press <kbd>T</kbd> |
| **Project modals** | Full technical breakdown per project, with repository links |
| Plus | animated ocean canvas, ambient bubbles, scroll reveals, 3D tilt cards, magnetic buttons, animated counters, scroll-spy navigation, copy-to-clipboard, toasts, and a print stylesheet |

### Keyboard shortcuts

| Action | Keys |
|---|---|
| Command palette | <kbd>Ctrl</kbd>+<kbd>K</kbd> |
| Toggle theme | <kbd>T</kbd> |
| Jump to section | <kbd>G</kbd> then <kbd>T</kbd>/<kbd>C</kbd>/<kbd>P</kbd>/<kbd>S</kbd>/<kbd>R</kbd>/<kbd>E</kbd> |
| Certificate prev / next | <kbd>←</kbd> <kbd>→</kbd> |
| Close any overlay | <kbd>Esc</kbd> |
| Shortcut reference | <kbd>?</kbd> |

## A note on the skill ratings

The proficiency levels are deliberately conservative. **Advanced** is reserved for tools behind a
shipped, deployed project; anything at coursework or beginner stage is rated as such rather than
rounded up. The scale is stated on the page so it reads the way it's meant to.

## Tech

- **HTML5** — semantic landmarks, ARIA roles on every custom widget, `<noscript>` fallback
- **CSS3** — custom properties for theming, grid and flex layouts, `clamp()` fluid type, container-free responsive design down to 320px
- **JavaScript (ES6+)** — IIFE modules, `IntersectionObserver` for reveals and counters, `requestAnimationFrame` canvas rendering, focus-trapped overlays, `localStorage` theme persistence

Respects `prefers-reduced-motion` (animations, cursor and canvas effects disable), `prefers-color-scheme`,
and pauses canvas rendering when the tab is hidden or the hero scrolls out of view.

## Structure

```
index.html                  markup and content
assets/
  css/styles.css            theme tokens, layout, components, print styles
  js/main.js                data + all interactive modules
  img/                      portrait and 9 certificate scans (WebP)
  doc/                      full CV (PDF)
```

## Running locally

Open `index.html` directly, or serve it:

```bash
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Contact

- **Email** — youssef.elboraei.2010@gmail.com
- **GitHub** — [@YoussefElb-Dev](https://github.com/YoussefElb-Dev)
- **Portfolio** — https://youssef-elboraei-cv.vercel.app

### Other projects

- [PermitReady](https://github.com/YoussefElb-Dev/PermitReady) — New York DMV exam simulator (React, TypeScript, PWA)
- [ServiceDesk Simulator](https://github.com/YoussefElb-Dev/ServiceDeskSimulator) — browser-based IT service-desk training environment
- [YoYoEdits](https://github.com/YoussefElb-Dev/YOYOEdits) — privacy-first browser photo editor
- [Nutrix](https://github.com/YoussefElb-Dev/Food-Information-Website) — food and nutrition intelligence app

---

© Youssef Elboraei. Content, portrait and certificates are personal and not licensed for reuse.
