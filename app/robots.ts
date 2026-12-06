// Pre-rendered at build time (also lets AIX2_STATIC=1 export the whole site as files).
export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/styleguide', '/directions', '/api'] },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
