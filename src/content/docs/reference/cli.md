---
title: "CLI"
description: "The mapit:scan command and its options."
editUrl: false
---

## mapit:scan

Statically analyze this Laravel app and build its living map

```bash
php artisan mapit:scan [--json] [--output=VALUE] [--open]
```

| Option | Effect |
| --- | --- |
| `--json` | Print the stats as JSON instead of tables |
| `--output=VALUE` | Where to write the graph (default: storage/mapit/graph.json); index.html goes next to it |
| `--open` | Open the viewer in the browser after scanning |

---

Generated from mapit: `src/Commands/ScanCommand.php`. Do not edit this page.
