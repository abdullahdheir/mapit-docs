---
title: "Known issues"
description: "Gaps found on real apps."
---

Each of these means a link is missing or less precise.

## Controllers and services
- Inline validation (`$request->validate()`, `Validator::make()`) is not shown.
- Calls on the authenticated user give no link.
- Relation queries are not followed.
- Services are one node per class. Tree and Trace filter by method; the graph view does not.
- A route to a method that does not exist raises no warning.
- Package controllers are not analyzed, including app actions bound to Fortify.
- Listeners are not extracted.

## Models and migrations
- Table names built from variables or config are skipped without a warning.
- `morphs()` columns have no foreign-key link.

## UI
- Livewire actions are not linked to components.
- `?sort=top`-style links get no edge.
- Forms without `action` that JavaScript submits get no edge.
- A literal `/posts/1` does not match `/posts/{post}`.
- Components registered with `Blade::component()` or outside `App\View\Components` are not followed.

## Output
- `index.html` contains your project's absolute path.
