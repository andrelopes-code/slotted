# Agent material evaluation — 2026-12-30, which family to use, phone rows and the wait of a submit

Model: `claude-sonnet-5-5`. Thresholds: trigger ≥ 0.9, compliance ≥ 0.85.

Changes evaluated since `v0.1.0-beta.51`: the new guideline `choosing`, which sets near families side by side; LP-18 in `list-pages` (the `swipe` part of a row) and SC-08 in `shell-composition` (a phone's destinations are a `tab-bar`); the pointers to them in the skills `compose-screen` and `build-own-element`; the modules added to `utilities.json`; and the sentence of `form` on the pending submit. Run restricted to the cases those texts reach, one run per binding with the snippet (`--runs 1 --condition with`).

| Case           | Binding | Trigger | Compliance | Cost (USD) |
| -------------- | ------- | ------- | ---------- | ---------- |
| orders-list    | react   | yes     | 4/4        | 0.74       |
| orders-list    | angular | yes     | 4/4        | 0.78       |
| customer-form  | react   | yes     | 4/4        | 0.34       |
| customer-form  | angular | yes     | 4/4        | 0.38       |
| sticky-summary | react   | yes     | 2/2        | 0.52       |
| sticky-summary | angular | yes     | 2/2        | 0.53       |
| seat-map       | react   | yes     | 4/4        | 0.45       |
| seat-map       | angular | yes     | 4/4        | 0.39       |

| Skill             | Runs with snippet | Trigger with | Compliance with | Cost (USD) | Verdict |
| ----------------- | ----------------- | ------------ | --------------- | ---------- | ------- |
| compose-screen    | 6                 | 1.00         | 1.00            | 3.29       | meets   |
| build-own-element | 2                 | 1.00         | 1.00            | 0.84       | meets   |

Two cases failed in a first run and were corrected before this one:

- `customer-form`, 3/4 in both bindings: the form was busy and the button showed nothing. The reference said that a returned promise holds the form in its busy state, and the agent took it for the whole wait. The rows of `onSubmit` and `formSubmit` now say that the button shows it with its own `loading`.
- `sticky-summary`, 1/2 in both bindings: the agent used the `aside` part of `form`, which sticks under the header by itself. The answer was right and the assertion did not know the part; it accepts it now.

No case asks for a phone screen, so the runs do not show that an agent reaches for `swipe` or `tab-bar`.
