import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js Image Optimization
  images: {
    remotePatterns: [{ protocol: "https", hostname: "asuransijogja.biz.id" }],
    formats: ["image/avif", "image/webp"],
  },

  // Redirect www diatur lewat dashboard hosting (primary domain), jangan di sini:
  // redirect ganda menyebabkan ERR_TOO_MANY_REDIRECTS

  // Fix typo 404 dari sitemap lama.
  // CATATAN: penanganan "?m=1" ada di src/middleware.ts. Jangan dibuat lagi
  // sebagai redirect di sini: Next.js mempertahankan query string saat redirect,
  // sehingga destination "/:path*" tetap membawa ?m=1 dan menyebabkan loop.
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      {
        source: "/asuransi-surety-bond/jaminan-pemeliharan",
        destination: "/asuransi-surety-bond/jaminan-pemeliharaan",
        permanent: true,
      },
      {
        source: "/artikel/artikel_rental_mobil_wisata",
        destination: "/artikel/asuransi-rental-mobil-jogja",
        permanent: true,
      },
    ];
  },

  // Security headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(self)" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
        ],
      },
    ];
  },

  // Netlify: biner Chromium (pembuat PDF) harus ikut dibundel ke server function
  serverExternalPackages: ["@sparticuz/chromium", "puppeteer-core"],
  outputFileTracingIncludes: {
    "/api/send-sppa": ["./node_modules/@sparticuz/chromium/bin/**"],
  },

  compress: true,
  trailingSlash: false,
  poweredByHeader: false,
};

export default nextConfig;
