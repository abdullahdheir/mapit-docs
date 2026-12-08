---
title: "مخطط الرسم: أنواع العقد والروابط"
description: "الإصدار 1 من المخطط."
---

## أنواع العقد

`page`, `ui_element`, `route`, `controller_action`, `form_request`, `service`,
`model`, `table`, `event`, `listener`, `job`, `policy`, `middleware`, `external_api`

النوع `listener` جزء من المخطط لكنه لا يُستخرج بعد.

## أنواع الروابط

في الجدول، السهم → يعني "من → إلى".

| الرابط | من ← إلى |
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

## معرّفات العقد

الصيغة `<type>:<key>` مثل `route:POST:/orders` و`ui_element:checkout:button:POST:orders.store`.
لا تحلل المعرّف، بل اقرأ `type` و`meta`.

## التتبّع على مستوى الدالة

`meta.from_method` تبيّن من أين يبدأ الاستدعاء و`meta.method` ما يستدعيه. بعد الوصول عبر دالة، اتبع فقط الروابط التي تبدأ منها، والروابط التي بلا `from_method`.
