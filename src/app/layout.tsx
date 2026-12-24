import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
import { keywords, ogImage, schoolSchema, websiteSchema } from "@/lib/seo";
import { JsonLd } from "@/components/json-ld";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.motto.toUpperCase()} | ${site.name.toUpperCase()}`,
    template: `%s | ${site.name}`,
  },
  description:
    "Stanfield Comprehensive Academy is a nursery, primary and secondary school in Okha, Benin City, Edo State. Big Thinking Towards Greater Achievement.",
  applicationName: site.name,
  keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: "LawalX Tech",
  publisher: site.name,
  category: "education",
  formatDetection: { telephone: true, email: true, address: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_NG",
    images: [ogImage],
  },
  twitter: { card: "summary_large_image", images: [ogImage.url] },
  other: {
    "geo.region": "NG-ED",
    "geo.placename": "Benin City",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d2347",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${fraunces.variable} ${manrope.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-500 focus:px-5 focus:py-2 focus:font-semibold focus:text-navy-950"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd data={[schoolSchema, websiteSchema]} />
      </body>
    </html>
  );
}
