#!/usr/bin/env node
// Adds a small Wikipedia lead image to every curated link on the /wiki/ landing page.
//
//   node tools/wiki/curated-thumbs.mjs [page=static/wiki/index.html]
//
// For each <a data-article="Title"> inside #collections, reads the article's summary from the Wikipedia REST API
// and writes <img class="thumb" ...> (a 120 px Wikimedia thumbnail, shown at 48 px) at the start of the link.
// Links without an image get a lettered placeholder. Safe to run again: existing thumbnails are replaced.
// The images stay on Wikimedia's servers (nothing is downloaded into the repo).

import { readFileSync, writeFileSync } from "node:fs";

const page = process.argv[2] || "static/wiki/index.html";
const UA = "TTSReaderWikiBuild/1.0 (https://ttsreader.com/)";
const REST = "https://en.wikipedia.org/api/rest_v1/page/summary/";

const html = readFileSync(page, "utf8");
const start = html.indexOf('id="collections"');
const end = html.indexOf("      </div>\n    </section>", start);
if (start < 0 || end < 0) throw new Error("#collections not found");

const linkRe = /<a href="([^"]+)"((?: data-indexed)?) data-article="([^"]+)">(?:<img class="thumb"[^>]*>|<span class="thumb thumb-letter"[^>]*>.<\/span>)?([^<]*)<\/a>/g;
const section = html.slice(start, end);
const titles = [...section.matchAll(linkRe)].map((m) => m[3]);
console.log(`${titles.length} curated links`);

const escapeAttr = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
async function thumbFor(title) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch(REST + encodeURIComponent(title), { headers: { "User-Agent": UA, "Api-User-Agent": UA } });
    if (res.status === 429) { await new Promise((r) => setTimeout(r, 2000 * (attempt + 1))); continue; }
    if (!res.ok) return null;
    const d = await res.json();
    if (!d.thumbnail?.source) return null;
    const src = d.thumbnail.source.split("?")[0].replace(/\/\d+px-/, "/120px-");
    return { src, ratio: d.thumbnail.width / d.thumbnail.height };
  }
  return null;
}

const thumbs = new Map();
let missing = 0;
for (const title of titles) {
  const t = await thumbFor(title);
  if (!t) missing++;
  thumbs.set(title, t);
  await new Promise((r) => setTimeout(r, 100)); // be gentle with the API
}

const updated = section.replace(linkRe, (_, href, indexed, title, text) => {
  const t = thumbs.get(title);
  const label = text.trim();
  const thumb = t
    ? `<img class="thumb" src="${escapeAttr(t.src)}" width="48" height="48" alt="" loading="lazy" decoding="async">`
    : `<span class="thumb thumb-letter" aria-hidden="true">${label.charAt(0)}</span>`;
  return `<a href="${href}"${indexed} data-article="${title}">${thumb}${text}</a>`;
});
writeFileSync(page, html.slice(0, start) + updated + html.slice(end));
console.log(`done: ${titles.length - missing} with images, ${missing} with a letter placeholder`);
