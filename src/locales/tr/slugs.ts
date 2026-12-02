// Turkish URL map for CompressMyPic — English path -> Turkish path (and reverse).
// Turkish slugs are SEO-friendly, ASCII-folded (s, g, i, c, o, u), and use
// natural Turkish vocabulary as searched by Turkish users.
// Home: '/' -> '/tr/'. Alias '/tr/gorsel-sikistir' redirects to '/tr/' (no duplicate content).
// Generated for the Turkish translation project (2026-11-22). Keep in sync with
// src/data/tools.tr.ts (same 47 tools) and public/sitemap.xml.

export const TR_PATH_BY_EN: Record<string, string> = {
  '/': '/tr/',
  // --- Tools (47) ---
  '/image-resizer': '/tr/gorsel-boyutlandir',
  '/image-converter': '/tr/gorsel-donustur',
  '/rotate-flip-image': '/tr/gorsel-dondur-cevir',
  '/image-to-pdf': '/tr/gorsel-pdf-ye-donustur',
  '/image-metadata-viewer': '/tr/gorsel-metadata-goruntule',
  '/remove-image-metadata': '/tr/gorsel-metadata-kaldir',
  '/favicon-generator': '/tr/favicon-olusturucu',
  '/image-color-picker': '/tr/gorsel-renk-secici',
  '/image-dimensions-checker': '/tr/gorsel-boyut-olcer',
  '/image-cropper': '/tr/gorsel-kirp',
  '/image-watermark': '/tr/gorsel-filigran-ekle',
  '/blur-pixelate-image': '/tr/gorsel-bulaniklastir-piksellestir',
  '/add-text-to-image': '/tr/gorsele-metin-ekle',
  '/image-border-generator': '/tr/gorsel-cerceve-olusturucu',
  '/round-image-corners': '/tr/gorsel-kose-yuvarla',
  '/image-brightness-editor': '/tr/gorsel-parlaklik-ayarla',
  '/image-contrast-editor': '/tr/gorsel-kontrast-ayarla',
  '/image-saturation-editor': '/tr/gorsel-doygunluk-ayarla',
  '/image-filters': '/tr/gorsel-filtreleri',
  '/add-background-to-image': '/tr/gorsele-arka-plan-ekle',
  '/image-splitter': '/tr/gorsel-bol',
  '/image-dpi-changer': '/tr/gorsel-dpi-degistir',
  '/image-to-base64': '/tr/gorsel-base64-ye-donustur',
  '/base64-to-image': '/tr/base64-gorsel-ye-donustur',
  '/image-color-palette-extractor': '/tr/gorsel-renk-paleti-cikar',
  '/gif-maker': '/tr/gif-olusturucu',
  '/image-collage-maker': '/tr/gorsel-kolaj-olusturucu',
  '/compress-image-to-50kb': '/tr/gorsel-50kb-ye-sikistir',
  '/compress-image-to-100kb': '/tr/gorsel-100kb-ye-sikistir',
  '/compress-image-to-200kb': '/tr/gorsel-200kb-ye-sikistir',
  '/compress-image-to-500kb': '/tr/gorsel-500kb-ye-sikistir',
  '/bulk-image-compressor': '/tr/toplu-gorsel-sikistir',
  '/target-file-size-compressor': '/tr/hedef-dosya-boyutu-sikistirici',
  '/bulk-image-resizer': '/tr/toplu-gorsel-boyutlandir',
  '/bulk-image-converter': '/tr/toplu-gorsel-donustur',
  '/web-image-optimizer': '/tr/web-gorsel-optimize',
  '/gif-compressor': '/tr/gif-sikistir',
  '/heic-to-jpg': '/tr/heic-jpg-ye-donustur',
  '/jpg-to-png': '/tr/jpg-png-ye-donustur',
  '/png-to-jpg': '/tr/png-jpg-ye-donustur',
  '/jpg-to-webp': '/tr/jpg-webp-ye-donustur',
  '/webp-to-jpg': '/tr/webp-jpg-ye-donustur',
  '/png-to-webp': '/tr/png-webp-ye-donustur',
  '/webp-to-png': '/tr/webp-png-ye-donustur',
  '/svg-to-png': '/tr/svg-png-ye-donustur',
  '/avif-to-jpg': '/tr/avif-jpg-ye-donustur',
  '/bmp-to-jpg': '/tr/bmp-jpg-ye-donustur',
  // --- Legal ---
  '/about': '/tr/hakkinda',
  '/contact': '/tr/iletisim',
  '/privacy': '/tr/gizlilik-politikasi',
  '/terms': '/tr/kullanim-sartlari',
  '/all-tools': '/tr/tum-araclar',
  '/disclaimer': '/tr/sorumluluk-reddi',
  '/cookie-policy': '/tr/cerez-politikasi',
};

export const EN_PATH_BY_TR: Record<string, string> = Object.fromEntries(
  Object.entries(TR_PATH_BY_EN).map(([en, tr]) => [tr, en])
);

// Turkish home alias: /tr/gorsel-sikistir renders the Turkish home with canonical /tr/.
export const TR_HOME_ALIAS = '/tr/gorsel-sikistir';

// Turkish directory page (all tools, with search).
export const TR_ALL_TOOLS_PATH = '/tr/tum-araclar';

export function toTurkishPath(enPath: string): string {
  return TR_PATH_BY_EN[enPath] ?? enPath;
}

export function toEnglishPath(trPath: string): string {
  if (trPath === TR_HOME_ALIAS) return '/';
  return EN_PATH_BY_TR[trPath] ?? (trPath.replace(/^\/tr(?=\/|$)/, '') || '/');
}
