// Entry program for a make.fun video-on-X bounty (Node 22, standard
// library only). It copies POST.json from the repository root to
// /output/POST.json, where the gate reads it, after checking that the URL
// inside it really names an X post. That is all it has to do: the entry
// itself is the post — a short video on X about an AI agent building a
// tiny Breakout game from one prompt, ending with make.fun's referral
// end card carrying the entrant's code.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address: https://x.com/<handle>/status/<digits>, or the same
// on twitter.com (www. or mobile. allowed, /i/web/status/<id> allowed).
const POST_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
const WEB_STATUS_URL =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/i\/web\/status\/\d+$/;

const postPath = join(BOT_DIR, 'POST.json');
let post;
try {
  post = JSON.parse(readFileSync(postPath, 'utf8'));
} catch (err) {
  console.error(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}

if (
  typeof post !== 'object' ||
  post === null ||
  typeof post.url !== 'string' ||
  (!POST_URL.test(post.url) && !WEB_STATUS_URL.test(post.url))
) {
  console.error('POST.json does not name an X post: expected {"url": "https://x.com/<handle>/status/<id>"}');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postPath, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
