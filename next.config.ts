import type { NextConfig } from "next";

// Keep security headers here so they apply consistently in local production
// builds and on Netlify's OpenNext runtime.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  { key: "Cross-Origin-Resource-Policy", value: "same-site" },
];

// Permanent redirects preserve search equity and old bookmarks while the
// existing Robotronix site is replaced by this Next.js application.
const legacyRedirects = [
  { source: "/home", destination: "/" },
  { source: "/forstudents", destination: "/programs" },
  { source: "/forschools", destination: "/schools" },
  { source: "/gallery", destination: "/showcase" },
  { source: "/registration", destination: "/contact?source=legacy-registration&audience=Parent%20%2F%20Guardian&intent=Book%20a%20free%20demo&cta=Book%20a%20Free%20Demo#enquiry" },
  { source: "/termsandconditions", destination: "/terms" },
  { source: "/privacypolicy", destination: "/privacy" },
  { source: "/refundpolicy", destination: "/refund-policy" },
  { source: "/courses/scratch_programming", destination: "/programs/scratch-coding-game-development" },
  { source: "/courses/mobile_app_development", destination: "/programs/mobile-app-development" },
  { source: "/courses/website_development", destination: "/programs/web-design-development" },
  { source: "/courses/artificial_intelligence_and_machine_learning", destination: "/programs/ai-creator-program" },
  { source: "/courses/python_programming", destination: "/programs/python-programming" },
  { source: "/courses/3dmodelling", destination: "/programs/3d-design-modelling" },
  { source: "/courses/multimedia", destination: "/programs" },
  { source: "/courses/electronics_and_robotics", destination: "/programs/arduino-innovators" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return legacyRedirects.map((redirect) => ({ ...redirect, permanent: true }));
  },
};

export default nextConfig;
