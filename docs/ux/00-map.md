# UX map

A single-page portfolio. Audited against the FuellTech UX kit standard (WCAG 2.2 AA, 44px minimum targets, the kit's severity scale).

## Users

| User | What they need in the first 10 seconds |
|---|---|
| Recruiter screening many candidates | Role, years, proof, and a CV they can download |
| Hiring manager or tech lead | Evidence of production AI engineering, and how real each claim is |
| Someone ready to reach out | A contact route that works without a mail app |

## Screen inventory

| Screen / section | Purpose | File | Reached from |
|---|---|---|---|
| Header nav (sticky) | Jump to any section and show where you are | `src/App.jsx` | Always visible |
| Wall (hero) | Name, title, positioning, proof list, photo, CV and contact | `src/components/Wall.jsx` | Page load |
| About me | Family, MasterChef, culinary diploma, brewing | `src/components/About.jsx` | Nav "About" |
| Selected work | UnderCover with the claim diagram, Job Snipper, RandSight, earlier work | `src/components/Work.jsx`, `ClaimFlow.jsx` | Nav "Work", proof lines |
| Experience | Roles from the CV | `src/components/Experience.jsx` | Nav "Experience", MultiChoice proof line |
| Skills and certifications | Skills, certifications, education | `src/components/Credentials.jsx` | Nav "Skills" |
| Contact | Email, copy email, phone, LinkedIn, GitHub, Instagram, CV | `src/components/Contact.jsx` | Nav "Contact" |
| Floating CV tab | Download the CV from anywhere | `src/App.jsx` | Always visible |
| No-JS fallback | Name, title, CV, email, LinkedIn | `index.html` `<noscript>` | JavaScript off |

## Navigation structure

- One page with anchor links. A sticky black bar holds the nav, and `aria-current` marks the section on screen.
- A skip link goes to `#main`.
- Proof lines in the hero link down to the matching section, with an arrow as the signifier.
- External links open in a new tab, and screen readers hear "(opens in a new tab)".

## Key journeys

1. **10-second scan:** Wall → title, "8+ years in software", proof list.
2. **Download the CV:** Wall CV pane, or the floating tab, or Contact.
3. **Contact:** Email me (mailto), Copy email (clipboard with feedback), LinkedIn, or phone in Contact.
4. **Check a claim:** a proof line → UnderCover or Experience.
5. **Get to know him:** About me.
6. **Keyboard or screen reader:** skip link → nav → sections. Every control is reachable and labelled.
7. **Reduced motion or no JavaScript:** panes appear without motion, the diagram stays still, and the noscript fallback covers no-JS.

## Shared UI building blocks

- Tokens: `tailwind.config.js` and `src/index.css`. The palette rules are in `DESIGN.md`.
- `Pane` (motion and the glass pane), `MenuLine` (proof line), `CopyEmail`, `NewTab`, and `external.js`.
- Motion: framer-motion with `MotionConfig reducedMotion="user"`.

## Open questions

- The CV PDF says "nine years" and "9 yrs", but the site says "8+ years". Sims needs to decide which is right, and the CV may need updating.
- The LinkedIn URL returns 999 to automated checks, so it needs one manual click to confirm.
