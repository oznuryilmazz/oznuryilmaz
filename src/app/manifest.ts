import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} | ${site.jobTitle}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#8ec5ff",
    theme_color: "#8ec5ff",
    icons: [{ src: "/icon", sizes: "64x64", type: "image/png" }],
  };
}
