"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  FadeIn,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { MAIN_NAV_ITEMS, SITE_IDENTITY, getWhatsAppUrl } from "@/data/site-config";

const emptySubscribe = () => () => {};

function useCurrentYear() {
  return useSyncExternalStore(
    emptySubscribe,
    () => new Date().getFullYear(),
    () => 2026
  );
}

const SERVICE_LINKS = [
  { label: "Real Estate (Buy & Sell)", href: "/properties" },
  { label: "Architecture & Design", href: "/architecture" },
  { label: "Residential & Commercial Builds", href: "/contact" },
  { label: "Interactive 3D View", href: "/3d-view" },
];

export default function Footer() {
  const currentYear = useCurrentYear();

  return (
    <footer className="border-t-4 border-[#E97824] bg-[#153B70] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <StaggerReveal
          amount={0.08}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8"
        >
          {/* Column 1: Brand Logo & Tagline */}
          <StaggerItem preset="text" className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E97824]"
              aria-label={`${SITE_IDENTITY.name} — Home`}
            >
              <Image
                src={SITE_IDENTITY.logoPath}
                alt="Prime Pro Builder company logo"
                width={180}
                height={150}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#E97824]">
              {SITE_IDENTITY.tagline}
            </p>
            <p className="mt-2.5 max-w-sm text-sm leading-relaxed text-[#D8E5F5]">
              {SITE_IDENTITY.description}
            </p>
          </StaggerItem>

          {/* Column 2: Site Navigation */}
          <StaggerItem preset="text" className="lg:col-span-2">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#E97824]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2">
              {MAIN_NAV_ITEMS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm text-[#D8E5F5] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-9 items-center text-sm text-[#D8E5F5] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] rounded-xs"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </StaggerItem>

          {/* Column 3: Business Areas */}
          <StaggerItem preset="text" className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#E97824]">
              Services
            </h2>
            <ul className="mt-4 space-y-2">
              {SERVICE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-9 items-center text-sm text-[#D8E5F5] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] rounded-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Column 4: Direct Contact & Quick Connect */}
          <StaggerItem preset="text" className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#E97824]">
              Direct Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D8E5F5]">
              <li>
                <a
                  href={SITE_IDENTITY.phoneHref}
                  className="inline-flex min-h-9 items-center gap-2.5 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] rounded-xs"
                >
                  <Phone
                    className="h-4 w-4 text-[#E97824] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{SITE_IDENTITY.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_IDENTITY.email}`}
                  className="inline-flex min-h-9 items-center gap-2.5 break-all transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] rounded-xs"
                >
                  <Mail
                    className="h-4 w-4 text-[#2185C5] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{SITE_IDENTITY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-9 items-center gap-2.5 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E97824] rounded-xs"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-400 shrink-0"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Enquiry</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-1 text-xs leading-relaxed text-[#D8E5F5]">
                <MapPin
                  className="mt-0.5 h-4 w-4 text-[#E97824] shrink-0"
                  aria-hidden="true"
                />
                <span>{SITE_IDENTITY.address}</span>
              </li>
            </ul>
          </StaggerItem>
        </StaggerReveal>

        {/* Bottom Copyright Bar */}
        <FadeIn
          amount={0.05}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-xs text-[#B9CDE5] sm:flex-row"
        >
          <p>
            &copy; {currentYear} {SITE_IDENTITY.name}. All rights reserved.
          </p>
          <p className="font-medium text-[#D8E5F5]">www.primeprobuilder.com</p>
        </FadeIn>
      </div>
    </footer>
  );
}
