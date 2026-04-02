/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "anorkhulov.uz",
        pathname: "/uploads/**",
      },
    ],
  },
};

module.exports = nextConfig;