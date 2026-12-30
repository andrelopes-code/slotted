# @slotted/angular

Angular components for Slotted, a UI library for product web applications.

This package is a `0.x` beta. Its public API changes between beta releases without deprecation.

## Install

```sh
npm install @slotted/angular @slotted/core @slotted/theme @slotted/themes
```

`@angular/core`, `@angular/common`, `@angular/forms` and `@angular/platform-browser` `>=22.1.0 <23` are peer dependencies. `@slotted/angular/chart` also requires `echarts` `^6.1.0`, and `@slotted/angular/phone-field` requires `libphonenumber-js` `^1.13.18`.

## Use

Load one theme once in the application's global stylesheet:

```css
@layer slotted, app;
@import '@slotted/themes/default.css';
```

Every rule the library ships lives in the `slotted` cascade layer; the `@layer` statement places it before the application's own layer, and an application without layers of its own drops it ([styling](https://github.com/andrelopes-code/slotted/blob/main/docs/styling.md)). Name the theme and the scheme on `<html>`; without them no token has a value:

```html
<html lang="en" data-slotted-theme="default" data-slotted-scheme="light"></html>
```

Each component carries its own stylesheet, so the application imports no component CSS. A component comes from its secondary entry point and attaches to its native element:

```ts
import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';

@Component({
  imports: [SlButton],
  template: `<button slButton>Save</button>`,
})
export class Actions {}
```

## Language

Components write English when no provider is present. `provideSlotted` sets the locale and the catalogs; `locale` accepts a string or a signal:

```ts
import { provideSlotted } from '@slotted/angular/i18n';
import { PT_BR } from '@slotted/core/i18n/pt-BR';

export const appConfig = {
  providers: [provideSlotted({ locale: 'pt-BR', catalogs: { 'pt-BR': PT_BR } })],
};
```

## Agents

`docs/AGENTS.snippet.md` is the section an application adds to the instructions its coding agent reads: `AGENTS.md`, or `CLAUDE.md` for Claude Code, directly or through `@AGENTS.md`. It points the agent at the family pages, the guidelines and the skills of the installed version.

## Security and compatibility

The minimum browsers are Chrome 125, Safari 18 and Firefox 146. The components run under a Content Security Policy without `'unsafe-inline'` and `'unsafe-eval'`, with the nonce Angular takes for its styles. [Security and compatibility](https://slotted.andrelops.com.br/foundations/security/) lists the sources some components add, server rendering, and what the library does with text, addresses and files a person supplied.

## License

MIT
