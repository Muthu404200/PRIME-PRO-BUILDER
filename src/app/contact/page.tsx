import type { Metadata } from "next";
import ContactPageView from "@/components/pages/ContactPageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Prime Pro Builder at 9003020816 or primeprobuilder@gmail.com for land and building buying or selling, architectural 2D/3D design, and residential or commercial construction.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Prime Pro Builder",
    description:
      "Send an enquiry or connect directly with Prime Pro Builder regarding real estate, architecture, or construction.",
    url: `${SITE_IDENTITY.url}/contact`,
    images: ["/images/hero-architecture.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Prime Pro Builder",
    description:
      "Send an enquiry or connect directly with Prime Pro Builder regarding real estate, architecture, or construction.",
    images: ["/images/hero-architecture.jpg"],
  },
};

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
