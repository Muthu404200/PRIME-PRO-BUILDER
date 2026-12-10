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
    "Prime Pro Builder | Real Estate, Architecture & Construction Services",
  description:
    "Building Dreams. Designing Spaces. Connecting Properties. Prime Pro Builder provides land and building real estate transactions, architectural planning (2D floor plans & 3D elevations), and custom residential and commercial construction.",
  alternates: {
    canonical: "/",
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_IDENTITY.name,
    url: SITE_IDENTITY.url,
    description: SITE_IDENTITY.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_IDENTITY.name,
    url: SITE_IDENTITY.url,
    logo: `${SITE_IDENTITY.url}${SITE_IDENTITY.logoPath}`,
    email: SITE_IDENTITY.email,
    telephone: SITE_IDENTITY.phone,
    slogan: SITE_IDENTITY.tagline,
    description: SITE_IDENTITY.description,
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: {
      "@type": "Organization",
      name: SITE_IDENTITY.name,
    },
    serviceType: [
      "Real Estate Land and Building Buying and Selling",
      "Architectural Design, 2D Floor Plans, and 3D Elevations",
      "Residential and Commercial Building Construction",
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
