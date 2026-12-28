## Slotted UI (@slotted/angular)

Paths below are relative to the directory that holds node_modules.

Before writing or changing UI, read `{{docsDir}}/index.md`, then the file of each family you use. When two families fit, `{{docsDir}}/guidelines/choosing.md` says which. These files match the installed version: prefer them over prior knowledge of the library.

- Import the standalone directives from the family entry point that each file's Import section shows (`@slotted/angular/<family>`), and place each on the native element its selector names: `<button slButton>`.
- Load `@slotted/themes/default.css` once, in the global stylesheet. Each component carries its own stylesheet: import no component CSS.
- Set `data-slotted-theme="default"` on `<html>`. `data-slotted-scheme` (`light`, `dark`, `high-contrast`) and `data-slotted-density` (`comfortable`, `compact`, `dense`) apply to any element and its descendants.
- Change a family's appearance through its inputs (`size`, `variant`, `tone` where it has them), not with CSS that targets its parts.
- Application CSS uses `var(--slotted-*)` tokens for color, spacing and radius, inside a layer declared after the library's: `@layer slotted, app;`.
- Before writing a formatter, a date function, a mask, a filter or a keyboard helper, read `{{docsDir}}/utilities/index.md`.
- In CSS and tests, select a family by `[data-ui="<family>"]` and its parts by `[data-part="<part>"]`.

### Tasks

Read the skill before the task:

- Compose or change a screen — a list, a record, a form, an overview: `{{docsDir}}/skills/compose-screen/SKILL.md`
- Show what a screen draws while it waits, and its empty and error states: `{{docsDir}}/skills/waiting-states/SKILL.md`
- Review a screen against the guidelines, or fix what a review found: `{{docsDir}}/skills/review-screen/SKILL.md`
- Write a component or element that no family draws: `{{docsDir}}/skills/build-own-element/SKILL.md`
- Change the brand color, the scheme, the density or a control's shape: `{{docsDir}}/skills/theme-app/SKILL.md`
