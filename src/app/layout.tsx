import type { Metadata, Viewport } from "next";
import { STUDIO_CONTACT } from "@/data/studio";
import "./globals.css";

const SITE_URL = "https://axiosdevs.online";

export const viewport: Viewport = {
  themeColor: "#F8FAFC",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AxiosDevs | Digital Engineering, Mobile Apps & Design Studio",
    template: "%s | AxiosDevs",
  },
  description:
    "AxiosDevs crafts digital legacies. No templates. No shortcuts. No compromises. High-performance Next.js web apps, React Native & Flutter mobile apps, and UI/UX design systems.",
  keywords: [
    "AxiosDevs",
    "custom web development",
    "Next.js engineering studio",
    "TypeScript web applications",
    "React Native app development",
    "Flutter mobile development",
    "UI/UX design systems",
    "3D interactive web development",
    "software engineering studio India",
    "Bhopal web development agency",
  ],
  authors: [{ name: "AxiosDevs", url: SITE_URL }],
  creator: "AxiosDevs",
  publisher: "AxiosDevs",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "AxiosDevs | Digital Engineering, Mobile Apps & Design Studio",
    description:
      "We craft digital legacies. Bespoke web engineering, native-grade mobile apps, and UI/UX design systems with 100% IP ownership.",
    type: "website",
    locale: "en_US",
    siteName: "AxiosDevs",
    url: SITE_URL,
    images: [
      {
        url: "/assets/og-cover.png",
        width: 1200,
        height: 630,
        alt: "AxiosDevs — Bespoke Next.js, Mobile Apps & Design Systems Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AxiosDevs | Digital Engineering, Mobile Apps & Design Studio",
    description:
      "Bespoke Next.js web engineering, native-grade mobile apps, and UI/UX design systems with 100% IP ownership.",
    images: ["/assets/og-cover.png"],
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: STUDIO_CONTACT.brand,
      description:
        "Bespoke web applications, mobile apps, and tokenized UI/UX design systems.",
      inLanguage: "en-US",
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: STUDIO_CONTACT.brand,
      url: SITE_URL,
      email: STUDIO_CONTACT.email,
      telephone: STUDIO_CONTACT.phone,
      image: `${SITE_URL}/assets/og-cover.png`,
      logo: `${SITE_URL}/icon.svg`,
      priceRange: "$$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhopal",
        addressRegion: "MP",
        addressCountry: "IN",
      },
      areaServed: "Worldwide",
      knowsAbout: [
        "Next.js",
        "TypeScript",
        "React Native",
        "Flutter",
        "UI/UX Design Systems",
        "Core Web Vitals Optimization",
        "3D Interactive Web",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Engineering Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Web Development",
              description: "Fast, scalable Next.js and TypeScript web apps built for Core Web Vitals.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mobile Apps",
              description: "Native-grade iOS and Android apps built with React Native and Flutter.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "UI/UX Design",
              description: "Research-backed interfaces and design systems built to convert.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "3D / Interactive",
              description: "Bespoke interactive web experiences and high-craft product interfaces.",
            },
          },
        ],
      },
    },
  ],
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
          href="https://fonts.googleapis.com/css2?family=Caveat+Brush&family=JetBrains+Mono:wght@400;600;700&family=Manrope:wght@400;500;600;700&family=Space+Grotesk:wght@400;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
