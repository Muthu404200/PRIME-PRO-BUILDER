import type { Metadata } from "next";
import AboutPageView from "@/components/pages/AboutPageView";
import { SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Prime Pro Builder—uniting real estate land and building transactions, architectural planning and 3D elevation design, and residential and commercial construction.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Prime Pro Builder | Real Estate, Architecture & Construction",
    description:
      "Discover Prime Pro Builder's integrated approach across property transactions, 2D/3D architectural design, and custom construction.",
    url: `${SITE_IDENTITY.url}/about`,
    images: ["/images/hero-architecture.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Prime Pro Builder | Real Estate, Architecture & Construction",
    description:
      "Discover Prime Pro Builder's integrated approach across property transactions, 2D/3D architectural design, and custom construction.",
    images: ["/images/hero-architecture.jpg"],
  },
};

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
