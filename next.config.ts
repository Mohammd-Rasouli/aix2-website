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
};

export default nextConfig;
