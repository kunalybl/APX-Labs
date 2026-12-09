import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { solutions } from "@/data/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/solutions", "/case-studies", "/resources", "/about", "/contact", "/privacy", "/terms", "/refund"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...solutions.map((s) => ({ url: `${site.url}/solutions/${s.slug}` })),
  ];
}
