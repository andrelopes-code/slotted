import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { readSurface } from './surface.ts';

describe('readSurface', () => {
  it('reads each subpath the manifest exports, and no stylesheet', () => {
    const surface = readSurface(
      packageOf({
        './toast': ['toast/index.d.ts', 'export declare const LIMIT = 3;'],
        './styles.css': ['styles.css', ''],
      }),
    );

    expect([...surface.keys()]).toEqual(['@slotted/fixture/toast']);
  });

  it('writes a function with its parameters and its result, and the first sentence about it', () => {
    const [hook] = exportsOf(`
      /** The store of the nearest region, as \`e.g.\` a page. It throws
       * outside one. */
      export declare function useToaster(options: { limit: number }): string;
    `);

    expect(hook).toMatchObject({
      name: 'useToaster',
      signature: 'useToaster(options: { limit: number }): string',
      summary: 'The store of the nearest region, as `e.g.` a page.',
      isType: false,
    });
  });

  it('follows a re-export to the declaration', () => {
    const surface = readSurface(
      packageOf(
        { './toast': ['toast/index.d.ts', "export { LIMIT } from './limit.js';"] },
        { 'toast/limit.d.ts': '/** The most toasts on screen. */\nexport declare const LIMIT: 3;' },
      ),
    );

    expect(surface.get('@slotted/fixture/toast')).toMatchObject([
      { name: 'LIMIT', signature: 'LIMIT: 3', summary: 'The most toasts on screen.' },
    ]);
  });

  it('writes a component by its name, with the props the package declares', () => {
    const [toast] = exportsOf(`
      interface ToastProps {
        /** Ends the toast by itself. */
        duration?: number | undefined;
        children?: string;
        className?: string;
        'data-part'?: 'root';
      }
      export declare function Toast(props: ToastProps): object;
    `);

    expect(toast?.signature).toBe('Toast');
    expect(toast?.props).toEqual([
      { name: 'duration', type: 'number | undefined', summary: 'Ends the toast by itself.' },
    ]);
  });

  it('reads the props of every branch of a union', () => {
    const [field] = exportsOf(
      'export declare function Field(props: { value: string } | { items: number }): object;',
    );

    expect(field?.props.map((prop) => prop.name)).toEqual(['value', 'items']);
  });

  it('names the family a prop comes from when another one declares it', () => {
    const surface = readSurface(
      packageOf(
        {
          './context-menu': [
            'context-menu/index.d.ts',
            "import type { MenuProps } from '../menu/index.js';\nexport declare function ContextMenu(props: MenuProps): object;",
          ],
        },
        { 'menu/index.d.ts': 'export interface MenuProps { portal?: boolean }' },
      ),
    );

    expect(surface.get('@slotted/fixture/context-menu')?.[0]?.props).toEqual([
      { name: 'portal', type: 'boolean', summary: '', from: 'menu' },
    ]);
  });

  it('writes a directive with its selector, and its inputs as props', () => {
    const [part] = exportsOf(`
      declare namespace ng {
        type ɵɵDirectiveDeclaration<T, S, E, I, O, Q, C, A> = T;
        type InputSignal<T> = T;
      }
      /** One part. */
      export declare class SlPart {
        /** How the part is drawn. */
        readonly tone: ng.InputSignal<'info' | 'danger'>;
        static ɵdir: ng.ɵɵDirectiveDeclaration<SlPart, "[slPart]", never, { "tone": { "alias": "slTone"; "required": false; "isSignal": true; }; }, {}, never, never, true>;
      }
      export {};
    `);

    expect(part).toMatchObject({ signature: 'SlPart', selector: '[slPart]', summary: 'One part.' });
    expect(part?.props).toEqual([
      { name: 'slTone', type: "'info' | 'danger'", summary: 'How the part is drawn.' },
    ]);
  });

  it('tells a type from a value', () => {
    expect(exportsOf('export type Tone = "info";')).toMatchObject([{ name: 'Tone', isType: true }]);
  });
});

function exportsOf(source: string) {
  const surface = readSurface(packageOf({ './toast': ['toast/index.d.ts', source] }));

  return surface.get('@slotted/fixture/toast')!;
}

/** A package on disk: per subpath, its declaration file and that file's text. */
function packageOf(
  subpaths: Record<string, readonly [string, string]>,
  others: Record<string, string> = {},
): string {
  const dir = mkdtempSync(join(tmpdir(), 'surface-'));
  const exports = Object.fromEntries(
    Object.entries(subpaths).map(([subpath, [file]]) => [
      subpath,
      file.endsWith('.css') ? `./dist/${file}` : { types: `./dist/types/${file}` },
    ]),
  );
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ name: '@slotted/fixture', exports }));

  const files = { ...Object.fromEntries(Object.values(subpaths)), ...others };
  for (const [file, text] of Object.entries(files)) {
    const path = join(dir, 'dist/types', file);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }

  return dir;
}
