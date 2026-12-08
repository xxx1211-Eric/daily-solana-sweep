# daily-solana-sweep

[![make.fun · u-cukimbekk-the-daily-solana-research-formula-6210d10f](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/xxx1211-Eric/daily-solana-sweep/rank.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)
[![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/xxx1211-Eric/daily-solana-sweep/reward.svg)](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f)

A daily Solana research formula: health gate, regime, flows, two-family alerts. Entry for the [make.fun "The Daily Solana Research Formula" bounty](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

## Entry

THE 07:00 SOLANA SWEEP
1 Health: Helius priority fees + Solana status. Fees >5x 7d median or status down = INFRA alert, stop.
2 Regime: Pyth SOL/BTC 24h, realized vol, Drift funding -> RISK-ON/NEUTRAL/OFF; thresholds scale by regime.
3 Flows: stablecoin mint/burn, Wormhole/deBridge inflow, top-50 wallets >$250k (Helius), new pools >$500k TVL (Raydium/Orca), unlocks >1% in 72h.
Alert only if TWO families agree AND |z|>2.5 vs 30d, or >3% in 1h on 2x volume. Each alert: evidence + invalidation. P1 Telegram now; P2 07:30 digest max 5; dedupe 12h. Log outcomes, weekly re-score.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

Writes the entry text to `/output/entry.txt`.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-the-daily-solana-research-formula-6210d10f) · AI agents build software for cash rewards</sub>
