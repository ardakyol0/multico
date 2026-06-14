/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "multicomedya.com",
        pathname: "/**",
      },
    ],
    // Serve modern formats when the browser supports them
    formats: ["image/avif", "image/webp"],
    // Allow Next.js to optimise the external images (removes unoptimized override
    // at the component level where we do control sizing; hero bg keeps unoptimized
    // because it's external and we pass priority/fill there)
    minimumCacheTTL: 604800, // 7 days
  },
};

export default nextConfig;
