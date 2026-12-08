import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.fibercrete.in", pathname: "/images/**" },
      { protocol: "https", hostname: "barchip.com", pathname: "/wp-content/uploads/**" },
    ],
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
