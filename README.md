# Mapit documentation

Astro Starlight, styled by `brand/` (read `brand/BRAND.md` before writing).

```bash
npm install
```

```bash
npm run dev
```

The CLI, graph schema, node and edge types, accuracy, known issues and changelog pages are
generated from the `mapit` package and committed. Do not edit them. After a `mapit` release,
refresh them from an up-to-date checkout and commit the result:

```bash
npm run sync -- ../mapit
```

The build reads nothing from `mapit`, so it needs no token or environment variables.

`npm run check:contrast` checks every colour pairing against `brand/tokens.json`; the build runs it too.

`public/demo/index.html` is a Mapit scan of the `shop` test fixture, with a placeholder project path.
