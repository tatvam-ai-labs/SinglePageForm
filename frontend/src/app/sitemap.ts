import type { MetadataRoute } from 'next';
import { eventConfig } from '@/lib/eventConfig';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: eventConfig.siteUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
