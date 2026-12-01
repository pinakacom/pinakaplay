// Re-downloads every photo in public/media/pexels from Pexels.
//
// The file list comes from credits.json (written when the set was first collected), so this needs no
// API key — it only fetches the images themselves. Run it after adding an entry to
// src/content/images.ts and appending it to credits.json, or after changing WIDTHS.

import { mkdir, readFile, writeFile } from "node:fs/promises";

const WIDTHS = [600, 1200, 1800];
const dir = new URL("../public/media/pexels/", import.meta.url);
const credits = JSON.parse(await readFile(new URL("credits.json", dir), "utf8"));

await mkdir(dir, { recursive: true });

let done = 0;
let failed = 0;

for (const { file, pexelsId } of credits) {
  for (const w of WIDTHS) {
    const url = `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=webp`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 2000) throw new Error(`suspiciously small (${buf.length} bytes)`);
      await writeFile(new URL(`${file}-${w}.webp`, dir), buf);
      done++;
      process.stdout.write(`\r${done} files`);
    } catch (err) {
      failed++;
      console.error(`\nfailed ${file}-${w}: ${err.message}`);
    }
  }
}

console.log(`\n${done} downloaded, ${failed} failed`);
if (failed) process.exitCode = 1;
