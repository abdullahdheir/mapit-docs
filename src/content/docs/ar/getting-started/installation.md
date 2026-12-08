---
title: "التثبيت"
description: "إضافة Mapit إلى مشروع Laravel."
---

## المتطلبات

- PHP 8.3 أو أحدث
- Laravel 11 أو 12 أو 13

## التثبيت

```bash
composer require --dev abdullahdheir/mapit
```

:::caution[لم تُنشر بعد]
الحزمة ليست على Packagist ومستودعها خاص، لذلك لا يعمل الأمر أعلاه قبل أن تخبر Composer بمكانها.
:::

إن كانت لديك صلاحية على المستودع:

```bash
composer config repositories.mapit vcs https://github.com/abdullahdheir/mapit
composer require --dev abdullahdheir/mapit:dev-main
```

من نسخة محلية:

```bash
composer config repositories.mapit path ../mapit
composer require --dev abdullahdheir/mapit:@dev
```

يُكتشف الـ service provider تلقائياً، ولا يوجد ما تنشره أو تضبطه.
