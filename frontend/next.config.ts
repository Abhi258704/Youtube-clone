import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   images: {
    domains: ["example.com", "i.ytimg.com"], // Add all external image hostnames
  },
};

export default nextConfig;
