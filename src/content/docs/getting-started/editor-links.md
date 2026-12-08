---
title: "Editor links"
description: "Jump from the map to your code."
---

Every `file:line` in the viewer opens in your editor. Choose it with a query
parameter on the page address:

| Editor | Address ends with |
|---|---|
| VS Code (default) | `index.html?editor=vscode` |
| PhpStorm | `index.html?editor=phpstorm` |
| Cursor | `index.html?editor=cursor` |

Your system must have the editor's URL scheme registered (`vscode://`, `cursor://`,
`phpstorm://`).

Add `?dir=rtl` to mirror the layout.

:::caution
These links need your project's absolute path, which is stored in `index.html`.
Do not share that file as it is.
:::
