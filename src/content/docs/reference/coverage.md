---
title: "Supported Laravel patterns"
description: "Coverage matrix."
---

✅ supported · ◐ partial · ❌ not yet

| Area | Pattern | |
|---|---|:-:|
| Routes | Groups, resources, singletons, `view`, `redirect`, closures | ✅ |
| Routes | Package routes (runtime mode; not analyzed inside) | ◐ |
| Controllers | Injected services, invokable actions, up to 3 service levels | ✅ |
| Controllers | Interface calls (shown, not followed) | ◐ |
| Controllers | `auth()->user()->…` | ❌ |
| Validation | FormRequest rules and `authorize()` | ✅ |
| Validation | `$request->validate()`, `Validator::make()` | ❌ |
| Eloquent | Reads, writes, relations | ✅ |
| Eloquent | Relation queries such as `$user->posts()->create()` | ❌ |
| Database | Migrations, foreign keys | ✅ |
| Database | Table names from variables or config; `morphs()` links | ❌ |
| Blade | Links, forms, buttons, `@include`, `@extends`, `<x-…>`, `@can`, `@auth` | ✅ |
| Blade | Ternary `href` / `action` (as `inferred`) | ✅ |
| Blade | JavaScript-submitted forms, `?query`-only links | ❌ |
| Livewire | Actions listed, not linked to the component | ◐ |
| Events | Dispatching events and jobs | ✅ |
| Events | Listeners; work inside jobs | ❌ |
| Authorization | Policies by registration or naming | ✅ |
| Authorization | `Gate::define` | ❌ |
| HTTP | Outgoing calls with a literal or configured host | ✅ |
| Frontend | Vue, React, Inertia pages | ❌ |
