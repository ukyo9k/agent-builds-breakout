// make.fun entry runner — "The agent builds a game from one prompt".
//
// The entry itself is a short video posted on X: an AI agent builds a
// tiny Breakout game from a single prompt, and the video ends with
// make.fun's referral end card carrying the entrant's code. This program
// is only the delivery step: it takes POST.json (which holds the live
// post URL) from the repo root, checks the URL really points at an X
// post, and drops an exact copy into the output directory the grader
// reads from.
//
// Node 22, standard library only. No network, no dependencies.
//
// Local run (stands in for /bot and /output inside the grader):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BOT_DIR = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const POST_FILE = 'POST.json';

// Hosts that serve X posts.
const X_HOSTS = new Set([
  'x.com',
  'www.x.com',
  'mobile.x.com',
  'twitter.com',
  'www.twitter.com',
  'mobile.twitter.com',
]);

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Read POST.json from the bot dir and return the parsed object.
function loadPost(): Record<string, unknown> {
  const path = join(BOT_DIR, POST_FILE);
  if (!existsSync(path)) {
    fail(`no ${POST_FILE} found in ${BOT_DIR}`);
  }
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (err) {
    fail(`could not read ${path}: ${(err as Error).message}`);
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw!);
  } catch (err) {
    fail(`${POST_FILE} is not valid JSON: ${(err as Error).message}`);
  }
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    fail(`${POST_FILE} must contain a JSON object with a "url" field`);
  }
  return parsed as Record<string, unknown>;
}

// A valid X post address is:
//   https://x.com/<handle>/status/<id>
// (twitter.com works too, and /i/web/status/<id> is accepted as well).
// Returns true only when every part checks out.
function isXPostUrl(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }
  if (url.protocol !== 'https:') return false;
  if (!X_HOSTS.has(url.hostname)) return false;

  const parts = url.pathname.split('/').filter(Boolean);
  // [handle, "status", id]  or  ["i", "web", "status", id]
  if (parts.length === 3 && parts[1] === 'status') {
    return parts[0].length > 0 && /^\d+$/.test(parts[2]);
  }
  if (parts.length === 4 && parts[0] === 'i' && parts[1] === 'web' && parts[2] === 'status') {
    return /^\d+$/.test(parts[3]);
  }
  return false;
}

// Pull the handle and numeric status id out of an already-validated URL,
// for the one-line summary printed after a successful run.
function describePost(url: string): string {
  const parsed = new URL(url);
  const parts = parsed.pathname.split('/').filter(Boolean);
  const handle = parts[0] === 'i' ? 'web' : parts[0];
  const statusId = parts[parts.length - 1];
  if (statusId === undefined || statusId.length === 0 || !/^\d+$/.test(statusId)) {
    fail(`status id in ${url} is not a non-empty run of digits`);
  }
  return `https://x.com/${handle}/status/${statusId}`;
}

function main(): void {
  const post = loadPost();
  if (!isXPostUrl(post.url)) {
    fail(
      `${POST_FILE} does not name an X post — expected {"url": "https://x.com/<handle>/status/<id>"}`,
    );
  }
  console.log(`Validated X post: ${describePost(post.url as string)}`);

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const source = join(BOT_DIR, POST_FILE);
  const target = join(OUTPUT_DIR, POST_FILE);
  try {
    copyFileSync(source, target);
  } catch (err) {
    fail(`could not copy ${POST_FILE} to ${OUTPUT_DIR}: ${(err as Error).message}`);
  }
}

main();
