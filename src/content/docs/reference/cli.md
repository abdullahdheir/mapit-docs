---
title: "CLI commands and options"
description: "mapit:scan."
---

```bash
php artisan mapit:scan [--json] [--output=PATH] [--open]
```

| Option | Effect |
|---|---|
| `--json` | Print the statistics as JSON instead of tables |
| `--output=PATH` | Where to write the graph. Relative paths start at the app root. `index.html` goes beside it, so the file cannot be named `index.html` |
| `--open` | Open the viewer when the scan finishes |

With a custom `--output`, Mapit adds no `.gitignore`.
