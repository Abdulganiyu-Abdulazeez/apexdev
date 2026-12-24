/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // All images are local, so no remote hosts are allowed through the optimizer.
    formats: ['image/avif', 'image/webp'],
  },
  // Projects that were renamed; keep their old addresses working.
  async redirects() {
    return [
      { source: '/projects/advice-generator-app', destination: '/projects/hansha', permanent: true },
      { source: '/projects/mirror-me', destination: '/projects/askmirror', permanent: true },
    ];
  },
};

export default nextConfig;
