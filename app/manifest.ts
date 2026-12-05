import type { MetadataRoute } from "next";
import { site } from "@/src/data/content";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fff6e8",
    theme_color: "#14352a",
    icons: [
      {
        src: site.logo,
        sizes: "any",
        type: "image/jpeg",
      },
    ],
  };
}
