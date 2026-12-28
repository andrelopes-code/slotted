import { readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

import ts from 'typescript';

import type { Binding } from './types.ts';

export interface ExportProp {
  name: string;
  type: string;
  summary: string;
  /** The family whose declarations hold the prop, when it is not the export's own. */
  from?: string;
}

export interface PackageExport {
  name: string;
  /** A function with its parameters and result, a constant with its type, anything else by name. */
  signature: string;
  /** The selector of an Angular directive or component. */
  selector?: string;
  /** The first sentence of the declaration's comment; empty when it has none. */
  summary: string;
  isType: boolean;
  props: readonly ExportProp[];
}

/** Key: the module specifier an application imports. */
export type Surface = ReadonlyMap<string, readonly PackageExport[]>;

/** Where the build of each package leaves the manifest it publishes. */
export const PACKAGE_DIR = (root: string, name: Binding | 'core'): string =>
  join(root, 'packages', name === 'angular' ? 'angular/dist' : name);

interface Manifest {
  name: string;
  exports: Readonly<Record<string, string | { types?: string }>>;
}

const DECLARATIONS = '/dist/types/';
const SENTENCE = /^.*?[.!?](?=\s+[^a-z\s]|\s*$)/;
const COMPONENT = /^[A-Z][a-z]/;
/* What every component of the framework takes, and the attributes a family writes for its own CSS. */
const NOT_A_PROP = /^(?:children|className|style|id|ref|render|type|tabIndex|data-.+|aria-.+)$/;

/**
 * Every name a built package publishes, read from the declarations its manifest
 * exports, in `packageDir`. The reference pages are written by hand; this is
 * what they are held against, so a name nobody documented is still listed.
 */
export function readSurface(packageDir: string): Surface {
  const manifest = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf8')) as Manifest;
  const files = new Map<string, string>();
  for (const [subpath, target] of Object.entries(manifest.exports))
    if (typeof target !== 'string' && target.types !== undefined && subpath !== '.')
      files.set(`${manifest.name}${subpath.slice(1)}`, join(packageDir, target.types));

  const program = ts.createProgram([...files.values()], {
    jsx: ts.JsxEmit.ReactJSX,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    types: [],
    noEmit: true,
    skipLibCheck: true,
    paths: {
      '@slotted/angular/*': [join(packageDir, 'types/slotted-angular-*.d.ts')],
    },
  });
  const checker = program.getTypeChecker();

  return new Map(
    [...files].map(([specifier, file]) => {
      const module = checker.getSymbolAtLocation(program.getSourceFile(file)!);
      const symbols = module === undefined ? [] : checker.getExportsOfModule(module);

      return [specifier, symbols.map((symbol) => readExport(symbol, checker, packageDir))];
    }),
  );
}

function readExport(
  exported: ts.Symbol,
  checker: ts.TypeChecker,
  packageDir: string,
): PackageExport {
  const { name } = exported;
  const symbol =
    exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
  const summary = summaryOf(symbol, checker);
  const isType = (symbol.flags & ts.SymbolFlags.Value) === 0;
  const declaration = symbol.valueDeclaration;
  if (isType || declaration === undefined)
    return { name, signature: name, summary, isType, props: [] };

  if (ts.isClassDeclaration(declaration)) {
    const metadata = directiveOf(declaration);
    const members = checker.getPropertiesOfType(checker.getDeclaredTypeOfSymbol(symbol));

    return {
      name,
      signature: name,
      ...(metadata?.selector === undefined ? {} : { selector: metadata.selector }),
      summary,
      isType,
      props: (metadata?.inputs ?? []).flatMap(({ member, alias }) =>
        members
          .filter((each) => each.name === member)
          .map((input) => propOf(input, alias, checker, declaration, packageDir)),
      ),
    };
  }

  const props = COMPONENT.test(name) ? componentProps(symbol, declaration, checker) : undefined;
  if (props !== undefined)
    return {
      name,
      signature: name,
      summary,
      isType,
      props: props.map((prop) => propOf(prop, prop.name, checker, declaration, packageDir)),
    };

  return { name, signature: signatureOf(name, declaration), summary, isType, props: [] };
}

/** The first sentence of a comment, on one line. */
function summaryOf(symbol: ts.Symbol, checker: ts.TypeChecker): string {
  const text = oneLine(ts.displayPartsToString(symbol.getDocumentationComment(checker)));

  return SENTENCE.exec(text)?.[0] ?? text;
}

/** The selector and the inputs the Angular compiler wrote into a class's declaration. */
function directiveOf(
  declaration: ts.ClassDeclaration,
): { selector?: string; inputs: { member: string; alias: string }[] } | undefined {
  for (const { type } of declaration.members.filter(ts.isPropertyDeclaration)) {
    if (type === undefined || !ts.isTypeReferenceNode(type)) continue;
    if (!/(?:Directive|Component)Declaration$/.test(type.typeName.getText())) continue;

    const [, selector, , inputs] = type.typeArguments ?? [];
    const members: readonly ts.TypeElement[] =
      inputs !== undefined && ts.isTypeLiteralNode(inputs) ? inputs.members : [];

    return {
      ...(selector !== undefined && ts.isLiteralTypeNode(selector)
        ? { selector: unquoted(selector.getText()) }
        : {}),
      inputs: members.filter(ts.isPropertySignature).map((input) => {
        const member = unquoted(input.name.getText());
        const alias = /"?alias"?: "([^"]+)"/.exec(input.type?.getText() ?? '')?.[1];

        return { member, alias: alias ?? member };
      }),
    };
  }

  return undefined;
}

