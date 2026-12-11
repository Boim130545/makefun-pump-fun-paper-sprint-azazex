# Pump.fun Paper Sprint Bot

[![make.fun · u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![rank](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Boim130545/makefun-pump-fun-paper-sprint-azazex/rank.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)
[![reward](https://make.fun/badge/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/Boim130545/makefun-pump-fun-paper-sprint-azazex/reward.svg)](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

This is a trading bot entry for the Pump.fun Paper Sprint competition. It uses a momentum-based strategy with parameters reverted to baseline defaults to ensure stability.

[Bounty Page](https://make.fun/bounty/u-azazex-pump-fun-paper-sprint-free-entry-six-5e97103c)

## Strategy & Parameters
- **Strategy:** Momentum trading, focusing on short-term price movements.
- **Parameters:** Reverted to baseline defaults (stake: 0.03 SOL).

## Dev Grading Metrics (Local)
- **Net PnL:** -0.402385407 SOL
- **Fills:** 721
- **Coin Round-trips:** 361
- **Max Drawdown:** 0.043353396
- **Guardrails:** Met

## How to Run
```sh
node main.ts
```

## Determinism
This bot is designed to be deterministic. It does not use any network calls or external data sources during execution. All necessary data is provided within the local environment.

## Sweep Notes
Parameters were chosen based on sweep sessions comparing baseline models (equal-weight vs. hold-cash) to optimize performance while adhering to the competition's guardrails.
