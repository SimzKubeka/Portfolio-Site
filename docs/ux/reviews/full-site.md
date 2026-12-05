# Review: full site, all journeys (2026-12-05)

The site does its main job: within one screen a recruiter sees the role, the proof and a Download CV button, on mobile and desktop. The audit found one High mismatch between the CV PDF and the site (years of experience), plus a handful of friction points, most of which are now fixed. What remains open is one content decision for Sims and some low-priority polish.

Checked in the browser at 1440, 375 and 320 widths. Lint and build pass. Reduced motion was checked in code, not with the OS setting turned on.

## Open

### [High] CV PDF says nine years, the site says 8+
- Where: `public/Simphiwe_Kubeka_CV.pdf` vs `src/content.js` (`PERSON.summary`, Wall eyebrow)
- What happens: a recruiter reads "8+ years" on the site, then "nine years" / "9 yrs" in the downloaded CV.
- Why it's a problem: inconsistent claims erode trust (Nielsen: consistency; the brief's "every claim matches the CV").
- Suggested fix: Sims picks one number, updates the CV source, and re-exports the PDF into `public/`.
- Effort: S
- Status: **Open, needs Sims**

### [Low] LinkedIn link not auto-verifiable
- Where: `src/content.js` `CONTACT.linkedin`
- What happens: LinkedIn blocks automated checks (999), so a typo would go unnoticed.
- Suggested fix: Sims clicks it once on the live site.
- Effort: S
- Status: Open

### [Low] Floating CV tab covers bottom-right text on small phones
- Where: `src/App.jsx` (fixed CV tab)
- What happens: on 375px it sits over the end of some lines while scrolling.
- Why accepted: the CV is the single most important action, and the text is readable once you scroll past.
- Effort: S
- Status: Accepted trade-off

### [Low] Share image is square
- Where: `public/og-portrait.jpg`
- What happens: LinkedIn and Slack previews crop it.
- Suggested fix: a 1200×627 card with name, title and photo.
- Effort: S
- Status: Open (later)

### [Low] Technical vocabulary in the hero
- Where: `PERSON.positioning`
- What happens: "evals", "observability" and "idempotency" are jargon to a non-technical recruiter.
- Why accepted: they are the keywords AI hiring managers and ATS filters look for, and each is explained in plain words in the same sentence.
- Status: Accepted trade-off

### [Low] Nav label "Skills" vs heading "Skills and certifications"
- Status: Accepted (short labels fit the mobile bar)

## Fixed in this pass

| Severity | Finding | Fix |
|---|---|---|
| High | The UnderCover diagram animated forever with no way to stop it (WCAG 2.2.2) | Stops by itself after two passes, with a Pause/Play button. Stays still with reduced motion |
| Medium | Some tap targets were under 44px | Every link and button is now at least 48px tall |
| Medium | No persistent nav and no "you are here" cue on a long page | Sticky nav with `aria-current` on the section on screen |
| Medium | Proof lines didn't look clickable | Down arrow signifier and a hover colour |
| Medium | Email only worked with a mail app set up | "Copy email" button with on-screen and screen-reader feedback, and a fallback that shows the address |
| Medium | External links replaced the page without warning | Open in a new tab, with "(opens in a new tab)" for screen readers |
| Medium | Blank page with JavaScript off | `<noscript>` fallback with the name, title, CV and contact |
| Medium | The CV button didn't say what you get | "PDF, 240 KB" shown, and in the accessible name |
| Low | "8+ years" had no context | Now "8+ years in software" |

## The ten questions

1. Will a first-time user understand what this is for? **Yes.** Name, title and positioning are first.
2. Is it obvious what to do next? **Yes.** Download CV is the strongest block in the first viewport.
3. Are the actions understandable? **Yes.** Each is a verb and a noun, and the CV states its format and size.
4. Anything to remove? Contact repeats the hero's contact routes, which is deliberate for people who reach the end.
5. Could any label be misread? Statuses use colour **and** text (Passed, 2025–now, Next, Course project).
6. What happens on a mistake? Copy failure says so and shows the address. Nothing else on the page can fail.
7. Does it show what's happening? The current section is marked in the nav, and copy and pause give feedback.
8. Minimal effort? The CV is one click from anywhere.
9. Every screen size? Checked at 320, 375 and 1440, with no horizontal scroll.
10. Consistent? Shared `Pane`, `MenuLine`, link and focus styles throughout.

## Good patterns to keep

- Status shown with colour and text, never colour alone.
- Skip link, a visible focus ring that also works on cobalt and dark panes, and AA contrast on every tone.
- All copy in `src/content.js`, so a CV change is a one-file update.
