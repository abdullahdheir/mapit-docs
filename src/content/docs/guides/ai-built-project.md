---
title: "Understand a project the AI built for you"
description: "Check what generated code actually wires together."
---

The code runs, but you did not write it and cannot say what happens on **Submit**.

1. Run `php artisan mapit:scan --open`.
2. Open a page in the tree, pick a button, press **Trace**.
3. Check each step against what you asked for:
   - Is there a `validated_by` step? Inline `$request->validate()` is not shown, so open the action before concluding there is no validation.
   - Is there an `authorized_by` or auth middleware where there should be?
   - Which tables does it write?
   - Does it call an external host you did not expect?
4. Look at **Routes not reached from a page**. Some are APIs or webhooks; others are leftovers.
5. Fix what the **unresolved** badge lists.

A missing link can also mean Mapit does not [support that pattern](/reference/coverage/). Confirm in the code.
