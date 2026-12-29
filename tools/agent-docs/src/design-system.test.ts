import { mkdtempSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { buildDesignSystem, bundle } from './design-system.ts';

/** Reads the React build: run after `pnpm --filter @slotted/react build`. */
const root = resolve(import.meta.dirname, '../../..');
const args = { root, ref: 'main@0000000', at: '2026-10-16T00:00:00Z', by: 'Test' };

function tree(dir: string): Map<string, Buffer> {
  const files = new Map<string, Buffer>();
  const walk = (current: string) => {
    for (const entry of readdirSync(current)) {
      const path = join(current, entry);
      if (statSync(path).isDirectory()) walk(path);
      else files.set(relative(dir, path), readFileSync(path));
    }
  };
  walk(dir);
  return files;
}

describe('buildDesignSystem', async () => {
  const out = join(mkdtempSync(join(tmpdir(), 'ds-')), 'design-system');
  const report = await buildDesignSystem({ ...args, out });
  const files = tree(join(out, 'project'));
  const text = (path: string) => files.get(path)!.toString('utf8');

  it('writes the index with its marker, the tokens, the book and the cover', () => {
    const index = JSON.parse(text('design-system.json')) as Record<string, unknown>;
    expect(index).toMatchObject({
      v: 3,
      layout: 'files',
      title: 'Slotted',
      createdOnFiles: { v: 1 },
      docs: { readme: 'project/README.md', sections: [] },
    });
    expect(JSON.parse(text('tokens.json'))).toMatchObject({ name: 'Slotted', version: 1 });
    expect(text('README.md')).toContain('## Color');
    expect(text('components/Cover/preview.html').split('\n')[0]).toBe(
      '<!-- @dsCard height=288 -->',
    );
  });

  it('ends the book with what a design canvas loads to draw the families', () => {
    const book = text('README.md');
    const consuming = book.slice(book.indexOf('## Consuming this system'));

    expect(book).toContain('\n## Consuming this system\n');
    for (const path of [
      'components/bundle.css',
      'fonts/geist-latin-wght-normal.woff2',
      'fonts/geist-mono-latin-wght-normal.woff2',
    ]) {
      expect(files.has(path), path).toBe(true);
      expect(consuming).toContain(`\`${path}\``);
    }
    expect(consuming).toContain('data-slotted-theme="default"');
    expect(consuming).toContain('`components/<Family>/preview.html`');
  });

  it('gives every family guidelines, and a preview where an example renders', () => {
    const families = readdirSync(join(root, 'packages/react/dist/docs')).filter((file) =>
      file.endsWith('.json'),
    );
    const readmes = [...files.keys()].filter((path) =>
      /^components\/[A-Za-z0-9]+\/README\.md$/.test(path),
    );
    expect(readmes).toHaveLength(families.length);
    const previews = [...files.keys()].filter((path) =>
      /^components\/[A-Za-z0-9]+\/preview\.html$/.test(path),
    );
    expect(previews.length + report.withoutPreview.length).toBe(families.length + 1);
    expect([...report.renderErrors]).toEqual([]);
  });

  it('keeps within the caps of the type', () => {
    expect(files.size).toBeLessThanOrEqual(1008);
    const over = [...files].filter(([path, bytes]) => {
      if (path === 'components/bundle.css') return bytes.length > 2 * 1024 * 1024;
      if (path.endsWith('/README.md')) return bytes.length > 64 * 1024;
      if (path.endsWith('/preview.html')) return bytes.length > 256 * 1024;
      if (path === 'tokens.json') return bytes.length > 512 * 1024;
      return false;
    });
    expect(over.map(([path]) => path)).toEqual([]);
  });

  it('writes the same files for the same commit', async () => {
    const again = join(mkdtempSync(join(tmpdir(), 'ds-')), 'design-system');
    await buildDesignSystem({ ...args, out: again });
    const second = tree(join(again, 'project'));
    expect([...second.keys()].sort()).toEqual([...files.keys()].sort());
    for (const [path, bytes] of files) expect(second.get(path)!.equals(bytes), path).toBe(true);
  });
});

describe('the bundle of the design system', () => {
  it('leaves out the fallback of a variable the theme always holds, and no other', () => {
    const css = bundle(
      '[data-slotted-theme="default"] {\n    --slotted-space-1: 2px;\n}\n',
      'a{gap:var(--slotted-space-1,.125rem);color:var(--slotted-text,CanvasText);margin:var(--slotted-tag-gap,var(--slotted-space-1,2px))}',
    );

    expect(css).toContain('gap:var(--slotted-space-1);');
    expect(css).toContain('color:var(--slotted-text,CanvasText);');
    expect(css).toContain('margin:var(--slotted-tag-gap,var(--slotted-space-1))');
    expect(css).toContain('\n--slotted-space-1: 2px;');
  });

  it('leaves out the fallback of a color every scheme holds, because an artboard states its scheme', () => {
    const scheme = (name: string, more = '') =>
      `@scope ([data-slotted-theme="default"][data-slotted-scheme="${name}"]) to ([x]) {\n:scope,\n[data-slotted-seeds] {\n--slotted-text: #111;${more}\n}\n}\n`;
    const css = bundle(
      ['light', 'dark', 'high-contrast'].map((name) => scheme(name)).join('') +
        scheme('system', '--slotted-glow: red;'),
      'a{color:var(--slotted-text,rgb(from red r g b));fill:var(--slotted-tag-color,var(--slotted-text,Mark));stroke:var(--slotted-glow,none)}',
    );

    expect(css).toContain('color:var(--slotted-text);');
    expect(css).toContain('fill:var(--slotted-tag-color,var(--slotted-text));');
    expect(css).toContain('stroke:var(--slotted-glow,none)');
  });

  it('leaves out the scheme that follows the device, because an artboard states one of the three', () => {
    const scope = (name: string) =>
      `@scope ([data-slotted-theme="default"][data-slotted-scheme="${name}"]) to ([x]) {\n:scope {\n--slotted-text: ${name};\n}\n}\n`;
    const css = bundle(
      `${scope('light')}${scope('system')}@media (prefers-color-scheme: dark) {\n${scope('system')}}\n${scope('dark')}`,
      'a{color:red}',
    );

    expect(css).toContain('--slotted-text: light;');
    expect(css).toContain('--slotted-text: dark;');
    expect(css).not.toContain('system');
    expect(css.split('{')).toHaveLength(css.split('}').length);
  });
});
