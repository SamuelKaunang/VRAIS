import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  // Enable if needed for Docker
  // images: {
  //   remotePatterns: [{ hostname: '*.cloudinary.com' }],
  // },
};

export default nextConfig;
