import type { Metadata } from "next";
import ThreeDViewPageView from "@/components/pages/ThreeDViewPageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "Interactive 3D Architectural View | 3D Elevation Chennai",
  description:
    "Explore an interactive 3D architectural building model showcasing residential elevation proportions and massing by Prime Pro Builder in Chennai.",
  alternates: {
    canonical: "/3d-view",
  },
  openGraph: {
    title: "Interactive 3D Architectural View | Prime Pro Builder",
    description:
      "Inspect a 3D residential elevation model and commission custom 2D floor plans and 3D elevations in Chennai.",
    url: `${SITE_IDENTITY.url}/3d-view`,
    images: ["/images/arch-residential.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Interactive 3D Architectural View | Prime Pro Builder",
    description:
      "Interactive 3D architectural building showcase by Prime Pro Builder in Chennai.",
    images: ["/images/arch-residential.jpg"],
  },
};

const threeDJsonLd = [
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
        name: "3D View",
        item: `${SITE_IDENTITY.url}/3d-view`,
      },
    ],
  },
];

export default function ThreeDViewPage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(threeDJsonLd) }}
      />
      <ThreeDViewPageView />
    </main>
  );
}
