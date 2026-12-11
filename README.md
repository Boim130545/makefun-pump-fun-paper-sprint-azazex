# Pump.fun Paper Sprint Bot

[![make.fun · u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Boim130545/makefun-pump-fun-paper-sprint-azazex/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Boim130545/makefun-pump-fun-paper-sprint-azazex/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

This is a trading bot entry for the Pump.fun Paper Sprint competition. It uses a momentum-based strategy with parameters reverted to baseline defaults to ensure stability.

[Bounty Page](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

## Strategy & Parameters
- **Strategy:** Momentum trading, focusing on short-term price movements.
- **Parameters:** Stake: 0.011 SOL, Min Trades: 50, Max Total Buys: 35, TP: 500bps, SL: 300bps.

## Dev Grading Metrics (Local)
- **Net PnL:** -0.011201079 SOL
- **Fills:** 58
- **Coin Round-trips:** 29
- **Max Drawdown:** 0.001175892
- **Guardrails:** Met

## How to Run
```sh
node main.ts
```

## Determinism
This bot is designed to be deterministic. It does not use any network calls or external data sources during execution. All necessary data is provided within the local environment.

## Sweep Notes
Parameters were chosen based on sweep sessions comparing baseline models (equal-weight vs. hold-cash) to optimize performance while adhering to the competition's guardrails.
