import type { Metadata } from "next";
import { site } from "./site";

export const ogImage = { url: "/og.jpg", width: 1200, height: 630, alt: `${site.name}: ${site.motto}` };

export const keywords = [
  "Stanfield Comprehensive Academy",
  "Stanfield School",
  "school in Benin City",
  "nursery school in Benin City",
  "primary school in Benin City",
  "secondary school in Benin City",
  "private school Edo State",
  "Montessori school Benin City",
  "schools on Sapele Road Benin",
  "Okha Benin City school",
  "best school in Benin City",
];

type PageMetaInput = {
  /** Shown in the tab as "<title> | Stanfield Comprehensive Academy". */
  title: string;
  description: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article";
  publishedTime?: string;
  absoluteTitle?: boolean;
};

/**
 * Complete metadata for one page. Next replaces (not merges) `openGraph` and
 * `twitter` from the layout when a page sets them, so every page gets the full set.
 */
export function pageMeta({ title, description, path, image = ogImage, type = "website", publishedTime, absoluteTitle }: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_NG",
      title: fullTitle,
      description,
      images: [image],
      ...(publishedTime ? { publishedTime, authors: ["Stanfield Comprehensive Academy"] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image.url],
    },
  };
}

export const abs = (path: string) => new URL(path, site.url).toString();

/** schema.org description of the school, used site-wide. */
export const schoolSchema = {
  "@context": "https://schema.org",
  "@type": ["School", "EducationalOrganization", "LocalBusiness"],
  "@id": `${site.url}/#school`,
  name: site.name,
  alternateName: ["Stanfield School", "SCA"],
  url: site.url,
  logo: abs("/images/brand/crest.png"),
  image: abs("/og.jpg"),
  slogan: site.motto,
  description:
    "Stanfield Comprehensive Academy is a nursery, primary and secondary school in Okha, Benin City, Edo State, offering a Montessori-inspired curriculum complemented by British and Nigerian educational practices.",
  foundingDate: "2018",
  telephone: "+2347067740286",
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "km 15, Stanfield Way, Okha II, Sapele Road bypass, after BiU junction",
    addressLocality: "Benin City",
    addressRegion: "Edo State",
    addressCountry: "NG",
  },
  areaServed: { "@type": "City", name: "Benin City" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:00",
    closes: "17:00",
  },
  hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`,
  sameAs: site.socials.map((s) => s.href),
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  alternateName: "Stanfield School",
  url: site.url,
  inLanguage: "en-NG",
  publisher: { "@id": `${site.url}/#school` },
};

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...trail].map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}
