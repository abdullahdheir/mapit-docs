---
title: "أوامر وخيارات CLI"
description: "الأمر mapit:scan."
---

```bash
php artisan mapit:scan [--json] [--output=PATH] [--open]
```

| الخيار | الأثر |
|---|---|
| `--json` | يطبع الإحصاءات بصيغة JSON بدل الجداول |
| `--output=PATH` | مكان كتابة الرسم. المسار النسبي يبدأ من جذر التطبيق. يُكتب `index.html` بجانبه، لذا لا يمكن تسمية الملف `index.html` |
| `--open` | يفتح العارض بعد انتهاء الفحص |

مع `--output` مخصص لا يضيف Mapit ملف `.gitignore`.
