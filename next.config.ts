import type { NextConfig } from 'next';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const config: NextConfig = {
  basePath,
  devIndicators: false,
  trailingSlash: true,
  ...(basePath ? { output: 'export' } : {}),
  images: { qualities: [75, 88], unoptimized: Boolean(basePath) },
};

export default config;
