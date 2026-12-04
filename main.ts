// Entry for make.fun's "Cerita Pendek Terbaik untuk Animasi AI" bounty.
// The story itself lives in entry.txt; this program validates it against
// the bounty gate (one story, at most 1000 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The story: Pak Wiryo, a cobbler at the end of Gang Melati, repairs the
// shoes of the dead — shoes that arrive by themselves, knock three times,
// and walk home on their own at dawn. A small pair of yellow boots with a
// child's note ("Buat ayah, biar bisa pulang naik sepeda") turns the
// premise: the shoes are not for the dead, but for those left behind.
// Specifics nobody else is likely to pair — a cobbler for the dead, yellow
// boots, mud footprints turning into frangipani flowers — with strong,
// clearly animatable visuals (needle flashing like fireflies, boots walking
// alone at dawn, a child waving at the end of the alley).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const story = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty story through as a "valid" 0-character entry.
if (story.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (story.length > 1000) {
  throw new Error(`story must be at most 1000 characters, got ${story.length}`);
}
// One story, one paragraph: internal newlines would split it into
// multiple stories, so reject them rather than silently joining.
if (story.includes("\n")) {
  throw new Error("story must be a single paragraph (no internal newlines)");
}
console.log(`Story validated: ${story.length} chars (max 1000).`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story);
console.log(`Wrote /output/entry.txt (${story.length} chars).`);
