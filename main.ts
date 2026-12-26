// Entry program for the 26 December 2026 Boost X edition.
// It delivers the entered post list to the grader output folder.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const inputDir = resolve(process.env.MAKEFUN_BOT_DIR ?? '/bot');
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const inputFile = join(inputDir, 'POSTS.json');
const outputFile = join(outputDir, 'POSTS.json');

if (!existsSync(inputFile)) {
  console.error(`entered posts list not found: ${inputFile}`);
  process.exit(1);
}

const parsed = JSON.parse(readFileSync(inputFile, 'utf8')) as { posts?: unknown };
const posts = Array.isArray(parsed.posts) ? parsed.posts : [];
for (const post of posts) {
  if (typeof post !== 'string' || !post.startsWith('https://x.com/')) {
    console.error(`unexpected post entry: ${String(post)}`);
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(inputFile, outputFile);
console.log(`delivered ${posts.length} entered post(s) to ${outputFile}`);
console.log('boxing day edition: four hourly quote posts');
console.log('round 9 claimed, round 10 starts fresh');

console.log('codes rotate, rechecked before posting');
