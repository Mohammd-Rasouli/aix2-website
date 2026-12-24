import type { NextConfig } from 'next';

/**
 * AIX2_STATIC=1 builds the whole site as plain files in `out/` (every page is pre-rendered), for hosts
 * that take a drag-and-drop upload such as AWS Amplify "Deploy without Git". Without it, the normal
 * Next.js build (Vercel, Docker, `next start`).
 */
const isStatic = process.env.AIX2_STATIC === '1';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // three.js ships modern ESM; transpiling keeps older Safari happy.
  transpilePackages: ['three'],
  ...(isStatic ? { output: 'export' as const, trailingSlash: true, images: { unoptimized: true } } : {}),
  // capitalandinnovation.aix2.ai shows the /capital-and-innovation page at its root. The domain must also
  // be added to the hosting project (Vercel > Domains) with a DNS record. Rewrites do not apply to a static export.
  // The conference and sponsorship pages are hand-built HTML files in public/capital-and-innovation/*/index.html.
  ...(isStatic
    ? {}
    : {
        async redirects() {
          const site = 'https://capitalandinnovation.aix2.ai';
          return [
            // The Capital & Innovation pages live only at short paths on their own domain.
            { source: '/capital-and-innovation', destination: `${site}/`, permanent: false },
            {
              source: '/capital-and-innovation/:page(conference|register|sponsorship|lp-seminars)',
              destination: `${site}/:page`,
              permanent: false,
            },
            {
              source:
                '/:path((?!capital-and-innovation|conference|register|sponsorship|lp-seminars|_next|favicon|icon|apple-icon|robots\\.txt|sitemap\\.xml|.*\\.[a-z0-9]+$).+)',
              has: [{ type: 'host' as const, value: 'capitalandinnovation.aix2.ai' }],
              destination: 'https://www.aix2.ai/:path',
              permanent: false,
            },
          ];
        },
        async rewrites() {
          const host = [{ type: 'host' as const, value: 'capitalandinnovation.aix2.ai' }];
          // Every Capital & Innovation page is hand-built HTML in public/capital-and-innovation/.
          const htmlPages = ['', '/conference', '/register', '/sponsorship', '/lp-seminars'];
          return {
            beforeFiles: htmlPages.map((path) => ({
              source: path || '/',
              has: host,
              destination: `/capital-and-innovation${path}/index.html`,
            })),
          };
        },
      }),
};

export default nextConfig;
