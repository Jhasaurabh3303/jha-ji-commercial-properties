import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jha Ji Commercial Properties",
    short_name: "Jha Ji Properties",
    description:
      "Premium Commercial Shops & Rooms for Rent in Basauli Chowk, Rahika, Madhubani, Bihar.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf6",
    theme_color: "#152b3a",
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