---
title: "أنماط Laravel المدعومة"
description: "جدول التغطية."
---

✅ مدعوم · ◐ جزئي · ❌ غير مدعوم بعد

| المجال | النمط | |
|---|---|:-:|
| Routes | المجموعات والـ resources والـ singletons و `view`, `redirect`, الـ closures | ✅ |
| Routes | routes الحزم (وضع runtime، دون تحليل داخلها) | ◐ |
| Controllers | الـ services المحقونة والـ invokable حتى 3 مستويات | ✅ |
| Controllers | استدعاءات الـ interface (تظهر ولا تُتبع) | ◐ |
| Controllers | `auth()->user()->…` | ❌ |
| Validation | قواعد FormRequest و `authorize()` | ✅ |
| Validation | `$request->validate()`, `Validator::make()` | ❌ |
| Eloquent | القراءة والكتابة والعلاقات | ✅ |
| Eloquent | استعلامات العلاقات مثل `$user->posts()->create()` | ❌ |
| Database | الـ migrations والمفاتيح الأجنبية | ✅ |
| Database | أسماء جداول من متغيرات أو config؛ وروابط `morphs()` | ❌ |
| Blade | الروابط والنماذج والأزرار و `@include`, `@extends`, `<x-…>`, `@can`, `@auth` | ✅ |
| Blade | شرط ثلاثي في `href` / `action` (كـ `inferred`) | ✅ |
| Blade | نماذج ترسلها JavaScript وروابط `?query`-only | ❌ |
| Livewire | تُسرد الأفعال دون ربطها بالمكوّن | ◐ |
| Events | إطلاق الـ events والـ jobs | ✅ |
| Events | الـ listeners وما يجري داخل الـ jobs | ❌ |
| Authorization | الـ policies بالتسجيل أو التسمية | ✅ |
| Authorization | `Gate::define` | ❌ |
| HTTP | الاتصالات الخارجية بعنوان مكتوب أو من الإعدادات | ✅ |
| Frontend | صفحات Vue و React و Inertia | ❌ |
