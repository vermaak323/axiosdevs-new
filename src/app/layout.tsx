import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AxiosDevs | Digital Engineering, Mobile Apps & Design Studio",
  description:
    "AxiosDevs crafts digital legacies. No templates. No shortcuts. No compromises. High-performance web applications, mobile apps, and UI/UX design systems.",
  openGraph: {
    title: "AxiosDevs | Digital Engineering, Mobile Apps & Design Studio",
    description:
      "We craft digital legacies. Bespoke web engineering, native-grade mobile apps, and UI/UX design systems.",
    type: "website",
    url: "https://axiosdevs.online/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=neue-machina@300,400,800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Caveat+Brush&family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@400;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
