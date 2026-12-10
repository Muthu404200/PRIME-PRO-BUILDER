export interface NavDropdownItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  children?: NavDropdownItem[];
}

export interface TopBarSocialLink {
  id: "facebook" | "youtube" | "linkedin" | "instagram";
  label: string;
  href: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

export const SITE_IDENTITY = {
  name: "Prime Pro Builder",
  tagline: "Building Dreams. Designing Spaces. Connecting Properties.",
  url: "https://www.primeprobuilder.com",
  logoPath: "/images/prime-pro-builder-logo.png",
  email: "primeprobuilder@gmail.com",
  phone: "9003020816",
  whatsappNumber: "919003020816",
  whatsappDefaultMessage:
    "Hello Prime Pro Builder! I visited your website and I'm interested in learning more about your services. Could you please provide more details?",
  description:
    "Prime Pro Builder integrates real estate land and building transactions, architectural planning and elevation design, and custom residential and commercial construction.",
  addressPlaceholder:
    "Consultations & site visits scheduled by appointment (Update verified office address here)",
  hoursPlaceholder: "Monday – Saturday • Business Hours (Editable)",
  // Configurable Google Maps iframe URL — replace q= with your verified office address or coordinates
  googleMapsEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    "https://maps.google.com/maps?q=India&t=&z=5&ie=UTF8&iwloc=&output=embed",
  social: {
    // Configurable official profile URLs — update once official accounts are ready
    facebookUrl:
      process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/",
    facebookConfigured: Boolean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/",
    instagramConfigured: Boolean(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
  },
} as const;

export function getWhatsAppUrl(
  message: string = SITE_IDENTITY.whatsappDefaultMessage
): string {
  return `https://wa.me/${SITE_IDENTITY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const MAIN_NAV_ITEMS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Properties", href: "/properties" },
  { label: "Architecture", href: "/architecture" },
  { label: "3D View", href: "/3d-view" },
];

export const HEADER_LOGO = {
  src: "/images/logo.png",
  alt: "Prime Pro Builder",
  width: 431,
  height: 306,
} as const;

export const NAVBAR_TOP_BAR = {
  phoneDisplay: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  email: "info@primeprobuilder.com",
  location: "Chennai, Tamil Nadu",
  tagline: "Building Trust. Creating Landmarks.",
  socials: [
    {
      id: "facebook",
      label: "Prime Pro Builder on Facebook",
      href:
        process.env.NEXT_PUBLIC_FACEBOOK_URL || "https://www.facebook.com/",
    },
    {
      id: "youtube",
      label: "Prime Pro Builder on YouTube",
      href:
        process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com/",
    },
    {
      id: "linkedin",
      label: "Prime Pro Builder on LinkedIn",
      href:
        process.env.NEXT_PUBLIC_LINKEDIN_URL || "https://www.linkedin.com/",
    },
    {
      id: "instagram",
      label: "Prime Pro Builder on Instagram",
      href:
        process.env.NEXT_PUBLIC_INSTAGRAM_URL || "https://www.instagram.com/",
    },
  ] satisfies TopBarSocialLink[],
} as const;

export const HEADER_NAV_ITEMS: NavLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Our Services",
    href: "/#our-services",
    children: [
      {
        label: "Real Estate",
        href: "/properties",
        description: "Land & building buying and selling assistance",
      },
      {
        label: "Architecture & Design",
        href: "/architecture",
        description: "Planning, 2D floor plans & 3D elevations",
      },
      {
        label: "Construction",
        href: "/#our-services",
        description: "Custom residential & commercial building execution",
      },
      {
        label: "3D View",
        href: "/3d-view",
        description: "Dedicated interactive 3D architecture route",
      },
    ],
  },
  { label: "Our Projects", href: "/architecture" },
  {
    label: "Design Gallery",
    href: "/architecture#arch-gallery-heading",
    children: [
      {
        label: "Architectural Concepts",
        href: "/architecture#arch-gallery-heading",
        description: "Explore residential & commercial design concepts",
      },
      {
        label: "Featured Previews",
        href: "/#featured-architecture",
        description: "Curated architectural highlights on Home",
      },
      {
        label: "3D Building Experience",
        href: "/3d-view",
        description: "Explore the dedicated 3D presentation view",
      },
    ],
  },
  { label: "Land & Properties", href: "/properties" },
  { label: "Testimonials", href: "/#why-choose-us" },
  { label: "Contact Us", href: "/contact" },
];

export const CORE_SERVICES = [
  {
    id: "real-estate",
    title: "Real Estate",
    subtitle: "Land & Building Transactions",
    description:
      "We buy and sell land and buildings—handling both company-held properties and properties belonging to external property owners with transparent coordination.",
    highlights: [
      "Buying & selling residential or commercial land",
      "Buying & selling existing buildings",
      "Company-owned & external owner transactions",
    ],
    href: "/properties",
    ctaLabel: "Learn More",
    image: "/images/arch-commercial.jpg",
    imageAlt:
      "Contemporary commercial building and land development representing Prime Pro Builder real estate services",
    accent: "text-[#153B70]",
    badgeBg: "bg-[#153B70]/8 text-[#153B70]",
  },
  {
    id: "architecture-design",
    title: "Architecture & Design",
    subtitle: "Planning, 2D Plans & 3D Elevations",
    description:
      "Thoughtful architectural building design, residential space planning, detailed 2D floor plans, and photorealistic 3D elevation concepts tailored to your site.",
    highlights: [
      "Architectural building design & massing",
      "Residential building planning & 2D floor plans",
      "Modern 3D elevation design concepts",
    ],
    href: "/architecture",
    ctaLabel: "Learn More",
    image: "/images/arch-residential.jpg",
    imageAlt:
      "Modern residential architectural elevation designed with concrete, timber, and glass",
    accent: "text-[#2185C5]",
    badgeBg: "bg-[#2185C5]/10 text-[#2185C5]",
  },
  {
    id: "construction",
    title: "Construction",
    subtitle: "Residential & Commercial Execution",
    description:
      "End-to-end residential construction, commercial construction, and bespoke building construction executed accurately to customer requirements and structural specs.",
    highlights: [
      "Custom residential home construction",
      "Commercial building construction",
      "Requirement-driven turnkey execution",
    ],
    href: "/contact",
    ctaLabel: "Learn More",
    image: "/images/hero-architecture.jpg",
    imageAlt:
      "Completed steel, concrete, and glass building representing Prime Pro Builder construction execution",
    accent: "text-[#E97824]",
    badgeBg: "bg-[#E97824]/10 text-[#E97824]",
  },
] as const;

// Working process timeline (editable workflow steps — not historical company claims)
export const WORKING_PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Initial Consultation",
    description:
      "Discuss your property goals, plot considerations, functional needs, and overall project direction.",
  },
  {
    step: "02",
    title: "Planning & Design",
    description:
      "Develop practical 2D floor plans, architectural layouts, and 3D elevation concepts aligned with your brief.",
  },
  {
    step: "03",
    title: "Project Preparation",
    description:
      "Coordinate scope clarity, technical specifications, material selections, and execution scheduling.",
  },
  {
    step: "04",
    title: "Construction",
    description:
      "Execute structural framing, masonry, MEP integration, and core building works with disciplined site oversight.",
  },
  {
    step: "05",
    title: "Finishing",
    description:
      "Complete architectural facades, interior surfaces, glazing, fixtures, and final quality inspections.",
  },
  {
    step: "06",
    title: "Project Handover",
    description:
      "Conduct final walkthrough checks and deliver a ready-to-occupy structure built to agreed requirements.",
  },
];

export const WHY_CHOOSE_HIGHLIGHTS: WhyChooseItem[] = [
  {
    id: "quality-focus",
    title: "Quality Focus",
    description:
      "Consistent attention to structural standards, durable materials, and clean workmanship at every build stage.",
  },
  {
    id: "thoughtful-design",
    title: "Thoughtful Design",
    description:
      "Space-efficient 2D planning and balanced 3D elevations crafted for daylight, ventilation, and everyday usability.",
  },
  {
    id: "transparent-process",
    title: "Transparent Process",
    description:
      "Clear stage-by-stage communication across property transactions, design approvals, and site progress.",
  },
  {
    id: "customer-commitment",
    title: "Customer Commitment",
    description:
      "Every property discussion, architectural concept, and build scope is shaped directly around client requirements.",
  },
];

export const CONTACT_SERVICE_OPTIONS = [
  "Land / Property Buying",
  "Land / Property Selling",
  "Architecture & Building Design",
  "Residential Construction",
  "Commercial Construction",
  "Other",
] as const;

export const HOME_AEO_FAQ = [
  {
    question: "What services does Prime Pro Builder offer?",
    answer:
      "Prime Pro Builder operates across three integrated areas: Real Estate (buying and selling land and buildings), Architecture & Design (architectural building design, residential planning, 2D floor plans, and 3D elevation design), and Construction (residential, commercial, and custom requirement-based building construction).",
  },
  {
    question: "Does Prime Pro Builder buy and sell land?",
    answer:
      "Yes. Prime Pro Builder buys and sells both land and existing buildings, handling properties owned by the company as well as properties belonging to external property owners.",
  },
  {
    question: "Can customers request custom building designs?",
    answer:
      "Yes. Our architecture and planning workflow creates custom 2D floor plans, residential building layouts, and 3D elevation designs tailored to each customer's site and functional requirements.",
  },
  {
    question: "Does the company provide residential construction?",
    answer:
      "Yes. Prime Pro Builder handles custom residential construction as well as commercial construction and tailored building projects built to customer requirements.",
  },
  {
    question: "How can customers contact Prime Pro Builder?",
    answer:
      "Customers can reach Prime Pro Builder via the enquiry form on the Contact page, by email at primeprobuilder@gmail.com, or by phone/WhatsApp at 9003020816.",
  },
] as const;
