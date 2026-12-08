---
title: "صيغة مخرجات JSON"
description: "شكل ملف graph.json."
---

```json
{
  "schema_version": 1,
  "metadata": { "app_name": "shop", "scan_mode": "runtime", "stats": {}, "unresolved": [] },
  "nodes": [],
  "edges": []
}
```

لكل عقدة: `id` و`type` و`label` و`file` و`line` و`meta` و`confidence` و`evidence`.
تكون `file` و`line` بقيمة `null` لعقد vendor والإطار وغير المحلولة.

مثال على رابط:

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

المسارات نسبية وبفاصل `/`. المخرجات مرتبة وثابتة ما عدا `metadata.scanned_at` والمدة.
تجاهل الحقول التي لا تعرفها، وأي تغيير كاسر يرفع `schema_version`.
