---
title: "Evidence first: certain vs inferred"
description: "How Mapit decides what to claim."
---

Every node and edge carries evidence: file, line, extractor and the source snippet.

:::note[Certain]
`certain` means the link is written in the code, or follows from a fixed Laravel rule.
Examples: `route('orders.store')`, the table name of a model.
:::

:::caution[Inferred]
`inferred` means a heuristic filled the gap, or the code leaves a choice open.
Examples: a ternary `action`, a host read from `config()`. The viewer draws these dashed.
:::

:::danger[Broken]
A reference that matches nothing is listed as unresolved, with the line that makes it.
See [Find broken links](/guides/broken-links/).
:::

Links that rely on a rule say so in `meta.via`. A target that cannot be read statically
gets no link at all.

No AI takes part in a scan.
