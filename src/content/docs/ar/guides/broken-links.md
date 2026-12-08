---
title: "اكتشف الروابط المكسورة"
description: "قائمة unresolved واستعلام على graph.json."
---

## الروابط المكسورة

علامة **unresolved** أعلى العارض تسرد الإشارات التي لا تطابق شيئاً: اسم `route()` غير موجود، أو مسار لا يخدمه route، أو view مفقود.

:::danger[مكسور]
مثال: `route('tag.archive')` لا يطابق أي route. يعرض العارض الملف والسطر الذي ذُكر فيه.
:::

القائمة نفسها من البيانات (تحتاج [jq](https://jqlang.org)):

```bash
jq -r '.metadata.unresolved[] | "\(.kind)  \(.id)  \(.evidence|join(", "))"' storage/mapit/graph.json
```

## Routes تشير إلى دوال غير موجودة

لا يحذّرك Mapit منها بعد. الـ action الذي بلا ملف وليس من vendor مرشّح لذلك:

```bash
jq -r '.nodes[] | select(.type=="controller_action" and .file==null and (.meta.vendor|not)) | .id' storage/mapit/graph.json
```

تحقق من كل نتيجة، فقد يبدو التعريف الموروث أو غير المعتاد بالشكل نفسه.

## Routes لا يشير إليها شيء

مجموعة **Routes not reached from a page** نقطة بداية وليست إثباتاً: فيها أيضاً الـ API والـ webhooks واستدعاءات JavaScript و routes الحزم.
