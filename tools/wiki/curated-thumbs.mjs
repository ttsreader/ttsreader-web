#!/usr/bin/env node
// Self-hosted images for the curated links on the /wiki/ landing page.
//
//   node tools/wiki/curated-thumbs.mjs <WikiScraper folder> [page=static/wiki/index.html]
//
// The narration pipeline (wikiTTSReader/scrapewiki.js) saved each article's Wikipedia lead image as
// <WikiScraper>/<Title>_<yyyymmdd>/images/_thumbnail.jpg (330 px wide). For every <a data-article="Title">
// in #collections this writes, under static/wiki/thumbs/:
//   <slug>-sm.webp  96×96 square crop, shown at 48 px beside the link
//   <slug>.webp     up to 330 px wide, shown in the hover card
// and puts <img class="thumb" ... data-large="..."> at the start of the link. Links without an image get a lettered
// placeholder. Safe to run again.

import { readFileSync, writeFileSync, readdirSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp");

const [, , scraperDir, pageArg] = process.argv;
if (!scraperDir) {
  console.error("Usage: node tools/wiki/curated-thumbs.mjs <WikiScraper folder> [page]");
  process.exit(1);
}
const page = pageArg || "static/wiki/index.html";
const outDir = "static/wiki/thumbs";
const urlBase = "/wiki/thumbs/";
mkdirSync(outDir, { recursive: true });

const html = readFileSync(page, "utf8");
const start = html.indexOf('id="collections"');
const end = html.indexOf("      </div>\n    </section>", start);
if (start < 0 || end < 0) throw new Error("#collections not found");

const linkRe = /<a href="([^"]+)"((?: data-indexed)?(?: rel="nofollow")?) data-article="([^"]+)">(?:<img class="thumb"[^>]*>|<span class="thumb thumb-letter"[^>]*>.<\/span>)?([^<]*)<\/a>/g;
const section = html.slice(start, end);
const titles = [...section.matchAll(linkRe)].map((m) => m[3]);

// Scraper folders are named <encoded title>_<date>; pick the newest per title.
const folders = new Map();
for (const name of readdirSync(scraperDir)) {
  const m = /^(.*)_(\d{8})$/.exec(name);
  if (!m) continue;
  let title = m[1];
  try { title = decodeURIComponent(title); } catch (e) { /* keep as is */ }
  const prev = folders.get(title);
  if (!prev || prev.date < m[2]) folders.set(title, { name, date: m[2] });
}

const slug = (t) => t.replace(/[^A-Za-z0-9_-]+/g, "_");
const made = new Map();
let missing = 0, bytes = 0;
for (const title of titles) {
  const folder = folders.get(title);
  const src = folder && join(scraperDir, folder.name, "images", "_thumbnail.jpg");
  if (!src || !existsSync(src)) { missing++; continue; }
  const s = slug(title);
  const small = join(outDir, `${s}-sm.webp`);
  const large = join(outDir, `${s}.webp`);
  const a = await sharp(src).resize(96, 96, { fit: "cover", position: "attention" }).webp({ quality: 72 }).toFile(small);
  const b = await sharp(src).resize({ width: 330, withoutEnlargement: true }).webp({ quality: 78 }).toFile(large);
  bytes += a.size + b.size;
  made.set(title, { small: `${urlBase}${s}-sm.webp`, large: `${urlBase}${s}.webp`, w: b.width, h: b.height });
}

const updated = section.replace(linkRe, (_, href, indexed, title, text) => {
  const t = made.get(title);
  const thumb = t
    ? `<img class="thumb" src="${t.small}" width="48" height="48" alt="" loading="lazy" decoding="async" data-large="${t.large}" data-w="${t.w}" data-h="${t.h}">`
    : `<span class="thumb thumb-letter" aria-hidden="true">${text.trim().charAt(0)}</span>`;
  return `<a href="${href}"${indexed} data-article="${title}">${thumb}${text}</a>`;
});
writeFileSync(page, html.slice(0, start) + updated + html.slice(end));
console.log(`${titles.length} links: ${made.size} images (${(bytes / 1024).toFixed(0)} KB in total), ${missing} letter placeholders`);
