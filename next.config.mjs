const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: basePath,
  reactStrictMode: true,
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // Export statique : les variantes WebP sont pré-générées par
    // scripts/generate-images.mjs puis servies via ce loader.
    loader: 'custom',
    loaderFile: './src/utils/imageLoader.js',
    deviceSizes: [400, 640, 828, 1080, 1280, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
