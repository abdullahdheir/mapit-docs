---
title: "Node and edge types"
description: "Every node type and every edge Mapit can draw."
editUrl: false
---

## Node types

| Type | Id prefix | Id key is a class name |
| --- | --- | --- |
| `page` | `page:` | No |
| `ui_element` | `ui_element:` | No |
| `route` | `route:` | No |
| `controller_action` | `controller_action:` | Yes |
| `form_request` | `form_request:` | Yes |
| `service` | `service:` | Yes |
| `model` | `model:` | Yes |
| `table` | `table:` | No |
| `event` | `event:` | Yes |
| `listener` | `listener:` | Yes |
| `job` | `job:` | Yes |
| `notification` | `notification:` | Yes |
| `mailable` | `mailable:` | Yes |
| `command` | `command:` | No |
| `scheduler` | `scheduler:` | No |
| `policy` | `policy:` | Yes |
| `middleware` | `middleware:` | No |
| `external_api` | `external_api:` | No |
| `panel` | `panel:` | No |
| `resource` | `resource:` | Yes |

## Edge types

The schema allows these pairs. A type in this list can exist before any extractor emits it.

| Edge | From | To |
| --- | --- | --- |
| `contains` | `page` | `ui_element` |
| `includes` | `page` | `page` |
| `renders` | `controller_action`, `route` | `page` |
| `navigates_to` | `ui_element`, `controller_action`, `route` | `route` |
| `submits_to` | `ui_element` | `route` |
| `handled_by` | `route` | `controller_action` |
| `protected_by` | `route`, `ui_element` | `middleware` |
| `validated_by` | `controller_action` | `form_request` |
| `authorized_by` | `controller_action`, `route`, `ui_element` | `policy` |
| `calls` | `controller_action`, `service`, `listener`, `job` | `service` |
| `reads` | `controller_action`, `service`, `listener`, `job` | `model`, `table` |
| `writes` | `controller_action`, `service`, `listener`, `job` | `model`, `table` |
| `relates_to` | `model` | `model` |
| `maps_to_table` | `model` | `table` |
| `references` | `table` | `table` |
| `dispatches` | `controller_action`, `service`, `listener`, `job`, `model` | `event`, `job`, `notification`, `mailable` |
| `listens` | `listener` | `event` |
| `schedules` | `scheduler` | `job`, `command` |
| `governs` | `policy` | `model` |
| `requests_external` | `controller_action`, `service`, `listener`, `job` | `external_api` |
| `registers` | `panel`, `resource` | `resource`, `page` |
| `manages` | `resource` | `model` |
| `triggers` | `ui_element` | `controller_action` |

---

Generated from mapit: `src/Graph/NodeType.php`, `src/Graph/EdgeType.php`. Do not edit this page.
