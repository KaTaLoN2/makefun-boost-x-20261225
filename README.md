# Boost X round opening 25 December 2026

![bounty](https://make.fun/badge/boost-x-daily-20261225-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261225-2000/KaTaLoN2/makefun-boost-x-20261225/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261225-2000/KaTaLoN2/makefun-boost-x-20261225/reward.svg)

Four quote posts for the daily [make.fun](https://make.fun) bounty:
https://make.fun/bounty/boost-x-daily-20261225-2000

Posts go up an hour apart and each one is entered right away.
The current list lives in `POSTS.json`.

`main.ts` (Node 22, standard library only) validates that list:
one author, no repeats, pool account excluded.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
