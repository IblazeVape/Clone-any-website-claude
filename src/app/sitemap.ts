import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-data";

const routes = [
  "",
  "/services",
  "/quote",
  "/booking",
  "/about",
  "/gallery",
  "/storage",
  "/contact",
  "/terms",
  "/privacy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
