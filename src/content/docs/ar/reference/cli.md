---
title: "أوامر CLI"
description: "الأمر mapit:scan وخياراته."
editUrl: false
---

## mapit:scan

يحلل تطبيق Laravel تحليلاً ثابتاً ويبني خريطته الحيّة

```bash
php artisan mapit:scan [--json] [--output=VALUE] [--open]
```

| الخيار | الأثر |
| --- | --- |
| `--json` | يطبع الإحصاءات بصيغة JSON بدل الجداول |
| `--output=VALUE` | مكان كتابة الرسم (الافتراضي `storage/mapit/graph.json`)، ويُكتب `index.html` بجانبه |
| `--open` | يفتح العارض في المتصفح بعد انتهاء الفحص |

---

مولَّدة من mapit: `src/Commands/ScanCommand.php`. لا تعدّل هذه الصفحة.
