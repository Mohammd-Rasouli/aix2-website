// Pre-rendered at build time (also lets AIX2_STATIC=1 export the whole site as files).
export const dynamic = 'force-static';

import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

const routes = [
  '/',
  '/companies',
  '/companies/diagnosis',
  '/companies/optimal-design',
  '/companies/strategy',
  '/companies/monitoring',
  '/companies/ai-readiness',
  '/investors',
  '/how-it-works',
  '/paradigm',
  '/consultancy',
  '/industries/healthcare',
  '/industries/pharma',
  '/industries/manufacturing',
  '/industries/utilities',
  '/industries/oil-and-gas',
  '/industries/insurance',
  '/industries/banking',
  '/industries/supply-chain',
  '/proof/dental-education-consulting-texas',
  '/proof/software-provider-europe',
  '/proof',
  '/proof/industrial-manufacturer-istanbul',
  '/proof/technology-reseller-frankfurt',
  '/proof/it-network-canada',
  '/proof/electrical-equipment-supplier-istanbul',
  '/proof/lubricants-manufacturer-uae',
  '/investors/due-diligence',
  '/investors/m-and-a',
  '/investors/value-creation',
  '/investors/private-equity',
  '/investors/family-offices',
  '/investors/lps-and-endowments',
  '/investors/sovereign',
  '/investors/ai-readiness',
  '/insights',
  '/insights/stanford-ai-investment-series',
  '/capital-and-innovation',
  '/capital-and-innovation/conference',
  '/capital-and-innovation/sponsorship',
  '/capital-and-innovation/lp-seminars',
  '/insights/research/fundraising-2025',
  '/insights/podcasts/the-derivative',
  '/insights/essays/ai-platforms-for-alternative-investment',
  '/insights/guides/chatgpt-vs-vertical-ai',
  '/company/team',
  '/company/principles',
  '/company/careers',
  '/partners',
  '/trust',
  '/contact',
  '/talks/plug-and-play-summit-2026',
  '/legal/privacy',
  '/legal/terms',
  '/legal/imprint',
  '/legal/cookies',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-10-29');
  return routes.map((route) => ({
    url: route === '/' ? site.url : `${site.url}${route}`,
    lastModified,
    changeFrequency: route === '/' || route === '/insights' ? 'weekly' : route.startsWith('/legal') ? 'yearly' : 'monthly',
    priority: route === '/' ? 1 : route.split('/').length > 2 ? 0.6 : 0.8,
  }));
}
