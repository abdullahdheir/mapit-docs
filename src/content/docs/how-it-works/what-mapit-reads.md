---
title: "What Mapit reads (and never does)"
description: "The limits of a scan."
---

## Reads

- `routes/`, `app/`, `database/migrations/`, `resources/views/`
- `composer.json`, `composer.lock`, `package.json`
- `bootstrap/app.php` and `config/app.php`
- `APP_URL` from `.env`, to recognise links to your own site. Nothing else in it is kept.
- The registered routes from your running app

## Writes

Only `storage/mapit/`, or the folder you pass with `--output`.

## Never

- Sends an HTTP request
- Queries your database
- Calls your controllers, services or jobs
- Edits your code

Running any Artisan command boots your application, so your service providers run as
they do for `php artisan route:list`.
