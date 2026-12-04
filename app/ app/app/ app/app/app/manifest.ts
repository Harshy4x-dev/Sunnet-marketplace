
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SUNNET Marketplace",
    short_name: "SUNNET",
    description: "Buy. Sell. Advertise.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#159447",
    orientation: "portrait",
    categories: ["shopping", "business"],
  };
}
