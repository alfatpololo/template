/**
 * Directus client untuk Next.js.
 * Pakai NEXT_PUBLIC_ agar bisa dipanggil dari server dan client.
 */

import { createDirectus, rest, readItems, staticToken } from '@directus/sdk';

const url = (process.env.NEXT_PUBLIC_DIRECTUS_URL ?? '').trim();
const token = (process.env.NEXT_PUBLIC_DIRECTUS_TOKEN ?? '').trim();

/** URL Directus (kosong = CMS belum dikonfigurasi, app tampil template default). */
export const directusUrl = url;

function createClient() {
  const baseUrl = url || 'http://localhost:8055';
  const client = createDirectus(baseUrl).with(rest());
  if (token) {
    return client.with(staticToken(token));
  }
  return client;
}

export const directus = createClient();

// Re-export untuk fetchers
export { readItems };

/**
 * Base URL untuk asset Directus (gambar, file).
 * Contoh: getDirectusAssetUrl(fileId) => "http://192.168.0.25:8055/assets/abc-123"
 */
export function getDirectusAssetUrl(
  fileId: string | undefined | null,
  options?: { width?: number; height?: number; fit?: 'cover' | 'contain' | 'inside' | 'outside' }
): string {
  if (!fileId || !url) return '';
  const base = `${url.replace(/\/$/, '')}/assets/${fileId}`;
  if (options?.width ?? options?.height) {
    const params = new URLSearchParams();
    if (options.width) params.set('width', String(options.width));
    if (options.height) params.set('height', String(options.height));
    if (options.fit) params.set('fit', options.fit);
    return `${base}?${params.toString()}`;
  }
  return base;
}
