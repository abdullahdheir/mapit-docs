// Writes the generated pages from the mapit package, so they cannot drift from the code.
// Source, in order: MAPIT_LOCAL (a checkout), MAPIT_REF (tag or branch), the latest release.
// GITHUB_TOKEN (read access to mapit) is needed while that repository is private.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = 'abdullahdheir/mapit';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { MAPIT_LOCAL: local, MAPIT_REF, GITHUB_TOKEN: token } = process.env;
const auth = token ? { Authorization: `Bearer ${token}` } : {};

const fail = (message) => {
  console.error(`sync-mapit: ${message}`);
  process.exit(1);
};

async function resolveRef() {
  if (local) return 'local checkout';
  if (MAPIT_REF) return MAPIT_REF;
  const response = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: auth });
  if (response.status === 404) {
    fail(`no release of ${REPO} is visible. Set MAPIT_REF=main to build from main, and GITHUB_TOKEN if the repository is private.`);
  }
  if (!response.ok) fail(`GitHub answered ${response.status} when asked for the latest release.`);
  return (await response.json()).tag_name;
}

const ref = await resolveRef();

async function read(file) {
  if (local) return readFile(path.resolve(local, file), 'utf8');
  const url = `https://raw.githubusercontent.com/${REPO}/${encodeURI(ref)}/${file}`;
  const response = await fetch(url, { headers: auth });
  if (!response.ok) fail(`${response.status} for ${url}. Does ${ref} contain this file, and can GITHUB_TOKEN read it?`);
  return response.text();
}

const json = async (name) => JSON.parse(await read(`docs/reference/${name}.json`));
const [nodes, edges, confidence, cli, schema, accuracy, issues, changelog] = await Promise.all([
  json('node-types'), json('edge-types'), json('confidence'), json('cli'), json('schema'),
  read('docs/accuracy.md'), read('docs/known-issues.md'), read('CHANGELOG.md'),
]);

const code = (value) => `\`${value}\``;
const list = (values) => values.map(code).join(', ');
const cell = (value) => String(value).replaceAll('|', '\\|').replaceAll('<', '&lt;');
const table = (head, rows) =>
  [head, head.map(() => '---'), ...rows].map((row) => `| ${row.join(' | ')} |`).join('\n');
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);

// A markdown file from the package: drop its H1, and links that only work inside the repository.
const body = (markdown) => markdown
  .replace(/^# .*\n+/, '')
  .replace(/\[([^\]]+)\]\((?!https?:|#)[^)]*\)/g, '$1')
  .trim();

const pages = (t, locale) => {
  const translate = (text) => t.options[text] ?? text;
  const imported = (markdown) => (locale === 'ar'
    ? `:::note\n${t.english}\n:::\n\n<div dir="ltr" lang="en">\n\n${body(markdown)}\n\n</div>`
    : body(markdown));

  return [
    {
      slug: 'reference/cli', text: t.cli, files: ['src/Commands/ScanCommand.php'],
      content: cli.map((command) => {
        const options = command.options.map((o) => ({ ...o, flag: `--${o.name}${o.takes_value ? `=${t.cli.value}` : ''}` }));
        return [
          `## ${command.name}`,
          translate(command.description),
          `\`\`\`bash\nphp artisan ${command.name} ${options.map((o) => `[${o.flag}]`).join(' ')}\n\`\`\``,
          table([t.cli.option, t.cli.effect], options.map((o) => [code(o.flag), cell(translate(o.description))])),
        ].join('\n\n');
      }).join('\n\n'),
    },
    {
      slug: 'reference/node-and-edge-types', text: t.types, files: ['src/Graph/NodeType.php', 'src/Graph/EdgeType.php'],
      content: [
        `## ${t.types.nodes}`,
        table([t.types.type, t.types.idPrefix, t.types.classKeyed],
          nodes.map((n) => [code(n.type), code(n.id_prefix), n.class_keyed ? t.types.yes : t.types.no])),
        `## ${t.types.edges}`,
        t.types.edgeNote,
        table([t.types.edge, t.types.from, t.types.to], edges.map((e) => [code(e.type), list(e.from), list(e.to)])),
      ].join('\n\n'),
    },
    {
      slug: 'reference/graph-schema', text: t.schema, files: ['src/Graph/Graph.php', 'src/Graph/Confidence.php'],
      content: [
        fill(t.schema.version, { version: schema.schema_version }),
        `## ${t.schema.ids}`, t.schema.idsBody,
        `## ${t.schema.confidence}`, fill(t.schema.confidenceBody, { values: list(confidence) }),
        `## ${t.schema.tracing}`, t.schema.tracingBody,
        t.schema.typesLink,
      ].join('\n\n'),
    },
    { slug: 'accuracy/numbers', text: t.accuracy, files: ['docs/accuracy.md'], content: `${t.accuracy.intro}\n\n${imported(accuracy)}` },
    { slug: 'accuracy/known-issues', text: t.issues, files: ['docs/known-issues.md'], content: `${t.issues.intro}\n\n${imported(issues)}` },
    { slug: 'project/changelog', text: t.changelog, files: ['CHANGELOG.md'], content: `${t.changelog.intro}\n\n${imported(changelog)}` },
  ];
};

for (const locale of ['en', 'ar']) {
  const t = JSON.parse(await readFile(path.join(root, 'scripts', 'i18n', `${locale}.json`), 'utf8'));
  for (const page of pages(t, locale)) {
    const file = path.join(root, 'src', 'content', 'docs', ...(locale === 'ar' ? ['ar'] : []), ...`${page.slug}.md`.split('/'));
    const front = `---\ntitle: ${JSON.stringify(page.text.title)}\ndescription: ${JSON.stringify(page.text.description)}\neditUrl: false\n---\n`;
    const source = fill(t.source, { ref, files: list(page.files) });
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, `${front}\n${page.content.trim()}\n\n---\n\n${source}\n`);
  }
}

console.log(`sync-mapit: wrote the generated pages from ${ref}`);
