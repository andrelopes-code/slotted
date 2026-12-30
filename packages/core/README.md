# @slotted/core

Framework-independent part of Slotted: collections, formatting, dates, currency, i18n catalogs and the per-family behavior that `@slotted/react` and `@slotted/angular` bind to their frameworks.

This package is a `0.x` beta. Its public API changes between beta releases without deprecation.

An application installs it as a peer dependency of `@slotted/react` or `@slotted/angular`. Two optional peer dependencies serve one subpath each: `echarts` `^6.1.0` is required only by `@slotted/core/chart-echarts`, and `libphonenumber-js` `^1.13.18` only by `@slotted/core/phone`.

## What an application imports

The subpaths fall into three levels:

- **Application functions**: formatting, dates, queries, masks, focus, clipboard, and the behavior of an element of the application's own. They are the public API of the package.
- **The logic of one family**, such as `@slotted/core/slider`: written for the component of that name and changed with it. An application imports one to draw the same thing with elements of its own.
- **Internal modules**: `caret-rect`, `extent`, `pointer-intent` and `selector-key`. They are published because the packages import each other, and change in any release.

`docs/utilities/index.md` in `@slotted/react` and `@slotted/angular` lists every subpath under its level, with its purpose.

## License

MIT
