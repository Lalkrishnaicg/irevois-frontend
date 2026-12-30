import path from 'node:path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: { qualities: [75, 90] },
  redirects: async () => [
    { source: '/la-maison', destination: '/about-us', permanent: true },
    { source: '/private-consultation', destination: '/contact-us', permanent: true },
    { source: '/insights/:slug*', destination: '/blog/:slug*', permanent: true },
  ],
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
