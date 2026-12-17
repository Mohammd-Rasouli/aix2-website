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
  ...(isStatic
    ? {}
    : {
        async rewrites() {
          return {
            beforeFiles: ['', '/conference', '/sponsorship', '/lp-seminars'].map((path) => ({
              source: path || '/',
              has: [{ type: 'host' as const, value: 'capitalandinnovation.aix2.ai' }],
              destination: `/capital-and-innovation${path}`,
            })),
          };
        },
      }),
};

export default nextConfig;
