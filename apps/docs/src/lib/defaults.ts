import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

import ts from 'typescript';

import { familyTitle } from './catalog';

/**
 * Build-time only: the defaults every family accepts from a provider, read
 * from the Angular sources, where the interface and the fallback sit beside
 * `provide<Family>Defaults`. The React names and the axes only one binding
 * has are read from `packages/react/src/<family>`.
 */
export interface DefaultsAxis {
  name: string;
  type: string;
  /** Source text of the fallback value; `—` when each member sets its own. */
  defaultValue: string;
  /** Set when only one binding accepts the axis. */
  only?: 'React' | 'Angular';
}

export interface FamilyDefaults {
  family: string;
  title: string;
  react: { provider?: string | undefined; reader?: string | undefined };
  angular: { provider: string; reader?: string | undefined; token: string };
  axes: DefaultsAxis[];
}

const repoRoot = resolve(process.cwd(), '../..');

/* A type longer than this reads as its alias name, which the family page explains. */
const TYPE_MEASURE = 100;
/* A default longer than this reads as the constant it is written as. */
const VALUE_MEASURE = 40;

export function familyDefaults(): FamilyDefaults[] {
  const angularRoot = resolve(repoRoot, 'packages/angular');

  return readdirSync(angularRoot)
    .sort()
    .map((family) => readFamily(family))
    .filter((entry): entry is FamilyDefaults => entry !== undefined);
}

/** The reader an Angular component calls, or the token itself for a family that exports no reader. */
export function angularReader(entry: FamilyDefaults): string {
  return entry.angular.reader ? `${entry.angular.reader}()` : `inject(${entry.angular.token})`;
}

function readFamily(family: string): FamilyDefaults | undefined {
  const angular = sources(resolve(repoRoot, 'packages/angular', family, 'src'));
  const provider = findProvider(angular);
  if (!provider) return undefined;

  const declarations = collect(angular);
  const react = sources(resolve(repoRoot, 'packages/react/src', family));
  const reactDeclarations = collect(react);
  const base = provider.name.replace(/^provide/, '');
  const angularAxes = readAxes(declarations, provider.typeName, provider.fallback);
  const reactAxes = reactDeclarations.interfaces.get(provider.typeName);

  return {
    family,
    title: familyTitle(family),
    react: {
      provider: exported(react, `${base}Provider`),
      reader: exported(react, `use${base}`),
    },
    angular: {
      provider: provider.name,
      reader: exported(angular, `inject${base}`),
      token: provider.token,
    },
    axes: mergeAxes(angularAxes, reactAxes, declarations),
  };
}

interface Provider {
  name: string;
  token: string;
  typeName: string;
  fallback: ts.Expression | undefined;
}

/** `provide<Family>Defaults`, the token it provides, the type it returns and its fallback. */
function findProvider(files: ts.SourceFile[]): Provider | undefined {
  for (const file of files) {
    for (const statement of file.statements) {
      if (!ts.isFunctionDeclaration(statement)) continue;

      const name = statement.name?.text;
      if (!name || !/^provide\w+Defaults$/.test(name)) continue;

      let token = '';
      let typeName = '';
      let fallback: ts.Expression | undefined;

      const visit = (node: ts.Node): void => {
        if (ts.isPropertyAssignment(node) && node.name.getText(file) === 'provide') {
          token ||= node.initializer.getText(file);
        }

        if (ts.isArrowFunction(node) && node.type && !typeName) {
          typeName = node.type.getText(file);
        }

        if (ts.isCallExpression(node) && node.expression.getText(file) === 'inheritDefaults') {
          fallback = node.arguments[1];
        }

        if (
          ts.isBinaryExpression(node) &&
          node.operatorToken.kind === ts.SyntaxKind.QuestionQuestionToken &&
          !fallback
        ) {
          fallback = node.right;
        }

        ts.forEachChild(node, visit);
      };

      visit(statement);

      return { name, token, typeName, fallback };
    }
  }

  return undefined;
}

interface Declarations {
  interfaces: Map<string, ts.PropertySignature[]>;
  aliases: Map<string, string>;
  constants: Map<string, ts.Expression>;
  file: Map<ts.Node, ts.SourceFile>;
}

function collect(files: ts.SourceFile[]): Declarations {
  const declarations: Declarations = {
    interfaces: new Map(),
    aliases: new Map(),
    constants: new Map(),
    file: new Map(),
  };

  for (const file of files) {
    for (const statement of file.statements) {
      if (ts.isInterfaceDeclaration(statement)) {
        const members = statement.members.filter(ts.isPropertySignature);
        members.forEach((member) => declarations.file.set(member, file));
        declarations.interfaces.set(statement.name.text, members);
      }

      if (ts.isTypeAliasDeclaration(statement)) {
        declarations.aliases.set(statement.name.text, statement.type.getText(file));
      }

      if (ts.isVariableStatement(statement)) {
        for (const declaration of statement.declarationList.declarations) {
          if (!declaration.initializer || !ts.isIdentifier(declaration.name)) continue;

          declarations.constants.set(declaration.name.text, declaration.initializer);
          declarations.file.set(declaration.initializer, file);
        }
      }
    }
  }

  return declarations;
}

