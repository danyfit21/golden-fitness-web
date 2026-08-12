import type { MetadataRoute } from "next";
import { gimnasio } from "@/content/gimnasio";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${gimnasio.sitio}/sitemap.xml`,
  };
}
