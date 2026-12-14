import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { asset, site } from "@/config/site";

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  title: { default: `RANControl | ${site.messaging.tagline}`, template: "%s" },
  description: site.messaging.valueProposition,
  applicationName: "RANControl",
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: {
    icon: [
      { url: asset("/brand/favicon.ico"), sizes: "any" },
      { url: asset("/brand/icon-32.png"), type: "image/png", sizes: "32x32" },
      { url: asset("/brand/icon-192.png"), type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: asset("/brand/icon-180.png"), sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A2540",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IE">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[6px] focus:bg-navy focus:px-4 focus:py-3 focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
