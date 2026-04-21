import type { NextConfig } from "next";

// Bypass SSL validation for development (fixes self-signed certificate errors)
if (process.env.NODE_ENV === "development") {
  process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
}

const nextConfig: NextConfig = {
  /* config options here */
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.NEXT_PUBLIC_SERVICE_URL}/:path*`,
      },
    ];
  },
};

export default nextConfig;
