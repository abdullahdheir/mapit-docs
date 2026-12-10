---
title: "Supported Laravel patterns"
description: "What a scan reads, and what it misses."
---

| Area | Pattern | Supported |
|---|---|---|
| Routes | Groups, resources, singletons, `view`, `redirect`, closures | Yes |
| Routes | Package routes (runtime mode; not analyzed inside) | Partly |
| Controllers | Injected services, invokable actions, up to 3 service levels | Yes |
| Controllers | Interface calls (shown, not followed) | Partly |
| Controllers | `auth()->user()->…` | No |
| Validation | FormRequest rules and `authorize()` | Yes |
| Validation | `$request->validate()`, `Validator::make()` | No |
| Eloquent | Reads, writes, relations | Yes |
| Eloquent | Relation queries such as `$user->posts()->create()` | No |
| Database | Migrations, foreign keys | Yes |
| Database | Table names from variables or config; `morphs()` links | No |
| Blade | Links, forms, buttons, `@include`, `@extends`, `<x-…>`, `@can`, `@auth`, Spatie role directives | Yes |
| Blade | Ternary `href` / `action` (as `inferred`) | Yes |
| Blade | JavaScript-submitted forms, `?query`-only links | No |
| Livewire | Actions listed, not linked to the component | Partly |
| Background | Events, listeners, jobs, notifications, mailables, scheduled tasks | Yes |
| Background | String or wildcard events, `Event::subscribe()` | No |
| Background | Inside a scheduled command’s `handle()`; a mailable’s view | No |
| Authorization | Policies by registration or naming | Yes |
| Authorization | `Gate::define` | No |
| HTTP | Outgoing calls with a literal or configured host | Yes |
| Inertia | Vue pages, links and forms; Ziggy and Wayfinder routes | Yes |
| Inertia | React and Svelte pages | Experimental (tested on fixtures only) |
| Filament | Panels, resources, pages and actions (3 and newer) | Yes |
| Frontend | `fetch` or Axios calls outside Inertia | No |
