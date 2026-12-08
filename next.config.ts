import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: 'vercel-blob.com',
      },
    ],
  },
  // next-intl aliases next-intl/config via Turbopack; Next 16 uses
  // top-level turbopack (not experimental.turbo). Keep an explicit alias.
  turbopack: {
    resolveAlias: {
      'next-intl/config': './src/i18n/request.ts',
    },
  },
};

export default withNextIntl(nextConfig);
