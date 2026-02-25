'use client';

import { getDirectusAssetUrl } from '@/lib/cms/directus';
import type { LandingAbout } from '@/lib/cms/types';

const DEFAULT_IMAGE =
  'https://readdy.ai/api/search-image?query=Cozy%20modern%20coffee%20shop%20interior&width=600&height=800';
const DEFAULT_PARAS = [
  'Welcome to our coffee haven, where every cup tells a story of passion and dedication. We believe that great coffee starts with exceptional beans and ends with the perfect brew.',
  'Our journey began with a simple dream: to create a warm, inviting space where people can enjoy expertly crafted coffee while connecting with friends, working on projects, or simply taking a moment to relax.',
  "Every bean is carefully selected, every drink is crafted with precision, and every customer is treated like family. That's our promise to you.",
];
const DEFAULT_FEATURES = [
  { icon: 'ri-cup-line', title: 'Premium Beans', description: 'Freshly roasted daily' },
  { icon: 'ri-user-star-line', title: 'Skilled Baristas', description: 'Expert craftsmanship' },
  { icon: 'ri-home-heart-line', title: 'Cozy Space', description: 'Perfect ambiance' },
  { icon: 'ri-wifi-line', title: 'Free WiFi', description: 'Stay connected' },
];

export default function About({ data }: { data?: LandingAbout | null }) {
  const title = data?.title ?? 'Our Story';
  const paragraphs = data?.paragraphs?.length ? data.paragraphs : DEFAULT_PARAS;
  const imageUrl = data?.image_id ? getDirectusAssetUrl(data.image_id) : DEFAULT_IMAGE;
  const features = data?.features?.length ? data.features : DEFAULT_FEATURES;

  return (
    <section className="py-24 px-6 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-bold text-[#3E2723] mb-6">{title}</h2>
            {paragraphs.map((p, i) => (
              <p key={i} className="text-lg text-[#5D4037] mb-6 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
          <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
            <img src={imageUrl} alt={title} className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20">
          {features.map((f, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-[#6F4E37] rounded-full flex items-center justify-center">
                <i className={`${f.icon ?? 'ri-star-line'} text-white text-2xl`} />
              </div>
              <h3 className="text-xl font-bold text-[#3E2723] mb-2">{f.title ?? ''}</h3>
              <p className="text-[#5D4037]">{f.description ?? ''}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
