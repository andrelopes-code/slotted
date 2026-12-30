import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

/**
 * Angular pairs an input with the output of the same name plus `Change`, so
 * `[(value)]` compiles against any such output and writes whatever it emits.
 * Forty-three families emitted the change request there, and the binding put an
 * object in the application's signal without a word. The pair carries the plain
 * value; the request has its own output, named with `Request`.
 */

const root = join(import.meta.dirname, '../packages/angular');
const sources = globSync('*/src/**/*.ts', {
  cwd: root,
  exclude: (name) => /\.(spec|stories|docs)\.ts$/.test(name),
});

test('an output paired with an input emits the value, never the request', () => {
  const wrong = sources.flatMap((file) =>
    classes(readFileSync(join(root, file), 'utf8')).flatMap(({ name, body }) => {
      const inputs = new Set(
        [...body.matchAll(/readonly (\w+) = input\b[^;]*?(?:alias: '(\w+)'[^;]*)?;/g)].map(
          ([, field, alias]) => alias ?? field,
        ),
      );

      return [...body.matchAll(/readonly (\w+)Change = output<([^;]*)>\(/g)]
        .filter(([, field, payload]) => inputs.has(field) && /Request\b/.test(payload))
        .map(([, field]) => `${name}.${field}Change in ${file}`);
    }),
  );

  assert.deepEqual(wrong, []);
});

test('the request of a state a consumer holds is named after its change', () => {
  const wrong = sources.flatMap((file) =>
    classes(readFileSync(join(root, file), 'utf8')).flatMap(({ name, body }) => {
      const states = new Set(
        [...body.matchAll(/readonly (?:(\w+)Change = output|(\w+) = model)\b/g)].map(
          ([, paired, model]) => paired ?? model,
        ),
      );

      return [...body.matchAll(/readonly (\w+)Request = output</g)]
        .filter(([, field]) => states.has(field))
        .map(([, field]) => `${name}.${field}Request in ${file}`);
    }),
  );

  assert.deepEqual(wrong, []);
});

function classes(source) {
  return source
    .split(/^(?=export (?:abstract )?class |class )/m)
    .slice(1)
    .map((body) => ({ name: body.match(/class (\w+)/)[1], body }));
}
