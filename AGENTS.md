# Slotted Repository Instructions

## Scope

`docs/product/prd.md` is product context, not an automatic backlog. Implement only the requested task and preserve unrelated user work.

React and Angular must remain idiomatic to their frameworks. Share specifications and contracts when useful; do not force shared implementation without demonstrated need.

The packages are published on npm as `0.x` betas under the `latest` tag, and every package README states that the public API changes between beta releases without deprecation. No application inside this repository consumes the packages; applications outside it report what they meet as findings.

Backward compatibility is therefore not a constraint, and must not be treated as one. No deprecation aliases, no compatibility shims, no migration layers, no staged renames, no reasoning about "breaking existing users". When a public API is wrong, change it to the correct shape in one pass and update every caller in the repository. Compatibility cost never enters a design decision, and never narrows the design space considered.

## Language

Every tracked artifact is written in en-US: source, comments, identifiers, test fixtures, story and example content, documentation, skills, commit messages, branch names, and pull request and issue text. The rule holds whatever language the conversation uses, and it overrides any personal or global instruction that sets another default output language. Locale data is the one exception: the pt-BR catalog under `packages/core/src/i18n/locales/`, the files listed in `ALLOWED_PATHS` of `scripts/verify-language.mjs`, and lines a test renders under the pt-BR locale, enclosed between a `language: pt-BR` and a `language: en-US` comment. `pnpm test:language` enforces the rule on tracked files and on the commits of the branch.

Commits carry their author only. No trailer credits a tool or an assistant (`Co-authored-by`, "Generated with"), and no path, comment or document names the tool that wrote it.

## Layout

One top-level directory holds one type of content (`docs/decisions/0002-repository-layout.md`). `docs/README.md` indexes every document by reading class: law at the root, `decisions/`, `product/`, `process/` edited each session, `evals/` one report per agent-docs evaluation. Session plans and design notes are local working notes in `docs/history/`, and checkpoints in `.claude/progress/`; git ignores both, and no tracked file cites them.

Agent material published to consumers — guidelines and product skills — has its source in `tools/agent-docs/content/`; `.claude/skills/` holds the repository's own development skills. A release that changes `tools/agent-docs/content/` runs `pnpm eval:agent-docs` first and commits the report in `docs/evals/`. What to edit for each change, what is generated, and the release sequence are in `tools/agent-docs/README.md`.

## Working Loop

1. Read only the context required for the task.
2. Define or infer a bounded, observable outcome.
3. Change the smallest coherent set of files.
4. Select verification from the changed surface and risk.
5. Resolve related failures and report concrete evidence.

Do not impose a hard time limit on implementation. When work becomes long or changes phase, report the result obtained, available evidence, current obstacle, and next materially different attempt. Reassess or split work when attempts repeat without new evidence.

## Verification

- Isolated documentation or configuration: run its specific checker.
- One task-bearing package: run that package's filtered checks.
- Shared contract, dependency edge, toolchain, release, or cross-cutting change: `pnpm check:affected` locally; CI runs the whole suite.
- Security-sensitive or otherwise high-risk behavior: add independent review.

Use `pnpm check` for the normal fast gate and `pnpm check:affected` for the gate plus the tests the changed files reach (`scripts/test-changed.mjs`). `pnpm check` runs its gates in parallel and format-checks and lints only the files changed since `origin/main` (`scripts/check-changed.mjs`). Prettier, ESLint and the typecheck keep caches in `node_modules/.cache`.

`pnpm check:full` is CI's: every package's whole suite, run on every push to `main` and every pull request as parallel jobs (`.github/workflows/ci.yml`). It is not run locally: it takes longer than five minutes and more memory than a machine shared with other sessions has free. A failure CI reports is fixed in a follow-up commit.

Except for `pnpm format`, verification commands must not modify files.

A check that runs after each task takes seconds. A new gate enters `pnpm check` only when it needs no build and ends before the slowest gate already there; anything longer or more elaborate belongs to CI. A skill or a plan asks for no build and no whole suite as a step of each task.

## Browser Automation

Do not use Playwright for exploratory browsing, generic UI inspection, broad screenshot collection, or open-ended visual review. Browser automation is allowed only for a named deterministic scenario with explicit assertions and clear failure semantics.

## Findings

An application built with Slotted reports what it meets as a GitHub issue labelled `finding`, with an `area:*` label and the form in `.github/ISSUE_TEMPLATE/finding.yml`. Each issue stands alone: it names no application and carries its own reproduction and `Acceptance` line.

- Read the queue with `gh issue list --label finding --state open`, and one finding with `gh issue view <n>`.
- No design or fix starts on an issue without a verdict of the `triage` skill, whoever opened it and however complete its proposal is. The verdict decides whether the problem belongs to the package and which is the smallest general answer; `accepted` marks an issue whose verdict the user approved.
- A fix starts with the test the verdict's `Acceptance` line names, failing before the change. That line replaces the one in the issue.
- The commit that fixes a finding carries `Fixes #<n>` in its body, so the push to `main` closes the issue. A finding refused, or already answered by the published API, is closed with a comment that says why.
- The consumer removes its workaround when it installs a release that contains the closing commit.

## What a Public Change Brings

A change is public when it adds, renames or removes something an application can use or see: a family, an export, a prop, an input, a module, a token, an example, a word on the screen. Its plan lists every row below that applies, and the change is done when all of them are in it. None is a follow-up.

| Brings                                       | Applies when                                   | Where the rule is                                        |
| -------------------------------------------- | ---------------------------------------------- | -------------------------------------------------------- |
| A verdict                                    | It starts from an issue                        | `triage` skill                                           |
| The contract and its test, before the code   | A family, part, state, event or key changes    | `specs/components/<family>/`, `docs/state-and-events.md` |
| Both bindings                                | Always, each idiomatic to its framework        | `.claude/skills/component/references/frameworks.md`      |
| The words, in every locale                   | The library writes a word the consumer did not | `docs/decisions/0003-internationalization.md`            |
| The waiting, empty and error states          | A person waits in front of it                  | `loading-states` skill                                   |
| A section and one example per binding        | A reader can see the capability                | `docs-page` skill                                        |
| Its name and its purpose, for a coding agent | Always                                         | `agent-surface` skill                                    |

The last row decides whether the rest is used. Most consumers write Slotted code through a coding agent that reads the documentation shipped in the package, and a capability that documentation does not name is not used.

## Loading States

Anything a person waits in front of — a skeleton, a spinner, a progress bar, an overlay, a control's own `loading`, and the empty and error states beside them — is built with the `loading-states` skill. It decides which indicator answers which wait, and it holds one rule above the rest: a skeleton is the anatomy of the content it stands in for, and the loaded screen and the loading screen occupy the same boxes.

## Restraint

Do not add dependencies, abstractions, packages, planning artifacts, or reviewers by default. Introduce them only when current scope or risk justifies them.

Subagents are dispatched only after the user approves the batch (count, model, deliverable, estimated cost), and each runs bounded: one narrow deliverable, a tool-call budget, no browser or screenshot loops, verification of the changed surface only, a short report. No scope, risk, skill, or plan replaces the approval.

Do not run every available check merely for reassurance. Completion means the requested result is present, relevant checks pass, and remaining limitations are explicit.
