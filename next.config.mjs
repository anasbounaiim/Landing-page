/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config, { dev }) => {
    // Windows can intermittently fail webpack pack-file renames in .next/cache.
    // Disabling the dev filesystem cache avoids noisy ENOENT cache warnings.
    if (dev) {
      config.cache = false;
    }

    return config;
  },
};

export default nextConfig;
