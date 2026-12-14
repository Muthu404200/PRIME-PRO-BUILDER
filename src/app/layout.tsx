import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import GSAPProvider from "@/components/animations/GSAPProvider";
import BuildingLoader from "@/components/loader/BuildingLoader";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const SITE_URL = "https://www.primeprobuilder.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#153B70",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Prime Pro Builder | Construction Company & Builders in Chennai",
    template: "%s | Prime Pro Builder",
  },
  description:
    "Prime Pro Builder is a residential and commercial construction company in Chennai offering house construction services, architectural design, 2D floor plans, 3D elevations, and land & property services.",
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Prime Pro Builder",
    title: "Prime Pro Builder | Builders, Architecture & Construction in Chennai",
    description:
      "Residential and commercial construction, architectural design, 2D floor plans, 3D elevations, and land & property services in Chennai by Prime Pro Builder.",
    images: [
      {
        url: "/images/hero-architecture.jpg",
        width: 1200,
        height: 896,
        alt: "Prime Pro Builder residential and commercial construction showcase in Chennai",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prime Pro Builder | Construction Company in Chennai",
    description:
      "Residential construction, commercial construction, 2D plans, 3D elevations, and land & property services in Chennai.",
    images: ["/images/hero-architecture.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${plusJakartaSans.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-[#172033]">
        <GSAPProvider loader={<BuildingLoader />} header={<Navbar />}>
          {children}
          <Footer />
        </GSAPProvider>
      </body>
    </html>
  );
}
