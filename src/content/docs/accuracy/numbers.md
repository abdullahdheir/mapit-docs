---
title: "Accuracy numbers"
description: "Measured against a hand-written ground truth."
---

| | Expected | Correct | Wrong | Precision | Recall |
|---|--:|--:|--:|--:|--:|
| Edges | 61 | 60 | 0 | 100% | 98.4% |
| Nodes | 44 | 43 | 0 | 100% | 97.7% |

:::caution[Read this with the numbers]
They come from the `shop` test app: small, and written to exercise supported patterns.
Expect lower recall on your project. The [known issues](/accuracy/known-issues/) show where.
:::

The one missed edge and node are the event listener, which is not extracted yet.

## By edge type

| Edge | Expected | Found |
|---|--:|--:|
| `authorized_by` | 2 | 2 |
| `calls` | 1 | 1 |
| `contains` | 5 | 5 |
| `dispatches` | 2 | 2 |
| `handled_by` | 8 | 8 |
| `includes` | 4 | 4 |
| `listens` | 1 | 0 |
| `maps_to_table` | 4 | 4 |
| `navigates_to` | 6 | 6 |
| `protected_by` | 10 | 10 |
| `reads` | 3 | 3 |
| `references` | 3 | 3 |
| `relates_to` | 5 | 5 |
| `renders` | 3 | 3 |
| `requests_external` | 1 | 1 |
| `submits_to` | 1 | 1 |
| `validated_by` | 1 | 1 |
| `writes` | 1 | 1 |
