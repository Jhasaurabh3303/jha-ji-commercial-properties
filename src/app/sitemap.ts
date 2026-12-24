import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://jha-ji-commercial-properties.vercel.app/", changeFrequency: "monthly", priority: 1 }];
}
