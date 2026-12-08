---
title: "روابط المحرر"
description: "الانتقال من الخريطة إلى الكود."
---

كل `file:line` في العارض يفتح في محررك. اختر المحرر بمعامل في عنوان الصفحة:

| المحرر | نهاية العنوان |
|---|---|
| VS Code (الافتراضي) | `index.html?editor=vscode` |
| PhpStorm | `index.html?editor=phpstorm` |
| Cursor | `index.html?editor=cursor` |

يجب أن يكون رابط المحرر (`vscode://` أو `cursor://` أو `phpstorm://`) مسجلاً في نظامك.
أضف `?dir=rtl` لعكس اتجاه الواجهة.

:::caution
تحتاج هذه الروابط إلى المسار الكامل لمشروعك، وهو محفوظ داخل `index.html`. لا تشارك الملف كما هو.
:::
