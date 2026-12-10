/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'BT Showroom',

  description: 'Hands-on TV, projector and home cinema reviews — the big screens compared side by side at BT Showroom.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://btshowroom.com',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'TV Reviews',
      slug: 'tv-reviews',
      description: 'TV Reviews articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Projector Reviews',
      slug: 'projector-reviews',
      description: 'Projector Reviews articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Home Cinema Guides',
      slug: 'home-cinema-guides',
      description: 'Home Cinema Guides articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Soundbar Reviews',
      slug: 'soundbar-reviews',
      description: 'Soundbar Reviews articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'AV Buying Guides',
      slug: 'av-buying-guides',
      description: 'AV Buying Guides articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
