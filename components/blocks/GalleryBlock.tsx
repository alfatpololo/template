'use client';

import type { BlockGallery } from '@/lib/cms/types';
import { getDirectusAssetUrl } from '@/lib/cms/directus';

export function GalleryBlock({ data }: { data: BlockGallery }) {
  const tagline = data?.tagline;
  const headline = data?.headline ?? 'Gallery';
  const items = data?.items ?? [];
  const sorted = [...items].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0));

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          {tagline && (
            <p className="text-lg text-[#6F4E37] mb-2 font-medium">{tagline}</p>
          )}
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{headline}</h2>
          <p className="text-xl text-[#5D4037]">A glimpse into our coffee haven</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.length > 0 ? (
            sorted.map((item) => {
              const fileId = item.directus_file?.id ?? (item as { directus_file?: string }).directus_file;
              const src = getDirectusAssetUrl(fileId);
              return (
                <div
                  key={item.id}
                  className="relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                >
                  <img
                    src={src || 'https://placehold.co/600x400?text=Image'}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              );
            })
          ) : (
            <div className="col-span-full text-center text-[#5D4037] py-12">
              No images in gallery yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
