import type { Metadata } from "next";
import PropertiesPageView from "@/components/pages/PropertiesPageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Land & Properties in Chennai | Buy & Sell Land and Buildings",
  description:
    "Prime Pro Builder buys and sells residential and commercial land and buildings in Chennai across company-owned properties and external owner properties.",
  alternates: {
    canonical: "/properties",
  },
  openGraph: {
    title: "Land & Properties in Chennai | Prime Pro Builder",
    description:
      "Direct land and building buying and selling consultation in Chennai with Prime Pro Builder.",
    url: `${SITE_IDENTITY.url}/properties`,
    images: ["/images/arch-commercial.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Land & Properties in Chennai | Prime Pro Builder",
    description:
      "Buying and selling residential or commercial land and buildings in Chennai.",
    images: ["/images/arch-commercial.jpg"],
  },
};

const organizationId = `${SITE_IDENTITY.url}/#organization`;

const propertiesJsonLd = [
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
        name: "Properties",
        item: `${SITE_IDENTITY.url}/properties`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Real Estate Land & Building Transactions in Chennai",
    provider: {
      "@type": ["GeneralContractor", "Organization"],
      "@id": organizationId,
      name: SITE_IDENTITY.name,
    },
    areaServed: {
      "@type": "City",
      name: "Chennai",
    },
    description:
      "Buying and selling land and buildings in Chennai, handling company-owned properties and external property owner transactions.",
  },
];

export default function PropertiesPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(propertiesJsonLd) }}
      />
      <PropertiesPageView />
    </main>
  );
}
