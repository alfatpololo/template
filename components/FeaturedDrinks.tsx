'use client';

import { useMemo } from 'react';
import { getDirectusAssetUrl } from '@/lib/cms/directus';
import type { LandingFeaturedDrinks, DirectusProduct } from '@/lib/cms/types';

function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

function productImageId(p: DirectusProduct): string | null {
  const img = p.image;
  if (typeof img === 'object' && img?.id) return img.id;
  if (typeof img === 'string') return img;
  if (typeof p.foto === 'string') return p.foto;
  return null;
}

/** Placeholder agar <img> tidak pernah dapat src="" (browser warning). */
const PLACEHOLDER_IMG =
  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"%3E%3Crect fill="%23E8E4DC" width="400" height="400"/%3E%3Ctext fill="%235D4037" font-family="sans-serif" font-size="18" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle"%3ENo image%3C/text%3E%3C/svg%3E';

const DEFAULT_ITEMS = [
  { name: 'Signature Latte', description: 'Our house special with vanilla and caramel notes', price: '$5.50', image: 'https://readdy.ai/api/search-image?query=Beautiful%20latte%20art&width=400&height=500' },
  { name: 'Iced Caramel Macchiato', description: 'Layers of espresso, milk, and caramel perfection', price: '$5.75', image: 'https://readdy.ai/api/search-image?query=Iced%20caramel%20macchiato&width=400&height=500' },
  { name: 'Mocha Frappuccino', description: 'Blended chocolate and coffee with whipped cream', price: '$6.00', image: 'https://readdy.ai/api/search-image?query=Mocha%20frappuccino&width=400&height=500' },
  { name: 'Matcha Latte', description: 'Premium Japanese matcha with steamed milk', price: '$5.25', image: 'https://readdy.ai/api/search-image?query=Matcha%20latte&width=400&height=500' },
];

export default function FeaturedDrinks({
  data,
  products,
}: {
  data?: LandingFeaturedDrinks | null;
  products?: DirectusProduct[] | null;
}) {
  const title = data?.title ?? 'Featured Drinks';
  const subtitle = data?.subtitle ?? 'Customer favorites you must try';

  const items = useMemo(() => {
    if (products?.length) {
      const favoritFirst = [...products].sort((a, b) => (b.favorit ? 1 : 0) - (a.favorit ? 1 : 0));
      return favoritFirst.slice(0, 8).map((p) => ({
        name: p.nama ?? '',
        description: p.description ?? p.deskripsi ?? '',
        price: p.harga_jual != null ? formatRupiah(p.harga_jual) : '',
        image_id: productImageId(p),
      }));
    }
    if (data?.items?.length) return data.items;
    return DEFAULT_ITEMS;
  }, [products, data?.items]);

  return (
    <section className="py-24 px-6 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{title}</h2>
          <p className="text-xl text-[#5D4037]">{subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((drink, index) => {
            const d = drink as { image_id?: string; image?: string; name?: string; description?: string; price?: string };
            const rawSrc = d.image_id ? getDirectusAssetUrl(d.image_id) : (d as { image?: string }).image ?? '';
            const imgSrc = rawSrc && rawSrc.trim() ? rawSrc : PLACEHOLDER_IMG;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={imgSrc}
                    alt={d.name ?? ''}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-[#3E2723]">{d.name ?? ''}</h3>
                    <span className="text-xl font-bold text-[#6F4E37]">{d.price ?? ''}</span>
                  </div>
                  <p className="text-[#5D4037] mb-4">{d.description ?? ''}</p>
                  <button type="button" className="w-full py-3 bg-[#6F4E37] text-white font-semibold rounded-full hover:bg-[#5a3d2b] transition-all duration-300 whitespace-nowrap">
                    Order Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
