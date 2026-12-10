import type { Metadata } from "next";
import PropertiesPageView from "@/components/pages/PropertiesPageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Properties | Buy & Sell Land and Buildings",
  description:
    "Prime Pro Builder buys and sells land and buildings across both company-owned properties and properties belonging to external owners. Contact us for direct property consultation.",
  alternates: {
    canonical: "/properties",
  },
  openGraph: {
    title: "Properties | Prime Pro Builder Real Estate",
    description:
      "Direct land and building buying and selling consultation with Prime Pro Builder.",
    url: `${SITE_IDENTITY.url}/properties`,
    images: ["/images/arch-commercial.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Properties | Prime Pro Builder Real Estate",
    description:
      "Direct land and building buying and selling consultation with Prime Pro Builder.",
    images: ["/images/arch-commercial.jpg"],
  },
};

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
    name: "Real Estate Land & Building Transactions",
    provider: {
      "@type": "Organization",
      name: SITE_IDENTITY.name,
    },
    description:
      "Buying and selling land and buildings, handling company-owned properties and external property owner transactions.",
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
