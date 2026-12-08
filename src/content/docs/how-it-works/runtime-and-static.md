---
title: "Runtime mode vs static fallback"
description: "Where routes come from."
---

**Runtime** is the default: `mapit:scan` runs inside your app and reads the router's
route list. It sees package routes and routes registered in code.

**Static** is the fallback when the router cannot be read: Mapit parses `routes/*.php`.
It misses package routes, routes built in loops, `Route::fallback` and routes added in
`withRouting(then:)`.

The command warns and gives the reason. `graph.json` records `metadata.scan_mode`
and `metadata.fallback_reason`.

Package routes are listed and marked as vendor, but their code is not analyzed.
