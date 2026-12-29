import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';

import { describe, expect, it } from 'vitest';

import { PACKAGE_DIR, readSurface } from './surface.ts';

const root = resolve(import.meta.dirname, '../../..');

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

  it('adds the inputs a directive inherits and the ones its host directives expose', () => {
    const exported = exportsOf(`
      declare namespace ng {
        type ɵɵDirectiveDeclaration<T, S, E, I, O, Q, C, A, H> = T;
        type InputSignal<T> = T;
      }
      declare class Axes {
        /** Where the content stands. */
        readonly place: ng.InputSignal<'start' | 'end'>;
        /** Not exposed by the part. */
        readonly hidden: ng.InputSignal<boolean>;
        static ɵdir: ng.ɵɵDirectiveDeclaration<Axes, never, never, { "place": { "alias": "align"; }; "hidden": { "alias": "hidden"; }; }, {}, never, never, true, never>;
      }
      declare class Base {
        /** How large the part is. */
        readonly size: ng.InputSignal<'sm' | 'md'>;
        static ɵdir: ng.ɵɵDirectiveDeclaration<Base, never, never, { "size": { "alias": "size"; }; }, {}, never, never, true, never>;
      }
      /** One part. */
      export declare class SlPart extends Base {
        static ɵdir: ng.ɵɵDirectiveDeclaration<SlPart, "[slPart]", never, {}, {}, never, never, true, [{ directive: typeof Axes; inputs: { "align": "partAlign"; }; outputs: {}; }]>;
      }
      export {};
    `);

    expect(exported.find(({ name }) => name === 'SlPart')?.props).toEqual([
      { name: 'size', type: "'sm' | 'md'", summary: 'How large the part is.' },
      { name: 'partAlign', type: "'start' | 'end'", summary: 'Where the content stands.' },
    ]);
  });

  it('tells a type from a value', () => {
    expect(exportsOf('export type Tone = "info";')).toMatchObject([{ name: 'Tone', isType: true }]);
  });

  it('writes a type with its definition, without the comments inside it', () => {
    const [options, tone] = exportsOf(`
      /** How a toast behaves. More about it. */
      export interface ToastOptions<T = string> extends Base {
        /** The milliseconds it stays. */
        duration?: number;
        readonly onClose: (value: T) => void;
      }
      export type Tone = 'info' | 'danger';
      interface Base {}
    `);

    expect(options).toMatchObject({
      signature:
        'ToastOptions<T = string> extends Base { duration?: number; readonly onClose: (value: T) => void; }',
      summary: 'How a toast behaves.',
    });
    expect(tone?.signature).toBe("Tone = 'info' | 'danger'");
  });
});

describe.each(['core', 'react', 'angular'] as const)('the published surface of %s', (name) => {
  it('says what every function, component and constant is for', () => {
    const undescribed = [...readSurface(PACKAGE_DIR(root, name))].flatMap(([specifier, exports]) =>
      exports
        .filter(({ isType, summary }) => !isType && summary === '')
        .map((each) => `${specifier}: ${each.name}`),
    );

    expect(undescribed).toEqual([]);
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
