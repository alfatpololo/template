/**
 * Helper buat Directus Visual Editor.
 * Cuma jalan di client; pas halaman ini di-load di iframe Directus, apply() nyambungin
 * data-directus ke Directus biar bisa edit in-place.
 */

export { setAttr } from '@directus/visual-editing';

/** URL Directus (dari env). Dipake di apply() dan cuma dipanggil di client. */
export function getDirectusEditorUrl(): string {
  if (typeof window === 'undefined') return '';
  return (process.env.NEXT_PUBLIC_DIRECTUS_URL ?? '').replace(/\/$/, '');
}

/** Cek apakah halaman ini lagi di-load di dalam Visual Editor Directus (iframe atau URL dengan ?visual-editing=true). */
export function isInVisualEditor(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location?.search ?? '');
  if (params.get('visual-editing') === 'true') return true;
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

/** Opsi buat setAttr (collection + item wajib). */
export type SetAttrOptions = {
  collection: string;
  item: string | number;
  fields?: string | string[];
  mode?: 'drawer' | 'modal' | 'popover';
};
