'use client';

import Link from 'next/link';
import type { BlockPricing } from '@/lib/cms/types';

function resolveHref(btn: BlockPricing['pricing_cards'] extends (infer C)[] ? (C extends { button?: infer B } ? B : never) : never) {
  if (!btn) return '#';
  const b = btn as { url?: string; page?: { permalink?: string }; post?: { slug?: string }; type?: string };
  if (b.url) return b.url;
  if (b.type === 'page' && b.page?.permalink) return b.page.permalink;
  if (b.type === 'post' && b.post?.slug) return `/blog/${b.post.slug}`;
  return '#';
}

export function PricingBlock({ data }: { data: BlockPricing }) {
  const tagline = data?.tagline;
  const headline = data?.headline ?? 'Featured Drinks';
  const cards = data?.pricing_cards ?? [];

  return (
    <section className="py-24 px-6 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          {tagline && (
            <p className="text-lg text-[#6F4E37] mb-2 font-medium">{tagline}</p>
          )}
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{headline}</h2>
          <p className="text-xl text-[#5D4037]">Customer favorites you must try</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card) => {
            const features = Array.isArray(card.features)
              ? card.features
              : typeof card.features === 'string'
                ? card.features.split('\n').filter(Boolean)
                : [];
            const button = card.button;
            const isHighlighted = card.is_highlighted;

            return (
              <div
                key={card.id}
                className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group ${
                  isHighlighted ? 'ring-2 ring-[#6F4E37]' : ''
                }`}
              >
                <div className="p-6">
                  {card.badge && (
                    <span className="inline-block px-3 py-1 text-sm font-semibold bg-[#6F4E37] text-white rounded-full mb-3">
                      {card.badge}
                    </span>
                  )}
                  <h3 className="text-xl font-bold text-[#3E2723] mb-2">{card.title}</h3>
                  <p className="text-[#5D4037] mb-3">{card.description}</p>
                  <p className="text-2xl font-bold text-[#6F4E37] mb-4">{card.price}</p>
                  {features.length > 0 && (
                    <ul className="space-y-2 mb-4 text-[#5D4037] text-sm">
                      {features.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  )}
                  {button && (
                    <Link
                      href={resolveHref(button)}
                      className="block w-full py-3 bg-[#6F4E37] text-white font-semibold rounded-full hover:bg-[#5a3d2b] transition-all duration-300 text-center"
                    >
                      {(button as { label?: string }).label ?? 'Order Now'}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
