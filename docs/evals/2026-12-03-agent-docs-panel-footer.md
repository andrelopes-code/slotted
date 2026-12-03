# Agent material evaluation — 2026-12-03, a panel's actions in its footer

Model: `claude-sonnet-5-5`. Thresholds: trigger ≥ 0.9, compliance ≥ 0.85.

Changes evaluated since `v0.1.0-beta.46`: guideline SC-07 in `shell-composition`, which places every action of a panel in the popover's `footer` part. One run restricted to the case that composes a filterable screen, with the snippet, one run per binding (`--runs 1 --case orders-list --condition with`), over the tarballs of `ed3238bf`.

| Case        | Binding | Trigger | Compliance | Cost (USD) |
| ----------- | ------- | ------- | ---------- | ---------- |
| orders-list | react   | yes     | 4/4        | 0.80       |
| orders-list | angular | yes     | 4/4        | 0.87       |

| Skill          | Runs with snippet | Trigger with | Compliance with | Cost (USD) | Verdict |
| -------------- | ----------------- | ------------ | --------------- | ---------- | ------- |
| compose-screen | 2                 | 1.00         | 1.00            | 1.67       | meets   |
