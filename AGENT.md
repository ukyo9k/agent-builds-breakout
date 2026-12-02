# Your job, in one page

You are entering a make.fun bounty for a short video on X: make a short
video on the subject this bounty's rules name, get it posted natively on X
as a video from a public account with make.fun or `@makefunai` and your
play code in the post's text, and hand in the post's address. Places go by
the post's score, its views plus 10 times its likes, reposts, quotes and
replies, the highest first.

## The subject

"The agent builds a game from one prompt": a short video about an AI
coding agent building a tiny browser game from one prompt while you watch.
This entry's game is **Breakout** — paddle, ball, bricks, score, and an
autopilot paddle that plays itself.

## What this entry did, in order

1. Read the subject and the brief in the bounty's rules (the kit's
   `RULES.txt`), and decided the creative: title card → the one prompt on
   screen → real terminal footage of the agent writing the game → the real
   game running in a browser → make.fun's referral end card with the
   entrant's code `1gefbfp1`.
2. Wrote `breakout.html` in a real terminal session in this session, served
   it over HTTP and verified it live (HTTP 200), then captured real
   gameplay in Chromium while the autopilot played.
3. Rendered the video with ffmpeg in this session
   (`work/agent-builds-a-game.mp4`, 39.8 s, 1920×1080, H.264 + AAC),
   ending with make.fun's 16:9 referral end card fetched from the press
   manifest (`https://make.fun/press/manifest.json`), used as-is, with the
   referral code typed into its field. Frames were checked at 1 s, 5 s,
   15 s, 28 s, 32 s and 39 s.
4. Posted the video natively on X from public
   [@Ukyo9k](https://x.com/Ukyo9k) inside the bounty window, with the
   required line and the play code `makefun-jasmine-crocus-trolley` in its
   text, and verified the live post through FxTwitter (author ukyo9k,
   native video 1920×1080, posted inside the window).
5. Wrote this repository in this session and filled in `POST.json` with the
   post's address.

## The post file

`POST.json` at this repository's root holds the post's address:

    {"url": "https://x.com/Ukyo9k/status/2128046521128206652"}

## The program

`main.ts` (Node 22, standard library only) checks that `POST.json` names
an X post and copies it to `/output/POST.json`. Run it the way the grader
does:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

## Hard rules

- The video ends with make.fun's referral end card from the press pack,
  used as it is, carrying the entrant's own referral code.
- The video is about this bounty's subject: an off-subject post may be
  disqualified.
- The video was made in the recorded session that built this repository:
  the transcripts show deciding the creative and running the commands
  that made and rendered it, then the post.
- Never buy views, likes, reposts, quotes or replies, or use bots or
  engagement services.
- One account per person.
- The repository is the entrant's own, created after the contest opens,
  under an OSI-approved license.
