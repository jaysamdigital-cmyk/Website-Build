import type { MetadataRoute } from "next";
import { site } from "@/content/copy";
import { cases } from "@/content/cases";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/contact", "/privacy", "/cookies"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p ? 0.6 : 1 })),
    ...cases.filter((c) => !c.placeholder).map((c) => ({ url: `${site.url}/work/${c.slug}`, priority: 0.7 })),
  ];
}
