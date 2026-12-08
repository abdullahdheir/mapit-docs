---
title: "JSON output format"
description: "The shape of graph.json."
---

```json
{
  "schema_version": 1,
  "metadata": { "app_name": "shop", "scan_mode": "runtime", "stats": {}, "unresolved": [] },
  "nodes": [],
  "edges": []
}
```

A node has `id`, `type`, `label`, `file`, `line`, `meta`, `confidence`, `evidence`.
`file` and `line` are `null` for vendor, framework and unresolved nodes.

An edge:

```json
{
  "id": "page:checkout|contains|ui_element:checkout:button:POST:orders.store",
  "from": "page:checkout",
  "to": "ui_element:checkout:button:POST:orders.store",
  "type": "contains",
  "confidence": "certain",
  "meta": {},
  "evidence": [
    { "extractor": "BladeExtractor", "file": "resources/views/checkout.blade.php", "line": 14, "snippet": "<button type=\"submit\">Confirm order</button>" }
  ]
}
```

Paths are relative with `/` separators. Output is sorted and deterministic apart from
`metadata.scanned_at` and the duration. Ignore fields you do not know; a breaking
change raises `schema_version`.
