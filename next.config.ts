import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Tanpa output: "export" supaya halaman CMS bisa fetch dari Directus di server (Vercel).
  // images: { unoptimized: true }, // uncomment kalau pakai static export
  typescript: {
    // ignoreBuildErrors: true,
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'self' http://192.168.0.25:8055 http://192.168.70.110:3000 http://localhost:3000 http://localhost:8055",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
