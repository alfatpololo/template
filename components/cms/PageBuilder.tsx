'use client';

import { BlockRenderer } from './BlockRenderer';
import type { PageBlock } from '@/lib/cms/types';

export function PageBuilder({ blocks }: { blocks?: PageBlock[] | null }) {
  const valid = (blocks ?? []).filter(
    (b): b is PageBlock & { collection: string; item: object } =>
      typeof (b as PageBlock).collection === 'string' &&
      (b as PageBlock).item != null &&
      typeof (b as PageBlock).item === 'object'
  );

  return (
    <>
      {valid.map((block) => (
        <BlockRenderer key={block.id} block={block} />
      ))}
    </>
  );
}
