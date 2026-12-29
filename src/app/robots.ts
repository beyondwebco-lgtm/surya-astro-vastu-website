import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * Robots configuration intentionally omits a domain-specific sitemap URL
 * until the final client domain is confirmed.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
}
