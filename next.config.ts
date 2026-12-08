import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: "/logo-dark.png", search: "?v=2" },
      { pathname: "/logo-light.png", search: "?v=2" },
    ],
    remotePatterns: [
      { hostname: "cdn.jsdelivr.net" },
      { hostname: "cdn.simpleicons.org" },
    ],
  },
};

export default nextConfig;

