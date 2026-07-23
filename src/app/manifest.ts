import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jha Ji Commercial Properties",
    short_name: "Jha Ji Store",
    description:
      "Premium Commercial Shops & Rooms for Rent in Basauli Chowk, Rahika, Madhubani, Bihar.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b0b0b",
    theme_color: "#d4af37",
    orientation: "portrait",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}