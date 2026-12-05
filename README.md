# Sims Kubeka · portfolio

Personal site for Simphiwe "Sims" Kubeka, Senior AI Engineer | Forward Deployed Engineer.
Live: https://sims-kubeka-site.vercel.app

![Desktop first viewport](docs/screenshots/desktop-1440.jpg)

## Run it

```sh
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # outputs dist/
```

Stack: React 18, Vite, Tailwind CSS 3, Framer Motion (pane drop-in and scroll motion, reduced-motion handling). Fonts are self-hosted through Fontsource.

## Where things live

| What | Where |
|---|---|
| All copy and facts | `src/content.js` |
| First viewport (menu card, photo, CV and contact) | `src/components/Wall.jsx` |
| About me (family, MasterChef, brewing) | `src/components/About.jsx` |
| Pane motion (drop-in on load, rise on scroll) | `src/components/Pane.jsx` |
| UnderCover claim-path diagram (stops after two passes, pausable) | `src/components/ClaimFlow.jsx` |
| Copy-email button with feedback | `src/components/CopyEmail.jsx` |
| New-tab link props and screen-reader note | `src/external.js`, `src/components/NewTab.jsx` |
| Sticky nav and current-section highlight | `src/App.jsx` |
| UX audit (map, findings, roadmap) | `docs/ux/` |
| Colours and fonts | `tailwind.config.js`, `src/index.css` |
| Downloadable CV | `public/Simphiwe_Kubeka_CV.pdf` |
| Product facts and rules | `PRODUCT.md` |
| Visual system | `DESIGN.md` |

## Updating the CV

The CV is the source of truth. When it changes:

1. Copy the new PDF over `public/Simphiwe_Kubeka_CV.pdf`, keeping the same file name so every "Download CV" link keeps working.
2. Update `src/content.js` to match. Don't add a claim that isn't in the CV or confirmed by Sims.

## Content rules

- UnderCover is a course project, in progress: no link, no accuracy or eval claims, never "deployed".
- MultiChoice AI work stays at the CV wording: AI-assisted development, evals, observability, retries and idempotency.
- LangGraph, LangSmith, Langfuse and the Claude Agent SDK were used in personal and course projects only.
- No AI claims for employers before MultiChoice.
- Personal details stay at what Sims confirmed: dad of two (no names or photos of the kids), Diploma in Culinary Arts, MasterChef South Africa Season 4 contestant, brews beer, mead and wine.

## Deploys

Vercel project `sims-kubeka-site` is connected to this repo. A push to `master` deploys production; other branches get preview deployments.
