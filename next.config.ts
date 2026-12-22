import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dvnni4qv0/**",
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/api/vapi/:path*",
        destination: "https://api.vapi.ai/:path*",
      },
    ];
  },
};

export default nextConfig;
