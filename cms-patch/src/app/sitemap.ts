import type { MetadataRoute } from "next";

const siteUrl = "https://clouds-in-heaven-web-production.up.railway.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/fragrances", priority: 0.9, changeFrequency: "weekly" },
    { path: "/fragrances/veil-of-winter-blossom", priority: 0.7, changeFrequency: "monthly" },
    { path: "/fragrances/quiet-masculinity", priority: 0.7, changeFrequency: "monthly" },
    { path: "/fragrances/osmanthus-skin", priority: 0.7, changeFrequency: "monthly" },
    { path: "/compare", priority: 0.6, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/research", priority: 0.6, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.5, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  ];
  return routes.map(({ path, priority, changeFrequency }) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified,
    changeFrequency,
    priority,
  }));
}
