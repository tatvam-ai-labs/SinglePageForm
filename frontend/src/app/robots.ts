import type { MetadataRoute } from 'next';
import { eventConfig } from '@/lib/eventConfig';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${eventConfig.siteUrl}/sitemap.xml`,
  };
}
