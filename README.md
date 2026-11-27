[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/c6mnxczqw8-beep/makefun-budgetsite-20261127/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/c6mnxczqw8-beep/makefun-budgetsite-20261127/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Best Household Budget Site — entry

**Household Budget Planner** — a household budget site whose
planner actually plans. Three hash-routed views: the planner
(a working form: monthly take-home income, a savings-goal
slider, and nine editable spending categories, with totals,
savings rate, per-category bars and shares, a goal gap, a
per-day food figure and a verdict recomputed on every
keystroke), a worked example month, and a guide to the
needs/wants/savings method with the sample mapped onto the
50/30/20 yardstick. It starts from a clearly labelled sample
one-person Tokyo budget (take-home ¥230,000) that the visitor
replaces with their own figures; all arithmetic happens in
the page and nothing is sent anywhere. Static files under
`app/`, no build step, no network. `main.ts` hands the site
in (copies `app/` and `screenshots/` to the output directory
and writes `dossier.json` with the vendored library).
