import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AxiosDevs | Digital Engineering, Mobile Apps & Design Studio",
    short_name: "AxiosDevs",
    description:
      "Bespoke Next.js web applications, React Native & Flutter mobile apps, and tokenized UI/UX design systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8FAFC",
    theme_color: "#065F46",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
