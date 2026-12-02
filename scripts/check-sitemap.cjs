// Sitemap count/reciprocity checks (the sitemap is hand-maintained and
// drifts otherwise; run after every sitemap edit and in the QA pass).
// Run: node scripts/check-sitemap.cjs
//
// The blog/guides sections were deleted 2026-12-02 (delete-all): the
// blog checks (3-7 in the old numbering) are gone. The sitemap is now
// exactly the non-blog source scripts/sitemap-nonblog.xml (935 URLs).
//
// SPLIT (2026-11-22): public/sitemap.xml is a sitemap-index listing
// public/sitemap-1.xml ... sitemap-N.xml (see scripts/sitemap-split.cjs).
// Checks run on the UNION of all parts, so every check below is unchanged
// in meaning; check 0 validates the split layout itself (index lists
// exactly the parts on disk, each part under the Cloudflare 25 MiB limit
// with margin, and under the 50,000-URL protocol limit).
//
// Checks:
//  0. Split layout: index is a sitemapindex; parts on disk == parts listed;
//     each part < 20 MiB and < 50,000 URLs.
//  1. No duplicate <loc> values.
//  2. Every <loc> ends with '/' (trailing-slash canonicals).
//  3. No removed-section URL: no <loc> under /blog/ or /guides/ (any
//     locale) — the blog/guides sections were deleted 2026-12-02.
//  4. Total URL count == the <url> count in scripts/sitemap-nonblog.xml,
//     and the assembled <loc> set is exactly the non-blog set (no missing,
//     no extra entries).
//  5. No duplicate hreflang within any <url> block (Defect A dedupe guard —
//     a repeated hreflang, same href or not, fails).
//  6. Generic reciprocity for EVERY entry: each alternate href is itself
//     a <loc> in the sitemap, and the href's entry links back — for lang
//     != x-default it must list this entry's loc under this entry's
//     language; x-default hrefs must agree across the pair.
// Exit 0 on pass, 1 on any failure (prints every failure, not just the first).

const fs = require('fs');
const path = require('path');
const {
  readSitemapEntries,
  extractUrlBlocks,
  CHECK_MAX_BYTES,
  PART_MAX_URLS,
} = require('./sitemap-split.cjs');

const REPO_ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(REPO_ROOT, 'public');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');
const NONBLOG_PATH = path.join(__dirname, 'sitemap-nonblog.xml');
const BASE = 'https://compressmypic.online';
const LANGS = ['en', 'es', 'pt', 'fr', 'de', 'it', 'id', 'ru', 'ja', 'ko', 'zh', 'hi', 'ar', 'tr', 'vi', 'bn', 'ur'];

const failures = [];
const fail = (msg) => failures.push(msg);

