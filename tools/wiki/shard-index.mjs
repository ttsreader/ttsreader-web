#!/usr/bin/env node
// Splits the WikiTTS index (EN-consolidated-log.txt, lines "Title:synthesisId:Voice") into small files that the
// /wiki/ page loads on demand, instead of downloading the whole 5.6 MB index on every visit.
//
//   node tools/wiki/shard-index.mjs <path-to-EN-consolidated-log.txt> [outDir=static/wiki/data]
//
// Writes:
//   idx/<xx>.json  256 shards keyed by fnv1a(lower-case title) & 0xff: { "<lower title>": { "<Title>": { "<Voice>": "<id>" } } }
//   titles.bin     Bloom filter of lower-case titles (tells which in-article links point to narrated articles)
//   meta.json      article count, voices, Bloom parameters, generation date
//
// The hash functions here must stay identical to the ones in static/wiki/wiki.js.

import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const [, , input, outArg] = process.argv;
if (!input) {
  console.error("Usage: node tools/wiki/shard-index.mjs <EN-consolidated-log.txt> [outDir]");
  process.exit(1);
}
const outDir = resolve(outArg || "static/wiki/data");

export function fnv1a(str) {
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}
export function djb2(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = (Math.imul(h, 33) + str.charCodeAt(i)) >>> 0;
  return h >>> 0;
}
export const shardOf = (lower) => (fnv1a(lower) & 0xff).toString(16).padStart(2, "0");

const lines = readFileSync(input, "utf8").split(/\r?\n/).filter(Boolean);
const articles = new Map(); // Title -> { Voice: id }
let skipped = 0;
for (const line of lines) {
  const parts = line.split(":");
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) { skipped++; continue; }
  const [title, id, voice] = parts;
  if (!articles.has(title)) articles.set(title, {});
  articles.get(title)[voice] = id;
}

const shards = new Map();
for (const [title, voices] of articles) {
  const lower = title.toLowerCase();
  const key = shardOf(lower);
  if (!shards.has(key)) shards.set(key, {});
  const shard = shards.get(key);
  (shard[lower] ||= {})[title] = voices;
}

rmSync(join(outDir, "idx"), { recursive: true, force: true });
mkdirSync(join(outDir, "idx"), { recursive: true });
let maxBytes = 0;
for (let i = 0; i < 256; i++) {
  const key = i.toString(16).padStart(2, "0");
  const body = JSON.stringify(shards.get(key) || {});
  maxBytes = Math.max(maxBytes, body.length);
  writeFileSync(join(outDir, "idx", `${key}.json`), body);
}

// Bloom filter, about 1% false positives.
const n = articles.size;
const m = Math.ceil(n * 9.6 / 8) * 8;
const k = 7;
const bits = new Uint8Array(m / 8);
for (const title of articles.keys()) {
  const lower = title.toLowerCase();
  const h1 = fnv1a(lower), h2 = djb2(lower) | 1;
  for (let i = 0; i < k; i++) {
    const bit = (h1 + Math.imul(i, h2) >>> 0) % m;
    bits[bit >> 3] |= 1 << (bit & 7);
  }
}
writeFileSync(join(outDir, "titles.bin"), bits);

const voiceCounts = {};
for (const v of articles.values()) for (const voice of Object.keys(v)) voiceCounts[voice] = (voiceCounts[voice] || 0) + 1;
const meta = { count: n, voices: voiceCounts, bloom: { m, k }, shards: 256, generated: new Date().toISOString().slice(0, 10) };
writeFileSync(join(outDir, "meta.json"), JSON.stringify(meta));

console.log(`${n} articles, ${skipped} skipped lines, largest shard ${(maxBytes / 1024).toFixed(1)} KB, bloom ${(m / 8 / 1024).toFixed(1)} KB`);
console.log(JSON.stringify(meta));
