---
title: "Find broken links"
description: "Use the unresolved list and a query on graph.json."
---

## Broken links

The **unresolved** badge at the top of the viewer lists references that match nothing:
a `route()` name that does not exist, a path no route serves, or a missing view.

:::danger[Broken]
Unresolved: `route('tag.archive')` has no matching route. The viewer shows the file and line that name it.
:::

The same list, from the data (requires [jq](https://jqlang.org)):

```bash
jq -r '.metadata.unresolved[] | "\(.kind)  \(.id)  \(.evidence|join(", "))"' storage/mapit/graph.json
```

## Routes pointing at missing methods

Mapit does not warn about these yet. An action with no file, outside vendor code, is a candidate:

```bash
jq -r '.nodes[] | select(.type=="controller_action" and .file==null and (.meta.vendor|not)) | .id' storage/mapit/graph.json
```

Check each one: an inherited or unusual declaration can look the same.

## Routes nothing links to

The tree group **Routes not reached from a page** is a starting point, not proof.
APIs, webhooks, JavaScript calls and package routes land there too.
