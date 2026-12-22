import type { NextConfig } from "next";
import { LEGACY_SITE_HOSTS, PREFERRED_SITE_URL } from "./lib/seo";

const nextConfig: NextConfig = {
  // Keep canonical and robots tags in the initial <head> on dynamic pages too.
  htmlLimitedBots: /.*/,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return LEGACY_SITE_HOSTS.flatMap((host) => {
      const has = [{ type: "host" as const, value: host }];
      return [
        {
          source: "/",
          has,
          destination: `${PREFERRED_SITE_URL}/`,
          permanent: true,
        },
        {
          source: "/:path+",
          has,
          destination: `${PREFERRED_SITE_URL}/:path+`,
          permanent: true,
        },
      ];
    });
  },
};

export default nextConfig;
