// Guard: every tool-page seoTitle must be <= 60 decoded code points and
// every seoDescription <= 160, with none missing and none duplicated.
// Reads the SOURCE registries (src/data/tools.ts + src/locales/*/tools.ts),
// so a regression fails before the prerender, not after it. Same decoded
// code-point measure Google renders (what the 2026-11-29 metadata check
// used). The home entry (slug '/') is not a tool page and is skipped.
// Usage: npm test  (exit 1 on any violation, listing each offending page)
'use strict';
const { execSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');

const REPO_ROOT = path.resolve(__dirname, '..');
const ESBUILD = path.join(REPO_ROOT, 'node_modules', 'esbuild', 'bin', 'esbuild');
const cpLen = (s) => [...s].length;

function bundleRequire(file) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'cmp-meta-check-'));
  const out = path.join(tmpDir, 'm.cjs');
  execSync(`${ESBUILD} ${file} --bundle --format=cjs --platform=node --outfile=${out} --log-level=error`, {
    cwd: REPO_ROOT,
    stdio: 'inherit',
  });
  return require(out);
}

const LOCALES = ['ar', 'bn', 'de', 'es', 'fr', 'hi', 'id', 'it', 'ja', 'ko', 'pt', 'ru', 'tr', 'ur', 'vi', 'zh'];

const rows = [];
function add(lang, reg) {
  for (const tool of reg) {
    if (tool.slug === '/') continue;
    rows.push({ lang, slug: tool.slug, title: tool.seoTitle, desc: tool.seoDescription });
  }
}
add('en', bundleRequire(path.join(REPO_ROOT, 'src', 'data', 'tools.ts')).TOOLS_REGISTRY);
for (const lang of LOCALES) {
  const mod = bundleRequire(path.join(REPO_ROOT, 'src', 'locales', lang, 'tools.ts'));
  add(lang, mod['TOOLS_REGISTRY_' + lang.toUpperCase()]);
}

const problems = [];
for (const r of rows) {
  const key = `${r.lang} ${r.slug}`;
  if (!r.title || !r.title.trim()) problems.push(`${key}: missing seoTitle`);
  else if (cpLen(r.title) > 60) problems.push(`${key}: title ${cpLen(r.title)} chars (>60): ${r.title}`);
  if (!r.desc || !r.desc.trim()) problems.push(`${key}: missing seoDescription`);
  else if (cpLen(r.desc) > 160) problems.push(`${key}: description ${cpLen(r.desc)} chars (>160)`);
}
for (const field of ['title', 'desc']) {
  const seen = new Map();
  for (const r of rows) {
    if (!r[field]) continue;
    if (seen.has(r[field])) problems.push(`duplicate ${field}: ${r.lang} ${r.slug} == ${seen.get(r[field])}`);
    else seen.set(r[field], `${r.lang} ${r.slug}`);
  }
}

if (problems.length) {
  console.error(`[tool-meta-lengths] FAIL: ${problems.length} problem(s) across ${rows.length} tool pages:`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(`[tool-meta-lengths] OK: ${rows.length} tool pages, 0 titles >60, 0 descriptions >160, 0 missing, 0 duplicates.`);
