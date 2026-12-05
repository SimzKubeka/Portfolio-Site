# UX roadmap

- The site is ready to send with applications. Its core journeys (scan, download CV, contact) work on mobile, desktop and keyboard.
- One High item is open: the CV PDF says nine years and the site says 8+. It's a content decision, not code.
- Every Medium finding is fixed: tap targets, sticky nav, pausable animation, copy email, new-tab warnings, a no-JS fallback.
- What's left is low-priority polish: a wider share image and a manual LinkedIn check.
- Findings: [reviews/full-site.md](reviews/full-site.md).

## Now

| Item | Problem | Approach | Effort |
|---|---|---|---|
| Align years of experience | CV says nine years, site says 8+ | Sims decides, then updates either the CV PDF or `content.js` | S |
| Check LinkedIn link | Can't be verified automatically | Click it once on the live site | S |

## Next

| Item | Problem | Approach | Effort |
|---|---|---|---|
| Share card | Square image gets cropped in link previews | 1200×627 `og:image` with name, title and photo | S |

## Later

- Test with reduced motion turned on in the OS, and with a screen reader (NVDA or VoiceOver) end to end.
- Revisit the floating CV tab placement if real-phone testing shows it gets in the way.

## Questions for Sims

1. Is it nine years or 8+?
