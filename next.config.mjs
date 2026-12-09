/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All images are local, so no remote hosts are allowed through the optimizer.
    formats: ['image/avif', 'image/webp'],
  },
};

export default nextConfig;
