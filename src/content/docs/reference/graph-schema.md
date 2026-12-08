---
title: "Graph schema"
description: "How graph.json identifies nodes and traces chains."
editUrl: false
---

Schema version: `1`.

## Node ids

An id is `<type>:<key>`, for example `route:POST:/orders` or `model:App\Models\Order`. Treat ids as opaque: read `type` and `meta`.

## Confidence

Every node and edge is one of: `certain`, `inferred`. See [Evidence first](/how-it-works/evidence/).

## Method-aware tracing

`meta.from_method` says where a call starts and `meta.method` what it calls. After arriving through a method, follow only edges that start in it, plus edges with no `from_method`.

The full list is in [Node and edge types](/reference/node-and-edge-types/).

---

Generated from mapit: `src/Graph/Graph.php`, `src/Graph/Confidence.php`. Do not edit this page.
