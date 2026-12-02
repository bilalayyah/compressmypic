// Bengali URL map for CompressMyPic — English path -> Bengali path (and reverse).
// Bengali slugs are SEO-friendly romanized Bengali (Latin script), e.g. image-compress-korun.
// Home: '/' -> '/bn/'. Alias '/bn/chhobi-compress-korun' renders the Bengali home with canonical '/bn/'.
// Keep in sync with src/data/tools.ts (same 47 tools).

export const BN_PATH_BY_EN: Record<string, string> = {
  '/': '/bn/',
  // --- Tools (47) ---
  '/image-resizer': '/bn/image-resize-korun',
  '/image-converter': '/bn/image-convert-korun',
  '/rotate-flip-image': '/bn/image-rotate-flip-korun',
  '/image-to-pdf': '/bn/image-theke-pdf-banan',
  '/image-metadata-viewer': '/bn/image-metadata-dekhe',
  '/remove-image-metadata': '/bn/image-metadata-hatan',
  '/favicon-generator': '/bn/favicon-banan',
  '/image-color-picker': '/bn/image-theke-rong-bachhai-korun',
  '/image-dimensions-checker': '/bn/image-size-check-korun',
  '/image-cropper': '/bn/image-crop-korun',
  '/image-watermark': '/bn/image-e-watermark-lagan',
  '/blur-pixelate-image': '/bn/image-blur-pixelate-korun',
  '/add-text-to-image': '/bn/image-e-text-likhun',
  '/image-border-generator': '/bn/image-e-border-lagan',
  '/round-image-corners': '/bn/image-er-kona-gol-korun',
  '/image-brightness-editor': '/bn/image-brightness-bodlan',
  '/image-contrast-editor': '/bn/image-contrast-bodlan',
  '/image-saturation-editor': '/bn/image-saturation-bodlan',
  '/image-filters': '/bn/image-filter-lagan',
  '/add-background-to-image': '/bn/image-er-background-bodlan',
  '/image-splitter': '/bn/image-split-korun',
  '/image-dpi-changer': '/bn/image-dpi-bodlan',
  '/image-to-base64': '/bn/image-to-base64',
  '/base64-to-image': '/bn/base64-to-image',
  '/image-color-palette-extractor': '/bn/image-color-palette-ber-korun',
  '/gif-maker': '/bn/gif-banan',
  '/image-collage-maker': '/bn/image-collage-banan',
  '/compress-image-to-50kb': '/bn/image-50kb-te-compress-korun',
  '/compress-image-to-100kb': '/bn/image-100kb-te-compress-korun',
  '/compress-image-to-200kb': '/bn/image-200kb-te-compress-korun',
  '/compress-image-to-500kb': '/bn/image-500kb-te-compress-korun',
  '/bulk-image-compressor': '/bn/bulk-image-compressor',
  '/target-file-size-compressor': '/bn/target-file-size-compressor',
  '/bulk-image-resizer': '/bn/bulk-image-resize-korun',
  '/bulk-image-converter': '/bn/bulk-image-convert-korun',
  '/web-image-optimizer': '/bn/web-image-optimizer',
  '/gif-compressor': '/bn/gif-compressor',
  '/heic-to-jpg': '/bn/heic-to-jpg',
  '/jpg-to-png': '/bn/jpg-to-png',
  '/png-to-jpg': '/bn/png-to-jpg',
  '/jpg-to-webp': '/bn/jpg-to-webp',
  '/webp-to-jpg': '/bn/webp-to-jpg',
  '/png-to-webp': '/bn/png-to-webp',
  '/webp-to-png': '/bn/webp-to-png',
  '/svg-to-png': '/bn/svg-to-png',
  '/avif-to-jpg': '/bn/avif-to-jpg',
  '/bmp-to-jpg': '/bn/bmp-to-jpg',
  // --- Legal ---
  '/about': '/bn/amader-somporke',
  '/contact': '/bn/jogajog-korun',
  '/privacy': '/bn/goponiyota-niti',
  '/terms': '/bn/niyam-o-shortaboli',
  '/all-tools': '/bn/sob-tools',
  '/disclaimer': '/bn/dayitto-tyag',
  '/cookie-policy': '/bn/cookie-niti',
};

export const EN_PATH_BY_BN: Record<string, string> = Object.fromEntries(
  Object.entries(BN_PATH_BY_EN).map(([en, bn]) => [bn, en])
);

// Bengali home alias: /bn/chhobi-compress-korun renders the Bengali home with canonical /bn/.
export const BN_HOME_ALIAS = '/bn/chhobi-compress-korun';

// Bengali directory page (all tools, with search).
export const BN_ALL_TOOLS_PATH = '/bn/sob-tools';

export function toBengaliPath(enPath: string): string {
  return BN_PATH_BY_EN[enPath] ?? enPath;
}

export function toEnglishPath(bnPath: string): string {
  if (bnPath === BN_HOME_ALIAS) return '/';
  return EN_PATH_BY_BN[bnPath] ?? (bnPath.replace(/^\/bn(?=\/|$)/, '') || '/');
}
