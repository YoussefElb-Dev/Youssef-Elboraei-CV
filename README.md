# Youssef Elboraei | Technical Portfolio

An evidence-led portfolio for a student researcher and software developer working across computational science, aviation, robotics and biomedical technology.

**Live site:** [youssef-elboraei-cv.youssef-elboraei-2010.workers.dev](https://youssef-elboraei-cv.youssef-elboraei-2010.workers.dev)

## What the site contains

- Nine selected GitHub projects with visual case studies, authentic repository artwork, and a curated index of 13 relevant repositories
- Aviation and neuroscience research presented with original technical diagrams
- A complete 46-course transcript view, 20 class-by-class averages, subject summaries, and a collapsed secondary Regents record
- Nine full-resolution credential scans with expanded descriptions, demonstrated capabilities, and official program references
- Three generated editorial photographs that establish context for the underwater robotics, applied AI, and programming credentials
- Experience, leadership, capabilities and direct contact links
- Persistent light and dark themes
- A responsive scroll narrative with a reduced-motion presentation

The academic view intentionally omits personal identifiers from the source transcript. The 4.0 GPA is the value reported in the CV; the transcript separately reports a 95.29% cumulative average and 41.82 earned credits.

The education view uses the official [Academy of Medical Technology profile](https://www.schools.nyc.gov/schools/Q309), [NYCPS grading guidance](https://www.schools.nyc.gov/learning/student-journey/grading), and the [NYCPS administrative-data catalog](https://infohub.nyced.org/in-our-schools/working-with-nycps/research-rfoc/available-administrative-data). NYCPS does not publish like-for-like citywide high-school course-grade averages by class, so the site does not invent them. The machine-readable course calculations and the secondary Regents record are stored in `assets/data/education-record.json`.

## Design system

The visual direction is "instrument editorial": restrained typography, a technical grid, high-contrast surfaces, documentary imagery and an orange flight-path trace that follows the visitor through the portfolio. Motion is used to reveal relationships between projects and evidence, rather than as decoration.

## Technology

- Semantic HTML
- Responsive CSS with light and dark design tokens
- Vanilla JavaScript for tabs, charts, filters, dialogs, navigation and theme persistence
- Scroll Craft runtime for scroll-linked staging, parallax, reveals and the project pan sequence
- No application framework or build step

## Local preview

Serve the repository with any static web server and open the generated local URL. For example:

```bash
python -m http.server 4173
```

## Structure

```text
index.html                  page structure and portfolio content
assets/css/styles.css       design system and responsive layout
assets/css/scrollcraft.css  scroll runtime styles
assets/js/main.js           academic data and interaction layer
assets/js/scrollcraft.js    scroll runtime
assets/img/projects/        authentic project screenshots
assets/img/                 portrait, credential scans and editorial context imagery
assets/doc/                 downloadable CV
```

## Accessibility and verification

The site includes keyboard-operable education tabs and credential dialogs, visible focus states, semantic landmarks, descriptive image text, a skip link, responsive navigation, reduced-motion behavior and a print stylesheet. Automated visual checks cover desktop, mobile and reduced-motion scroll states.

## Contact

- [GitHub](https://github.com/YoussefElb-Dev)
- [Portfolio](https://youssef-elboraei-cv.youssef-elboraei-2010.workers.dev)
- Email: youssef.elboraei.2010@gmail.com

Content, portrait and credentials belong to Youssef Elboraei and are not licensed for reuse.
