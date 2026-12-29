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
  const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
  if (declaration === undefined) return { name, signature: name, summary, isType, props: [] };
  if (isType)
    return { name, signature: signatureOf(name, declaration), summary, isType, props: [] };

  if (ts.isClassDeclaration(declaration)) {
    const metadata = metadataOf(declaration);

    return {
      name,
      signature: name,
      ...(metadata?.selector === undefined ? {} : { selector: metadata.selector }),
      summary,
      isType,
      props: [...inputsOf(declaration, checker)].map(([alias, input]) =>
        propOf(input, alias, checker, declaration, packageDir),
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

/**
 * Every input an application can bind on a directive, by the name it binds: the
 * ones the class inherits, its own, and the ones its host directives expose.
 */
function inputsOf(
  declaration: ts.ClassDeclaration,
  checker: ts.TypeChecker,
): Map<string, ts.Symbol> {
  const [base] =
    declaration.heritageClauses?.find(({ token }) => token === ts.SyntaxKind.ExtendsKeyword)
      ?.types ?? [];
  const parent = base && classOf(checker.getTypeAtLocation(base));
  const inputs = parent === undefined ? new Map<string, ts.Symbol>() : inputsOf(parent, checker);

  const metadata = metadataOf(declaration);
  const type = checker.getTypeAtLocation(declaration);
  for (const { member, alias } of metadata?.inputs ?? []) {
    const input = type.getProperty(member);
    if (input !== undefined) inputs.set(alias, input);
  }

  for (const { directive, exposed } of metadata?.hosts ?? []) {
    const host = classOf(
      checker.getTypeAtLocation(directive.exprName).getConstructSignatures()[0]?.getReturnType(),
    );
    const own = host === undefined ? undefined : inputsOf(host, checker);
    for (const [name, alias] of exposed) {
      const input = own?.get(name);
      if (input !== undefined) inputs.set(alias, input);
    }
  }

  return inputs;
}

function classOf(type: ts.Type | undefined): ts.ClassDeclaration | undefined {
  const declaration = type?.getSymbol()?.valueDeclaration;

  return declaration !== undefined && ts.isClassDeclaration(declaration) ? declaration : undefined;
}

interface DirectiveMetadata {
  selector?: string;
  inputs: { member: string; alias: string }[];
  /** The host directives, each with the inputs it exposes: its name for one, and the public name. */
  hosts: { directive: ts.TypeQueryNode; exposed: [string, string][] }[];
}

/** What the Angular compiler wrote about a directive into the declaration of its class. */
function metadataOf(declaration: ts.ClassDeclaration): DirectiveMetadata | undefined {
  for (const { type } of declaration.members.filter(ts.isPropertyDeclaration)) {
    if (type === undefined || !ts.isTypeReferenceNode(type)) continue;
    if (!/(?:Directive|Component)Declaration$/.test(type.typeName.getText())) continue;

    const { 1: selector, 3: inputs, 8: hosts } = type.typeArguments ?? [];

    return {
      ...(selector !== undefined && ts.isLiteralTypeNode(selector)
        ? { selector: unquoted(selector.getText()) }
        : {}),
      inputs: fieldsOf(inputs).map(([member, value]) => ({
        member,
        alias: /"?alias"?: "([^"]+)"/.exec(value.getText())?.[1] ?? member,
      })),
      hosts: (hosts !== undefined && ts.isTupleTypeNode(hosts) ? hosts.elements : []).flatMap(
        (host) => {
          const { directive, inputs: exposed } = Object.fromEntries(fieldsOf(host));

          return directive !== undefined && ts.isTypeQueryNode(directive)
            ? [{ directive, exposed: fieldsOf(exposed).map(pairOf) }]
            : [];
        },
      ),
    };
  }

  return undefined;
}

function pairOf([name, value]: [string, ts.TypeNode]): [string, string] {
  return [name, unquoted(value.getText())];
}

/** The fields of an object type, by name. */
function fieldsOf(type: ts.TypeNode | undefined): [string, ts.TypeNode][] {
  if (type === undefined || !ts.isTypeLiteralNode(type)) return [];

  return type.members
    .filter(ts.isPropertySignature)
    .flatMap((field) =>
      field.type === undefined ? [] : [[unquoted(field.name.getText()), field.type]],
    );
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
  const signature = text
    .slice(start - declaration.getStart())
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/;$/, '');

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