function main() {
  const { entries, parts, index } = readSitemapEntries(PUBLIC_DIR);

  // 0. Split layout: public/sitemap.xml must be a sitemap-index listing
  //    exactly the part files on disk; each part under the Cloudflare
  //    25 MiB limit (checked at 20 MiB for margin) and under the
  //    50,000-URL protocol limit.
  const partInfo = [];
  if (!index) {
    fail('public/sitemap.xml is not a sitemap-index (expected the split layout)');
  }
  const onDiskParts = fs
    .readdirSync(PUBLIC_DIR)
    .filter((f) => /^sitemap-\d+\.xml$/.test(f))
    .sort();
  const listedParts = [...parts].sort();
  if (JSON.stringify(onDiskParts) !== JSON.stringify(listedParts)) {
    fail(
      `sitemap parts on disk (${onDiskParts.join(', ') || '(none)'}) do not match the index (${listedParts.join(', ')})`
    );
  }
  for (const name of listedParts) {
    const p = path.join(PUBLIC_DIR, name);
    const size = fs.statSync(p).size;
    const partXml = fs.readFileSync(p, 'utf8');
    const partUrls = (partXml.match(/<url>/g) || []).length;
    partInfo.push({ name, urls: partUrls, bytes: size });
    if (size >= CHECK_MAX_BYTES) {
      fail(
        `${name} is ${(size / 1048576).toFixed(1)} MiB, over the ${CHECK_MAX_BYTES / 1048576} MiB check limit (Cloudflare rejects files over 25 MiB)`
      );
    }
    if (partUrls >= PART_MAX_URLS) {
      fail(`${name} has ${partUrls} URLs, over the ${PART_MAX_URLS} protocol limit`);
    }
  }

  const xml = entries.join('\n');
  const urlBlocks = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => m[1]);
  const locs = urlBlocks.map((b) => {
    const m = b.match(/<loc>([^<]+)<\/loc>/);
    return m ? m[1] : null;
  });
  const locSet = new Set(locs.filter(Boolean));

  // 1. Duplicates.
  const seen = new Set();
  for (const loc of locs) {
    if (!loc) {
      fail('a <url> block has no <loc>');
    } else if (seen.has(loc)) {
      fail(`duplicate <loc>: ${loc}`);
    } else {
      seen.add(loc);
    }
  }

  // 2. Trailing slashes.
  for (const loc of locs) {
    if (loc && !loc.endsWith('/')) fail(`<loc> without trailing slash: ${loc}`);
  }

  // 3. No removed-section URL: no <loc> under /blog/ or /guides/ in any
  //    locale (the whole blog/guides sections were deleted 2026-12-02).
  for (const loc of locs) {
    if (!loc) continue;
    const p = loc.slice(BASE.length);
    if (p === '/blog/' || p.startsWith('/blog/') || p.startsWith('/guides/') ||
        LANGS.some((l) => l !== 'en' && (p === `/${l}/blog/` || p.startsWith(`/${l}/blog/`) || p.startsWith(`/${l}/guides/`)))) {
      fail(`removed-section URL still in sitemap: ${loc}`);
    }
  }

  // 4. Total count + set equality against the canonical non-blog source.
  const nonBlogXml = fs.readFileSync(NONBLOG_PATH, 'utf8');
  const nonBlogEntries = extractUrlBlocks(nonBlogXml);
  const nonBlogLocs = nonBlogEntries.map((b) => {
    const m = b.match(/<loc>([^<]+)<\/loc>/);
    return m ? m[1] : null;
  });
  const nonBlogSet = new Set(nonBlogLocs.filter(Boolean));
  if (urlBlocks.length !== nonBlogEntries.length) {
    fail(`total <url> count ${urlBlocks.length}, expected ${nonBlogEntries.length} (scripts/sitemap-nonblog.xml)`);
  }
  for (const loc of nonBlogSet) {
    if (!locSet.has(loc)) fail(`missing from sitemap: ${loc}`);
  }
  for (const loc of locSet) {
    if (!nonBlogSet.has(loc)) fail(`extra URL in sitemap (not in sitemap-nonblog.xml): ${loc}`);
  }

  // 5. No duplicate hreflang within any entry: each hreflang value occurs
  //    at most once per <url> block (the Defect A duplication repeated
  //    every alternate ~25x; a repeated hreflang with a different href is
  //    a content error, not a dedupe case). One failure per offending
  //    entry (with the duplicate count), so a badly duplicated sitemap
  //    does not produce one failure per duplicated line.
  for (const b of urlBlocks) {
    const loc = (b.match(/<loc>([^<]+)<\/loc>/) || [])[1] || '(no loc)';
    const seenLangs = new Map();
    let dupLines = 0;
    let dupExample = '';
    for (const m of b.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)) {
      if (seenLangs.has(m[1])) {
        dupLines += 1;
        if (!dupExample) dupExample = `${m[1]} (hrefs ${seenLangs.get(m[1])} and ${m[2]})`;
      } else {
        seenLangs.set(m[1], m[2]);
      }
    }
    if (dupLines > 0) {
      fail(`${loc}: ${dupLines} duplicate hreflang line(s), e.g. ${dupExample}`);
    }
  }

  // 6. Generic reciprocity for EVERY entry: every alternate href is
  //    itself a <loc> in the sitemap, and the href's entry links back —
  //    for lang != x-default it must list this entry's loc under this
  //    entry's language; x-default hrefs must agree across the two
  //    entries. (E.g. the 2026-11-23 find where tr/vi/bn/ur entries
  //    pointed hi at the Arabic URL.)
  const alternatesByLoc = new Map();
  for (const b of urlBlocks) {
    const loc = (b.match(/<loc>([^<]+)<\/loc>/) || [])[1];
    if (!loc) continue;
    const map = new Map();
    for (const m of b.matchAll(/hreflang="([^"]+)" href="([^"]+)"/g)) {
      if (!map.has(m[1])) map.set(m[1], m[2]);
    }
    alternatesByLoc.set(loc, map);
  }
  const langOfLoc = (loc) => {
    const first = loc.slice(BASE.length).split('/').filter(Boolean)[0];
    return first && LANGS.includes(first) ? first : 'en';
  };
  for (const [loc, alts] of alternatesByLoc) {
    const locLang = langOfLoc(loc);
    for (const [lang, href] of alts) {
      if (!locSet.has(href)) {
        fail(`${loc}: hreflang ${lang} href ${href} is not a <loc> in the sitemap`);
        continue;
      }
      const back = alternatesByLoc.get(href);
      if (!back) continue;
      if (lang === 'x-default') {
        if (back.get('x-default') !== alts.get('x-default')) {
          fail(`${loc}: x-default -> ${href}, but ${href} has x-default ${back.get('x-default') ?? '(missing)'}`);
        }
      } else if (back.get(locLang) !== loc) {
        fail(`${loc}: hreflang ${lang} -> ${href} is not reciprocated (${href} lists ${locLang} as ${back.get(locLang) ?? '(missing)'})`);
      }
    }
  }

  if (failures.length > 0) {
    console.log(`FAIL (${failures.length}):`);
    for (const f of failures) console.log(`  - ${f}`);
    process.exit(1);
  }
  const partSummary = partInfo
    .map((p) => `${p.name} (${p.urls} URLs, ${(p.bytes / 1048576).toFixed(1)} MiB)`)
    .join(', ');
  console.log(
    `sitemap OK: ${urlBlocks.length} URLs total (non-blog only, 0 blog/guide) in ${partInfo.length} parts: ${partSummary}, no duplicates, all trailing-slash, hreflang reciprocal.`
  );
}

main();
