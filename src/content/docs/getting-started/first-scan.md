---
title: "Your first scan"
description: "Run Mapit and find its output."
---

```bash
php artisan mapit:scan --open
```

The command prints how many nodes and edges it found, then writes two files:

| File | What it is |
|---|---|
| `storage/mapit/index.html` | The viewer: one file, works offline |
| `storage/mapit/graph.json` | The same map as [data](/reference/json-output/) |

Mapit puts a `.gitignore` in that folder. If you committed a file there earlier, it stays tracked.

Two warnings are worth reading:

- **Routes were read in static mode**: your app's router could not be read. See [Runtime vs static](/how-it-works/runtime-and-static/).
- **N reference(s) could not be resolved**: something points at a route or view that Mapit cannot find. See [Broken links](/guides/broken-links/).
