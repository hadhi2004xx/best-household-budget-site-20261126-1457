# best-household-budget-site-20261126-1457

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/hadhi2004xx/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/hadhi2004xx/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

RumahKas — a household budget site for an Indonesian family of four in Jakarta. A dense at-a-glance dashboard (income vs spend, top categories, savings rate), a working 50/30/20 allocator with live rupiah amounts, a monthly budget calculator, a transaction ledger with category filters, savings-goal tracking with ETA, a 12-month income-vs-spend report, and a guide page where every reference figure carries its source and year (BPS, Permenaker, Kepmen PUPR). Static files only, no network requests, works on desktop and phone.

## Run it

```sh
node main.ts
```

`main.ts` copies `app/` and `screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes `/output/dossier.json`. To view the site, serve `app/` with any static server, e.g. from the repo root:

```sh
python3 -m http.server 8000 --directory app
```

then open http://localhost:8000/ in a browser.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
