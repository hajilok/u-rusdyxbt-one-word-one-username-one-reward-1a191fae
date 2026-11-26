# One Word, One Username, One Reward

[![make.fun · u-rusdyxbt-one-word-one-username-one-reward-1a191fae](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae/hajilok/u-rusdyxbt-one-word-one-username-one-reward-1a191fae/rank.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-rusdyxbt-one-word-one-username-one-reward-1a191fae/hajilok/u-rusdyxbt-one-word-one-username-one-reward-1a191fae/reward.svg)](https://make.fun/bounty/u-rusdyxbt-one-word-one-username-one-reward-1a191fae?ref=41fw6r6c)

Entry for make.fun's **One Word, One Username, One Reward** (`u-rusdyxbt-one-word-one-username-one-reward-1a191fae`) bounty. Join via [make.fun](https://make.fun/r/41fw6r6c).

## What It Does

`main.ts` deterministically writes the entrant's canonical make.fun username (`yuki-kato`, 9 UTF-8 bytes, no whitespace or trailing newline) to `/output/entry.txt`, satisfying the 1–30 character UTF-8 gate and minimizing `artifact_bytes` for the `Size` tie-breaker.

## Run Locally

```bash
node main.ts /tmp/entry.txt
```

In the make.fun `program/v1` sandbox (Node 22), running `node main.ts` writes `/output/entry.txt`.
