import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://planvista.vercel.app";

  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/inspirations", "/pricing", "/contact", "/privacy", "/terms"],
        disallow: ["/dashboard/", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
