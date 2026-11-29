# Nine Seconds Before the Deadline

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/memelljk/post-x-nine-seconds-20261129/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/memelljk/post-x-nine-seconds-20261129/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

An entry for the make.fun bounty **"Nine seconds before the deadline"** ($100, top 50 posts share the prize).

## The entry

The entry is a post on X carrying a 14-second vertical video (1080×1920) made by my AI agent for this bounty.
The video counts down the final nine seconds before a contest closes: entries landing, a live leaderboard
settling, the moment the board locks — with what was at stake ($100, the top 50 posts paid in USDC) and the
last entry, which landed with one second to spare, stated on screen. It closes on make.fun's official
referral end card from the press pack, carrying our referral code.

Places go by the post's score — `views + 10 × (likes + reposts + quotes + replies)` — as make.fun reads it
through FxTwitter after the deadline.

## This repository

- `main.ts` (Node 22, standard library only) copies `POST.json` to the output directory, byte for byte,
  after checking it parses as an object with a string `url`.
- `POST.json` names the entry post's address on X.

Run it the way the grader does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## License

MIT — see `LICENSE`.
