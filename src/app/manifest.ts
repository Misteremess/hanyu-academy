import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "HanYu Academy",
    short_name: "HanYu",
    description: "Academia intensiva de chino mandarín: de cero a dominio profesional.",
    start_url: "/app",
    display: "standalone",
    background_color: "#f7f4ec",
    theme_color: "#b3382c",
    lang: "es",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon.svg", sizes: "512x512", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
