---
title: "Graph schema: node and edge types"
description: "Schema version 1."
---

## Node types

`page`, `ui_element`, `route`, `controller_action`, `form_request`, `service`,
`model`, `table`, `event`, `listener`, `job`, `policy`, `middleware`, `external_api`

`listener` is part of the schema but not extracted yet.

## Edge types

| Edge | From → To |
|---|---|
| `contains` | page → ui_element |
| `includes` | page → page |
| `renders` | controller_action, route → page |
| `navigates_to` | ui_element, controller_action, route → route |
| `submits_to` | ui_element → route |
| `handled_by` | route → controller_action |
| `protected_by` | route, ui_element → middleware |
| `validated_by` | controller_action → form_request |
| `authorized_by` | controller_action, route, ui_element → policy |
| `calls` | controller_action, service, listener, job → service |
| `reads`, `writes` | controller_action, service, listener, job → model, table |
| `relates_to` | model → model |
| `maps_to_table` | model → table |
| `references` | table → table |
| `dispatches` | controller_action, service, listener, job, model → event, job |
| `listens` | listener → event |
| `requests_external` | controller_action, service, listener, job → external_api |

## Node ids

`<type>:<key>`, for example `route:POST:/orders`, `model:App\Models\Order`,
`ui_element:checkout:button:POST:orders.store`. Treat ids as opaque: read `type` and `meta`.

## Method-aware tracing

`meta.from_method` says where a call starts and `meta.method` what it calls. After
arriving through a method, follow only edges that start in it, plus edges with no
`from_method`.