function readAxes(
  declarations: Declarations,
  typeName: string,
  fallback: ts.Expression | undefined,
): DefaultsAxis[] {
  const members = declarations.interfaces.get(typeName) ?? [];
  const values = fallbackValues(declarations, fallback);

  return members.map((member) => {
    const file = declarations.file.get(member)!;
    const name = member.name.getText(file);

    return {
      name,
      type: typeText(declarations, member.type?.getText(file) ?? 'unknown'),
      defaultValue: values.get(name) ?? '—',
    };
  });
}

/** Each property of the fallback object, as source text, through spreads and constants. */
function fallbackValues(
  declarations: Declarations,
  expression: ts.Expression | undefined,
): Map<string, string> {
  const values = new Map<string, string>();
  const literal = resolveObject(declarations, expression);
  if (!literal) return values;

  const file = sourceOf(declarations, literal);

  for (const property of literal.properties) {
    if (ts.isSpreadAssignment(property)) {
      fallbackValues(declarations, property.expression).forEach((value, key) =>
        values.set(key, value),
      );
      continue;
    }

    if (ts.isPropertyAssignment(property)) {
      values.set(property.name.getText(file), valueText(declarations, property.initializer, file));
    }

    if (ts.isShorthandPropertyAssignment(property)) {
      values.set(property.name.text, property.name.text);
    }
  }

  return values;
}

function resolveObject(
  declarations: Declarations,
  expression: ts.Expression | undefined,
): ts.ObjectLiteralExpression | undefined {
  let current = expression;

  while (current) {
    if (ts.isParenthesizedExpression(current) || ts.isSatisfiesExpression(current)) {
      current = current.expression;
    } else if (ts.isAsExpression(current)) {
      current = current.expression;
    } else if (ts.isIdentifier(current)) {
      current = declarations.constants.get(current.text);
    } else {
      break;
    }
  }

  return current && ts.isObjectLiteralExpression(current) ? current : undefined;
}

function valueText(declarations: Declarations, value: ts.Expression, file: ts.SourceFile): string {
  if (ts.isIdentifier(value)) {
    const constant = declarations.constants.get(value.text);
    const text = constant?.getText(sourceOf(declarations, constant));
    if (text && text.length <= VALUE_MEASURE && !text.includes('\n')) return text;
  }

  const text = value.getText(file).replace(/\s+/g, ' ');

  return text.length <= VALUE_MEASURE ? text : value.getText(file).split(/[\s(]/)[0]!;
}

/**
 * An alias of this family written out, when it fits on one line: through
 * aliases of aliases, and `(typeof SIZES)[number]` over a constant tuple.
 */
function typeText(declarations: Declarations, type: string): string {
  let text = type.replace(/\s*\|\s*undefined$/, '').replace(/\s+/g, ' ');

  for (let hop = 0; hop < 3; hop += 1) {
    const next = declarations.aliases.get(text) ?? tupleUnion(declarations, text);
    const written = next?.replace(/\s+/g, ' ').replace(/^\| /, '');
    if (!written || written.length > TYPE_MEASURE) break;

    text = written;
  }

  return text;
}

function tupleUnion(declarations: Declarations, type: string): string | undefined {
  const name = /^\(typeof (\w+)\)\[number\]$/.exec(type)?.[1];
  let tuple = name === undefined ? undefined : declarations.constants.get(name);
  if (tuple && ts.isAsExpression(tuple)) tuple = tuple.expression;
  if (!tuple || !ts.isArrayLiteralExpression(tuple)) return undefined;

  const file = sourceOf(declarations, tuple);

  return tuple.elements.map((element) => element.getText(file)).join(' | ');
}

/** The Angular axes, then the axes only the React interface declares. */
function mergeAxes(
  angular: DefaultsAxis[],
  react: ts.PropertySignature[] | undefined,
  declarations: Declarations,
): DefaultsAxis[] {
  if (!react) return angular;

  const reactNames = new Set(react.map((member) => member.name.getText(member.getSourceFile())));
  const angularNames = new Set(angular.map((axis) => axis.name));
  const axes = angular.map((axis) =>
    reactNames.has(axis.name) ? axis : { ...axis, only: 'Angular' as const },
  );

  for (const member of react) {
    const file = member.getSourceFile();
    const name = member.name.getText(file);
    if (angularNames.has(name)) continue;

    axes.push({
      name,
      type: typeText(declarations, member.type?.getText(file) ?? 'unknown'),
      defaultValue: '—',
      only: 'React',
    });
  }

  return axes;
}

function sourceOf(declarations: Declarations, node: ts.Node): ts.SourceFile {
  return declarations.file.get(node) ?? node.getSourceFile();
}

function exported(files: ts.SourceFile[], name: string): string | undefined {
  const pattern = new RegExp(`export (function|const) ${name}\\b`);

  return files.some((file) => pattern.test(file.text)) ? name : undefined;
}

function sources(dir: string): ts.SourceFile[] {
  if (!existsSync(dir)) return [];

  return readdirSync(dir)
    .filter((name) => /\.tsx?$/.test(name) && !/\.(spec|test|stories|docs)\./.test(name))
    .map((name) => {
      const path = resolve(dir, name);

      return ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true);
    });
}
