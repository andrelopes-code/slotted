import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export interface SiteExampleText {
  title: string;
  note: string;
}

export interface SiteSection {
  title: string;
  text: string;
}

export interface SitePage {
  description: string;
  /** Key: the example's id, as `<Example name>` writes it. */
  examples: ReadonlyMap<string, SiteExampleText>;
  /** The sections that show no example. */
  sections: readonly SiteSection[];
}

const FRONTMATTER = /^---\n([\s\S]*?)\n---\n/;
const DESCRIPTION = /^description: (['"]?)(.+)\1$/m;
const EXAMPLE = /<Example name="([^"]+)"[^>]*\/>/;
const LEAD = 'Basic';

/** The public page of a family, or nothing while the family has no page. */
export function loadSitePage(root: string, family: string): SitePage | undefined {
  const path = join(root, 'apps/docs/src/content/components', `${family}.mdx`);
  if (!existsSync(path)) return undefined;

  return parseSitePage(readFileSync(path, 'utf8'));
}

/**
 * What the public page of a family says about each example. The site shows an
 * example under a heading and a paragraph; without them, the same code reaches
 * an agent under its file name, and nothing says what it is for.
 */
export function parseSitePage(source: string): SitePage {
  const description = DESCRIPTION.exec(FRONTMATTER.exec(source)?.[1] ?? '')?.[2] ?? '';
  const [lead = '', ...parts] = source.replace(FRONTMATTER, '').split(/^#{2,3} /m);
  const examples = new Map<string, SiteExampleText>();
  const sections: SiteSection[] = [];

  const leadId = EXAMPLE.exec(lead)?.[1];
  if (leadId !== undefined) examples.set(leadId, { title: LEAD, note: description });

  for (const part of parts) {
    const end = part.indexOf('\n');
    const title = part.slice(0, end).trim();
    const pieces = part.slice(end).split(EXAMPLE);
    const text = pieces.filter((_, index) => index % 2 === 0).map(oneLine);
    const ids = pieces.filter((_, index) => index % 2 === 1);

    if (ids.length === 0 && text[0] !== '') sections.push({ title, text: text[0]! });

    for (const [index, id] of ids.entries()) {
      const after = index === ids.length - 1 ? text[index + 1]! : '';
      examples.set(id, {
        title: index === 0 ? title : `${title}: ${id.replaceAll('-', ' ')}`,
        note: [text[index] === '' ? text[0]! : text[index]!, after].filter(Boolean).join(' '),
      });
    }
  }

  return { description, examples, sections };
}

function oneLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}
