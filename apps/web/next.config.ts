import type { NextConfig } from 'next';

const blogUrl = process.env.BLOG_URL || 'http://localhost:3001';

const config: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    blog: { stale: 3600, revalidate: 86400, expire: 604800 },
    products: { stale: 300, revalidate: 900, expire: 3600 },
    social: { stale: 60, revalidate: 300, expire: 600 },
  },
  images: {
    qualities: [75, 80, 85],
    remotePatterns: [{ protocol: 'https', hostname: 'picsum.photos' }],
    formats: ['image/avif', 'image/webp'],
  },
  async rewrites() {
    return [
      { source: '/blog', destination: `${blogUrl}/blog` },
      { source: '/blog/:path*', destination: `${blogUrl}/blog/:path*` },
      { source: '/blog-static/:path+', destination: `${blogUrl}/blog-static/:path+` },
    ];
  },
};

export default config;
