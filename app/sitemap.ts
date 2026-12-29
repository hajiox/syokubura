import type { MetadataRoute } from "next"

const siteUrl = "https://www.aizu-syokubura.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/sandai", "/menus", "/about", "/contact", "/store-map", "/nishiaizumiso"].map((path, index) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: index === 0 ? 1 : 0.8,
  }))
}

