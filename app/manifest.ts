import type { MetadataRoute } from "next";
import {
  COMPANY_DESCRIPTION,
  COMPANY_NAME,
  COMPANY_SHORT,
} from "@/lib/brand";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY_NAME,
    short_name: COMPANY_SHORT,
    description: COMPANY_DESCRIPTION,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#080E1A",
    theme_color: "#080E1A",
    lang: "en",
    categories: ["business", "technology", "education"],
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
