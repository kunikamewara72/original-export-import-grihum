import type { MetadataRoute } from "next";
import { slugs } from "@/lib/site-data";

const routes = [...new Set([...slugs, "/stories", "/architecture", "/hiring"])];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(path => ({
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://grihumearthystudio.com"}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "/import-export" ? 0.9 : path === "/stories" ? 0.8 : path === "/" ? 1 : 0.7,
  }));
}
