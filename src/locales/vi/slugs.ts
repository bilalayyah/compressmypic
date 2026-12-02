// Vietnamese URL map for CompressMyPic — English path -> Vietnamese path (and reverse).
// Vietnamese slugs are SEO-friendly, diacritic-free, and use the words Vietnamese
// speakers actually search for (e.g. "nen anh" for compress image, "chuyen jpg sang png").
// Home: '/' -> '/vi/'. Alias '/vi/nen-anh' redirects to '/vi/' (no duplicate content).
// Generated for the Vietnamese translation project (2026-11-22). Keep in sync with
// src/data/tools.vi.ts (same 47 tools) and public/sitemap.xml.

export const VI_PATH_BY_EN: Record<string, string> = {
  '/': '/vi/',
  // --- Tools (47) ---
  '/image-resizer': '/vi/thay-doi-kich-thuoc-anh',
  '/image-converter': '/vi/chuyen-doi-anh',
  '/rotate-flip-image': '/vi/xoay-va-lat-anh',
  '/image-to-pdf': '/vi/chuyen-anh-sang-pdf',
  '/image-metadata-viewer': '/vi/xem-metadata-anh',
  '/remove-image-metadata': '/vi/xoa-metadata-anh',
  '/favicon-generator': '/vi/tao-favicon',
  '/image-color-picker': '/vi/lay-mau-tu-anh',
  '/image-dimensions-checker': '/vi/kiem-tra-kich-thuoc-anh',
  '/image-cropper': '/vi/cat-anh',
  '/image-watermark': '/vi/chen-watermark-vao-anh',
  '/blur-pixelate-image': '/vi/lam-mo-va-pixel-hoa-anh',
  '/add-text-to-image': '/vi/them-chu-vao-anh',
  '/image-border-generator': '/vi/tao-vien-cho-anh',
  '/round-image-corners': '/vi/bo-tron-goc-anh',
  '/image-brightness-editor': '/vi/chinh-do-sang-anh',
  '/image-contrast-editor': '/vi/chinh-do-tuong-phan-anh',
  '/image-saturation-editor': '/vi/chinh-do-bao-hoa-anh',
  '/image-filters': '/vi/bo-loc-anh',
  '/add-background-to-image': '/vi/them-nen-cho-anh',
  '/image-splitter': '/vi/chia-anh',
  '/image-dpi-changer': '/vi/doi-dpi-anh',
  '/image-to-base64': '/vi/chuyen-anh-sang-base64',
  '/base64-to-image': '/vi/chuyen-base64-sang-anh',
  '/image-color-palette-extractor': '/vi/trich-xuat-bang-mau-tu-anh',
  '/gif-maker': '/vi/tao-gif',
  '/image-collage-maker': '/vi/tao-anh-ghep',
  '/compress-image-to-50kb': '/vi/nen-anh-xuong-50kb',
  '/compress-image-to-100kb': '/vi/nen-anh-xuong-100kb',
  '/compress-image-to-200kb': '/vi/nen-anh-xuong-200kb',
  '/compress-image-to-500kb': '/vi/nen-anh-xuong-500kb',
  '/bulk-image-compressor': '/vi/nen-nhieu-anh-cung-luc',
  '/target-file-size-compressor': '/vi/nen-anh-theo-dung-luong-muc-tieu',
  '/bulk-image-resizer': '/vi/thay-doi-kich-thuoc-nhieu-anh',
  '/bulk-image-converter': '/vi/chuyen-doi-nhieu-anh',
  '/web-image-optimizer': '/vi/toi-uu-anh-cho-website',
  '/gif-compressor': '/vi/nen-gif',
  '/heic-to-jpg': '/vi/chuyen-heic-sang-jpg',
  '/jpg-to-png': '/vi/chuyen-jpg-sang-png',
  '/png-to-jpg': '/vi/chuyen-png-sang-jpg',
  '/jpg-to-webp': '/vi/chuyen-jpg-sang-webp',
  '/webp-to-jpg': '/vi/chuyen-webp-sang-jpg',
  '/png-to-webp': '/vi/chuyen-png-sang-webp',
  '/webp-to-png': '/vi/chuyen-webp-sang-png',
  '/svg-to-png': '/vi/chuyen-svg-sang-png',
  '/avif-to-jpg': '/vi/chuyen-avif-sang-jpg',
  '/bmp-to-jpg': '/vi/chuyen-bmp-sang-jpg',
  // --- Legal ---
  '/about': '/vi/gioi-thieu',
  '/contact': '/vi/lien-he',
  '/privacy': '/vi/chinh-sach-bao-mat',
  '/terms': '/vi/dieu-khoan-dich-vu',
  '/all-tools': '/vi/tat-ca-cong-cu',
  '/disclaimer': '/vi/tuyen-bo-mien-tru-trach-nhiem',
  '/cookie-policy': '/vi/chinh-sach-cookie',
};

export const EN_PATH_BY_VI: Record<string, string> = Object.fromEntries(
  Object.entries(VI_PATH_BY_EN).map(([en, vi]) => [vi, en])
);

// Vietnamese home alias: /vi/nen-anh renders the Vietnamese home with canonical /vi/.
export const VI_HOME_ALIAS = '/vi/nen-anh';

// Vietnamese directory page (all tools, with search).
export const VI_ALL_TOOLS_PATH = '/vi/tat-ca-cong-cu';

export function toVietnamesePath(enPath: string): string {
  return VI_PATH_BY_EN[enPath] ?? enPath;
}

export function toEnglishPath(viPath: string): string {
  if (viPath === VI_HOME_ALIAS) return '/';
  return EN_PATH_BY_VI[viPath] ?? (viPath.replace(/^\/vi(?=\/|$)/, '') || '/');
}

/** hreflang alternates for a tool page: EN + VI + x-default (absolute URLs). */
export function getViAlternates(enPath: string): Array<{ lang: string; href: string }> {
  const viPath = VI_PATH_BY_EN[enPath];
  if (!viPath) return [];
  const base = 'https://compressmypic.online';
  return [
    { lang: 'en', href: `${base}${enPath}` },
    { lang: 'vi', href: `${base}${viPath}` },
    { lang: 'x-default', href: `${base}${enPath}` },
  ];
}
