import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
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
    default: `${site.name} | Nursery, Primary & Secondary School in Benin City`,
    template: `%s | ${site.name}`,
  },
  description:
    "Stanfield Comprehensive Academy, Benin City: a nurturing nursery, primary and secondary school. Big Thinking Towards Greater Achievement.",
  icons: { icon: "/images/brand/crest.png", apple: "/images/brand/crest.png" },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: [{ url: "/images/photos/lab-coats.webp", width: 1889, height: 1473 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d2347",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "School",
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/brand/crest.png`,
  telephone: site.phone,
  email: site.email,
  slogan: site.motto,
  address: {
    "@type": "PostalAddress",
    streetAddress: "km 15, Stanfield Way, Okha II, Sapele Road bypass",
    addressLocality: "Benin City",
    addressRegion: "Edo State",
    addressCountry: "NG",
  },
  sameAs: site.socials.map((s) => s.href),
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
