import type { MetadataRoute } from "next";
import { company, site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...["politica-de-datos", "terminos", "cookies"].map((path) => ({
      url: `${site.url}/${path}/`,
      lastModified: company.policiesUpdated ? now : undefined,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
