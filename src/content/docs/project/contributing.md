---
title: "Contributing"
description: "Work on Mapit."
---

```bash
composer install
composer test
composer format
composer docs:reference
```

Run `composer docs:reference` after changing a node type, an edge type or a command option: this site is generated from those files.

- For a new extractor, write the fixture app and a failing test first.
- Every edge needs evidence and a confidence.
- Skip or mark `inferred` what cannot be read statically; never guess silently.
- Update `docs/ARCHITECTURE.md` and `CHANGELOG.md`; record design decisions as ADRs.
- Use Conventional Commits.
