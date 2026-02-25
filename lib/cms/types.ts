/**
 * Types for Directus CMS – pages, blocks, block items.
 * Sesuai response API Directus (pages + blocks).
 */

export interface SeoData {
  title?: string;
  meta_description?: string;
  og_image?: string;
  og_title?: string;
  og_description?: string;
}

export interface Page {
  id: string;
  title: string;
  permalink: string;
  status?: string;
  seo?: SeoData;
  blocks?: PageBlock[];
}

// ——— Block (junction: collection + item) ———
export interface PageBlock {
  id: string;
  collection: BlockCollectionType;
  item: BlockHero | BlockRichtext | BlockGallery | BlockPricing | BlockPosts | BlockForm;
  background?: 'light' | 'dark';
  sort?: number;
  hide_block?: boolean;
}

export type BlockCollectionType =
  | 'block_hero'
  | 'block_richtext'
  | 'block_gallery'
  | 'block_pricing'
  | 'block_posts'
  | 'block_form';

// ——— Block items (data per tipe block) ———
export interface BlockHero {
  id: string;
  tagline?: string;
  headline?: string;
  description?: string;
  layout?: string;
  image?: { id: string };
  button_group?: {
    id: string;
    buttons?: Array<{
      id: string;
      label?: string;
      variant?: string;
      url?: string;
      type?: string;
      page?: { permalink?: string };
      post?: { slug?: string };
    }>;
  };
}

export interface BlockRichtext {
  id: string;
  tagline?: string;
  headline?: string;
  content?: string;
  alignment?: string;
}

export interface BlockGallery {
  id: string;
  tagline?: string;
  headline?: string;
  items?: Array<{
    id: string;
    directus_file?: { id: string };
    sort?: number;
  }>;
}

export interface BlockPricing {
  id: string;
  tagline?: string;
  headline?: string;
  pricing_cards?: Array<{
    id: string;
    title?: string;
    description?: string;
    price?: string;
    badge?: string;
    features?: string[] | string;
    is_highlighted?: boolean;
    button?: {
      id: string;
      label?: string;
      variant?: string;
      url?: string;
      type?: string;
      page?: { permalink?: string };
      post?: { slug?: string };
    };
  }>;
}

export interface BlockPosts {
  id: string;
  tagline?: string;
  headline?: string;
  collection?: string;
  limit?: number;
  posts?: Array<{
    id: string;
    title?: string;
    slug?: string;
    excerpt?: string;
    image?: { id: string };
    date_created?: string;
  }>;
}

export interface BlockForm {
  id: string;
  tagline?: string;
  headline?: string;
  form?: {
    id: string;
    title?: string;
    submit_label?: string;
    success_message?: string;
    fields?: Array<{
      name: string;
      type?: string;
      label?: string;
      required?: boolean;
      placeholder?: string;
      options?: unknown;
    }>;
  };
}

// Directus file (image) shorthand
export interface DirectusFile {
  id: string;
  width?: number;
  height?: number;
  title?: string;
}

// ——— Directus globals (satu sumber konten site/landing) ———
export interface GlobalsData {
  id?: string;
  title?: string;
  tagline?: string;
  description?: string;
  url?: string;
  logo?: string | { id: string } | null;
  logo_dark_mode?: string | { id: string } | null;
  favicon?: string | { id: string } | null;
  accent_color?: string | null;
  social_links?: Array<{ platform?: string; url?: string; label?: string }> | Record<string, string> | null;
  subdomain?: string;
  stall_id?: number;
  directus_url?: string;
  date_created?: string;
  date_updated?: string;
}

// ——— Landing page content (bisa dari Directus "landing" atau di-map dari globals) ———
export interface LandingHero {
  headline?: string;
  tagline?: string;
  background_image_id?: string;
  buttons?: { label?: string; url?: string; variant?: string }[];
}

export interface LandingAbout {
  title?: string;
  paragraphs?: string[];
  image_id?: string;
  features?: { icon?: string; title?: string; description?: string }[];
}

export interface LandingMenu {
  title?: string;
  subtitle?: string;
  categories?: Record<string, { name?: string; description?: string; price?: string }[]>;
}

export interface LandingFeaturedDrinks {
  title?: string;
  subtitle?: string;
  items?: { name?: string; description?: string; price?: string; image_id?: string }[];
}

export interface LandingGallery {
  title?: string;
  subtitle?: string;
  images?: { file_id?: string; alt?: string }[];
}

export interface LandingContact {
  title?: string;
  subtitle?: string;
  address?: string;
  hours?: string;
  phone?: string;
  whatsapp_url?: string;
  instagram_url?: string;
  map_embed_url?: string;
}

export interface LandingData {
  hero?: LandingHero;
  about?: LandingAbout;
  menu?: LandingMenu;
  featured_drinks?: LandingFeaturedDrinks;
  gallery?: LandingGallery;
  contact?: LandingContact;
}

// ——— Directus: product_categories & products (konten landing) ———
export interface DirectusProductCategory {
  id: number;
  nama?: string;
  status?: number;
}

export interface DirectusProduct {
  id: number;
  nama?: string;
  slug?: string;
  description?: string;
  deskripsi?: string;
  image?: { id: string } | string | null;
  foto?: string | null;
  product_category_id?: number | DirectusProductCategory | null;
  harga_jual?: number;
  kuantitas?: number;
  favorit?: boolean;
}
