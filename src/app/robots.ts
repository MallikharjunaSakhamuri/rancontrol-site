import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export const dynamic = "force-static";

/** Draft stage: disallow all crawling until site.indexable is enabled. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: site.indexable ? { userAgent: "*", allow: "/" } : { userAgent: "*", disallow: "/" },
    ...(site.url && site.indexable ? { sitemap: `${site.url}/sitemap.xml` } : {}),
  };
}
