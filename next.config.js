/** @type {import('next').NextConfig} */
const nextConfig = {
  // GLB files in /public are served statically — no webpack config needed
  experimental: {
    optimizePackageImports: ["gsap", "three", "framer-motion"],
  },
};

module.exports = nextConfig;
