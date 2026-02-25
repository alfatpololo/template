'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import type { BlockHero } from '@/lib/cms/types';
import { getDirectusAssetUrl } from '@/lib/cms/directus';
import { setAttr, isInVisualEditor } from '@/lib/visual-editor';

function resolveHref(btn: BlockHero['button_group'] extends { buttons?: infer B } ? B extends (infer I)[] ? I : never : never) {
  if (!btn) return '#';
  const b = btn as { url?: string; page?: { permalink?: string }; post?: { slug?: string }; type?: string };
  if (b.url) return b.url;
  if (b.type === 'page' && b.page?.permalink) return b.page.permalink;
  if (b.type === 'post' && b.post?.slug) return `/blog/${b.post.slug}`;
  return '#';
}

export function HeroBlock({ data }: { data: BlockHero }) {
  const [inEditor, setInEditor] = useState(false);
  useEffect(() => {
    setInEditor(isInVisualEditor());
  }, []);

  const headline = data?.headline ?? 'Brewed with Passion, Served with Love';
  const description = data?.description ?? 'Experience the finest coffee crafted from premium beans in our cozy space';
  const tagline = data?.tagline;
  const image = data?.image?.id;
  const buttons = data?.button_group?.buttons ?? [];
  const bgImage = image ? getDirectusAssetUrl(image) : 'url(https://readdy.ai/api/search-image?query=A%20warm%20and%20inviting%20coffee%20shop%20scene%20with%20freshly%20brewed%20espresso%20in%20a%20ceramic%20cup%20on%20a%20wooden%20table%20with%20steam%20rising%20beautifully%20soft%20morning%20light%20streaming%20through%20windows%20creating%20a%20cozy%20atmosphere%20with%20coffee%20beans%20scattered%20around%20warm%20brown%20and%20cream%20tones%20professional%20photography%20style%20shallow%20depth%20of%20field%20bokeh%20background%20with%20blurred%20cafe%20interior&width=1920&height=1080&seq=hero001&orientation=landscape)';

  const dataDirectus =
    inEditor && data?.id
      ? setAttr({
          collection: 'block_hero',
          item: data.id,
          fields: ['tagline', 'headline', 'description', 'image'],
          mode: 'drawer',
        })
      : undefined;

  return (
    <section
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      {...(dataDirectus ? { 'data-directus': dataDirectus } : {})}
    >
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: bgImage.startsWith('http') ? `url(${bgImage})` : bgImage,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        {tagline && (
          <p className="text-lg md:text-xl text-white/90 mb-2 font-medium">{tagline}</p>
        )}
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          {headline}
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-10 font-light">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {buttons.length > 0 ? (
            buttons.map((btn) => {
              const href = resolveHref(btn);
              const label = (btn as { label?: string }).label ?? 'Learn more';
              const variant = (btn as { variant?: string }).variant ?? 'primary';
              const isPrimary = variant === 'primary';
              return (
                <Link
                  key={(btn as { id?: string }).id}
                  href={href}
                  className={`px-8 py-4 font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap ${
                    isPrimary
                      ? 'bg-[#6F4E37] text-white hover:bg-[#5a3d2b]'
                      : 'bg-white text-[#6F4E37] hover:bg-[#F5F5DC]'
                  }`}
                >
                  {label}
                </Link>
              );
            })
          ) : (
            <>
              <Link
                href="/#menu"
                className="px-8 py-4 bg-[#6F4E37] text-white font-semibold rounded-full hover:bg-[#5a3d2b] transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Order Now
              </Link>
              <Link
                href="/#contact"
                className="px-8 py-4 bg-white text-[#6F4E37] font-semibold rounded-full hover:bg-[#F5F5DC] transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap"
              >
                Visit Us
              </Link>
            </>
          )}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <i className="ri-arrow-down-line text-white text-3xl animate-bounce" />
      </div>
    </section>
  );
}
