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
  phone: "+91 98408 68380",
  phoneHref: "tel:+919840868380",
  whatsappNumber: "919840868380",
  whatsappDefaultMessage:
    "Hello Prime Pro Builder, I would like to enquire about your construction services.",
  description:
    "Prime Pro Builder integrates real estate land and building transactions, architectural planning and elevation design, and custom residential and commercial construction.",
  address:
    "45/13, Korukkupet, Washermanpet, Chennai, Tamil Nadu – 600021, India.",
  addressShort:
    "45/13, Korukkupet, Washermanpet,\nChennai, Tamil Nadu – 600021, India.",
  addressPlaceholder:
    "45/13, Korukkupet, Washermanpet, Chennai, Tamil Nadu – 600021, India.",
  hoursPlaceholder: "Consultations & site visits scheduled by appointment",
  // Configurable Google Maps iframe URL — defaults to verified Chennai office address
  googleMapsEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    "https://maps.google.com/maps?q=45%2F13%2C%20Korukkupet%2C%20Washermanpet%2C%20Chennai%2C%20Tamil%20Nadu%20600021%2C%20India&t=&z=15&ie=UTF8&iwloc=&output=embed",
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
  phoneDisplay: "+91 98408 68380",
  phoneHref: "tel:+919840868380",
  email: "primeprobuilder@gmail.com",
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
  "Residential Construction",
  "Commercial Construction",
  "Architectural Design",
  "3D Elevation & 2D Plans",
  "Land & Properties",
  "Other",
] as const;

export const HOME_AEO_FAQ = [
  {
    question: "What services does Prime Pro Builder offer in Chennai?",
    answer:
      "Prime Pro Builder is a residential and commercial construction company in Chennai operating across three integrated areas: Construction (residential homes, commercial buildings, and custom turnkey execution), Architecture & Design (architectural building design, 2D floor plans, and 3D elevation designs), and Real Estate (buying and selling land and buildings).",
  },
  {
    question: "Does Prime Pro Builder buy and sell land and properties?",
    answer:
      "Yes. Prime Pro Builder assists with buying and selling both land and existing buildings in Chennai, handling properties owned by the company as well as properties belonging to external property owners.",
  },
  {
    question: "Can customers request custom 2D floor plans and 3D elevations?",
    answer:
      "Yes. Our architectural planning workflow creates custom 2D floor plans, residential building layouts, and 3D elevation designs tailored to each customer's plot dimensions and functional requirements.",
  },
  {
    question: "Does Prime Pro Builder handle both residential and commercial construction?",
    answer:
      "Yes. Prime Pro Builder executes custom residential house construction as well as commercial building construction shaped around client specifications and structural discipline.",
  },
  {
    question: "Where is Prime Pro Builder located and how can customers contact you?",
    answer:
      "Prime Pro Builder is located at 45/13, Korukkupet, Washermanpet, Chennai, Tamil Nadu – 600021, India. You can submit an enquiry on our Contact page, email primeprobuilder@gmail.com, or call / WhatsApp +91 98408 68380.",
  },
] as const;
