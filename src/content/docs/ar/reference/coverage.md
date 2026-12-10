---
title: "أنماط Laravel المدعومة"
description: "ما يقرؤه الفحص وما يفوته."
---

| المجال | النمط | مدعوم |
|---|---|---|
| Routes | المجموعات والـ resources والـ singletons و`view` و`redirect` والـ closures | نعم |
| Routes | routes الحزم (وضع runtime، دون تحليل داخلها) | جزئياً |
| Controllers | الـ services المحقونة والـ invokable حتى 3 مستويات | نعم |
| Controllers | استدعاءات الـ interface (تظهر ولا تُتبع) | جزئياً |
| Controllers | `auth()->user()->…` | لا |
| Validation | قواعد FormRequest و`authorize()` | نعم |
| Validation | `$request->validate()` و`Validator::make()` | لا |
| Eloquent | القراءة والكتابة والعلاقات | نعم |
| Eloquent | استعلامات العلاقات مثل `$user->posts()->create()` | لا |
| Database | الـ migrations والمفاتيح الأجنبية | نعم |
| Database | أسماء جداول من متغيرات أو config، وروابط `morphs()` | لا |
| Blade | الروابط والنماذج والأزرار و`@include` و`@extends` و`<x-…>` و`@can` و`@auth` وتوجيهات الأدوار من Spatie | نعم |
| Blade | شرط ثلاثي في `href` / `action` (كـ `inferred`) | نعم |
| Blade | نماذج ترسلها JavaScript، وروابط `?query` فقط | لا |
| Livewire | تُسرد الأفعال دون ربطها بالمكوّن | جزئياً |
| Background | الـ events والـ listeners والـ jobs والإشعارات والـ mailables والمهام المجدولة | نعم |
| Background | events بنصوص أو wildcard، و`Event::subscribe()` | لا |
| Background | داخل `handle()` لأمر مجدول، وview الخاص بالـ mailable | لا |
| Authorization | الـ policies بالتسجيل أو التسمية | نعم |
| Authorization | `Gate::define` | لا |
| HTTP | الاتصالات الخارجية بعنوان مكتوب أو من الإعدادات | نعم |
| Inertia | صفحات Vue وروابطها ونماذجها، ومسارات Ziggy وWayfinder | نعم |
| Inertia | صفحات React وSvelte | تجريبي (مُختبَر على fixtures فقط) |
| Filament | الـ panels والـ resources والصفحات والـ actions (الإصدار 3 فما بعد) | نعم |
| Frontend | استدعاءات `fetch` أو Axios خارج Inertia | لا |
