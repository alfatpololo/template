'use client';

import type { BlockRichtext } from '@/lib/cms/types';

export function RichTextBlock({ data }: { data: BlockRichtext }) {
  const tagline = data?.tagline;
  const headline = data?.headline ?? 'Our Story';
  const content = data?.content ?? '';
  const alignment = data?.alignment ?? 'left';
  const alignClass = alignment === 'center' ? 'text-center' : alignment === 'right' ? 'text-right' : '';

  return (
    <section className="py-24 px-6 bg-[#FAF8F5]">
      <div className={`max-w-6xl mx-auto ${alignClass}`}>
        {tagline && (
          <p className="text-lg text-[#6F4E37] mb-2 font-medium">{tagline}</p>
        )}
        <h2 className="text-5xl font-bold text-[#3E2723] mb-6">{headline}</h2>
        <div
          className="text-lg text-[#5D4037] leading-relaxed prose prose-[#5D4037] max-w-none"
          dangerouslySetInnerHTML={{ __html: content || '<p>Welcome to our coffee haven.</p>' }}
        />
      </div>
    </section>
  );
}
