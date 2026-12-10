import type { Metadata } from "next";
import ArchitecturePageView from "@/components/pages/ArchitecturePageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Architecture & Building Design",
  description:
    "Explore architectural design concepts, residential building planning, 2D floor plans, and 3D elevation designs by Prime Pro Builder.",
  alternates: {
    canonical: "/architecture",
  },
  openGraph: {
    title: "Architecture & Design | Prime Pro Builder",
    description:
      "Residential architecture, commercial facades, building elevations, and spatial design concepts.",
    url: `${SITE_IDENTITY.url}/architecture`,
    images: ["/images/arch-residential.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Architecture & Design | Prime Pro Builder",
    description:
      "Residential architecture, commercial facades, building elevations, and spatial design concepts.",
    images: ["/images/arch-residential.jpg"],
  },
};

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
    name: "Architectural Planning, 2D Floor Plans & 3D Elevations",
    provider: {
      "@type": "Organization",
      name: SITE_IDENTITY.name,
    },
    description:
      "Architectural building design, residential planning, 2D floor plans, and 3D elevation design concepts.",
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
