---
title: "Evidence first: certain vs inferred"
description: "How Mapit decides what to claim."
---

Every node and edge carries evidence: file, line, extractor and the source snippet.

| Confidence | Meaning | Example |
|---|---|---|
| `certain` | Written in the code, or follows from a fixed Laravel rule | `route('orders.store')`, model → table naming |
| `inferred` | A heuristic, or the code leaves a choice open | A ternary `action`, a host read from `config()` |

Links that rely on a rule say so in `meta.via`. A target that cannot be read
statically gets no link at all; Mapit does not guess one.

No AI takes part in a scan.
