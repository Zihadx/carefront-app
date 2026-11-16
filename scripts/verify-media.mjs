#!/usr/bin/env node
/**
 * Verifies every photo in src/config/homepage-media.ts actually resolves and
 * is an image. Run from a machine with normal internet access:
 *
 *   npm run verify:media
 *
 * Exits non-zero if any URL fails, so it can also gate CI.
 */
import { readFileSync } from "node:fs";

const src = readFileSync(new URL("../src/config/homepage-media.ts", import.meta.url), "utf8");
const ids = [...new Set([...src.matchAll(/asset\("(photo-[\w-]+)"/g)].map((m) => m[1]))];
const url = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

let failed = 0;
for (const id of ids) {
  try {
    const res = await fetch(url(id), { method: "GET", redirect: "follow" });
    const type = res.headers.get("content-type") ?? "";
    const ok = res.ok && type.startsWith("image/");
    if (!ok) failed++;
    console.log(`${ok ? "OK  " : "FAIL"} ${res.status} ${type.padEnd(12)} ${id}`);
  } catch (e) {
    failed++;
    console.log(`FAIL ERR ${id} ${e.message}`);
  }
}
console.log(`\n${ids.length - failed}/${ids.length} images OK`);
process.exit(failed ? 1 : 0);
