---
title: "أول فحص"
description: "تشغيل Mapit وأين تجد النتيجة."
---

```bash
php artisan mapit:scan --open
```

يطبع الأمر عدد العقد والروابط، ثم يكتب ملفين:

| الملف | ما هو |
|---|---|
| `storage/mapit/index.html` | العارض: ملف واحد يعمل بدون إنترنت |
| `storage/mapit/graph.json` | الخريطة نفسها [كبيانات](/ar/reference/json-output/) |

يضع Mapit ملف `.gitignore` في المجلد. إن كنت قد عملت commit لملف فيه سابقاً فسيبقى متتبَّعاً.

مع `--output=PATH` يبدأ المسار النسبي من جذر التطبيق، ويُكتب `index.html` بجانب ملف الرسم، لذا لا يمكن تسمية ملف الرسم `index.html`. ولا يضيف Mapit ملف `.gitignore` إلى مجلد مخصص. كل الخيارات في [مرجع CLI](/ar/reference/cli/).

تحذيران يستحقان القراءة:

- **قُرئت الـ routes في الوضع الثابت**: تعذّرت قراءة الـ router. انظر [Runtime والوضع الثابت](/ar/how-it-works/runtime-and-static/).
- **إشارات لم تُحلّ**: شيء يشير إلى route أو view لم يجده Mapit. انظر [الروابط المكسورة](/ar/guides/broken-links/).
