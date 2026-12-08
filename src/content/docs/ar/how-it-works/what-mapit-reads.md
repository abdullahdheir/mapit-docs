---
title: "ما يقرؤه Mapit وما لا يفعله أبداً"
description: "حدود الفحص."
---

## يقرأ

- `routes/` و`app/` و`database/migrations/` و`resources/views/`
- `composer.json` و`composer.lock` و`package.json`
- `bootstrap/app.php` و`config/app.php`
- قيمة `APP_URL` من `.env` للتعرف على روابط موقعك، ولا يحتفظ بغيرها.
- الـ routes المسجلة في تطبيقك

## يكتب

في `storage/mapit/` فقط، أو المجلد الذي تمرره في `--output`.

## لا يفعل أبداً

- إرسال طلب HTTP
- الاستعلام من قاعدة البيانات
- استدعاء الـ controllers أو الـ services أو الـ jobs
- تعديل الكود

تشغيل أي أمر Artisan يقلع التطبيق، فتعمل الـ service providers كما في `php artisan route:list`.
