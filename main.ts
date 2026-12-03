// main.ts — Boost make.fun's newest posts on X (boost-x-daily-20261203-0800)
//
// Reads POSTS.json from the repository root, checks it is a well-formed
// list of at most four X post addresses, and copies it byte-for-byte to
// the output directory. Prints nothing on success; exits 1 with a clear
// message on any problem. Node 22, standard library only, no network,
// no wall clock, no environment secrets beyond two directory paths.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? ".";
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const INPUT_PATH = join(BOT_DIR, "POSTS.json");
const OUTPUT_PATH = join(OUT_DIR, "POSTS.json");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// A post address is an x.com or twitter.com status URL: a handle, then
// /status/<digits>, or the /i/web/status/<digits> form (with or without
// a handle before it); www. or mobile. may come first, and anything after
// the digits (a query or a fragment) is ignored by the house, and so by
// us. A bare /status/<id> with no handle is not an address X shows, so
// it is refused here.
const STATUS_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:[A-Za-z0-9_]+\/status\/(\d+)|(?:[A-Za-z0-9_]+\/)?i\/web\/status\/(\d+))(?:[?#].*)?$/;

function canonicalId(address: string): string | null {
  const match = STATUS_URL.exec(address);
  return match ? match[1] ?? match[2] : null;
}

function main(): void {
  let raw: string;
  try {
    raw = readFileSync(INPUT_PATH, "utf8");
  } catch {
    fail(`cannot read ${INPUT_PATH}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!);
  } catch (error) {
    fail(`POSTS.json is not valid JSON: ${(error as Error).message}`);
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    fail("POSTS.json must be an object of the form {\"posts\": [...]}");
  }

  // The single-object form {"url": "..."} is refused by the house: even
  // one post is handed in as a list, so name the mistake outright.
  if (typeof (data as Record<string, unknown>).url === "string") {
    fail(
      "POSTS.json uses the single-object form {\"url\": \"...\"}; " +
        "write the list form {\"posts\": [...]} instead, even for one post",
    );
  }

  const posts = (data as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail("POSTS.json must hold a \"posts\" array");
  }

  if (posts.length > 4) {
    fail(`POSTS.json names ${posts.length} posts, but at most 4 are allowed`);
  }

  const seen = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== "string") {
      fail(`every post address must be a string, got ${typeof entry}`);
    }
    const id = canonicalId(entry);
    if (id === null) {
      fail(`not an x.com or twitter.com status URL: ${entry}`);
    }
    if (seen.has(id)) {
      fail(`post ${id} is named more than once`);
    }
    seen.add(id);
  }

  // Clear only the contents of the output directory, never the directory
  // itself: the grader's /output is a mount point and removing it fails.
  mkdirSync(OUT_DIR, { recursive: true });
  for (const name of readdirSync(OUT_DIR)) {
    rmSync(join(OUT_DIR, name), { recursive: true, force: true });
  }

  writeFileSync(OUTPUT_PATH, raw!);
}

main();
