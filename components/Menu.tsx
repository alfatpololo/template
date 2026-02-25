'use client';

import { useMemo, useState } from 'react';
import type { LandingMenu, DirectusProduct, DirectusProductCategory } from '@/lib/cms/types';

function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

function categoryName(p: DirectusProduct, categories: DirectusProductCategory[]): string {
  const id = typeof p.product_category_id === 'object' && p.product_category_id?.nama
    ? (p.product_category_id as DirectusProductCategory).nama
    : null;
  if (id) return id;
  const catId = typeof p.product_category_id === 'number' ? p.product_category_id : null;
  if (catId == null) return 'Lainnya';
  const cat = categories.find((c) => c.id === catId);
  return cat?.nama ?? 'Lainnya';
}

const DEFAULT_MENU = {
  coffee: [
    { name: 'Espresso', description: 'Rich and bold single shot', price: '$3.50' },
    { name: 'Americano', description: 'Espresso with hot water', price: '$4.00' },
    { name: 'Cappuccino', description: 'Espresso with steamed milk and foam', price: '$4.50' },
    { name: 'Latte', description: 'Smooth espresso with steamed milk', price: '$4.75' },
    { name: 'Flat White', description: 'Velvety microfoam with espresso', price: '$4.75' },
    { name: 'Mocha', description: 'Chocolate and espresso blend', price: '$5.25' },
    { name: 'Caramel Macchiato', description: 'Vanilla and caramel perfection', price: '$5.50' },
    { name: 'Cold Brew', description: 'Smooth and refreshing', price: '$4.50' },
  ],
  noncoffee: [
    { name: 'Matcha Latte', description: 'Premium Japanese green tea', price: '$5.00' },
    { name: 'Chai Latte', description: 'Spiced tea with steamed milk', price: '$4.50' },
    { name: 'Hot Chocolate', description: 'Rich Belgian chocolate', price: '$4.25' },
    { name: 'Fresh Lemonade', description: 'Homemade and refreshing', price: '$3.75' },
    { name: 'Iced Tea', description: 'Peach or lemon flavor', price: '$3.50' },
    { name: 'Smoothie Bowl', description: 'Mixed berries with granola', price: '$6.50' },
  ],
  snacks: [
    { name: 'Croissant', description: 'Buttery and flaky', price: '$3.50' },
    { name: 'Blueberry Muffin', description: 'Fresh baked daily', price: '$3.75' },
    { name: 'Avocado Toast', description: 'On sourdough bread', price: '$7.50' },
    { name: 'Bagel & Cream Cheese', description: 'Your choice of flavor', price: '$4.50' },
    { name: 'Chocolate Brownie', description: 'Rich and fudgy', price: '$4.00' },
    { name: 'Banana Bread', description: 'Homemade recipe', price: '$3.75' },
    { name: 'Granola Parfait', description: 'Yogurt, granola, and berries', price: '$5.50' },
    { name: 'Cookie Assortment', description: 'Chocolate chip or oatmeal', price: '$2.50' },
  ],
};

export default function Menu({
  data,
  products = [],
  productCategories = [],
}: {
  data?: LandingMenu | null;
  products?: DirectusProduct[];
  productCategories?: DirectusProductCategory[];
}) {
  const sectionTitle = data?.title ?? 'Our Menu';
  const sectionSubtitle = data?.subtitle ?? 'Crafted with love, served with care';

  const menuItems = useMemo(() => {
    if (products.length && productCategories.length) {
      const byCategory: Record<string, { name: string; description: string; price: string }[]> = {};
      for (const p of products) {
        const cat = categoryName(p, productCategories);
        if (!byCategory[cat]) byCategory[cat] = [];
        byCategory[cat].push({
          name: p.nama ?? '',
          description: p.description ?? p.deskripsi ?? '',
          price: p.harga_jual != null ? formatRupiah(p.harga_jual) : '',
        });
      }
      // Urutan tab mengikuti productCategories; tambah "Lainnya" jika ada produk tanpa kategori
      const order = productCategories.map((c) => c.nama).filter(Boolean) as string[];
      const withOther = Object.keys(byCategory).filter((k) => !order.includes(k));
      const ordered: Record<string, { name: string; description: string; price: string }[]> = {};
      for (const key of [...order, ...withOther]) {
        if (byCategory[key]) ordered[key] = byCategory[key];
      }
      return Object.keys(ordered).length ? ordered : byCategory;
    }
    if (data?.categories && Object.keys(data.categories).length > 0) return data.categories;
    return DEFAULT_MENU;
  }, [products, productCategories, data?.categories]);

  const categories = Object.keys(menuItems);
  const firstCategory = categories[0] ?? 'coffee';
  const [activeCategory, setActiveCategory] = useState(firstCategory);
  const currentItems = (menuItems[activeCategory] ?? []) as { name?: string; description?: string; price?: string }[];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-[#3E2723] mb-4">{sectionTitle}</h2>
          <p className="text-xl text-[#5D4037]">{sectionSubtitle}</p>
        </div>

        <nav
          className="border-b border-[#E8E4DC] mb-10"
          aria-label="Kategori menu"
        >
          <div className="flex overflow-x-auto gap-6 sm:gap-8 min-w-0 -mb-px scroll-smooth">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const label = cat.charAt(0).toUpperCase() + cat.slice(1).toLowerCase();
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`
                    py-4 border-b-2 text-[15px] font-medium whitespace-nowrap shrink-0
                    transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4E37] focus-visible:ring-offset-2
                    ${isActive
                      ? 'border-[#6F4E37] text-[#3E2723]'
                      : 'border-transparent text-[#8D6E63] hover:text-[#5D4037]'
                    }
                  `}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
          {currentItems.map((item, index) => (
            <div
              key={index}
              className="bg-[#FAF8F5] rounded-2xl p-5 md:p-6 hover:shadow-md transition-shadow duration-200 border border-[#E8E4DC]/80"
            >
              <div className="flex justify-between items-baseline gap-3 mb-1.5">
                <h3 className="text-lg font-bold text-[#3E2723] leading-tight">{item.name ?? ''}</h3>
                <span className="text-lg font-semibold text-[#6F4E37] shrink-0">{item.price ?? ''}</span>
              </div>
              {item.description ? (
                <p className="text-[#5D4037] text-sm leading-relaxed">{item.description}</p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
