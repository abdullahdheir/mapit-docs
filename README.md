# Mapit documentation

Astro Starlight, styled by `brand/` (read `brand/BRAND.md` before writing).

```bash
npm install
```

The reference, accuracy and changelog pages are generated from the `mapit` package before
`dev` and `build`. Choose the source with an environment variable:

| Variable | Source |
|---|---|
| none | The latest `mapit` release |
| `MAPIT_REF` | A tag or branch, such as `main` |
| `MAPIT_LOCAL` | A local checkout, such as `../mapit` |

`GITHUB_TOKEN` with read access to `mapit` is needed while that repository is private.

```bash
npm run dev
```

`npm run check:contrast` checks every colour pairing against `brand/tokens.json`; the build runs it too.

`public/demo/index.html` is a Mapit scan of the `shop` test fixture, with a placeholder project path.
