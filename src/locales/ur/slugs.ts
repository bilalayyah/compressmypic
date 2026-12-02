// Urdu (romanized) URL map for CompressMyPic — English path -> Urdu path (and reverse).
// Urdu slugs are romanized Latin (no Urdu script), SEO-friendly, lowercase, hyphenated,
// and use natural Urdu vocabulary (e.g. compress-karein = compress, tasveer = image).
// Home: '/' -> '/ur/'. Alias '/ur/tasveer-compress-karein' redirects to '/ur/' (no duplicate content).
// Generated for the Urdu translation project (2026-11-22). Keep in sync with
// src/data/tools.ts (same 47 tools) and public/sitemap.xml.

export const UR_PATH_BY_EN: Record<string, string> = {
  '/': '/ur/',
  // --- Tools (47) ---
  '/image-resizer': '/ur/tasveer-resize-karein',
  '/image-converter': '/ur/tasveer-convert-karein',
  '/rotate-flip-image': '/ur/tasveer-ghumayein-ultayein',
  '/image-to-pdf': '/ur/tasveer-se-pdf-banayein',
  '/image-metadata-viewer': '/ur/tasveer-metadata-dekhein',
  '/remove-image-metadata': '/ur/tasveer-metadata-hatayein',
  '/favicon-generator': '/ur/favicon-generator',
  '/image-color-picker': '/ur/tasveer-se-rang-chunein',
  '/image-dimensions-checker': '/ur/tasveer-ka-size-dekhein',
  '/image-cropper': '/ur/tasveer-crop-karein',
  '/image-watermark': '/ur/tasveer-par-watermark-lagayein',
  '/blur-pixelate-image': '/ur/tasveer-blur-pixelate-karein',
  '/add-text-to-image': '/ur/tasveer-par-text-likhein',
  '/image-border-generator': '/ur/tasveer-par-border-lagayein',
  '/round-image-corners': '/ur/tasveer-ke-kone-gol-karein',
  '/image-brightness-editor': '/ur/tasveer-ki-brightness-badlein',
  '/image-contrast-editor': '/ur/tasveer-ka-contrast-badlein',
  '/image-saturation-editor': '/ur/tasveer-ki-saturation-badlein',
  '/image-filters': '/ur/tasveer-filters',
  '/add-background-to-image': '/ur/tasveer-par-background-lagayein',
  '/image-splitter': '/ur/tasveer-split-karein',
  '/image-dpi-changer': '/ur/tasveer-ka-dpi-badlein',
  '/image-to-base64': '/ur/tasveer-ko-base64-mein-convert-karein',
  '/base64-to-image': '/ur/base64-ko-tasveer-mein-convert-karein',
  '/image-color-palette-extractor': '/ur/tasveer-se-rang-palette-nikalein',
  '/gif-maker': '/ur/gif-maker',
  '/image-collage-maker': '/ur/tasveer-collage-maker',
  '/compress-image-to-50kb': '/ur/tasveer-compress-karein-50kb-tak',
  '/compress-image-to-100kb': '/ur/tasveer-compress-karein-100kb-tak',
  '/compress-image-to-200kb': '/ur/tasveer-compress-karein-200kb-tak',
  '/compress-image-to-500kb': '/ur/tasveer-compress-karein-500kb-tak',
  '/bulk-image-compressor': '/ur/bulk-tasveer-compress-karein',
  '/target-file-size-compressor': '/ur/makhsus-size-tak-tasveer-compress-karein',
  '/bulk-image-resizer': '/ur/bulk-tasveer-resize-karein',
  '/bulk-image-converter': '/ur/bulk-tasveer-convert-karein',
  '/web-image-optimizer': '/ur/website-ke-liye-tasveer-optimize-karein',
  '/gif-compressor': '/ur/gif-compress-karein',
  '/heic-to-jpg': '/ur/heic-ko-jpg-mein-convert-karein',
  '/jpg-to-png': '/ur/jpg-ko-png-mein-convert-karein',
  '/png-to-jpg': '/ur/png-ko-jpg-mein-convert-karein',
  '/jpg-to-webp': '/ur/jpg-ko-webp-mein-convert-karein',
  '/webp-to-jpg': '/ur/webp-ko-jpg-mein-convert-karein',
  '/png-to-webp': '/ur/png-ko-webp-mein-convert-karein',
  '/webp-to-png': '/ur/webp-ko-png-mein-convert-karein',
  '/svg-to-png': '/ur/svg-ko-png-mein-convert-karein',
  '/avif-to-jpg': '/ur/avif-ko-jpg-mein-convert-karein',
  '/bmp-to-jpg': '/ur/bmp-ko-jpg-mein-convert-karein',
  // --- Legal / static ---
  '/about': '/ur/hamare-bare-mein',
  '/contact': '/ur/rabta-karein',
  '/privacy': '/ur/razdari-ki-policy',
  '/terms': '/ur/sharaait-o-zawabit',
  '/all-tools': '/ur/tamam-auzar',
  '/disclaimer': '/ur/dastbardari',
  '/cookie-policy': '/ur/cookie-policy',
};

export const EN_PATH_BY_UR: Record<string, string> = Object.fromEntries(
  Object.entries(UR_PATH_BY_EN).map(([en, ur]) => [ur, en])
);

// Urdu home alias: /ur/tasveer-compress-karein renders the Urdu home with canonical /ur/.
export const UR_HOME_ALIAS = '/ur/tasveer-compress-karein';

// Urdu directory page (all tools, with search).
export const UR_ALL_TOOLS_PATH = '/ur/tamam-auzar';

export function toUrduPath(enPath: string): string {
  return UR_PATH_BY_EN[enPath] ?? enPath;
}

export function toEnglishPath(urPath: string): string {
  if (urPath === UR_HOME_ALIAS) return '/';
  return EN_PATH_BY_UR[urPath] ?? (urPath.replace(/^\/ur(?=\/|$)/, '') || '/');
}

/** hreflang alternates for a tool page: EN + UR + x-default (absolute URLs). */
export function getUrAlternates(enPath: string): Array<{ lang: string; href: string }> {
  const urPath = UR_PATH_BY_EN[enPath];
  if (!urPath) return [];
  const base = 'https://compressmypic.online';
  return [
    { lang: 'en', href: `${base}${enPath}` },
    { lang: 'ur', href: `${base}${urPath}` },
    { lang: 'x-default', href: `${base}${enPath}` },
  ];
}
