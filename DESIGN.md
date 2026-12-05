# Design

A chef's menu card set into a steel glazing wall. Each pane makes one statement; each proof is a menu line with a dotted leader to its date or status.

## Tokens

| Role | Value | Use |
|---|---|---|
| bar | `#111111` | Page ground and the gaps between panes (the glazing bars) |
| glass | `#E8EEF0` | Every content pane |
| ink | `#111111` | Text on glass |
| muted | `#4A5258` | Secondary text, "next" items (6.8:1 on glass) |
| cobalt | `#1F4FD1` | Verified things only: passed, issued, contact, Download CV. White on cobalt 6.8:1 |
| amber | `#D98E1F` with ink `#2A1A04` | "Now": the current role. Used as a chip background, never as text colour |

Type: Bricolage Grotesque (display: name, headings, menu items), Archivo (body), JetBrains Mono (dates, statuses, stacks only).

## Rules

- Gaps of 10px (mobile) / 14px (sm+) between panes. Square corners. No shadows inside the wall; only the floating CV tab has one.
- One meaning per colour. Cobalt never decorates. The exception is the About me fact panes, which are coloured glass by request: oxblood `#7A1F2B` (dad of two), amber (MasterChef), cobalt (the diploma, a credential), bottle green `#2E5A3E` (brewing). White text on oxblood, cobalt and bottle; amber-ink on amber.
- Things not done yet are shown honestly: dashed leader and muted text (CCA-F).
- The Download CV tab is fixed on every screen: right edge on desktop, bottom-right on mobile.
- Motion (`src/components/Pane.jsx`): on load the three first-viewport panes drop in with a slight tilt and settle on a spring, in reading order; the name rises out of its slot word by word; each proof line slides in and its dotted leader draws across to the status. Further down, panes rise into place as they scroll into view. The UnderCover diagram walks one claim through its path while on screen. `MotionConfig reducedMotion="user"` turns the movement off for people who ask for less motion.
- Focus: 3px cobalt outline (white on cobalt and black grounds).
