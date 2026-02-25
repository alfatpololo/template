'use client';

import Link from 'next/link';
import { getDirectusAssetUrl } from '@/lib/cms/directus';
import type { LandingHero } from '@/lib/cms/types';

const DEFAULT_BG =
  'https://readdy.ai/api/search-image?query=A%20warm%20and%20inviting%20coffee%20shop%20scene&width=1920&height=1080';

export default function Hero({ data }: { data?: LandingHero | null }) {
  const headline = data?.headline ?? 'Brewed with Passion,<br />Served with Love';
  const tagline = data?.tagline ?? 'Experience the finest coffee crafted from premium beans in our cozy space';
  const bgUrl = data?.background_image_id ? getDirectusAssetUrl(data.background_image_id) : DEFAULT_BG;
  const buttons = data?.buttons?.length ? data.buttons : [
    { label: 'Order Now', variant: 'primary' },
    { label: 'Visit Us', variant: 'secondary' },
  ];

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${bgUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1
          className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight"
          dangerouslySetInnerHTML={{ __html: headline.replace('<br />', '<br/>') }}
        />
        <p className="text-xl md:text-2xl text-white/90 mb-10 font-light">{tagline}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {buttons.slice(0, 2).map((btn, i) => {
            const isPrimary = btn.variant !== 'secondary';
            const cn = `px-8 py-4 font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap ${isPrimary ? 'bg-[#6F4E37] text-white hover:bg-[#5a3d2b]' : 'bg-white text-[#6F4E37] hover:bg-[#F5F5DC]'}`;
            if (btn.url) {
              return (
                <Link key={i} href={btn.url} className={cn}>
                  {btn.label ?? 'Button'}
                </Link>
              );
            }
            return (
              <button key={i} type="button" className={cn}>
                {btn.label ?? 'Button'}
              </button>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <i className="ri-arrow-down-line text-white text-3xl animate-bounce" />
      </div>
    </section>
  );
}
