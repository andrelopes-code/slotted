# @slotted/agent-docs

Builds the documentation an agent reads from the installed package —
`dist/docs` of `@slotted/react`, `docs` of `@slotted/angular` — and checks the
material published with it: guidelines, product skills and the token page.

## What to edit

| Change                        | Edit                                                                                                                                                                                                                       | Verify                                                                      | Evaluation before release |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------- |
| New rule                      | its topic in `content/guidelines/`, by `writing-rules.md`                                                                                                                                                                  | `pnpm check`                                                                | yes                       |
| Rule reworded, same meaning   | the rule's fields; the id stays                                                                                                                                                                                            | same                                                                        | yes                       |
| Rule changes meaning or level | `Status: retired · rewritten as XX-NN` on the old id, a new id below                                                                                                                                                       | same                                                                        | yes                       |
| Rule retired                  | `Status: retired · <reason>`; the body goes                                                                                                                                                                                | same                                                                        | yes                       |
| New topic                     | a file in `content/guidelines/` with a new two-letter prefix                                                                                                                                                               | same                                                                        | yes                       |
| New or changed skill          | `content/skills/<name>/SKILL.md`, by `content/skills/writing-skills.md`; a case in `eval/cases.json`, and its starting files in `eval/seeds/<seed>/<binding>/` when the task changes existing code; a line in each snippet | same                                                                        | yes                       |
| New theme token               | `packages/theme/src/contract.json`: the token and its group                                                                                                                                                                | `pnpm --filter @slotted/theme test`, then the line above                    | no                        |
| Design system book or cover   | `content/design-system/README.md`, `content/design-system/cover.html`                                                                                                                                                      | same                                                                        | no                        |
| Snippet                       | `agents-snippet.react.md`, `agents-snippet.angular.md`                                                                                                                                                                     | `pnpm check`                                                                | yes                       |
| New export, prop or input     | a JSDoc comment on its declaration, first sentence first: the family page prints it when no table names it; the tables themselves in the family's `*.docs.ts`                                                              | CI, job `Packages`                                                          | no                        |
| New module without a page     | `content/utilities.json`: the specifier under its task, with one sentence of purpose                                                                                                                                       | CI, job `Packages`                                                          | no                        |
| New site example              | a section of `apps/docs/src/content/components/<family>.mdx` with its `<Example>`: the heading and the paragraph become the example's title and note                                                                       | `pnpm --filter @slotted/agent-docs exec vitest run src/site-pages.test.ts`  | no                        |
| New family                    | a row of `content/guidelines/choosing.md` when another family is near it                                                                                                                                                   | `pnpm check`                                                                | yes                       |
| Foundation page               | `apps/docs/src/content/foundations/<page>.mdx`; Markdown and links only, a section headed `React` or `Angular` goes to that package alone                                                                                  | `pnpm --filter @slotted/agent-docs exec vitest run src/foundations.test.ts` | no                        |
| `slotted-agent-docs` command  | `cli/slotted-agent-docs.mjs`; Node built-ins only, published as written                                                                                                                                                    | `pnpm --filter @slotted/agent-docs exec vitest run src/cli.test.ts`         | no                        |

`pnpm check` reads the guidelines, the skills and the names they cite, and needs no
build. The whole suite reads the built packages and runs in CI
(`turbo run verify --filter=@slotted/agent-docs`, job `Packages`). Run it locally
only to change this package: it reads the docs from `packages/*/dist/docs`, so
`node tools/agent-docs/bin/build.mjs --binding <binding> --out packages/<binding>/dist/docs`
comes first.

## Generated, never edited

- `guidelines/index.md` of each binding, from the topics.
- `skills/index.md` of each binding, from the skills' descriptions.
- `Other props` and `Other exports` of each family page, and every page of
  `utilities/`, from the declarations the packages publish and the first
  sentence of their comments. A value without a comment fails the suite.
- `Usage` of each family page, the titles and notes of its examples, and
  `foundations/`, from the MDX of `apps/docs`.
- `tokens.md`, from the groups of `packages/theme/src/contract.json` and the
  values of `packages/themes/src/default/values.json`.
- The reference catalog the content test resolves names against, from the
  family contracts, the theme contract, the stylesheets and the public API of
  `@slotted/theme` and `@slotted/themes`.
- The release notes' guideline block, from the topics at the last tag and now.
- The site routes and `llms.txt` of `apps/docs`, from the built packages.
- `packages/react/dist/bin/slotted-agent-docs.mjs`, copied from `cli/` by `bin/build.mjs --bin`.

## Design System export

The design system on Claude (`content/design-system/system.json` names its
URL) is generated from the repository: tokens from the theme, one folder per
family from the React docs, the book and the cover from
`content/design-system/`.

1. `pnpm --filter @slotted/react build`.
2. `pnpm --filter @slotted/agent-docs design-system --out <dir>/design-system`.
   It prints the tokens it left out and the families without a preview: a
   family gains a preview when its site example compiles as a complete module.
3. In a session with the Artifact tool, read `project/design-system.json` of
   the system. Keys the page added since the last export (`sections`,
   `assetGroups`, `groups`) go into the generated index.
4. Publish to the system's URL with `root` = `<dir>/design-system`, every file
   under `project/` in `files`, and `project/design-system.json` as
   `file_path`.

## Release

1. Build and pack the betas: `pnpm pack:beta`.
2. When `content/` changed since the last tag: `pnpm eval:agent-docs`, and
   commit the report it writes in `docs/evals/`.
3. `pnpm release`.
