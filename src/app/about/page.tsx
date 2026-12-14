import type { Metadata } from "next";
import AboutPageView from "@/components/pages/AboutPageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About Us | Builders & Construction Company in Chennai",
  description:
    "Learn about Prime Pro Builder in Korukkupet, Washermanpet, Chennai—uniting residential and commercial construction, architectural design, 2D floor plans, 3D elevations, and property services.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Prime Pro Builder | Construction Company in Chennai",
    description:
      "Discover Prime Pro Builder's integrated approach across residential construction, commercial construction, 2D/3D architectural design, and land & properties in Chennai.",
    url: `${SITE_IDENTITY.url}/about`,
    images: ["/images/hero-architecture.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Prime Pro Builder | Builders in Chennai",
    description:
      "Residential and commercial construction, 2D/3D architectural design, and property services in Chennai.",
    images: ["/images/hero-architecture.jpg"],
  },
};

const organizationId = `${SITE_IDENTITY.url}/#organization`;

const aboutJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_IDENTITY.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About",
        item: `${SITE_IDENTITY.url}/about`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Prime Pro Builder",
    url: `${SITE_IDENTITY.url}/about`,
    description: SITE_IDENTITY.description,
    mainEntity: {
      "@id": organizationId,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "Organization"],
    "@id": organizationId,
    name: SITE_IDENTITY.name,
    url: SITE_IDENTITY.url,
    email: SITE_IDENTITY.email,
    telephone: SITE_IDENTITY.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: "45/13, Korukkupet, Washermanpet",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600021",
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "City",
      name: "Chennai",
    },
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <AboutPageView />
    </main>
  );
}