/** The props a React component declares in a Slotted package, or nothing when it is no component. */
function componentProps(
  symbol: ts.Symbol,
  declaration: ts.Declaration,
  checker: ts.TypeChecker,
): ts.Symbol[] | undefined {
  const [signature] = checker.getTypeOfSymbolAtLocation(symbol, declaration).getCallSignatures();
  if (signature === undefined) return undefined;

  const [parameter] = signature.getParameters();
  if (parameter === undefined) return [];

  const type = checker.getTypeOfSymbolAtLocation(parameter, declaration);
  const branches = type.isUnion() ? type.types : [type];
  const props = new Map<string, ts.Symbol>();
  for (const prop of branches.flatMap((branch) => checker.getPropertiesOfType(branch)))
    if (!props.has(prop.name) && !NOT_A_PROP.test(prop.name) && isPublished(prop))
      props.set(prop.name, prop);

  return [...props.values()];
}

/** Declared by a Slotted package, rather than by React, the DOM or a dependency. */
function isPublished(symbol: ts.Symbol): boolean {
  const file = symbol.declarations?.[0]?.getSourceFile().fileName ?? '';

  return file.includes(DECLARATIONS) && !file.includes('/node_modules/');
}

function propOf(
  symbol: ts.Symbol,
  name: string,
  checker: ts.TypeChecker,
  owner: ts.Declaration,
  packageDir: string,
): ExportProp {
  const declaration = symbol.declarations?.[0];
  const declared =
    declaration !== undefined && (declaration as ts.PropertySignature).type !== undefined
      ? inputType((declaration as ts.PropertySignature).type!).getText()
      : checker.typeToString(checker.getTypeOfSymbolAtLocation(symbol, owner));
  const from = familyOf(declaration, packageDir);

  return {
    name,
    type: withoutImports(oneLine(declared)),
    summary: summaryOf(symbol, checker),
    ...(from === undefined || from === familyOf(owner, packageDir) ? {} : { from }),
  };
}

/** What an application writes to an input: the value inside the signal that holds it. */
function inputType(type: ts.TypeNode): ts.TypeNode {
  return ts.isTypeReferenceNode(type) && /(?:Input|Model)Signal/.test(type.typeName.getText())
    ? (type.typeArguments?.[0] ?? type)
    : type;
}

/** The family a declaration belongs to: a directory in React, a file name in Angular. */
function familyOf(declaration: ts.Declaration | undefined, packageDir: string): string | undefined {
  const file = declaration?.getSourceFile().fileName ?? '';
  const path = relative(packageDir, file);
  if (path.startsWith('..')) return undefined;

  return (
    /^types\/slotted-angular-([a-z0-9-]+)\.d\.ts$/.exec(path)?.[1] ??
    /^dist\/types\/([a-z0-9-]+)\//.exec(path)?.[1]
  );
}

function signatureOf(name: string, declaration: ts.Declaration): string {
  const text = declaration.getText();
  const start = (declaration as ts.NamedDeclaration).name?.getStart() ?? declaration.getStart();
  const signature = text.slice(start - declaration.getStart()).replace(/;$/, '');

  return withoutImports(oneLine(signature)) || name;
}

function withoutImports(text: string): string {
  return text.replace(/import\("[^"]+"\)\./g, '').replace(/\b_?angular_core\./g, '');
}

function oneLine(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function unquoted(text: string): string {
  return text.replace(/^['"]|['"]$/g, '');
}
