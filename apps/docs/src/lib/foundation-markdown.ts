import type { CollectionEntry } from 'astro:content';

import { angularReader, familyDefaults, type FamilyDefaults } from './defaults';
import { sitePath } from './site';

/**
 * Build-time only: a foundation page as plain Markdown, for an agent that
 * reads `llms.txt`. The MDX body is served as written, with its imports
 * dropped, its components replaced by the Markdown they render, and its site
 * links pointed at the Markdown twin of each page.
 */
const FENCE = /^\s*(`{3,}|~{3,})/;
const IMPORT = /^import\s.+\sfrom\s+['"][^'"]+['"];?\s*$/;
/* A line an MDX file renders as a component or an expression: Markdown has no form for it. */
const JSX = /^\s*(<[A-Za-z]|\{)/;
const SITE_LINK = /\]\((\/[^)\s]*)\)/g;
/* The HTML pages served beside a Markdown twin of the same name. */
const MARKDOWN_TWIN = /^\/(foundations|(?:react|angular)\/components)\/([a-z0-9-]+)\/$/;

/** The components a foundation page may use, each with the Markdown it stands for. */
const COMPONENTS: Readonly<Record<string, () => string[]>> = {
  '<DefaultsReference />': defaultsReference,
};

export function foundationMarkdown(entry: CollectionEntry<'foundations'>): string {
  if (entry.body === undefined) throw new Error(`foundations/${entry.id}.mdx has no body`);

  const lines = [
    `<!-- index: ${sitePath('/llms.txt')} -->`,
    `# ${entry.data.title}`,
    '',
    `> ${entry.data.description}`,
    '',
  ];
  let fence: string | undefined;

  for (const [index, line] of entry.body.split('\n').entries()) {
    const marker = FENCE.exec(line)?.[1];
    if (fence !== undefined) {
      if (marker !== undefined && marker.startsWith(fence)) fence = undefined;
      lines.push(line);
      continue;
    }

    if (marker !== undefined) {
      fence = marker;
      lines.push(line);
      continue;
    }

    if (IMPORT.test(line)) continue;

    const component = COMPONENTS[line.trim()];
    if (component !== undefined) {
      lines.push(...component());
      continue;
    }

    if (JSX.test(line)) {
      throw new Error(
        `foundations/${entry.id}.mdx:${String(index + 1)}: "${line.trim()}" has no Markdown form`,
      );
    }

    if (line === '' && lines.at(-1) === '') continue;
    lines.push(line.replace(SITE_LINK, (_, href: string) => `](${markdownHref(href)})`));
  }

  if (fence !== undefined) throw new Error(`foundations/${entry.id}.mdx: unclosed ${fence} fence`);

  return `${lines.join('\n').trimEnd()}\n`;
}

/** The address an agent follows: the Markdown twin of a page that has one, the page otherwise. */
function markdownHref(href: string): string {
  const [path = '', fragment] = href.split('#');
  const twin = MARKDOWN_TWIN.exec(path);
  const target = twin ? `/${twin[1] ?? ''}/${twin[2] ?? ''}.md` : path;

  return sitePath(fragment === undefined ? target : `${target}#${fragment}`);
}

/** The Markdown of `DefaultsReference`: per family, its providers and readers, then its axes. */
function defaultsReference(): string[] {
  return familyDefaults().flatMap((entry) => [
    `### ${entry.title}`,
    '',
    '| Binding | Provider | Reader | Token | Page |',
    '| --- | --- | --- | --- | --- |',
    bindingRow(entry, 'react'),
    bindingRow(entry, 'angular'),
    '',
    '| Axis | Type | Default |',
    '| --- | --- | --- |',
    ...entry.axes.map(
      (axis) =>
        `| ${code(axis.name)}${axis.only ? ` (${axis.only} only)` : ''} ` +
        `| ${code(axis.type)} | ${code(axis.defaultValue)} |`,
    ),
    '',
  ]);
}

function bindingRow(entry: FamilyDefaults, binding: 'react' | 'angular'): string {
  const page = `[${entry.title}](${sitePath(`/${binding}/components/${entry.family}.md`)})`;

  if (binding === 'react') {
    const { provider, reader } = entry.react;

    return [
      '| React',
      provider ? code(provider) : '—',
      reader ? code(`${reader}()`) : '—',
      '—',
      `${page} |`,
    ].join(' | ');
  }

  return [
    '| Angular',
    code(`${entry.angular.provider}()`),
    code(angularReader(entry)),
    code(entry.angular.token),
    `${page} |`,
  ].join(' | ');
}

/* A pipe inside a table cell ends the cell, code span or not. */
function code(text: string): string {
  return `\`${text.replaceAll('|', '\\|')}\``;
}
