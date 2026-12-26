// Round ten of the daily make.fun Boost X bounty (25 Dec 2026).
// Checks the submitted quote list, then writes a small summary.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.MAKEFUN_BOT_DIR ?? '.';
const dest = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(why: string): never {
  console.error(`round10: ${why}`);
  process.exit(1);
}

let data: { posts?: unknown };
try {
  data = JSON.parse(readFileSync(join(base, 'POSTS.json'), 'utf8'));
} catch {
  fail('POSTS.json unreadable');
}

const list = data.posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 4) {
  fail('expected one to four posts');
}

const pattern = /^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/([0-9]{10,})$/;
const ids = new Set<string>(); // status ids seen so far
const urls: string[] = [];
let author = '';

for (const item of list) {
  if (typeof item !== 'string') fail('entry is not a string');
  const url = item.trim();
  const match = pattern.exec(url);
  if (!match) fail(`bad status url: ${url}`);
  const who = match[1].toLowerCase();
  author ||= who;
  if (who !== author) fail('mixed authors');
  if (ids.has(match[2])) fail('duplicate post');
  ids.add(match[2]);
  urls.push(url);
}

if (author === 'makefunai') fail('entrant cannot be the pool account');

mkdirSync(dest, { recursive: true });
writeFileSync(join(dest, 'POSTS.json'), JSON.stringify({ posts: urls }, null, 2) + '\n');
writeFileSync(
  join(dest, 'summary.json'),
  JSON.stringify({ round: 'boost-x-daily-20261225-2000', author, urls }, null, 2) + '\n',
);
console.log(`round10: ${urls.length} post(s) by @${author}`);
