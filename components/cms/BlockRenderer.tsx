'use client';

import type { PageBlock } from '@/lib/cms/types';
import { HeroBlock } from '@/components/blocks/HeroBlock';
import { RichTextBlock } from '@/components/blocks/RichTextBlock';
import { GalleryBlock } from '@/components/blocks/GalleryBlock';
import { PricingBlock } from '@/components/blocks/PricingBlock';
import { PostsBlock } from '@/components/blocks/PostsBlock';
import { FormBlock } from '@/components/blocks/FormBlock';

const BLOCK_MAP = {
  block_hero: HeroBlock,
  block_richtext: RichTextBlock,
  block_gallery: GalleryBlock,
  block_pricing: PricingBlock,
  block_posts: PostsBlock,
  block_form: FormBlock,
} as const;

type BlockCollectionType = keyof typeof BLOCK_MAP;

export function BlockRenderer({ block }: { block: PageBlock }) {
  if (!block?.collection || !block?.item) return null;

  const Component = BLOCK_MAP[block.collection as BlockCollectionType];
  if (!Component) {
    return (
      <section className="py-8 px-6">
        <div className="max-w-6xl mx-auto text-[#5D4037]">
          Block &quot;{block.collection}&quot; not implemented
        </div>
      </section>
    );
  }

  const bgClass = block.background === 'dark' ? 'bg-[#3E2723] text-white' : '';

  return (
    <section data-block-id={block.id} data-background={block.background} className={bgClass}>
      <Component data={block.item} />
    </section>
  );
}
