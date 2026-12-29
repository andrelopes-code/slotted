---
name: component
description: Use when explicitly invoked as /component <family> in the Slotted repository to build or rebuild one component family, or a tightly related pair; do not infer it from a request to change component code.
---

# Component craft

Build or rebuild one family, or a tightly related pair, without hiding framework-native APIs. The target is a family a team would choose over the best headless library plus their own CSS. `references/rubric.md` › Craft bar states that bar as pass conditions read from numbers.

Two failures sit below the bar. The empty family is lawful and well drawn, with one part and one prop; the rubric scores it well, and only the capability inventory catches it. The template family takes every value from a framework default.

## Rules

- Ship the capability the inventory justifies, including one nobody asked for. Including it is a decision, recorded like any other, never a question for the reviewer.
- Composition over configuration, platform-first and no-DOM-promises constrain how a capability is expressed, never whether it exists. A family with eight parts, a full keyboard model and a state model for every mutable value obeys composition. A family with one part and one prop is empty.
- One invocation builds one family. When the invocation names a tightly related pair, every step and gate applies to both. Concurrent `/component` runs are queued unless they are file-disjoint.
- Run the steps directly: no brainstorming flow, no mockups or diagrams in chat, no subagent without the user's approval (`AGENTS.md` › Restraint).
- The run stops at two gates and nowhere else (`docs/build-briefing.md` › Two gates). Every other open question is decided, recorded where `docs/build-briefing.md` › Leave no uncertainty open routes it, and carried to the next gate under **Decided**.

## Pace

Between the gates the work runs in rounds. A round is one change and the cheapest check that can fail for it. A round check waits at most 60 seconds; a longer check belongs to a milestone.

| Change           | Round check                                                                                                                                                                            |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contract         | `node --test specs/components/<family>/*.test.mjs`                                                                                                                                     |
| Stylesheet       | `node tools/harness/shoot.mjs <family> --scene <scene>` with `--focus`, `--hover` or `--active` for the changed state, plus the specimen value behind every spacing or alignment claim |
| Harness fragment | `node tools/harness/build.mjs <family>`, then the scene capture                                                                                                                        |
| React binding    | `pnpm --filter @slotted/react exec vitest run --project unit <file>`; `--project browser` for a `*.browser.test.tsx`                                                                   |
| Angular binding  | `pnpm --filter @slotted/angular exec ng test slotted-angular --watch=false --include=<family>/src/**/*.spec.ts`                                                                        |
| Catalog words    | `pnpm test:i18n`                                                                                                                                                                       |
| Reference page   | `node tools/harness/audit.mjs "<iframe URL>"` of the changed page, and a capture of the changed demonstration                                                                          |

| Milestone               | Full set, run once                                                                                                               |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Before the visual gate  | the capture matrix and specimens of `references/harness.md` › Visual loop                                                        |
| Before the release gate | format of the changed files, `pnpm check:affected`, `pnpm test:i18n`, `audit.mjs` on both reference pages at 1280 and 620 pixels |

A change after a milestone re-runs its round check. A change to shared geometry, token wiring, layout primitives or a transition shared across states also re-runs the capture matrix.

- A round never runs `pnpm check`, `pnpm check:affected`, the capture matrix, repository-wide format or lint, or a second run of an unchanged command.
- A verification command is never piped into `head`, `tail` or `grep`: its exit status is the result.
- A defect that returns after two fixes gets a root-cause read of the failing path before the third fix. It is not a stop.
- A Storybook or harness server that answers is reused. One that does not answer is started once, in the background, bound to `0.0.0.0`. The run stops only the servers it started, after the release gate is answered.

## Reading

Each source is read once per run, just before the step that needs it. A feedback round reads only what its delta reaches. The family's implementation is not read before step 2 ends.

| Before step | Read                                                                                                      |
| ----------- | --------------------------------------------------------------------------------------------------------- |
| 1           | `docs/build-briefing.md`; the family's section of `docs/component-features.md`, and its sections 2 and 18 |
| 2           | `references/capability.md`, `docs/product/prd.md`                                                         |
| 3           | `references/patterns.md`, `references/rubric.md`                                                          |
| 4           | `references/frameworks.md`, `docs/state-and-events.md`                                                    |
| 6           | `docs/token-foundation.md`, `references/harness.md`, `references/polish-lenses.md`                        |
| 9           | `references/stories.md`                                                                                   |
| 10          | the `docs-page` and `agent-surface` skills                                                                |

## Steps

1. **Detect the mode.** If `specs/components/<family>/` exists, rebuild the family; otherwise, create it. A family listed in `specs/legacy-families.json` moves to the current contract schema and leaves that list in the same commit.

   Rebuild is not touch-up. The contract, the parts, the props, the element, the state model and the stylesheet are all open, and an existing API is never a reason to ship less than the inventory justifies. A public API break records what changed and how a consumer moves, as `docs/component-features.md` section 18 requires.

2. **Inventory the capabilities.** Follow `references/capability.md`. Produce four sections, in order: **Surveyed**, **Table stakes**, **Differentiators**, **Gaps**, from the field rather than from the family. Weigh `docs/product/prd.md` and every item the invocation named in the same inventory. In rebuild mode, set the finished inventory beside what shipped and name the delta: what shipped, what the field ships, what this family will ship.

   The scope paragraph in `docs/process/build-order.md` is a floor, not a ceiling. A capability two or more surveyed implementations ship is adopted or adapted. Declining one names the family that owns it, or the two or three lines of consumer code that compose it. "Not needed yet" is not a reason, and neither is a shared tool that cannot express it. The inventory is complete when a team building a real product would not have to reach past the family.

