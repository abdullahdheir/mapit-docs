# Mapit brand kit

Copied from the Mapit design system. Put this folder at `brand/` in the repo root.

- `BRAND.md` — the brand book: idea, logo rules, voice, colour meanings, the map's visual language, type, accessibility. Read this first.
- `tokens.json` — the source of truth for colours (Paper/light and Night/dark), type, spacing, radius, shadow.
- `tokens.css` — generated from tokens.json: CSS variables for both themes (`[data-theme="dark"]`), the Google Fonts import, and `.text-*` classes for each type style.
- `logos/` — `mapit-mark.svg`, `mapit-mark-on-dark.svg`, `mapit-lockup.svg`, `mapit-lockup-on-dark.svg`, `mapit-app-icon.svg`. Colours are baked in: pick the file for the ground, never recolour.

If tokens.json changes, regenerate tokens.css from it; never edit tokens.css by hand.
