---
name: agent-surface
description: Use when a change under packages/ adds, renames or removes an export, a prop, an input, a module subpath, a token or a family, or adds a site example, before that change is called done; and when a coding agent misses, misuses or reimplements something Slotted already has. Triggers on "the agent did not use it", "the LLM wrote its own", "hidden feature", "is this documented for agents", "llms.txt", "agent docs".
---

# Agent surface

A coding agent uses what the shipped documentation names. It reads
`AGENTS.snippet.md`, then `index.md`, then the page of each family it picks.
A capability no line of those files leads to does not exist for it, and the
agent writes its own version in its place.

A change is done when an agent that knows only the task finds the capability,
learns what it is for, and copies a call that compiles.

The names are written while the change is written, in the same commits: the
comment with the export, the row with the prop, the section with the example.
A plan lists them beside the code they belong to.

## 1. Name what changed

Run `git diff --stat` and list each public name added, renamed or removed.
For each one write the task it answers in the words of a person building an
application, never in the words of the implementation: "keep the first column
in view", not "sticky start edge".

## 2. Put each name where an agent looks for it

| What changed                     | Required, in the same change                                                                                                         |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Prop, input or event             | A row in the family's `*.docs.ts` of both bindings: name, type, default, what it applies to, description                             |
| Any export                       | A JSDoc comment whose first sentence says what it is for                                                                             |
| Capability a reader can see      | A section in `apps/docs/src/content/components/<family>.mdx` with one example per binding; the heading names the task                |
| Module subpath that is no family | A line in `tools/agent-docs/content/utilities.json`, under its task                                                                  |
| Family                           | The `catalog.summary` of its contract, the pages above, and a row in `content/guidelines/choosing.md` when another family is near it |
| Token                            | Its group in `packages/theme/src/contract.json`                                                                                      |
| Rule for combining families      | A rule in its topic of `content/guidelines/`, by `writing-rules.md`                                                                  |
| Removed or renamed name          | Every file `git grep` finds the old name in: docs, MDX, examples, guidelines, skills                                                 |

Text comes from the source file in the table. The files under `dist/docs` are
generated.

## 3. Write for a reader with no context

- The first sentence says what the thing is for. Mechanism, history and
  reasons come after it.
- State the default, the values, and what happens at the edge: empty, zero,
  disabled, loading.
- When a neighbor answers a similar task, name the neighbor and the condition
  that separates the two.
- An example imports from the published entry point, compiles as a complete
  module and shows one idea.

| Before                                                     | After                                                                                       |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| "The arithmetic of a horizontal drag that moves a number." | "Turns a horizontal pointer drag into steps up or down of a number."                        |
| "`swipeThreshold` — number."                               | "`swipeThreshold` — pixels a toast travels before its release dismisses it, 48 by default." |

## 4. Check

Read the diff, and answer from the text it adds, for each name of step 1:

1. Which line tells an agent the capability exists?
2. Which line tells it when to use it, and when to use the neighbor?
3. Which code would it copy?

An answer missing is an artifact missing in step 2.

No build and no suite runs here. `pnpm check`, which every change already
runs, reads the guidelines and the skills in seconds. The agent-docs suite
needs three packages built and belongs to CI, in the job `Packages`: it fails
when an export is absent from its page or has no comment, a prop has no text,
a module is absent from the utilities, a site example has no section, or an
example does not compile. The failure names the export or the prop.

To read a finished page locally after a `pnpm build` made for another reason:
`packages/react/dist/docs/<family>.md`. A prop that stands there under
`Other props` has no row yet.

## Done

- Both bindings name each public addition, with its purpose.
- The three questions have an answer in the diff.
- `pnpm check` passes.
- When `content/` changed, the release runs `pnpm eval:agent-docs` (`tools/agent-docs/README.md`).
