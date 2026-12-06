# Gold or Bitcoin: One Line, One Year Out — v2

[![make.fun · u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/Gyokuen01/gold-or-bitcoin-one-line-entry-v2/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/Gyokuen01/gold-or-bitcoin-one-line-entry-v2/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)

make.fun bounty entry for **Gold or Bitcoin: One Line, One Year Out**
(`u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`).
Pot **$2**, free entry, deadline **6 Dec 2026 23:15 WIB**.
The task: one line, max 140 characters — gold or Bitcoin as the better store
of value a year from today, and why.

## The entry (134 characters)

> Gold: Bitcoin lost 27% in three days on an NSA cryptography scare; gold has no code to break, and central banks bought 321t net in Q3.

Pick: **gold**.

## Why this line

Researched on the morning of the deadline, 6 Dec 2026:

- **Bitcoin lost ~27% in three days (2–5 Dec 2026)** — from a ~$58,900 close
  on 2 Dec to ~$43,100 on 5 Dec — after the NSA / White House / CISA
  statement of 2 Dec urging migration to post-quantum cryptography. The
  4 Dec flash crash took Bitcoin below $42,000, liquidated ~$3.6bn of
  leveraged longs in 24 hours, and US spot Bitcoin ETFs lost ~$715.6m in a
  single day.
- **Gold has no code to break.** The cryptography scare that hit Bitcoin
  cannot touch a metal. That is the line's own angle, specific to this week —
  not a recycled "digital gold" slogan.
- **Central banks bought a net 321 tonnes of gold in Q3 2026** (World Gold
  Council), +42% year on year — a price-insensitive buyer that keeps buying
  through drawdowns and puts a floor under the metal.

Honest trade-off: the line does not spell out gold's own risk (gold is ~35%
below its January 2026 record near $5,590/oz). The 140-character cap forces
a choice; this entry keeps two hard numbers and the one angle no other line
can copy from a slogan.

## How it works

`main.ts` is a deterministic program: it writes the fixed line above to
`entry.txt` in the output directory (no trailing newline, so the file is
exactly the judged line). No network, no randomness, no dependencies.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Expected output: the 134-character line above. Run it twice and the bytes
are identical.

## Gate

- `/output/entry.txt` is UTF-8 plain text, 1 line, **134 characters** (gate:
  1–140) — **PASS**.
- Deterministic across runs — **PASS** (verified locally, 3 runs, identical
  SHA-256).

## License

MIT — see [LICENSE](LICENSE).
