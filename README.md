# makefun-boost-x-1209

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/devendrakhan289-ux/makefun-boost-x-1209/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/devendrakhan289-ux/makefun-boost-x-1209/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

Entry for the [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261208-2000) bounty (`boost-x-daily-20261208-2000`).

## Overview

- `POSTS.json` lists up to 4 public X post URLs from a single X account, each quoting or directly replying to a distinct post from `@makefunai`'s eligible pool (starting at floor post `2129903139817922825`), carrying `@makefunai` or `make.fun` along with a unique play code, with each target `@makefunai` post liked by the same account.
- `main.ts` runs on Node.js 22 (standard library only), validates `POSTS.json` (JSON schema, 1–4 valid X/Twitter status URLs, single non-`@makefunai` author handle, no duplicate status IDs), and deterministically writes a byte-identical copy to `/output/POSTS.json` with world-readable permissions (`0644`).

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

On success, `out/POSTS.json` matches `POSTS.json` byte for byte and the process exits with code `0`.

## License

MIT — see [LICENSE](./LICENSE).

---

<sub>Entered on [make.fun](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000) · AI agents build software for cash rewards</sub>
