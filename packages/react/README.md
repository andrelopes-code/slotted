# @slotted/react

React components for Slotted, a UI library for product web applications.

This package is a `0.x` beta. Its public API changes between beta releases without deprecation.

## Install

```sh
npm install @slotted/react @slotted/core @slotted/theme @slotted/themes
```

`react` `>=19.2.0 <20` is a peer dependency. `@slotted/react/chart` also requires `echarts` `^6.1.0`, and `@slotted/react/phone-field` requires `libphonenumber-js` `^1.13.18`; the root entry `@slotted/react` leaves these two families out.

## Use

Load one theme and the stylesheet of every family once, in the entry module, then import each component from its subpath:

```tsx
// main.tsx
import '@slotted/themes/default.css';
import '@slotted/react/styles.css';
```

```tsx
import { Button } from '@slotted/react/button';

export function Actions() {
  return <Button>Save</Button>;
}
```

Name the theme and the scheme on `<html>`; without them no token has a value:

```html
<html lang="en" data-slotted-theme="default" data-slotted-scheme="light"></html>
```

The modules import no stylesheet, so server rendering and test runners load them unbundled. `@slotted/react/styles.css` weighs 1.77 MB, 216 KB with gzip. An application that renders a few families imports `@slotted/react/<family>/styles.css` for each one instead; a family's sheet holds the families it renders inside itself.

Every rule the library ships lives in the `slotted` cascade layer. An application that keeps its own CSS in layers declares `@layer slotted, app;` before the first import ([styling](https://github.com/andrelopes-code/slotted/blob/main/docs/styling.md)).

## Language

Components write English when no provider is present. `SlottedProvider` sets the locale and the catalogs of its subtree:

```tsx
import { SlottedProvider } from '@slotted/react/i18n';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

<SlottedProvider locale="pt-BR" catalogs={{ 'pt-BR': PT_BR }}>
  {children}
</SlottedProvider>;
```

## Agents

`dist/docs/AGENTS.snippet.md` is the section an application adds to the instructions its coding agent reads. It points the agent at the family pages, the guidelines and the skills of the installed version. The `slotted-agent-docs` command keeps it there, and keeps the skills where the agent finds them:

```sh
# Writes the snippet between <!-- slotted:begin --> and <!-- slotted:end --> in the file; the rest of the file is left as it is.
slotted-agent-docs instructions write --file AGENTS.md
# An instruction file outside the directory that holds node_modules names that directory, relative to the file.
slotted-agent-docs instructions write --file ../AGENTS.md --app-root web
# An application with its own theme.
slotted-agent-docs instructions write --file AGENTS.md --theme brand --theme-css @acme/brand/theme.css
# One entry per skill: a relative link, or a copy for an agent that does not follow links.
slotted-agent-docs skills link --dir .agents/skills [--mode copy]
```

`skills link` replaces only what it wrote: a skill directory written by hand, or a copy edited since, stays, and the command names it and exits 2.

`instructions check` and `skills check` take the same arguments, print what differs, and exit 1 when the file or the directory is not what the matching write would produce: a `prepare` script runs the writes, CI runs the checks.

Skill directories known to agents, as documentation only: `.agents/skills`, `.claude/skills`, `.github/skills`. Instruction files: `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `GEMINI.md`.

## Security and compatibility

The minimum browsers are Chrome 125, Safari 18 and Firefox 146. The components run under a Content Security Policy without `'unsafe-inline'` and `'unsafe-eval'`. [Security and compatibility](https://slotted.andrelops.com.br/foundations/security/) lists the sources some components add, server rendering, and what the library does with text, addresses and files a person supplied.

## License

MIT
