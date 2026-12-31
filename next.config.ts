import type { NextConfig } from "next";
import path from "path";

const DUPLICATE_LANDING_REDIRECTS: Array<[string, string]> = [
  ["crisis-readiness-72-hour-checklist", "crisis-readiness-kit"],
  ["bug-out-bag-essentials-checklist", "bug-out-bag-essentials"],
  ["shelter-in-place-readiness-guide", "shelter-in-place-kit"],
  ["emergency-vehicle-kit-winter-guide", "emergency-vehicle-kit"],
  ["blackout-home-security-plan", "power-outage-readiness"],
];

const DUPLICATE_SHOP_REDIRECTS: Array<[string, string]> = [
  ["tactical-blackout-flashlight", "/favorites/tactical-flashlight"],
  ["emp-shield-radio", "/favorites/solar-emergency-radio"],
  ["door-barricade-lock", "/favorites/door-security-bar"],
  ["shelter-in-place-bundle", "/landing/shelter-in-place-kit"],
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      ...DUPLICATE_LANDING_REDIRECTS.flatMap(([from, to]) => [
        {
          source: "/:locale(en|pl)/landing/" + from,
          destination: "/:locale/landing/" + to,
          permanent: true,
        },
        {
          source: "/landing/" + from,
          destination: "/en/landing/" + to,
          permanent: true,
        },
      ]),
      ...DUPLICATE_SHOP_REDIRECTS.flatMap(([from, to]) => [
        {
          source: "/:locale(en|pl)/shop/" + from,
          destination: "/:locale" + to,
          statusCode: 301 as const,
        },
        {
          source: "/shop/" + from,
          destination: "/en" + to,
          statusCode: 301 as const,
        },
      ]),
      {
        source: "/:locale(en|pl)/shop/:productId",
        destination: "/:locale/favorites/:productId",
        statusCode: 301 as const,
      },
      {
        source: "/shop/:productId",
        destination: "/en/favorites/:productId",
        statusCode: 301 as const,
      },
    ];
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
