import type { Metadata } from "next";
import ContactPageView from "@/components/pages/ContactPageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact Us | Construction Company in Chennai",
  description:
    "Contact Prime Pro Builder in Korukkupet, Chennai at +91 98408 68380 or primeprobuilder@gmail.com for residential construction, commercial construction, 2D plans, 3D elevations, and land enquiries.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Prime Pro Builder | Builders in Chennai",
    description:
      "Send an enquiry or connect directly with Prime Pro Builder in Chennai for residential or commercial construction, architectural design, or property consultation.",
    url: `${SITE_IDENTITY.url}/contact`,
    images: ["/images/hero-architecture.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Prime Pro Builder | Chennai",
    description:
      "Send an enquiry or call +91 98408 68380 for construction, architecture, and property enquiries in Chennai.",
    images: ["/images/hero-architecture.jpg"],
  },
};

const organizationId = `${SITE_IDENTITY.url}/#organization`;

const contactJsonLd = [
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
        name: "Contact",
        item: `${SITE_IDENTITY.url}/contact`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Prime Pro Builder",
    url: `${SITE_IDENTITY.url}/contact`,
    mainEntity: {
      "@type": ["GeneralContractor", "Organization"],
      "@id": organizationId,
      name: SITE_IDENTITY.name,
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
    },
  },
];

export default function ContactPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactPageView />
    </main>
  );
}
