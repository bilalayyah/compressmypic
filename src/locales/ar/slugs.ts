// Arabic (romanized) URL map for CompressMyPic — English path -> Arabic path (and reverse).
// Arabic slugs are romanized Latin (no Arabic script), SEO-friendly, lowercase, hyphenated,
// and use natural Modern Standard Arabic vocabulary (e.g. daght = compress, suwar = images).
// Home: '/' -> '/ar/'. Alias '/ar/daght-as-suwar' redirects to '/ar/' (no duplicate content).
// Generated for the Arabic translation project (2026-11-22). Keep in sync with
// src/data/tools.ts (same 47 tools) and public/sitemap.xml.

export const AR_PATH_BY_EN: Record<string, string> = {
  '/': '/ar/',
  // --- Tools (47) ---
  '/image-resizer': '/ar/taghyir-hajm-as-suwar',
  '/image-converter': '/ar/tahwil-as-suwar',
  '/rotate-flip-image': '/ar/tadweer-wa-qalb-as-sura',
  '/image-to-pdf': '/ar/tahwil-as-suwar-ila-pdf',
  '/image-metadata-viewer': '/ar/arid-bayanat-as-sura',
  '/remove-image-metadata': '/ar/izala-bayanat-as-sura',
  '/favicon-generator': '/ar/munshi-favicon',
  '/image-color-picker': '/ar/muntqi-alwan-as-sura',
  '/image-dimensions-checker': '/ar/fahis-abad-as-sura',
  '/image-cropper': '/ar/qass-as-suwar',
  '/image-watermark': '/ar/idafa-alama-maiyya',
  '/blur-pixelate-image': '/ar/tammih-wa-tabaksul-as-sura',
  '/add-text-to-image': '/ar/idafa-nass-ila-as-sura',
  '/image-border-generator': '/ar/idafa-itar-ila-as-sura',
  '/round-image-corners': '/ar/tadweer-zawaya-as-sura',
  '/image-brightness-editor': '/ar/taadil-sutoo-as-sura',
  '/image-contrast-editor': '/ar/taadil-tabayun-as-sura',
  '/image-saturation-editor': '/ar/taadil-tashabbu-as-sura',
  '/image-filters': '/ar/murashshahat-as-suwar',
  '/add-background-to-image': '/ar/idafa-khalfiyya-ila-as-sura',
  '/image-splitter': '/ar/taqsim-as-suwar',
  '/image-dpi-changer': '/ar/taghyir-dpi-as-sura',
  '/image-to-base64': '/ar/tahwil-as-sura-ila-base64',
  '/base64-to-image': '/ar/tahwil-base64-ila-sura',
  '/image-color-palette-extractor': '/ar/istikraj-lauhat-alwan-min-as-sura',
  '/gif-maker': '/ar/munshi-gif',
  '/image-collage-maker': '/ar/munshi-kulaj-as-suwar',
  '/compress-image-to-50kb': '/ar/daght-as-sura-ila-50kb',
  '/compress-image-to-100kb': '/ar/daght-as-sura-ila-100kb',
  '/compress-image-to-200kb': '/ar/daght-as-sura-ila-200kb',
  '/compress-image-to-500kb': '/ar/daght-as-sura-ila-500kb',
  '/bulk-image-compressor': '/ar/daght-jumli-lis-suwar',
  '/target-file-size-compressor': '/ar/daght-as-sura-ila-hajm-muayyan',
  '/bulk-image-resizer': '/ar/taghyir-hajm-jumli-lis-suwar',
  '/bulk-image-converter': '/ar/tahwil-jumli-lis-suwar',
  '/web-image-optimizer': '/ar/tahsin-suwar-al-web',
  '/gif-compressor': '/ar/daght-gif',
  '/heic-to-jpg': '/ar/tahwil-heic-ila-jpg',
  '/jpg-to-png': '/ar/tahwil-jpg-ila-png',
  '/png-to-jpg': '/ar/tahwil-png-ila-jpg',
  '/jpg-to-webp': '/ar/tahwil-jpg-ila-webp',
  '/webp-to-jpg': '/ar/tahwil-webp-ila-jpg',
  '/png-to-webp': '/ar/tahwil-png-ila-webp',
  '/webp-to-png': '/ar/tahwil-webp-ila-png',
  '/svg-to-png': '/ar/tahwil-svg-ila-png',
  '/avif-to-jpg': '/ar/tahwil-avif-ila-jpg',
  '/bmp-to-jpg': '/ar/tahwil-bmp-ila-jpg',
  // --- Legal ---
  '/about': '/ar/hawlna',
  '/contact': '/ar/ittisal',
  '/privacy': '/ar/khususiyya',
  '/terms': '/ar/shurut-al-istikhdaam',
  '/all-tools': '/ar/jami-al-adawat',
  '/disclaimer': '/ar/ikhla-al-masuliyya',
  '/cookie-policy': '/ar/siyasat-al-cookies',
};

export const EN_PATH_BY_AR: Record<string, string> = Object.fromEntries(
  Object.entries(AR_PATH_BY_EN).map(([en, ar]) => [ar, en])
);

// Arabic home alias: /ar/daght-as-suwar renders the Arabic home with canonical /ar/.
export const AR_HOME_ALIAS = '/ar/daght-as-suwar';

// Arabic directory page (all tools, with search).
export const AR_ALL_TOOLS_PATH = '/ar/jami-al-adawat';

export function toArabicPath(enPath: string): string {
  return AR_PATH_BY_EN[enPath] ?? enPath;
}

export function toEnglishPath(arPath: string): string {
  if (arPath === AR_HOME_ALIAS) return '/';
  return EN_PATH_BY_AR[arPath] ?? (arPath.replace(/^\/ar(?=\/|$)/, '') || '/');
}

/** hreflang alternates for a tool page: EN + AR + x-default (absolute URLs). */
export function getArAlternates(enPath: string): Array<{ lang: string; href: string }> {
  const arPath = AR_PATH_BY_EN[enPath];
  if (!arPath) return [];
  const base = 'https://compressmypic.online';
  return [
    { lang: 'en', href: `${base}${enPath}` },
    { lang: 'ar', href: `${base}${arPath}` },
    { lang: 'x-default', href: `${base}${enPath}` },
  ];
}
