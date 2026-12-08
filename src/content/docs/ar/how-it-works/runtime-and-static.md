---
title: "وضع Runtime والوضع الثابت"
description: "من أين تأتي الـ routes."
---

**Runtime** هو الافتراضي: يعمل `mapit:scan` داخل تطبيقك ويقرأ قائمة الـ routes من الـ router، فيرى routes الحزم والمسجلة برمجياً.

**الوضع الثابت** بديل حين تتعذر قراءة الـ router: يحلل `routes/*.php`. تفوته routes الحزم، والمبنية داخل حلقات، و`Route::fallback`، والمضافة في `withRouting(then:)`.

يحذّرك الأمر ويذكر السبب، ويسجل `graph.json` القيمتين `metadata.scan_mode` و`metadata.fallback_reason`.

تُسرد routes الحزم وتوسم بأنها vendor، ولا يُحلَّل كودها.
