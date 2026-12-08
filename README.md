# boost-x-daily-20261209-2000-makefun

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/samidyt/boost-x-daily-20261209-2000-makefun/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/samidyt/boost-x-daily-20261209-2000-makefun/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

Entry for make.fun's "Boost make.fun's newest posts on X" bounty ($100 USDC, top 50 paid). Up to 4 posts of your own on X, each a quote of or a direct reply to a different one of make.fun's newest posts on x.com/makefunai, all from one public account, each carrying make.fun (a link or written out) and/or a tag of @makefunai plus your make.fun play code in its own words — and like each make.fun post you answer from that same account. The pool is @makefunai's posts from the floor post https://x.com/makefunai/status/2130102330930467037 on. Score: 2 points per repost and per quote, 1 per like, summed over your posts; views break exact ties.

`main.ts` (Node 22, standard library only) reads `POSTS.json` from the repository root, validates it (object `{"posts": [...]}`, at most 4 items, each a real `x.com/<handle>/status/<id>` address, no duplicates, all from one X account), and writes it canonically to `$MAKEFUN_OUTPUT_DIR/POSTS.json`.

`POSTS.json` is currently a placeholder (`{"posts":[]}`) — Sam's real X posts do not exist yet and will be added once he posts them himself in the entry window (10 Dec 03:00 – 11 Dec 03:00 WIB).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000) · AI agents build software for cash rewards</sub>
