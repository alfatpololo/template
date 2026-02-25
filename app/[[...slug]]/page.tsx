import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { fetchPageByPermalink, fetchLandingPageData, getLandingFromPage } from '@/lib/cms/fetchers';
import { PageBuilder } from '@/components/cms/PageBuilder';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Menu from '@/components/Menu';
import FeaturedDrinks from '@/components/FeaturedDrinks';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import type { Page, LandingData, DirectusProduct, DirectusProductCategory } from '@/lib/cms/types';

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const permalink = slug && slug.length > 0 ? `/${slug.join('/')}` : '/';
  const page = await fetchPageByPermalink(permalink);
  if (!page) return { title: 'Kopishop' };
  const seo = page.seo;
  return {
    title: seo?.title ?? page.title,
    description: seo?.meta_description,
    openGraph: seo?.og_title || seo?.title ? {
      title: seo?.og_title ?? seo?.title ?? page.title,
      description: seo?.og_description ?? seo?.meta_description,
      images: seo?.og_image ? [seo.og_image] : undefined,
    } : undefined,
  };
}

/** Landing default: konten dari Directus (fetchLanding + products/product_categories) kalau ada, else hardcoded. */
function DefaultHome({
  landing,
  products,
  productCategories,
}: {
  landing: LandingData | null;
  products: DirectusProduct[];
  productCategories: DirectusProductCategory[];
}) {
  return (
    <>
      <Hero data={landing?.hero} />
      <About data={landing?.about} />
      <Menu data={landing?.menu} products={products} productCategories={productCategories} />
      <FeaturedDrinks data={landing?.featured_drinks} products={products} />
      <Gallery data={landing?.gallery} />
      <Contact data={landing?.contact} />
    </>
  );
}

/**
 * Satu route untuk semua: path = permalink (/, /about, /contact, dll).
 * Landing page (/) = konten dari Directus: buat Page dengan permalink "/", status published,
 * lalu tambah blocks (Hero, Richtext, Gallery, dll.) di Directus — itu yang dipakai.
 * Kalau "/" belum ada atau blocks kosong, tampil template default (Hero, About, Menu, ...).
 */
export default async function CmsPage({ params }: Props) {
  const { slug } = await params;
  const permalink = slug && slug.length > 0 ? `/${slug.join('/')}` : '/';

  const page = await fetchPageByPermalink(permalink);

  // Root "/" tanpa data di CMS → tampilkan landing (satu API: globals/landing + products + product_categories)
  if (!page) {
    if (permalink === '/') {
      const { landing, products, productCategories } = await fetchLandingPageData();
      return (
        <main>
          <Navbar />
          <DefaultHome landing={landing} products={products} productCategories={productCategories} />
          <Footer />
        </main>
      );
    }
    notFound();
  }

  const rawBlocks = (page as Page).blocks;
  const blocks = Array.isArray(rawBlocks) ? rawBlocks : [];
  const hasValidBlocks = blocks.some(
    (b) => b?.collection && b?.item && typeof b.item === 'object' && !Array.isArray(b.item)
  );

  // Page "/" dari Directus tapi blocks kosong → konten dari Page (hero, about, …) atau dari globals + products
  if (!hasValidBlocks && permalink === '/') {
    const fromPage = getLandingFromPage(page as Record<string, unknown>);
    const { landing, products, productCategories } = await fetchLandingPageData();
    const landingResolved = fromPage ?? landing;
    return (
      <main>
        <Navbar />
        <DefaultHome landing={landingResolved} products={products} productCategories={productCategories} />
        <Footer />
      </main>
    );
  }

  return (
    <main>
      <Navbar />
      <article>
        <h1 className="sr-only">{(page as Page).title}</h1>
        <PageBuilder blocks={blocks} />
      </article>
      <Footer />
    </main>
  );
}
