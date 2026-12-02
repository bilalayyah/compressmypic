// functions/_middleware.ts — Cloudflare Pages Functions middleware
// (SEO audit issue #11: verification files; delete-all 2026-12-02: 410s).
//
// Two jobs: (1) serve the two search-engine verification files' exact
// bytes directly with HTTP 200; (2) serve HTTP 410 for the deleted
// blog/guides sections (the whole /blog/ and /guides/ trees, every
// language). _redirects cannot serve 410 (only 301/302/303/307/308 +
// 200 rewrites — a 410 line is silently ignored), so this Function
// returns it.
//
// Why: Cloudflare Pages ALWAYS 308-redirects *.html URLs to the clean
// (extensionless) URL — no setting disables it (confirmed from Cloudflare
// docs + the UtilityFlow re-audit 2026-11-15). The extensionless path then
// serves the file, so the files DO work in practice (GSC verified the site
// through the 308), but a direct 200 is cleaner. A Function-served response
// bypasses Pages' static-asset routing (and _redirects), so no 308 happens.
//
// Everything else passes through untouched (context.next()): the / -> /home/
// rewrite in public/_redirects, all 626 prerendered routes, /assets/*,
// 404.html — none of that is touched by this middleware.
//
// The byte strings below MUST stay identical to the files in public/
// (googlec9e8a7a2828e1238.html, yandex_1e4f4374733f0a22.html — both end
// with a trailing newline). If either verification file ever changes,
// update BOTH the public/ file and the string here.

const VERIFICATION_FILES: Record<string, { body: string; contentType: string }> = {
  '/googlec9e8a7a2828e1238.html': {
    body: 'google-site-verification: googlec9e8a7a2828e1238.html\n',
    contentType: 'text/html; charset=UTF-8',
  },
  '/yandex_1e4f4374733f0a22.html': {
    body: '<html><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8"></head><body>Verification: 1e4f4374733f0a22</body></html>\n',
    contentType: 'text/html; charset=UTF-8',
  },
};

const REMOVED_LANGS = [
  'es', 'pt', 'fr', 'de', 'it', 'id', 'ru', 'ja', 'ko', 'zh', 'hi', 'ar', 'tr', 'vi', 'bn', 'ur',
];
// Localized guide directories (the 3 guides were translated per locale,
// so their URL segment is localized too — e.g. /es/guias/, /de/anleitungen/,
// /ar/adilla/). Verified 2026-12-02: none of these segments collides with
// any live URL in scripts/sitemap-nonblog.xml.
const REMOVED_GUIDE_DIRS = [
  'adilla', 'anleitungen', 'gaideu', 'gaido', 'guias', 'guide', 'guides',
  'huong-dan', 'panduan', 'rehberler', 'rehnumai', 'rukovodstva', 'zhinan',
];
const REMOVED_PATH = new RegExp(
  `^/(?:blog|guides)(?:/|$)|^/(?:${REMOVED_LANGS.join('|')})/(?:blog|guides|${REMOVED_GUIDE_DIRS.join('|')})(?:/|$)`,
);

interface MiddlewareContext {
  request: Request;
  next: () => Promise<Response>;
}

export async function onRequest(context: MiddlewareContext): Promise<Response> {
  const { request } = context;
  const method = request.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') return context.next();

  const url = new URL(request.url);
  const verification = VERIFICATION_FILES[url.pathname];
  if (verification !== undefined) {
    return new Response(verification.body, {
      status: 200,
      headers: { 'Content-Type': verification.contentType },
    });
  }

  // 410 Gone for the deleted blog/guides sections (delete-all
  // 2026-12-02): the whole /blog/ and /guides/ trees are gone in every
  // language, so any path under those prefixes is a removed URL, not a
  // 404. The prefix pattern covers exactly the removed set — no
  // legitimate path lives under /blog/ or /guides/ any more.
  if (REMOVED_PATH.test(url.pathname)) {
    return new Response(
      '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta name="viewport" content="width=device-width, initial-scale=1"><title>410 Gone — CompressMyPic</title><style>body{margin:0;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#fafafa;color:#1f2937;display:flex;min-height:100vh;align-items:center;justify-content:center;text-align:center;padding:24px}main{max-width:480px}.logo{font-size:28px;font-weight:800;color:#dc2626;letter-spacing:-.02em}h1{font-size:32px;margin:16px 0 8px}p{color:#4b5563;line-height:1.6;margin:0 0 24px}a{display:inline-block;background:#dc2626;color:#fff;text-decoration:none;font-weight:600;padding:12px 24px;border-radius:8px}a:hover{background:#b91c1c}</style></head><body><main><div class="logo">CompressMyPic</div><h1>410 Gone</h1><p>This page has been removed. The content you were looking for is no longer available on CompressMyPic.</p><a href="https://compressmypic.online/">Go to CompressMyPic home</a></main></body></html>',
      { status: 410, headers: { 'Content-Type': 'text/html; charset=UTF-8' } },
    );
  }

  return context.next();
}
