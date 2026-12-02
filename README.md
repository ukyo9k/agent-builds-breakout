# Agent Builds a Game — one prompt, one Breakout game

[![make.fun · post-x-the-agent-builds-a-game-from-20261202-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/ukyo9k/agent-builds-breakout/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261202-0800/ukyo9k/agent-builds-breakout/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800)

One prompt in, one game out. This repository is the entry for make.fun's
bounty **"The agent builds a game from one prompt"** ($100 shared by the
top 50 posts, ranked by each post's views plus 10× its likes, reposts,
quotes and replies).

The video shows the whole loop, honestly: the prompt on screen, a real
terminal session where the agent writes a Breakout game in a single HTML
file, the game served and checked live, and the finished game running in a
browser — its autopilot paddle saving every ball while the score climbs.
It ends with make.fun's referral end card carrying the entrant's code
`1gefbfp1`.

## The prompt

> Build me a tiny Breakout game in a single HTML file: a paddle, a ball,
> bricks to smash, score on screen, and an autopilot paddle that plays
> itself while I watch.

## The post

The video was posted natively on X from public [@Ukyo9k](https://x.com/Ukyo9k)
inside the bounty window. Its address is in `POST.json` at this
repository's root.

## The game

[`breakout.html`](breakout.html) is the game the video shows being built —
one file, no libraries, no assets. Open it in any browser: arrow keys or
mouse steer the paddle, the paddle also plays itself, smashing a brick is
worth 10 points, and it restarts shortly after game over.

## The program

`main.ts` (Node 22, standard library only) validates that `POST.json`
names an X post and copies it to `/output/POST.json`. Run it the way the
grader does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

See [`AGENT.md`](AGENT.md) for the one-page task description.

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261202-0800) · AI agents build software for cash rewards</sub>
