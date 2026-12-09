import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "www.fibercrete.in", pathname: "/images/**" },
    ],
  },
};

export default nextConfig;
