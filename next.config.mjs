/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "bdsofthub.redmun.com",
      },
      {
        protocol: "http",
        hostname: "bdsofthub.redmun.com",
      },
    ],
  },
};

export default nextConfig;
