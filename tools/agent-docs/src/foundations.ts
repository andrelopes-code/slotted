import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { DOCS_DIR, type Binding } from './types.ts';

/** A page of `apps/docs/src/content/foundations`, as the package ships it in `foundations/`. */
export interface Foundation {
  name: string;
  title: string;
  description: string;
  content: string;
}

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;
const FENCED = /(^```[\s\S]*?^```$)/m;
const IMPORT = /^import\s.+\sfrom\s+'[^']+';\n/gm;
const COMPONENT = /^\s*(?:<[A-Za-z]|\{).*/m;
const LINK = /\]\((\/[^)#\s]*)(#[^)\s]*)?\)/g;
/* The table is as long as every family page together, and each page holds its own part of it. */
const DEFAULTS_REFERENCE = '<DefaultsReference />';
const DEFAULTS_TEXT =
  "The rows of a family are in the `Axes and defaults` section of its page, `../<family>.md`, and its provider and reader are among the page's exports.";

/** Setup, configuration, language, theming and styling: what no family page says. */
export function loadFoundations(root: string, binding: Binding): Foundation[] {
  const dir = join(root, 'apps/docs/src/content/foundations');

  return readdirSync(dir)
    .filter((file) => file.endsWith('.mdx'))
    .sort()
    .map((file) =>
      parseFoundation(
        file.slice(0, -'.mdx'.length),
        readFileSync(join(dir, file), 'utf8'),
        binding,
      ),
    );
}

export function parseFoundation(name: string, source: string, binding: Binding): Foundation {
  const [header = '', frontmatter = ''] = FRONTMATTER.exec(source) ?? [];
  const field = (key: string) =>
    (new RegExp(`^${key}: *(.+)$`, 'm').exec(frontmatter)?.[1] ?? '').replace(
      /^(['"])(.*)\1$/,
      '$2',
    );
  const title = field('title');
  const description = field('description');
  const body = ofBinding(source.slice(header.length), binding)
    .split(FENCED)
    .map((part) => (part.startsWith('```') ? part : packaged(name, part)))
    .join('')
    .replaceAll(`${DOCS_DIR[binding]}/`, '../')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return {
    name,
    title,
    description,
    content: ['<!-- index: ../index.md -->', `# ${title}`, '', description, '', body, ''].join(
      '\n',
    ),
  };
}

/** The body without the sections headed by the name of the other framework. */
function ofBinding(body: string, binding: Binding): string {
  const other = binding === 'react' ? 'Angular' : 'React';
  let level = 0;
  let isFenced = false;

  return body
    .split('\n')
    .filter((line) => {
      if (line.startsWith('```')) isFenced = !isFenced;

      const [, hashes, title] = (isFenced ? null : /^(#+) (.+)$/.exec(line)) ?? [];
      if (hashes !== undefined && (level === 0 || hashes.length <= level))
        level = title === other ? hashes.length : 0;

      return level === 0;
    })
    .join('\n');
}

/** The text between two code blocks, with nothing left that only the site can render or open. */
function packaged(name: string, text: string): string {
  const markdown = text.replace(IMPORT, '').replace(DEFAULTS_REFERENCE, DEFAULTS_TEXT);
  const component = COMPONENT.exec(markdown)?.[0];
  if (component !== undefined)
    throw new Error(`foundations/${name}.mdx: "${component.trim()}" has no Markdown form`);

  return markdown.replace(LINK, (_, path: string, fragment = '') => {
    const [, foundation] = /^\/foundations\/([a-z-]+)\/$/.exec(path) ?? [];
    const [, family] = /^\/(?:react|angular)\/components\/([a-z0-9-]+)\/$/.exec(path) ?? [];
    if (foundation !== undefined) return `](./${foundation}.md${fragment})`;
    if (family !== undefined) return `](../${family}.md${fragment})`;
    if (/^\/(?:react|angular)\/tokens\.md$/.test(path)) return `](../tokens.md${fragment})`;

    throw new Error(`foundations/${name}.mdx: the package holds no page for ${path}`);
  });
}
