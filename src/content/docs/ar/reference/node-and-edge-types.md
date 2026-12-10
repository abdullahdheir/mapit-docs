---
title: "أنواع العقد والروابط"
description: "كل نوع عقدة وكل رابط يمكن أن يرسمه Mapit."
editUrl: false
---

## أنواع العقد

| النوع | بادئة المعرّف | مفتاح المعرّف اسم صنف |
| --- | --- | --- |
| `page` | `page:` | لا |
| `ui_element` | `ui_element:` | لا |
| `route` | `route:` | لا |
| `controller_action` | `controller_action:` | نعم |
| `form_request` | `form_request:` | نعم |
| `service` | `service:` | نعم |
| `model` | `model:` | نعم |
| `table` | `table:` | لا |
| `event` | `event:` | نعم |
| `listener` | `listener:` | نعم |
| `job` | `job:` | نعم |
| `notification` | `notification:` | نعم |
| `mailable` | `mailable:` | نعم |
| `command` | `command:` | لا |
| `scheduler` | `scheduler:` | لا |
| `policy` | `policy:` | نعم |
| `middleware` | `middleware:` | لا |
| `external_api` | `external_api:` | لا |
| `panel` | `panel:` | لا |
| `resource` | `resource:` | نعم |

## أنواع الروابط

هذه الأزواج هي ما يسمح به المخطط. قد يوجد نوع في القائمة قبل أن يستخرجه أي مستخرِج.

| الرابط | من | إلى |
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

مولَّدة من mapit: `src/Graph/NodeType.php`, `src/Graph/EdgeType.php`. لا تعدّل هذه الصفحة.
