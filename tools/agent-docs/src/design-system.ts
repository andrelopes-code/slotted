import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';

import {
  componentName,
  componentReadme,
  loadFamilyDocs,
  previewHtml,
  renderExamples,
} from './design-system-components.ts';
import { designTokens, loadFlatTheme, type FontFile } from './design-system-tokens.ts';
import { loadTokenSource } from './tokens.ts';

/**
 * Writes the Design System export into `<out>/project/`: the files a system
 * made from Claude's Design System type keeps, generated from the repository.
 * Read by the type: `tokens.json`, `README.md`, `components/<Comp>/README.md`
 * and `preview.html`, `components/bundle.css`, `fonts/`, the cover and the
 * index `design-system.json`.
 */
export interface DesignSystemReport {
  files: string[];
  dropped: string[];
  withoutPreview: string[];
  renderErrors: Map<string, string>;
}

interface System {
  url: string;
  title: string;
  namespace: string;
  createdAt: string;
  description: string;
}

/** The schemes an artboard states. The fourth, `system`, follows the device of a reader. */
const SCHEMES = ['light', 'dark', 'high-contrast'];
const FONTS: readonly { from: string; font: FontFile }[] = [
  {
    from: 'apps/docs/node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
    font: {
      family: 'Geist Variable',
      file: 'fonts/geist-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  },
  {
    from: 'apps/docs/node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2',
    font: {
      family: 'Geist Mono Variable',
      file: 'fonts/geist-mono-latin-wght-normal.woff2',
      weight: '100 900',
      style: 'normal',
    },
  },
];

export async function buildDesignSystem({
  root,
  out,
  ref,
  at,
  by,
}: {
  root: string;
  out: string;
  /** `main@<short sha>`. */
  ref: string;
  /** ISO-8601 time of this export. */
  at: string;
  by: string;
}): Promise<DesignSystemReport> {
  if (basename(out) !== 'design-system')
    throw new Error(`refusing to empty ${out}: its name must be "design-system"`);
  rmSync(out, { recursive: true, force: true });
  const project = join(out, 'project');
  const files: string[] = [];
  const write = (path: string, text: string) => {
    mkdirSync(dirname(join(project, path)), { recursive: true });
    writeFileSync(join(project, path), text);
    files.push(path);
  };
  const source = join(root, 'tools/agent-docs/content/design-system');
  const system = JSON.parse(readFileSync(join(source, 'system.json'), 'utf8')) as System;

  for (const { from, font } of FONTS) {
    mkdirSync(join(project, 'fonts'), { recursive: true });
    copyFileSync(join(root, from), join(project, font.file));
    files.push(font.file);
  }
  const { tokens, dropped } = designTokens({
    source: loadTokenSource(root),
    flat: await loadFlatTheme(root),
    meta: { ref, synced: at.slice(0, 10) },
    fonts: FONTS.map(({ font }) => font),
  });
  write('tokens.json', `${JSON.stringify(tokens, null, 2)}\n`);
  write(
    'README.md',
    `${readFileSync(join(source, 'README.md'), 'utf8')}\n${consumingSection(system.namespace)}`,
  );

  const docsDir = join(root, 'packages/react/dist/docs');
  const families = readdirSync(docsDir)
    .filter((file) => file.endsWith('.json'))
    .map((file) => loadFamilyDocs(docsDir, file.slice(0, -'.json'.length)))
    .sort((a, b) => a.family.localeCompare(b.family));
  const { markup, errors } = await renderExamples(
    root,
    new Map(families.flatMap((docs) => (docs.example ? [[docs.family, docs.example]] : []))),
  );
  for (const docs of families) {
    const name = componentName(docs.family);
    write(`components/${name}/README.md`, componentReadme(docs, docsDir));
    const html = markup.get(docs.family);
    if (html !== undefined) write(`components/${name}/preview.html`, previewHtml(html, docs.group));
  }
  const css = bundle(
    readFileSync(join(root, 'packages/themes/dist/default.css'), 'utf8'),
    readFileSync(join(root, 'packages/react/dist/styles.css'), 'utf8'),
  );
  if (/<\/style/i.test(css)) throw new Error('components/bundle.css holds "</style"');
  write('components/bundle.css', css);
  write('components/Cover/preview.html', readFileSync(join(source, 'cover.html'), 'utf8'));

  const withoutPreview = families
    .filter((docs) => !markup.has(docs.family))
    .map((docs) => docs.family);
  write(
    'design-system.json',
    `${JSON.stringify(
      {
        v: 3,
        layout: 'files',
        createdOnFiles: { v: 1, at: system.createdAt },
        title: system.title,
        namespace: system.namespace,
        libraries: [],
        sections: {},
        groups: [],
        assetGroups: {},
        blobs: {},
        docs: { readme: 'project/README.md', sections: [] },
        lastChange: {
          by,
          at,
          via: `GitHub · andrelopes-code/slotted@${ref.split('@')[1]}`,
          note: `${families.length} families, ${markup.size} with a preview; ${tokens.color.tokens.length} colors in three schemes`,
        },
      },
      null,
      2,
    )}\n`,
  );
  return { files, dropped, withoutPreview, renderErrors: errors };
}

/**
 * The theme and the stylesheet of every family in one sheet, which the type caps
 * at 2 MiB. The theme ships indented, and a family states a fallback for a page
 * without a theme: neither has a use here, where the two are always together.
 */
export function bundle(theme: string, styles: string): string {
  return [
    withoutSystemScheme(theme).replace(/\n\s+/g, '\n'),
    withoutFallbacks(styles, heldNames(theme)),
  ].join('\n');
}

function withoutSystemScheme(theme: string): string {
  let out = '';
  let at = 0;
  for (const { 0: opening, index } of theme.matchAll(/@scope \([^{]*\{/g)) {
    if (!opening.includes('[data-slotted-scheme="system"]')) continue;

    out += theme.slice(at, index);
    at = afterClosing(theme, index + opening.length, '{', '}');
  }

  return out + theme.slice(at);
}

/**
 * The variables an artboard always holds: those of the theme itself, and those
 * every scheme declares, because an artboard states its scheme.
 */
function heldNames(theme: string): Set<string> {
  const own = namesOf(/\[data-slotted-theme="default"\] \{([^}]*)\}/.exec(theme)?.[1]);
  const [first, ...others] = SCHEMES.map((scheme) =>
    namesOf(
      new RegExp(
        `@scope \\(\\[data-slotted-theme="default"\\]\\[data-slotted-scheme="${scheme}"\\][^{]*\\{[^{]*\\{([^}]*)\\}`,
      ).exec(theme)?.[1],
    ),
  );
  const inEvery = [...first!].filter((name) => others.every((names) => names.has(name)));

  return new Set([...own, ...inEvery]);
}

function namesOf(block = ''): Set<string> {
  return new Set(block.match(/--slotted-[\w-]+(?=:)/g));
}

function withoutFallbacks(css: string, held: ReadonlySet<string>): string {
  let out = '';
  let at = 0;
  for (const { 0: opening, 1: name, index } of css.matchAll(/var\((--slotted-[\w-]+),/g)) {
    if (index < at || !held.has(name!)) continue;

    out += `${css.slice(at, index)}var(${name!})`;
    at = afterClosing(css, index + opening.length);
  }

  return out + css.slice(at);
}

/** The index after the bracket that closes the function or the block `from` stands in. */
function afterClosing(css: string, from: number, open = '(', close = ')'): number {
  let depth = 1;
  let at = from;
  while (depth > 0 && at < css.length) {
    if (css[at] === open) depth += 1;
    if (css[at] === close) depth -= 1;
    at += 1;
  }

  return at;
}

/**
 * The book's last section: what a Design canvas copies and loads to draw the
 * families. The canvas runs React 18 and `@slotted/react` needs React 19.2, so
 * the system ships no script and the families are drawn as their markup.
 */
function consumingSection(namespace: string): string {
  const fonts = FONTS.map(
    ({ font }) =>
      `- \`${font.file}\`: \`@font-face\` named \`${font.family}\`, weight \`${font.weight}\`.`,
  );

  return [
    '## Consuming this system',
    '',
    `The namespace \`${namespace}\` names no script: a family is drawn as the markup of its preview, styled by the stylesheet of the library.`,
    '',
    '- Copy `components/bundle.css` and link it in every artboard. It holds every `--slotted-*` variable in `light`, `dark` and `high-contrast`, without the `system` scheme, and the stylesheet of every family.',
    '- Copy the two font files and declare each one in the artboard:',
    ...fonts.map((line) => `  ${line}`),
    '- Put `data-slotted-theme="default"` and `data-slotted-scheme="light"` (or `dark`, `high-contrast`) on the root element of the artboard. No variable resolves outside that element.',
    '- Draw a family by copying the markup of its `components/<Family>/preview.html`, with every `data-ui` and `data-part` attribute kept. An axis of its Props table, such as `tone`, `variant` or `size`, is the `data-` attribute of the same name on the root part; set it to a value the table lists.',
    '- Never restyle a part with CSS. Lay out the screen around the families with the space, color and type variables above.',
    '- The markup is static. Opening, hover and keyboard behavior belong to the React and Angular packages.',
    '',
  ].join('\n');
}
