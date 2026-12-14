export interface AboutStat {
  id: string;
  value: string;
  label: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  projectType: string;
  quote: string;
  rating: number;
  initials: string;
  isPlaceholder: boolean;
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export const ABOUT_CONTENT = {
  eyebrow: "About Prime Pro Builder",
  headingPrefix: "Built on Structural",
  headingHighlight: "Discipline",
  headingSuffix: "& Lasting Trust",
  paragraphs: [
    "Prime Pro Builder is a building and construction firm focused on residential developments, commercial structures, and precision structural renovations. From early site planning through final handover, our work centers on clear engineering standards and accountable project delivery.",
    "We coordinate architectural design intent, structural execution, and material quality control under one disciplined workflow—keeping timelines transparent and every build aligned with long-term durability.",
  ],
  image: {
    src: "/images/hero-architecture.jpg",
    fallbackSrc: "/images/hero-architecture.jpg",
    alt: "Prime Pro Builder architectural construction project featuring structural steel, concrete, and glass facade",
  },
  // Editable placeholder layout metrics — replace with verified company figures when ready
  stats: [
    {
      id: "focus",
      value: "End-to-End",
      label: "Design-Build Scope",
      note: "Planning to Turnkey",
    },
    {
      id: "sectors",
      value: "2 Sectors",
      label: "Core Delivery",
      note: "Residential & Commercial",
    },
    {
      id: "standards",
      value: "100%",
      label: "Spec-Driven QC",
      note: "Editable Metric Slot",
    },
    {
      id: "support",
      value: "Direct",
      label: "Project Coordination",
      note: "Dedicated Supervision",
    },
  ] satisfies AboutStat[],
};

export const TESTIMONIALS_CONTENT = {
  eyebrow: "Client Testimonials",
  headingPrefix: "What Clients Say",
  headingHighlight: "About Our Work",
  subtitle:
    "Sample layout placeholders below—replace with verified client reviews and project feedback once approved for publication.",
  // Placeholder testimonial cards until verified client reviews are supplied
  items: [
    {
      id: "placeholder-1",
      name: "Sample Client A",
      role: "Commercial Property Owner (Placeholder)",
      projectType: "Commercial Construction",
      quote:
        "Placeholder review: Clear pre-construction communication, disciplined site coordination, and dependable structural execution from foundation work through final finish.",
      rating: 5,
      initials: "CA",
      isPlaceholder: true,
    },
    {
      id: "placeholder-2",
      name: "Sample Client B",
      role: "Private Homeowner (Placeholder)",
      projectType: "Custom Residential Build",
      quote:
        "Placeholder review: Every structural milestone was reviewed transparently, with consistent attention to material quality, safety standards, and architectural detail.",
      rating: 5,
      initials: "CB",
      isPlaceholder: true,
    },
    {
      id: "placeholder-3",
      name: "Sample Client C",
      role: "Project Director (Placeholder)",
      projectType: "Structural Renovation",
      quote:
        "Placeholder review: Reliable scheduling and straightforward engineering guidance helped keep our structural upgrade smooth, safe, and aligned with specifications.",
      rating: 5,
      initials: "CC",
      isPlaceholder: true,
    },
  ] satisfies TestimonialItem[],
};

export const COMPANY_CONTACT = {
  businessName: "Prime Pro Builder",
  email: "primeprobuilder@gmail.com",
  phone: "+91 98408 68380",
  websiteUrl: "https://www.primeprobuilder.com",
  addressPlaceholder:
    "45/13, Korukkupet, Washermanpet, Chennai, Tamil Nadu – 600021, India.",
  hoursPlaceholder: "Consultations & site visits scheduled by appointment",
};

export const FOOTER_CONTENT = {
  description:
    "Delivering residential and commercial building and construction projects grounded in structural precision, material integrity, and transparent delivery.",
  companyLinks: [
    { label: "Home Overview", href: "#hero" },
    { label: "About Us", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact Us", href: "#contact" },
  ],
  capabilityLinks: [
    { label: "Pre-Construction Planning", href: "#hero-pillars" },
    { label: "Structural & Turnkey Execution", href: "#hero-pillars" },
    { label: "Quality & Safety Discipline", href: "#hero-pillars" },
    { label: "3D Building Showcase", href: "#hero-showcase" },
  ],
  // Add verified social media URLs here when available (leave empty to avoid unverified links)
  socialLinks: [] as SocialLinkItem[],
};
