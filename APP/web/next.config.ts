import type { NextConfig } from "next";

// Conservative, app-wide security headers. No strict CSP on purpose: the
// Conquest (Phaser) and other client bundles would need careful allowlisting,
// so we ship the high-value, low-risk headers now and leave CSP as a follow-up.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/site",
        has: [{ type: "host", value: "(?:www[.])?bodegacafe757[.]com" }],
        destination: "https://bodega-boulevard-arcade.thony.chatgpt.site/",
        permanent: false,
      },
      {
        source: "/reino-de-los-cristales",
        has: [{ type: "host", value: "(?:www[.])?finacalleos[.]com" }],
        destination: "https://reino-de-los-cristales.thony.chatgpt.site/",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
