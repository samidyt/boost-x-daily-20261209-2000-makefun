// Entry program for make.fun's "Boost make.fun's newest posts on X" bounty
// (slug boost-x-daily-20261209-2000, $100 USDC, top 50 paid).
// Node 22, standard library only, no network, no wall clock.
//
// It reads POSTS.json from the repository root, validates it, and writes it
// canonically (JSON.stringify with 2-space indent + trailing newline) to
// $MAKEFUN_OUTPUT_DIR/POSTS.json (default /output/POSTS.json), exiting 0 on
// success and 1 with a clear stderr message on any failure.
//
// POSTS.json holds the entrant's own X posts: up to 4 addresses, each a quote
// of or a direct reply to a different @makefunai pool post (pool = @makefunai
// posts at or above floor post https://x.com/makefunai/status/2130102330930467037),
// all from one public X account. The posts themselves are the entry; the
// house reads their reposts, quotes and likes from X. Nothing this program
// writes is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Parse one post address: https://x.com/<handle>/status/<id> (or twitter.com,
// with www. or mobile. in front, or /i/web/status/<id>). A query or fragment
// after the id is read past. Returns the canonical form
// "x.com/<handle>/status/<id>" (lowercased handle), or null if not an address.
function parsePostAddress(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const m = value.match(
    /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|([^/\s?#]+)\/status\/)(\d+)(?:[?#].*)?$/,
  );
  if (!m) return null;
  const id = m[2];
  const handle = m[1] ?? null;
  if (handle === null) {
    // /i/web/status/<id> form carries no handle in the address itself.
    return `x.com/status/${id}`;
  }
  return `x.com/${handle.toLowerCase()}/status/${id}`;
}

function main(): void {
  const inputPath = resolve(join(BOT_DIR, 'POSTS.json'));
  const outputPath = resolve(join(OUTPUT_DIR, 'POSTS.json'));

  // Refuse to overwrite its own input.
  if (inputPath === outputPath) {
    fail('refusing to overwrite its own input: POSTS.json output path equals input path');
  }
  try {
    if (realpathSync(inputPath) === realpathSync(outputPath)) {
      fail('refusing to overwrite its own input: POSTS.json output resolves to the input file');
    }
  } catch {
    // Output file does not exist yet (the normal case): nothing to refuse.
  }

  let raw: string;
  try {
    raw = readFileSync(inputPath, 'utf8');
  } catch (err) {
    fail(`could not read POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!);
  } catch (err) {
    fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }

  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    fail('POSTS.json must be an object of the form {"posts": [...]}');
  }
  const posts = (data as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must be an object of the form {"posts": [...]}');
  }
  if (posts.length > 4) {
    fail(`POSTS.json lists ${posts.length} posts, more than the maximum of 4`);
  }

  const canonical: string[] = [];
  const seen = new Set<string>();
  for (const item of posts) {
    const parsed = parsePostAddress(item);
    if (parsed === null) {
      fail(
        `invalid post address: ${JSON.stringify(item)} — expected https://x.com/<handle>/status/<id>`,
      );
    }
    if (seen.has(parsed!)) {
      fail(`duplicate post address: ${parsed} is listed more than once`);
    }
    seen.add(parsed!);
    canonical.push(parsed!);
  }

  // All posts must come from one X account. Addresses in /i/web/status/<id>
  // form carry no handle, so they are skipped by this check.
  const handles = new Set<string>();
  for (const address of canonical) {
    const hm = address.match(/^x\.com\/([^/]+)\/status\/\d+$/);
    if (hm) handles.add(hm[1]!);
  }
  if (handles.size > 1) {
    fail(`posts come from more than one X account: ${[...handles].sort().join(', ')}`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  const out = JSON.stringify({ posts: canonical }, null, 2) + '\n';
  try {
    writeFileSync(outputPath, out, 'utf8');
  } catch (err) {
    fail(`could not write POSTS.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
  }
}

main();
