---
title: "المساهمة"
description: "العمل على Mapit."
---

```bash
composer install
composer test
composer format
composer docs:reference
```

شغّل `composer docs:reference` بعد تغيير نوع عقدة أو رابط أو خيار أمر، فهذا الموقع يُولَّد من تلك الملفات.

- لمستخرِج جديد، اكتب تطبيق الاختبار واختباراً فاشلاً أولاً.
- كل رابط يحتاج دليلاً ودرجة ثقة.
- ما لا يُقرأ ثابتاً يُتخطى أو يوسم `inferred`، ولا تخمين صامت.
- حدّث `docs/ARCHITECTURE.md` و`CHANGELOG.md`، وسجل قرارات التصميم كـ ADR.
- استخدم Conventional Commits.
