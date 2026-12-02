// Sitemap generator (non-blog only) — assembles the hand-maintained
// non-blog entries in scripts/sitemap-nonblog.xml and writes the WHOLE
// sitemap as an index + parts (see scripts/sitemap-split.cjs).
//
// The blog/guides sections were deleted 2026-12-02 (delete-all): there is
// no generated blog block any more. This script is the renamed, non-blog
// successor of scripts/generate-blog-sitemap.cjs (deleted same day).
//
// SPLIT (2026-11-22): public/sitemap.xml used to be one 44 MiB file, which
// Cloudflare Pages rejected (25 MiB/file limit, deploy 894605a1 failed).
// public/sitemap.xml is now a sitemap-index listing public/sitemap-1.xml
// ... sitemap-N.xml. The entries live in scripts/sitemap-nonblog.xml
// (hand-maintained); this script re-splits them. Entries are deduped on
// write (Defect A, 2026-11-23 — buildFileMap drops duplicated hreflang
// lines).
//
// Usage:
//   node scripts/generate-sitemap.cjs          # regenerate index + parts
//   node scripts/generate-sitemap.cjs --check  # exit 1 if stale
//
// Writes atomically (temp file + rename per file) and prints the new URL
// total. Verify with: node scripts/check-sitemap.cjs

const fs = require('fs');
const path = require('path');
const {
  extractUrlBlocks,
  buildFileMap,
  writeSitemapParts,
  partFileName,
} = require('./sitemap-split.cjs');

const REPO_ROOT = path.join(__dirname, '..');
const PUBLIC_DIR = path.join(REPO_ROOT, 'public');
const NONBLOG_PATH = path.join(__dirname, 'sitemap-nonblog.xml');

function main() {
  // Non-blog entries: the hand-maintained fragment. The old single-file
  // public/sitemap.xml held them inline; the split moved them here because
  // a ~40 MB fragment cannot live in public/ (Cloudflare rejects any file
  // over 25 MiB).
  const nonBlogXml = fs.readFileSync(NONBLOG_PATH, 'utf8');
  const entries = extractUrlBlocks(nonBlogXml);
  const urlCount = entries.length;

  const { map, parts } = buildFileMap(entries);
  const partSummary = parts
    .map((p) => `${p.name} (${p.urls} URLs, ${(p.bytes / 1048576).toFixed(1)} MiB)`)
    .join(', ');

  if (process.argv.includes('--check')) {
    const stale = [];
    for (const [name, contents] of Object.entries(map)) {
      const p = path.join(PUBLIC_DIR, name);
      if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== contents) stale.push(name);
    }
    // A leftover part file beyond the new count also makes it stale.
    let i = parts.length + 1;
    for (;;) {
      const stalePart = path.join(PUBLIC_DIR, partFileName(i));
      if (!fs.existsSync(stalePart)) break;
      stale.push(partFileName(i));
      i += 1;
    }
    if (stale.length === 0) {
      console.log(
        `sitemap OK: ${urlCount} URLs in ${parts.length} parts: ${partSummary}.`
      );
      process.exit(0);
    }
    console.log(`sitemap STALE: would change: ${stale.join(', ')}. Run without --check.`);
    process.exit(1);
  }

  writeSitemapParts(entries, PUBLIC_DIR);
  console.log(
    `sitemap updated: ${urlCount} URLs in ${parts.length} parts: ${partSummary}.`
  );
}

main();
