---
title: "View as role"
description: "See what a role cannot reach."
---

Choose a role in **View as**, at the top of the viewer. Nodes that the role cannot reach
are dimmed, not hidden. The list appears only when Mapit found roles in the code.

## What is applied

Only rules that are `certain` in the code:

- Login and `guest` middleware.
- Role middleware, such as `role:admin`.
- Spatie Blade directives: `@role`, `@hasrole`, `@hasanyrole`, `@hasallroles`, `@hasexactroles`, and `@haspermission` for guests.

**View as `editor`** means a user whose only role is `editor`.

## What is not applied

:::caution[Static and approximate]
Permissions, abilities, `Gate::define`, `$user->hasRole()` and `@if` checks are not
evaluated. Which role holds a permission is stored in your database, and Mapit does not
read it. The view errs towards showing too much as reachable, so do not treat it as a security audit.
:::

A role name that is not a literal string gives an `inferred` rule, which **View as** ignores.
