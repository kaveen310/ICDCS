import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";
import { SiteDataProvider } from "@/context/SiteDataContext";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { MouseEffects } from "@/components/ui/MouseEffects";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F294A",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://icdcs.lk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ICDCS | Industries and Construction Development Cooperative Society",
    template: "%s | ICDCS",
  },
  description:
    "ICDCS (Industries and Construction Development Cooperative Society) connects people, industries, construction, and community enterprises through a cooperative development network.",
  keywords: [
    "ICDCS",
    "ICDCS Sri Lanka",
    "Cooperative Development",
    "Cooperative Banking Sri Lanka",
    "Industrial Development",
    "Construction Development",
    "Community Enterprise",
    "Cooperative Entrepreneurship",
  ],
  openGraph: {
    type: "website",
    locale: "en_LK",
    alternateLocale: ["si_LK", "ta_LK"],
    siteName: "ICDCS - Industries and Construction Development Cooperative Society",
    title: "ICDCS | Connecting People. Empowering Industries. Building Communities Together.",
    description:
      "Official multilingual platform of the Industries and Construction Development Cooperative Society.",
  },
  icons: {
    icon: "/images/icdcs-logo.jpg",
    apple: "/images/icdcs-logo.jpg",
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
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Tamil:wght@400;500;600;700&family=Noto+Serif+Sinhala:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col font-sans bg-white text-slate-900 overflow-x-hidden">
        <LanguageProvider>
          <SiteDataProvider>
            <MouseEffects />
            <SiteChrome>{children}</SiteChrome>
          </SiteDataProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
