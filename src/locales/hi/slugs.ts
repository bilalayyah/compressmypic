// Hindi URL map for CompressMyPic — English path -> Hindi path (and reverse).
// Hindi slugs are SEO-friendly romanized Hindi (Latin script), e.g. image-compress-kare.
// Home: '/' -> '/hi/'. Alias '/hi/image-compress-kare' renders the Hindi home with canonical '/hi/'.
// Keep in sync with src/data/tools.ts (same 47 tools).

export const HI_PATH_BY_EN: Record<string, string> = {
  '/': '/hi/',
  // --- Tools (47) ---
  '/image-resizer': '/hi/image-resize-kare',
  '/image-converter': '/hi/image-convert-kare',
  '/rotate-flip-image': '/hi/image-rotate-flip-kare',
  '/image-to-pdf': '/hi/image-se-pdf-banaye',
  '/image-metadata-viewer': '/hi/image-metadata-dekhe',
  '/remove-image-metadata': '/hi/image-metadata-hataye',
  '/favicon-generator': '/hi/favicon-banaye',
  '/image-color-picker': '/hi/image-se-rang-chune',
  '/image-dimensions-checker': '/hi/image-size-check-kare',
  '/image-cropper': '/hi/image-crop-kare',
  '/image-watermark': '/hi/image-par-watermark-lagaye',
  '/blur-pixelate-image': '/hi/image-blur-pixelate-kare',
  '/add-text-to-image': '/hi/image-par-text-likhe',
  '/image-border-generator': '/hi/image-par-border-lagaye',
  '/round-image-corners': '/hi/image-ke-kone-gol-kare',
  '/image-brightness-editor': '/hi/image-brightness-badlaye',
  '/image-contrast-editor': '/hi/image-contrast-badlaye',
  '/image-saturation-editor': '/hi/image-saturation-badlaye',
  '/image-filters': '/hi/image-filter-lagaye',
  '/add-background-to-image': '/hi/image-ka-background-badlaye',
  '/image-splitter': '/hi/image-split-kare',
  '/image-dpi-changer': '/hi/image-dpi-badlaye',
  '/image-to-base64': '/hi/image-to-base64',
  '/base64-to-image': '/hi/base64-to-image',
  '/image-color-palette-extractor': '/hi/image-color-palette-nikale',
  '/gif-maker': '/hi/gif-banaye',
  '/image-collage-maker': '/hi/image-collage-banaye',
  '/compress-image-to-50kb': '/hi/image-50kb-me-compress-kare',
  '/compress-image-to-100kb': '/hi/image-100kb-me-compress-kare',
  '/compress-image-to-200kb': '/hi/image-200kb-me-compress-kare',
  '/compress-image-to-500kb': '/hi/image-500kb-me-compress-kare',
  '/bulk-image-compressor': '/hi/bulk-image-compress-kare',
  '/target-file-size-compressor': '/hi/target-file-size-compress-kare',
  '/bulk-image-resizer': '/hi/bulk-image-resize-kare',
  '/bulk-image-converter': '/hi/bulk-image-convert-kare',
  '/web-image-optimizer': '/hi/web-image-optimize-kare',
  '/gif-compressor': '/hi/gif-compress-kare',
  '/heic-to-jpg': '/hi/heic-to-jpg',
  '/jpg-to-png': '/hi/jpg-to-png',
  '/png-to-jpg': '/hi/png-to-jpg',
  '/jpg-to-webp': '/hi/jpg-to-webp',
  '/webp-to-jpg': '/hi/webp-to-jpg',
  '/png-to-webp': '/hi/png-to-webp',
  '/webp-to-png': '/hi/webp-to-png',
  '/svg-to-png': '/hi/svg-to-png',
  '/avif-to-jpg': '/hi/avif-to-jpg',
  '/bmp-to-jpg': '/hi/bmp-to-jpg',
  // --- Legal ---
  '/about': '/hi/hamare-bare-me',
  '/contact': '/hi/sampark-kare',
  '/privacy': '/hi/privacy-policy',
  '/terms': '/hi/niyam-aur-shartein',
  '/all-tools': '/hi/sabhi-tools',
  '/disclaimer': '/hi/aswikaran',
  '/cookie-policy': '/hi/cookie-policy',
};

export const EN_PATH_BY_HI: Record<string, string> = Object.fromEntries(
  Object.entries(HI_PATH_BY_EN).map(([en, hi]) => [hi, en])
);

// Hindi home alias: /hi/image-compress-kare renders the Hindi home with canonical /hi/.
export const HI_HOME_ALIAS = '/hi/image-compress-kare';

// Hindi directory page (all tools, with search).
export const HI_ALL_TOOLS_PATH = '/hi/sabhi-tools';

export function toHindiPath(enPath: string): string {
  return HI_PATH_BY_EN[enPath] ?? enPath;
}

export function toEnglishPath(hiPath: string): string {
  if (hiPath === HI_HOME_ALIAS) return '/';
  return EN_PATH_BY_HI[hiPath] ?? (hiPath.replace(/^\/hi(?=\/|$)/, '') || '/');
}
