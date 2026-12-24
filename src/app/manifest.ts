import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: "Stanfield",
    description: `${site.motto}. Nursery, primary and secondary school in Benin City.`,
    start_url: "/",
    display: "standalone",
    background_color: "#faf6ee",
    theme_color: "#0d2347",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
