import type { Metadata } from "next";
import ArchitecturePageView from "@/components/pages/ArchitecturePageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Architectural Design, 2D Floor Plans & 3D Elevations in Chennai",
  description:
    "Explore architectural design, residential building planning, 2D floor plans, and 3D elevation designs in Chennai by Prime Pro Builder.",
  alternates: {
    canonical: "/architecture",
  },
  openGraph: {
    title: "Architectural Design, 2D Plans & 3D Elevations | Prime Pro Builder",
    description:
      "Residential architecture, commercial facades, 2D floor plans, and 3D elevation design concepts in Chennai.",
    url: `${SITE_IDENTITY.url}/architecture`,
    images: ["/images/arch-residential.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Architectural Design & 3D Elevation Chennai | Prime Pro Builder",
    description:
      "Custom 2D floor plans, 3D elevations, and residential & commercial architectural design in Chennai.",
    images: ["/images/arch-residential.jpg"],
  },
};

const organizationId = `${SITE_IDENTITY.url}/#organization`;

const architectureJsonLd = [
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
        name: "Architecture",
        item: `${SITE_IDENTITY.url}/architecture`,
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Architectural Design, 2D Floor Plans & 3D Elevations",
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
      "Architectural building design, residential planning, 2D floor plans, and 3D elevation design concepts in Chennai.",
  },
];

export default function ArchitecturePage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(architectureJsonLd),
        }}
      />
      <ArchitecturePageView />
    </main>
  );
}
