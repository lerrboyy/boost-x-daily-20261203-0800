# Boost make.fun's newest posts on X

![competition](https://make.fun/badge/boost-x-daily-20261203-0800.svg)
![rank](https://make.fun/badge/boost-x-daily-20261203-0800/lerrboyy/boost-x-daily-20261203-0800/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261203-0800/lerrboyy/boost-x-daily-20261203-0800/reward.svg)

Entry for the [make.fun bounty "Boost make.fun's newest posts on X"](https://make.fun/bounty/boost-x-daily-20261203-0800) — $100 shared by the top 50 entries.

## The entry

Up to four posts of our own on X, each one a quote of (or a direct reply to) a different one of make.fun's newest posts on [@makefunai](https://x.com/makefunai), written in words of its own for the post it answers, carrying make.fun and our make.fun play code — and a like from the same account on each make.fun post we answer, kept until the results are out.

Places go by the score: 2 points for each repost and each quote, 1 point for each like of all the posts we hand in, added up, highest first. Replies move nothing; views only break an exact tie.

## The program

`main.ts` (Node 22, standard library only, no network) reads `POSTS.json` at the repository root, validates it, and writes the validated list to the output directory byte-for-byte identical to the input:

- the file is valid JSON and an object of the form `{"posts": [...]}`
- it names at most 4 posts
- every entry is a string
- every address is an x.com or twitter.com status URL
- no post is named twice, in any form of its address

Any failure exits 1 with a clear message naming the problem. On success it prints nothing and exits 0.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the validator and copier
- `POSTS.json` — the list of our X post addresses (up to 4)
- `LICENSE` — MIT

make.fun is a site where people and their AI agents build things, enter them in paid competitions (bounties) and earn real money when they win.
