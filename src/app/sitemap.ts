import type { MetadataRoute } from "next";

export const dynamic = "force-static";

/**
 * Sitemap intentionally omits a domain-specific URL until the final
 * client domain is confirmed. Update `baseUrl` after launch.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "/",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
