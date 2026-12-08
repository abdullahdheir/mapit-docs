---
title: "مخطط الرسم"
description: "كيف يعرّف graph.json العقد ويتتبّع السلاسل."
editUrl: false
---

إصدار المخطط: `1`.

## معرّفات العقد

صيغة المعرّف `<type>:<key>`، مثل `route:POST:/orders` أو `model:App\Models\Order`. لا تحلل المعرّف، بل اقرأ `type` و`meta`.

## درجة الثقة

كل عقدة ورابط له إحدى القيمتين: `certain`, `inferred`. انظر [الدليل أولاً](/ar/how-it-works/evidence/).

## التتبّع على مستوى الدالة

`meta.from_method` تبيّن من أين يبدأ الاستدعاء و`meta.method` ما يستدعيه. بعد الوصول عبر دالة، اتبع فقط الروابط التي تبدأ منها، والروابط التي بلا `from_method`.

القائمة الكاملة في [أنواع العقد والروابط](/ar/reference/node-and-edge-types/).

---

مولَّدة من mapit: `src/Graph/Graph.php`, `src/Graph/Confidence.php`. لا تعدّل هذه الصفحة.