3. **Source the pattern.** Follow `references/patterns.md`: the WAI-ARIA Authoring Practices pattern from its page, never from recall. In rebuild mode, read `packages/styles/src/<family>/<family>.css` against `references/rubric.md` and write its defects and open decisions.

4. **Design both bindings before either is written.** Answer both integration tables in `references/frameworks.md`: every line gets the place that answers it, or one sentence naming why this family does not need it. A blank line is an unanswered question.

5. **Change the contract and its test first.** Create or update `specs/components/<family>/contract.json` and its contract test: `ui`, the parts, the states from the shared vocabulary, a `stateModel` for every mutable capability, and the `messages` keys. Watch the test fail for the intended missing behavior, then make the smallest contract change that passes it.

   Never weaken a test to make an implementation pass, and never narrow the contract to fit a shared tool. A schema, a workbench map or a story check that cannot express the right contract is a defect in that tool, fixed first, in its own commit.

6. **Write the stylesheet, then run the visual loop.** Work in `packages/styles/src/<family>/<family>.css` and its token file, against `docs/token-foundation.md`, with each intentional departure and its cost written beside the rule. No regex policy gate over CSS. Author the harness fragment (`references/harness.md` › Fragment contract) and read the stylesheet once through `references/polish-lenses.md`.

   Correct in rounds: change, capture the changed scene in the changed state, read the image, read the specimen value behind the claim. The loop ends when every row of `references/rubric.md` › Craft bar passes on the specimen, and every state delta has been compared value by value with the reference specimen from step 2. A better reference value is adopted onto a token; a better family value is kept and named. Name the one detail another hour would change, then change it or carry it to the gate under **Decided**. Then run the milestone matrix once and read every image.

7. **Visual gate.** Serve the harness (`references/harness.md` › Review server) and send the gate message. Wait. Feedback is applied in rounds on its delta only, and the answer repeats the gate message with only the changed lines.

8. **Implement both frameworks.** Follow `references/frameworks.md`. Keep the conceptual contract shared, React idiomatic to React, and Angular idiomatic to Angular. Preserve native props, events, and explicit consumer values.

   Every word the family writes on its own lives in the catalog (`docs/decisions/0003-internationalization.md`), never in the family: declare the interface, the American English and the definition in `packages/core/src/i18n/messages/<family>.ts`, translate it in `packages/core/src/i18n/locales/pt-BR/<family>.ts`, and add the family to `catalog.ts` and `locales/pt-BR.ts`. A count is a `plural` message. The component reads its words with `useMessages(<camel>Messages, messages)` or `injectMessages(<camel>Messages, this.messages)` and exposes one `messages` prop or input; it takes no `labels` and no string prop whose default the library supplies. `pnpm test:i18n` refuses a family that writes a word of its own.

9. **Write both reference pages.** Follow `references/stories.md`. Each page carries the import, the anatomy, one captioned demonstration per declared scenario with the code that produced it, the inputs, the outputs, the composition surface, and the accessibility decisions; `specs/reference-pages.test.mjs` refuses less. Every demonstration is laid out with the workbench primitives, and a story that reaches for an inline style is refused. A defect in the workbench is fixed in the workbench, with a test in `tools/storybook-workbench`, before the family's work continues.

10. **Publish the family.** Write its public page with the `docs-page` skill, then finish with `agent-surface`: the comment of every export, the row of every prop, the family's line in `choosing.md` when a neighbor is near, and the line of its core module in `utilities.json`. A family the shipped documentation does not name is not used by the agent that writes the application.

11. **Close and assess.** Run the release milestone and fix what fails in owned files. Assess the eleven dimensions of `references/rubric.md` under its Scoring rule, record every Craft bar row with the specimen number that decides it, and state the family against `docs/component-features.md` section 18: anatomy, controlled and uncontrolled contract with reasons, state matrix, density and direction, and the loading, empty, error and extreme-content cases. A dimension below the bar is fixed before the gate.

12. **Release gate.** Send the gate message. Wait, and apply feedback as in step 7.

13. **Commit after the release gate.** One commit per step of substance, every staged file named explicitly, only this family's work. Do not stage a directory.

## Gate message

Both gates send one message, in the language of the conversation, with these lines in this order:

```
<family> · <visual | release> gate
Open      <label>  <URL>                                   1 to 4 lines
Try       <scene> — <interaction> — <what it shows>         1 to 3 lines
Decided   <question> — <choice> — reversal cost now | after the next step   at most 5 lines
Raised    <what the gate may raise, per docs/build-briefing.md › Leave no uncertainty open>
Evidence  <command> → <result>                              one line per milestone check
```

Every URL opens on the reviewer's machine: the host's network address, never `localhost`. A capture path is evidence for the run, not a demonstration: the reviewer cannot open a file on this host.

| Gate    | Open                                                                                                                                          | Tables after the lines, one row per item                                                               |
| ------- | --------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Visual  | `http://<host>:6008/<family>.html`, and the same page with `?scheme=dark`, `?density=dense` or `?dir=rtl` when it shows a decision            | inventory (capability, ships, source or reason); anatomy (parts, states, state model)                  |
| Release | `http://<host>:6006/?path=/docs/components-<family>--reference`, `http://<host>:6007/?path=/docs/components-<family>--reference`, the harness | eleven dimensions (dimension, change that most improves it, made); Craft bar (row, number); section 18 |

At the release gate, a Storybook restart the family requires (`docs/build-briefing.md` › Storybook) is named under **Raised**.
