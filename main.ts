import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

interface PostsManifest {
  posts: unknown;
}

interface ParsedPostUrl {
  handle: string | null;
  statusId: string;
}

const POST_URL_PATTERN =
  /^https:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(?:([A-Za-z0-9_]+)\/status|i\/web\/status)\/(\d+)(?:[?#].*)?$/;

function resolvePaths(): { botDir: string; outputDir: string } {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  return { botDir, outputDir };
}

function parsePostUrl(value: unknown, index: number): ParsedPostUrl {
  if (typeof value !== 'string') {
    throw new Error(`Invalid X post URL at index ${index}: expected string.`);
  }
  const match = POST_URL_PATTERN.exec(value);
  if (!match) {
    throw new Error(`Invalid X post URL at index ${index}: ${value}`);
  }
  const handle = match[1] ? match[1].toLowerCase() : null;
  const statusId = match[2];
  if (handle === 'makefunai') {
    throw new Error(`Post at index ${index} cannot be authored by @makefunai.`);
  }
  return { handle, statusId };
}

function validatePostsPayload(rawContent: string): void {
  let parsed: PostsManifest;
  try {
    parsed = JSON.parse(rawContent) as PostsManifest;
  } catch (err) {
    throw new Error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }

  if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.posts)) {
    throw new Error('POSTS.json must be an object with a "posts" array.');
  }

  if (parsed.posts.length < 1 || parsed.posts.length > 4) {
    throw new Error(`POSTS.json must list between 1 and 4 posts, got ${parsed.posts.length}.`);
  }

  const seenIds = new Set<string>();
  let expectedHandle: string | null = null;

  for (const [index, entry] of parsed.posts.entries()) {
    const { handle, statusId } = parsePostUrl(entry, index);
    if (seenIds.has(statusId)) {
      throw new Error(`Duplicate post status ID ${statusId} at index ${index}.`);
    }
    seenIds.add(statusId);

    if (handle !== null) {
      if (expectedHandle === null) {
        expectedHandle = handle;
      } else if (expectedHandle !== handle) {
        throw new Error(
          `All posts must come from one X account (saw @${expectedHandle} and @${handle}).`
        );
      }
    }
  }
}

function main(): void {
  const { botDir, outputDir } = resolvePaths();
  const sourcePath = join(botDir, 'POSTS.json');
  const destinationPath = join(outputDir, 'POSTS.json');

  const rawBytes = readFileSync(sourcePath);
  validatePostsPayload(rawBytes.toString('utf8'));

  mkdirSync(outputDir, { recursive: true, mode: 0o755 });
  chmodSync(outputDir, 0o755);

  writeFileSync(destinationPath, rawBytes, { mode: 0o644 });
  chmodSync(destinationPath, 0o644);
}

try {
  main();
} catch (err) {
  console.error(`Failed to export POSTS.json: ${(err as Error).message}`);
  process.exit(1);
}
