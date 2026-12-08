---
title: "Installation"
description: "Add Mapit to a Laravel project."
---

## Requirements

- PHP 8.3 or newer
- Laravel 11, 12 or 13

## Install

```bash
composer require --dev mapithq/laravel
```

:::caution[Not published yet]
The package is not on Packagist and its repository is private, so the command above
only works after Composer knows where to find it.
:::

With access to the repository:

```bash
composer config repositories.mapit vcs https://github.com/mapithq/laravel
composer require --dev mapithq/laravel:dev-main
```

From a local clone:

```bash
composer config repositories.mapit path ../mapit
composer require --dev mapithq/laravel:@dev
```

The service provider is auto-discovered. There is nothing to publish or configure.
