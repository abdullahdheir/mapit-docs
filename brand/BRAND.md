# Mapit — brand book

**Mapit traces any button in your app down to the database.** It reads your code, not your file names, and draws a living map: page → UI element → route → controller → validation → service → model → table, with every link backed by a file and a line.

Tagline: **Trace any button down to the database.**
Short line: **See what your app really does.**

## The idea behind the look

Mapit is a highlighter on a map. The map is calm and printed in ink on paper; the one thing that glows is the path you are following. That gives the whole system three rules:

1. **Ink on paper for everything that is known.** Text, nodes, solid edges: `ink` on `paper`.
2. **One highlighter for the path.** `trace` (the lime) marks only what the person is following right now: the traced chain, the selected node's halo, the active tree row. If more than one thing on screen is lime, something is wrong.
3. **Honesty has a colour.** Certain is `evidence` (teal), inferred is `inferred` (amber, always dashed), broken is `broken` (red, always with an icon). Colour never carries the meaning alone.

## Logo

The mark is the product in one drawing: a **button** (the rounded square) → a **trace** (the ink line on its lime highlight) → a **node** (the corner dot) → the **data** (the disc). Read it top-left to bottom-right, the way a trace runs.

- `mapit-mark.svg` on light grounds, `mapit-mark-on-dark.svg` on dark grounds.
- `mapit-lockup.svg` / `mapit-lockup-on-dark.svg`: mark + wordmark for headers and the README banner.
- `mapit-app-icon.svg`: favicon, VS Code extension icon, GitHub org avatar.
- The name is always written **Mapit** in sentences and **mapit** in the wordmark, the package (`laravel-mapit`) and the command (`mapit:scan`). Never MapIt, Map-it or MAPIT.
- Clear space: the height of the button square on every side. Minimum size: 20px tall for the mark, 96px wide for the lockup.
- Don't recolour the highlight, outline the mark, put it on a lime ground, or set the wordmark in another face.

## Voice

Mapit talks like a careful senior engineer pairing with you: short, concrete, never hyped.

- **Do:** lead with what the person can see or do. "Click any button to see its full chain." Name real things: `OrderController@store`, `POST /orders`, `orders` table.
- **Do:** be exact about certainty. "Inferred from the variable name `$post`." "Unresolved: `route('tag.archive')` has no matching route."
- **Don't:** "AI-powered", "magic", "revolutionary", exclamation marks, emoji in product UI.
- **Don't:** claim more than the evidence. Never "Mapit understands your app"; say "Mapit reads your routes, controllers, models and views."
- Errors say what happened, where, and the next step: "Scan fell back to static mode: the app could not boot (missing `.env`). Run `php artisan mapit:scan` from the app root."

Arabic: the docs and the viewer support Arabic (RTL). Use `IBM Plex Sans Arabic` (the `arabic` family). Keep code, commands and node names in English inside Arabic text, wrapped in `code`.

## Colour

| Token | Means | Use it for | Never |
| --- | --- | --- | --- |
| `paper`, `paper-raised`, `paper-sunken` | the ground | page, panels, code and tree wells | — |
| `ink`, `ink-muted` | known facts | text, icons, solid edges, node outlines, primary button | — |
| `trace` + `on-trace` | the path you follow | highlight band under the traced chain, selected-node halo, active row, the docs hero's one accent | text, thin lines on light paper, more than one thing at once |
| `evidence` | certain | certain badge, data layer (models, tables), success | warnings |
| `inferred` | a guess was made | dashed edges, inferred badge, warnings | anything certain |
| `broken` | does not exist / failed | broken links, errors, doctor high severity | selection, decoration |
| `line`, `line-strong` | structure | dividers (`line`), control borders (`line-strong`) | — |

The primary button is an `ink` fill with `on-ink` text. There is no brand-coloured button: lime is for the path, not for clicking.

## The map's visual language

This is how the viewer, the docs diagrams and any screenshot draw a graph.

**Nodes** (outlined in `ink`, filled `paper-raised`, label in `body-strong`, type in `label`):

| Node type | Shape | Notes |
| --- | --- | --- |
| page | rounded rectangle, `radius-lg` | the root of a trace |
| ui_element | small rounded square, `radius-sm` | echoes the logo's button |
| route | rectangle, `radius-md`, method + URI in `code-strong` | `POST /orders` |
| controller_action, service, form_request | rectangle, `radius-md` | class@method in `code` |
| model, table | disc / pill, `radius-full`, `evidence` outline | the data layer, the logo's disc |
| event, listener, job | rectangle with a `line-strong` dashed top edge | background work |
| middleware, policy | shown as badges on the route or model, not as nodes | keeps hubs from exploding |
| external_api | rectangle with an outward arrow icon | |

**Edges:** certain = solid `ink`, 1.5px. Inferred = dashed `inferred`, 1.5px, with an "inferred" badge on hover. Broken = `broken`, dashed, ending in a cross. The traced chain = the same edges on a 10px `trace` band, so the path glows without changing its meaning.

**Canvas:** `paper` with a dot grid at `space-4` pitch in `line`. Columns of the chain read left to right (UI → data), like the logo.

## Type

One family, three faces, all IBM Plex (free, Google Fonts):

- `sans` (IBM Plex Sans): UI and docs. Weights 400 and 600 only.
- `mono` (IBM Plex Mono): commands, paths, node ids, JSON. Anything a developer might copy is mono.
- `arabic` (IBM Plex Sans Arabic): Arabic docs and UI.

Load from Google Fonts: `IBM Plex Sans:wght@400;600`, `IBM Plex Mono:wght@400;600`, `IBM Plex Sans Arabic:wght@400;600`.

Scale: `display` 56 (hero only) · `title` 32 · `heading` 22 · `body` 15/24 · `small` 13 · `label` 11 uppercase · `code` 13.

## Space, shape, depth

- 4px grid: `space-1` 4 … `space-12` 48. Panel padding `space-4`, gaps `space-6`.
- Corners: `radius-sm` 4 (badges, inputs), `radius-md` 8 (nodes, buttons), `radius-lg` 14 (panels, app icon), `radius-full` for data nodes and count pills.
- Flat by default: separate surfaces with `line`. `shadow-pop` only for popovers and the command palette.

## Iconography

Line icons, 1.5px stroke, 20px grid, round caps, drawn in `ink` (or `ink-muted` when secondary). Use Lucide (`lucide@0.460.0`) for UI icons. Node-type glyphs follow the shapes above rather than pictures. No emoji, no illustrations of people.

## Accessibility

- Every text token is ≥4.5:1 on `paper`, `paper-raised` and its own `-soft` background, in both themes. Control borders (`line-strong`) and icons are ≥3:1.
- `trace` is never text and never a thin line on light paper (1.2:1): it is always a band under `ink`.
- Status is never colour alone: inferred is dashed + labelled, broken has an icon + label, certain has a label.
- Focus: 2px `focus` ring with a 2px `paper` gap. `focus` is ink on light and lime on dark.

## Using this system

Colours are semantic tokens with two themes, **Paper** (light, first and fallback) and **Night** (dark). Fonts are hosted on Google Fonts, so there are no font files here. Logos are uploads in the Logos group: each SVG has its colours baked in, so pick the `-on-dark` version on dark grounds instead of recolouring. There are no components yet: the viewer's components (node, edge, badge, tree row, detail panel) are the next step.
