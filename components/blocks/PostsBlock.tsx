'use client';

import Link from 'next/link';
import type { BlockPosts } from '@/lib/cms/types';
import { getDirectusAssetUrl } from '@/lib/cms/directus';

export function PostsBlock({ data }: { data: BlockPosts }) {
  const tagline = data?.tagline;
  const headline = data?.headline ?? 'Latest Posts';
  const posts = data?.posts ?? [];
  const limit = data?.limit ?? 6;

  const displayPosts = posts.slice(0, limit);

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          {tagline && (
            <p className="text-lg text-[#6F4E37] mb-2 font-medium">{tagline}</p>
          )}
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{headline}</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPosts.length > 0 ? (
            displayPosts.map((post) => {
              const slug = post.slug ?? post.id;
              const href = `/blog/${slug}`;
              const imgId = post.image?.id ?? (post.image as unknown as string);
              const imgSrc = getDirectusAssetUrl(imgId, { width: 600, height: 400, fit: 'cover' });

              return (
                <article
                  key={post.id}
                  className="bg-[#FAF8F5] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <Link href={href} className="block">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={imgSrc || 'https://placehold.co/600x400?text=Post'}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-[#3E2723] mb-2">{post.title}</h3>
                      <p className="text-[#5D4037] line-clamp-2">{post.excerpt}</p>
                      {post.date_created && (
                        <time className="text-sm text-[#6F4E37] mt-2 block">
                          {new Date(post.date_created).toLocaleDateString()}
                        </time>
                      )}
                    </div>
                  </Link>
                </article>
              );
            })
          ) : (
            <div className="col-span-full text-center text-[#5D4037] py-12">
              No posts yet.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
