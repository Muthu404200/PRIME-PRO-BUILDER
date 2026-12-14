import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import HomeIntroSection from "@/components/sections/HomeIntroSection";
import HomeServicesSection from "@/components/sections/HomeServicesSection";
import HomeTimelineSection from "@/components/sections/HomeTimelineSection";
import HomeHighlightsSection from "@/components/sections/HomeHighlightsSection";
import HomeFeaturedProjects from "@/components/sections/HomeFeaturedProjects";
import HomeFaqSection from "@/components/sections/HomeFaqSection";
import HomeCtaSection from "@/components/sections/HomeCtaSection";
import { HOME_AEO_FAQ, SITE_IDENTITY } from "@/data/site-config";

export const metadata: Metadata = {
  title:
    "Prime Pro Builder | Residential & Commercial Construction Company in Chennai",
  description:
    "Prime Pro Builder delivers residential construction, commercial construction, architectural design, 2D floor plans, 3D elevations, and land & property services in Chennai.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Prime Pro Builder | Residential & Commercial Construction Company in Chennai",
    description:
      "House construction services, commercial building execution, architectural 2D plans & 3D elevations, and land & property services in Chennai.",
    url: SITE_IDENTITY.url,
    images: ["/images/hero-architecture.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Prime Pro Builder | Builders, Architecture & Construction in Chennai",
    description:
      "Residential and commercial construction, architectural design, 2D plans & 3D elevations, and land & properties in Chennai.",
    images: ["/images/hero-architecture.jpg"],
  },
};

const organizationId = `${SITE_IDENTITY.url}/#organization`;

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_IDENTITY.name,
    url: SITE_IDENTITY.url,
    description: SITE_IDENTITY.description,
    publisher: {
      "@id": organizationId,
    },
  },
  {
    "@context": "https://schema.org",
    "@type": ["GeneralContractor", "Organization"],
    "@id": organizationId,
    name: SITE_IDENTITY.name,
    url: SITE_IDENTITY.url,
    logo: `${SITE_IDENTITY.url}${SITE_IDENTITY.logoPath}`,
    image: `${SITE_IDENTITY.url}/images/hero-architecture.jpg`,
    email: SITE_IDENTITY.email,
    telephone: SITE_IDENTITY.phone,
    slogan: SITE_IDENTITY.tagline,
    description: SITE_IDENTITY.description,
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
  {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: {
      "@id": organizationId,
    },
    areaServed: {
      "@type": "City",
      name: "Chennai",
    },
    serviceType: [
      "Residential Construction in Chennai",
      "Commercial Construction in Chennai",
      "Architectural Design and 2D Floor Plans",
      "3D Elevation Design",
      "Land and Building Real Estate Services",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_AEO_FAQ.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  },
];

export default function HomePage() {
  return (
    <main id="main-content" className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <Hero />
      <HomeIntroSection />
      <HomeServicesSection />
      <HomeTimelineSection />
      <HomeHighlightsSection />
      <HomeFeaturedProjects />
      <HomeFaqSection />
      <HomeCtaSection />
    </main>
  );
}
