# Tiny Robot Coffee Buddy

[![make.fun](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![rank](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/cholick0/robot-coffee-buddy/rank.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)
[![reward](https://make.fun/badge/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f/cholick0/robot-coffee-buddy/reward.svg)](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f?utm_source=github&utm_medium=readme&utm_campaign=u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f)

Entry for the [make.fun Tiny Robot Coffee Buddy Art Jam bounty](https://make.fun/bounty/u-mrgonagent-tiny-robot-coffee-buddy-art-jam-5111d88f) — one square picture of the cutest tiny robot buddy holding a cup of coffee.

![Biscuit the robot buddy holding a cup of coffee](robot-coffee.png)

Meet **Biscuit**: a tiny mint-teal robot with big happy eyes, blushing cheeks, a glowing antenna bulb, and both little arms wrapped around a steaming cup of coffee with a heart on it. Coffee beans and golden sparkles keep the scene cozy, and the warm cream-and-peach palette makes it read cleanly even as a small game icon.

## How it works

The artwork (`robot-coffee.png`, 1024×1024) is drawn in advance and shipped in this repo. `main.ts` is a pure-Node program that copies it verbatim to the output directory as `entry.png` — no network, no image libraries, so it runs identically in the grader sandbox.

```sh
MAKEFUN_OUTPUT_DIR=.out node --experimental-strip-types main.ts
```
