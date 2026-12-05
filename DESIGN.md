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
- One meaning per colour. Cobalt never decorates.
- Things not done yet are shown honestly: dashed leader and muted text (CCA-F).
- The Download CV tab is fixed on every screen: right edge on desktop, bottom-right on mobile.
- Motion: on load the first three panes brighten in reading order (CSS veil, content visible from the first frame). The UnderCover diagram walks one claim through its path while on screen. Both are off under `prefers-reduced-motion`.
- Focus: 3px cobalt outline (white on cobalt and black grounds).
