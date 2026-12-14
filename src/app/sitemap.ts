import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

const routes = ["/", "/technology/", "/use-cases/", "/partnerships/", "/about/", "/contact/", "/privacy/"];

/** Sitemap entries need absolute URLs, so they are listed only once the production domain is configured. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  return routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly", priority: r === "/" ? 1 : 0.7 }));
}
