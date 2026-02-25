/**
 * Fetchers untuk data Directus: halaman by permalink, site data (nav, globals), dll.
 */

import { directusUrl } from './directus';
import type { Page, PageBlock, LandingData, GlobalsData, DirectusProductCategory, DirectusProduct } from './types';

const directusToken = (process.env.NEXT_PUBLIC_DIRECTUS_TOKEN ?? '').trim();

/** Fetch via REST API. Pakai token kalau ada (Directus sering butuh auth baca collection). */
async function directusFetch<T = unknown>(path: string, params?: Record<string, string>): Promise<T> {
  const base = directusUrl.replace(/\/$/, '');
  const url = new URL(`${base}/items${path}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (directusToken) {
    headers['Authorization'] = `Bearer ${directusToken}`;
  }
  const res = await fetch(url.toString(), {
    headers,
    cache: 'no-store',
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = json?.errors?.[0] ?? json;
    const msg = typeof err === 'object' && err?.message != null ? err.message : JSON.stringify(err);
    throw new Error(`Directus ${res.status}: ${msg}`);
  }
  return json?.data ?? json;
}

/**
 * Field list untuk expand blocks + nested block data (hero, gallery, dll.)
 * agar konten landing page dari Directus ke-render lengkap.
 */
const PAGE_FIELDS =
  '*,blocks.*,' +
  'blocks.block_hero.*,blocks.block_hero.button_group.*,blocks.block_hero.button_group.buttons.*,' +
  'blocks.block_richtext.*,blocks.block_gallery.*,blocks.block_gallery.items.*,' +
  'blocks.block_pricing.*,blocks.block_pricing.pricing_cards.*,' +
  'blocks.block_posts.*,blocks.block_posts.posts.*,blocks.block_form.*,blocks.block_form.form.*,blocks.block_form.form.fields.*,' +
  'hero,about,menu,featured_drinks,gallery,contact';

/**
 * Fetch satu halaman by permalink (e.g. "/", "/about", "/contact").
 * Untuk homepage: coba permalink "/" dulu, lalu "" (kadang Directus pakai empty string).
 */
export async function fetchPageByPermalink(permalink: string): Promise<Page | null> {
  if (!directusUrl) return null;
  const toTry = permalink === '/' ? ['/', ''] : [permalink];
  for (const p of toTry) {
    try {
      const params: Record<string, string> = {
        'filter[permalink][_eq]': p,
        'filter[status][_eq]': 'published',
        limit: '1',
        fields: PAGE_FIELDS,
      };
      const res = (await directusFetch<unknown[] | unknown>('/pages', params)) as unknown[];
      const list = Array.isArray(res) ? res : [res];
      const page = list[0] as Record<string, unknown> | undefined;
      if (!page) continue;
      const rawBlocks = (page.blocks ?? page.page_blocks) as PageBlock[] | undefined;
      if (rawBlocks?.length) {
        (page as Page).blocks = rawBlocks.map((b: PageBlock) => {
          const raw = b as { item?: Record<string, unknown>; collection?: string; block_hero?: unknown; block_richtext?: unknown; block_gallery?: unknown; block_pricing?: unknown; block_posts?: unknown; block_form?: unknown };
          let item = raw.item;
          if (!item && raw.collection && (raw as Record<string, unknown>)[raw.collection] != null) {
            item = (raw as Record<string, unknown>)[raw.collection] as Record<string, unknown>;
          }
          if (item && typeof item === 'object' && !Array.isArray(item)) {
            const firstKey = Object.keys(item).find(
              (k) =>
                k.startsWith('block_') &&
                item[k] != null &&
                typeof (item as Record<string, unknown>)[k] === 'object'
            );
            item = firstKey
              ? (item as Record<string, unknown>)[firstKey] as Record<string, unknown>
              : item;
          }
          return { ...b, item } as PageBlock;
        });
      }
      return page as Page;
    } catch {
      continue;
    }
  }
  return null;
}

/**
 * Ambil data landing dari item Page (untuk homepage).
 * Kalau Page punya field hero, about, menu, dll., dipakai untuk DefaultHome.
 */
export function getLandingFromPage(page: Record<string, unknown> | Page): LandingData | null {
  const p = page as Record<string, unknown>;
  const hasAny =
    p.hero != null || p.about != null || p.menu != null ||
    p.featured_drinks != null || p.gallery != null || p.contact != null;
  if (!hasAny) return null;
  return {
    hero: p.hero as LandingData['hero'],
    about: p.about as LandingData['about'],
    menu: p.menu as LandingData['menu'],
    featured_drinks: p.featured_drinks as LandingData['featured_drinks'],
    gallery: p.gallery as LandingData['gallery'],
    contact: p.contact as LandingData['contact'],
  };
}

/**
 * Fetch globals dari Directus (satu sumber konten site: title, tagline, description, logo, social_links, dll).
 */
export async function fetchGlobals(): Promise<GlobalsData | null> {
  if (!directusUrl) return null;
  try {
    const res = (await directusFetch<GlobalsData | GlobalsData[] | unknown>('/globals', {
      limit: '1',
      fields: 'id,title,tagline,description,url,logo,logo_dark_mode,favicon,accent_color,social_links,subdomain,stall_id',
    })) as GlobalsData | GlobalsData[] | undefined;
    if (res == null) return null;
    const one = Array.isArray(res) ? res[0] : res;
    if (!one || typeof one !== 'object') return null;
    return one as GlobalsData;
  } catch {
    return null;
  }
}

/**
 * Map globals → LandingData agar Hero, About, Contact (dan section titles) dapat konten dari satu API.
 */
export function mapGlobalsToLanding(g: GlobalsData | null): LandingData | null {
  if (!g || typeof g !== 'object') return null;
  const socials = Array.isArray(g.social_links) ? g.social_links : g.social_links && typeof g.social_links === 'object' ? Object.entries(g.social_links).map(([k, v]) => ({ platform: k, url: typeof v === 'string' ? v : undefined })) : [];
  const whatsapp = socials.find((s) => (s.platform ?? '').toLowerCase().includes('whatsapp') || (s.label ?? '').toLowerCase().includes('whatsapp'));
  const instagram = socials.find((s) => (s.platform ?? '').toLowerCase().includes('instagram') || (s.label ?? '').toLowerCase().includes('instagram'));
  return {
    hero: {
      headline: g.title ?? undefined,
      tagline: g.tagline ?? undefined,
    },
    about: {
      title: 'Tentang Kami',
      paragraphs: g.description ? [g.description] : undefined,
    },
    menu: { title: 'Menu', subtitle: 'Pilihan minuman dan camilan' },
    featured_drinks: { title: 'Pilihan Unggulan', subtitle: 'Favorit pelanggan' },
    gallery: { title: 'Galeri', subtitle: 'Suasana dan produk kami' },
    contact: {
      title: 'Kunjungi Kami',
      subtitle: 'Sampaikan pesan atau datang ke lokasi',
      whatsapp_url: whatsapp?.url,
      instagram_url: instagram?.url,
    },
  };
}

/**
 * Data landing: dari globals (di-map) dulu; kalau tidak ada, coba collection "landing".
 * Satu entry point untuk konten Hero, About, Menu titles, Featured, Gallery, Contact.
 */
export async function fetchLanding(): Promise<LandingData | null> {
  const globals = await fetchGlobals();
  const fromGlobals = mapGlobalsToLanding(globals);
  if (fromGlobals) return fromGlobals;
  if (!directusUrl) return null;
  try {
    const res = (await directusFetch<LandingData | LandingData[] | unknown>('/landing', {
      limit: '1',
      fields: 'hero,about,menu,featured_drinks,gallery,contact',
    })) as LandingData | LandingData[] | undefined;
    if (res == null) return null;
    const one = Array.isArray(res) ? res[0] : res;
    if (!one || typeof one !== 'object') return null;
    return one as LandingData;
  } catch {
    return null;
  }
}

/**
 * Fetch navigation items (main / footer) – opsional.
 * Sesuaikan collection name di Directus kamu (e.g. "navigation", "menu_items").
 */
export async function fetchNavigation(menuKey: 'main' | 'footer'): Promise<unknown[]> {
  if (!directusUrl) return [];
  try {
    const res = (await directusFetch<unknown[] | unknown>('/navigation', {
      'filter[key][_eq]': menuKey,
      limit: '1',
      fields: 'id,items',
    })) as unknown[];
    const one = Array.isArray(res) ? res[0] : res;
    const items = (one as { items?: unknown[] })?.items;
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

/** Field list produk: satu konvensi (nama, deskripsi/description, image, kategori, harga, favorit). */
const PRODUCTS_FIELDS =
  'id,nama,slug,deskripsi,description,image,foto,harga_jual,product_category_id,product_category_id.nama,favorit,kuantitas';

/**
 * Kategori produk dari Directus (untuk Menu / grouping di landing).
 */
export async function fetchProductCategories(): Promise<DirectusProductCategory[]> {
  if (!directusUrl) return [];
  try {
    const res = (await directusFetch<DirectusProductCategory[] | unknown>('/product_categories', {
      limit: '50',
      fields: 'id,nama,status',
      sort: 'nama',
    })) as DirectusProductCategory[] | unknown;
    const list = Array.isArray(res) ? res : [];
    return list as DirectusProductCategory[];
  } catch {
    return [];
  }
}

/**
 * Produk dari Directus (untuk Featured Drinks & Menu di landing).
 * Satu sumber: nama, deskripsi/description, image, product_category_id (+ expand nama), harga_jual, favorit.
 */
export async function fetchProducts(): Promise<DirectusProduct[]> {
  if (!directusUrl) return [];
  try {
    const res = (await directusFetch<DirectusProduct[] | unknown>('/products', {
      limit: '100',
      fields: PRODUCTS_FIELDS,
      sort: 'nama',
    })) as DirectusProduct[] | unknown;
    const list = Array.isArray(res) ? res : [];
    return list as DirectusProduct[];
  } catch {
    return [];
  }
}

/**
 * Satu panggilan untuk data landing page: konten (dari globals/landing) + products + product_categories.
 * Pakai ini di route "/" agar konten dan API selaras.
 */
export async function fetchLandingPageData(): Promise<{
  landing: LandingData | null;
  products: DirectusProduct[];
  productCategories: DirectusProductCategory[];
}> {
  const [landing, products, productCategories] = await Promise.all([
    fetchLanding(),
    fetchProducts(),
    fetchProductCategories(),
  ]);
  return { landing, products, productCategories };
}
