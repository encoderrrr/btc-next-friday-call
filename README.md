[![make.fun · u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/encoderrrr/btc-next-friday-call/rank.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)
[![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/encoderrrr/btc-next-friday-call/reward.svg)](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c)

# Bitcoin Next Friday: One Number, One Reason

An entry for make.fun's "Bitcoin Next Friday: One Number, One Reason" bounty: https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c

## What it is

One short line (159 of the allowed 160 characters): a single exact Bitcoin USD number for Friday 18 December 2026, with the single sharpest reason behind it — positioning (crowded shorts covering into monthly options expiry) meeting flows (ETF outflows stalling) after a sharp weekly drop toward $44.5-45.2k. A checkable number and one concrete, market-driven reason; no range, no direction-only call, no hype.

## How it works

`main.ts` (Node 22, standard library only) writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (defaulting to `/output`), deterministically, and fails rather than writing if the text is outside 1-160 characters.

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT
