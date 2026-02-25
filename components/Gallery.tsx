'use client';

import { getDirectusAssetUrl } from '@/lib/cms/directus';
import type { LandingGallery } from '@/lib/cms/types';

const DEFAULT_IMAGES = [
  { url: 'https://readdy.ai/api/search-image?query=Modern%20coffee%20shop%20interior&width=600&height=400', alt: 'Coffee Shop Interior' },
  { url: 'https://readdy.ai/api/search-image?query=Barista%20latte%20art&width=600&height=400', alt: 'Barista Making Coffee' },
  { url: 'https://readdy.ai/api/search-image?query=Cappuccino%20foam%20art&width=600&height=400', alt: 'Cappuccino Close-up' },
  { url: 'https://readdy.ai/api/search-image?query=Cozy%20coffee%20corner&width=600&height=400', alt: 'Cozy Corner' },
  { url: 'https://readdy.ai/api/search-image?query=Barista%20espresso%20machine&width=600&height=400', alt: 'Barista at Work' },
  { url: 'https://readdy.ai/api/search-image?query=Coffee%20and%20pastries&width=600&height=400', alt: 'Coffee and Pastries' },
];

export default function Gallery({ data }: { data?: LandingGallery | null }) {
  const title = data?.title ?? 'Gallery';
  const subtitle = data?.subtitle ?? 'A glimpse into our coffee haven';
  const rawImages = data?.images?.length ? data.images : DEFAULT_IMAGES.map((i) => ({ file_id: undefined, alt: i.alt, url: i.url }));
  const images = rawImages.map((img) => ({
    url: (img as { file_id?: string }).file_id ? getDirectusAssetUrl((img as { file_id?: string }).file_id) : (img as { url?: string }).url ?? '',
    alt: img.alt ?? '',
  }));

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{title}</h2>
          <p className="text-xl text-[#5D4037]">{subtitle}</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
