import type { MetadataRoute } from "next";
import { NAV, PROJECTS } from "@/lib/data";

const base = "https://speckdec.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", ...NAV.map((n) => n.href), "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const projectRoutes = PROJECTS.map((p) => ({
    url: `${base}/projects/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
