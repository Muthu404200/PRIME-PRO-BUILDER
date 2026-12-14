"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from "lucide-react";
import { useGSAPContext } from "@/components/animations/GSAPProvider";
import {
  HEADER_LOGO,
  HEADER_NAV_ITEMS,
  NAVBAR_TOP_BAR,
  type NavLinkItem,
  type TopBarSocialLink,
} from "@/data/site-config";

const NAV_EASE = [0.22, 1, 0.36, 1] as const;

const navListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.08,
    },
  },
};

const navItemVariants = {
  hidden: { opacity: 0, y: -8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: NAV_EASE },
  },
};

function SocialGlyph({ id }: { id: TopBarSocialLink["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H8v3h2.4v8h3.1z" />
        </svg>
      );
    case "youtube":
      return (
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28.4 28.4 0 0 0 2 12a28.4 28.4 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28.4 28.4 0 0 0 22 12a28.4 28.4 0 0 0-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M6.9 8.5A1.9 1.9 0 1 1 6.9 4.7a1.9 1.9 0 0 1 0 3.8zM5.2 10h3.4v9.3H5.2V10zm5.5 0h3.2v1.3h.1c.5-.9 1.6-1.6 3.1-1.6 3.3 0 3.9 2.1 3.9 4.9v4.7h-3.4v-4.2c0-1 0-2.3-1.4-2.3s-1.6 1.1-1.6 2.2v4.3h-3.4V10z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
  }
}

function getPrimaryRouteMatch(item: NavLinkItem, pathname: string): boolean {
  if (item.href === "/") {
    return pathname === "/";
  }
  if (item.href.includes("#")) {
    return false;
  }
  if (item.label === "Our Projects") {
    return pathname === "/architecture";
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { prefersReducedMotion, scrollToTarget } = useGSAPContext();
  const headerRef = useRef<HTMLElement>(null);
  const hoverCloseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopDropdown, setOpenDesktopDropdown] = useState<string | null>(
    null
  );
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(
    null
  );

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 18;
    setIsScrolled((prev) => (prev === next ? prev : next));
  });

  const closeAllMenus = useCallback(() => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    setOpenDesktopDropdown(null);
    setOpenMobileDropdown(null);
    setMobileOpen(false);
  }, []);

  const handleLinkNavigation = useCallback(
    (href: string, event: React.MouseEvent<HTMLAnchorElement>) => {
      closeAllMenus();

      if (pathname === "/" && href.startsWith("/#")) {
        const hashSelector = href.slice(1);
        const target = document.querySelector(hashSelector);
        if (target) {
          event.preventDefault();
          scrollToTarget(hashSelector);
        }
      }
    },
    [closeAllMenus, pathname, scrollToTarget]
  );

  const handleDropdownEnter = useCallback((label: string) => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
      hoverCloseTimerRef.current = null;
    }
    setOpenDesktopDropdown(label);
  }, []);

  const handleDropdownLeave = useCallback(() => {
    if (hoverCloseTimerRef.current) {
      clearTimeout(hoverCloseTimerRef.current);
    }
    hoverCloseTimerRef.current = setTimeout(() => {
      setOpenDesktopDropdown(null);
    }, 130);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAllMenus();
      }
    };

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setOpenDesktopDropdown(null);
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
      if (hoverCloseTimerRef.current) {
        clearTimeout(hoverCloseTimerRef.current);
      }
    };
  }, [closeAllMenus]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileOpen]);

  return (
    <motion.header
      ref={headerRef}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: NAV_EASE }}
      className={`fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        isScrolled
          ? "shadow-[0_12px_32px_-14px_rgba(21,59,112,0.18)]"
          : "shadow-none"
      }`}
    >
      {/* Level 1: Top Information Bar */}
      <div className="hidden border-b border-white/10 bg-[#153B70] text-white md:block">
        <div className="mx-auto flex h-8 max-w-7xl items-center justify-between gap-4 px-4 text-xs sm:px-6 lg:h-9 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-100 lg:gap-x-5">
            <a
              href={NAVBAR_TOP_BAR.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#E97824] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824] focus-visible:ring-offset-2 focus-visible:ring-offset-[#153B70]"
            >
              <Phone
                className="h-3.5 w-3.5 shrink-0 text-[#E97824]"
                aria-hidden="true"
              />
              <span>{NAVBAR_TOP_BAR.phoneDisplay}</span>
            </a>

            <span className="h-3 w-px bg-white/20" aria-hidden="true" />

            <a
              href={`mailto:${NAVBAR_TOP_BAR.email}`}
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#E97824] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824] focus-visible:ring-offset-2 focus-visible:ring-offset-[#153B70]"
            >
              <Mail
                className="h-3.5 w-3.5 shrink-0 text-[#E97824]"
                aria-hidden="true"
              />
              <span>{NAVBAR_TOP_BAR.email}</span>
            </a>

            <span className="h-3 w-px bg-white/20" aria-hidden="true" />

            <span className="inline-flex items-center gap-1.5 text-slate-200">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-[#E97824]"
                aria-hidden="true"
              />
              <span>{NAVBAR_TOP_BAR.location}</span>
            </span>
          </div>

          <div className="flex items-center gap-3.5">
            <span className="hidden text-[11.5px] font-medium tracking-wide text-slate-200 lg:inline-block">
              {NAVBAR_TOP_BAR.tagline}
            </span>

            <span
              className="hidden h-3.5 w-px bg-white/20 lg:block"
              aria-hidden="true"
            />

            <div
              className="flex items-center gap-1.5"
              aria-label="Social media channels"
            >
              {NAVBAR_TOP_BAR.socials.map((social) => (
                <motion.a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-md text-slate-200 transition-colors hover:bg-white/10 hover:text-[#E97824] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824]"
                >
                  <SocialGlyph id={social.id} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Level 2: Main Navigation Bar */}
      <div
        className={`border-b transition-colors duration-300 ${
          isScrolled
            ? "border-[#E2E8F0] bg-white/98 backdrop-blur-md"
            : "border-[#E2E8F0]/85 bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 lg:h-[66px] lg:gap-3 lg:px-4 xl:px-8">
          {/* Logo & Brand Name */}
          <Link
            href="/"
            onClick={closeAllMenus}
            aria-label="Prime Pro Builders Home"
            className="group relative flex shrink-0 items-center gap-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824] focus-visible:ring-offset-2 sm:gap-2.5"
          >
            <Image
              src={HEADER_LOGO.src}
              alt={HEADER_LOGO.alt}
              width={HEADER_LOGO.width}
              height={HEADER_LOGO.height}
              preload
              className="h-8 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-10 lg:h-8 xl:h-10"
            />
            <span className="font-display text-[13px] font-extrabold tracking-tight whitespace-nowrap text-[#153B70] uppercase sm:text-[15px] lg:text-[12.5px] xl:text-[15.5px]">
              PRIME <span className="text-[#E97824]">PRO</span> BUILDER
            </span>
          </Link>

          {/* Desktop Navigation */}
          <motion.nav
            aria-label="Main navigation"
            variants={prefersReducedMotion ? undefined : navListVariants}
            initial={prefersReducedMotion ? false : "hidden"}
            animate="visible"
            className="hidden items-center gap-0 lg:flex xl:gap-0.5"
          >
            {HEADER_NAV_ITEMS.map((item) => {
              const hasDropdown = Boolean(item.children?.length);
              const isDropdownOpen = openDesktopDropdown === item.label;
              const isActive = getPrimaryRouteMatch(item, pathname);

              if (hasDropdown && item.children) {
                const isChildActive = item.children.some(
                  (child) =>
                    !child.href.includes("#") &&
                    pathname === child.href &&
                    child.href !== "/architecture"
                );

                return (
                  <motion.div
                    key={item.label}
                    variants={prefersReducedMotion ? undefined : navItemVariants}
                    className="relative"
                    onMouseEnter={() => handleDropdownEnter(item.label)}
                    onMouseLeave={handleDropdownLeave}
                  >
                    <button
                      type="button"
                      aria-expanded={isDropdownOpen}
                      aria-haspopup="menu"
                      onClick={() =>
                        setOpenDesktopDropdown((prev) =>
                          prev === item.label ? null : item.label
                        )
                      }
                      className={`group relative inline-flex items-center gap-0.5 whitespace-nowrap rounded-lg px-1.5 py-2 text-[11.5px] font-medium transition-colors xl:gap-1 xl:px-2.5 xl:text-[13px] 2xl:text-[13.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824] ${
                        isDropdownOpen || isChildActive
                          ? "font-semibold text-[#153B70]"
                          : "text-[#172033] hover:bg-[#F7F8FA] hover:text-[#153B70]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-[#64748B] transition-transform duration-200 group-hover:text-[#153B70] ${
                          isDropdownOpen ? "rotate-180 text-[#E97824]" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          role="menu"
                          aria-label={`${item.label} submenu`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, y: -6, scale: 0.98 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -6, scale: 0.98 }
                          }
                          transition={{ duration: 0.2, ease: NAV_EASE }}
                          className="absolute left-0 top-full z-50 mt-2 w-72 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-2 shadow-xl shadow-[#153B70]/12"
                        >
                          <div className="mb-1.5 border-b border-[#F1F5F9] px-3 py-1.5">
                            <p className="text-[11px] font-semibold tracking-wider text-[#2185C5] uppercase">
                              {item.label}
                            </p>
                          </div>
                          <div className="space-y-1">
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                role="menuitem"
                                href={child.href}
                                onClick={(event) =>
                                  handleLinkNavigation(child.href, event)
                                }
                                className="group flex flex-col rounded-lg px-3 py-2.5 transition-colors hover:bg-[#F7F8FA] focus-visible:bg-[#F7F8FA] focus-visible:outline-none"
                              >
                                <span className="flex items-center justify-between text-sm font-semibold text-[#172033] transition-colors group-hover:text-[#153B70]">
                                  <span>{child.label}</span>
                                  <ArrowRight
                                    className="h-3.5 w-3.5 -translate-x-1 text-[#E97824] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                                    aria-hidden="true"
                                  />
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 text-xs leading-snug text-[#64748B]">
                                    {child.description}
                                  </span>
                                )}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              }

              return (
                <motion.div
                  key={item.label}
                  variants={prefersReducedMotion ? undefined : navItemVariants}
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleLinkNavigation(item.href, event)}
                    className={`relative inline-flex items-center whitespace-nowrap rounded-lg px-1.5 py-2 text-[11.5px] font-medium transition-colors xl:px-2.5 xl:text-[13px] 2xl:text-[13.5px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824] ${
                      isActive
                        ? "font-semibold text-[#153B70]"
                        : "text-[#172033] hover:bg-[#F7F8FA] hover:text-[#153B70]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{ duration: 0.25, ease: NAV_EASE }}
                        className="absolute inset-x-1.5 bottom-0.5 h-0.5 rounded-full bg-[#E97824] xl:inset-x-2"
                      />
                    )}
                  </Link>
                </motion.div>
              );
            })}
          </motion.nav>

          {/* Desktop CTA & Tablet/Mobile Hamburger */}
          <div className="flex shrink-0 items-center gap-2">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              className="hidden lg:block"
            >
              <Link
                href="/contact"
                onClick={closeAllMenus}
                className="inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-lg bg-[#E97824] px-3 text-[11.5px] font-semibold text-white shadow-sm shadow-[#E97824]/25 transition-colors hover:bg-[#d66a19] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824] focus-visible:ring-offset-2 xl:h-10 xl:gap-1.5 xl:px-4 xl:text-[13px]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </motion.div>

            {/* Animated Hamburger-to-Close Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F7F8FA] text-[#153B70] transition-colors hover:border-[#153B70]/30 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E97824] sm:h-11 sm:w-11 lg:hidden"
            >
              <motion.span
                animate={
                  mobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.22, ease: NAV_EASE }}
                className="block h-0.5 w-5 origin-center rounded-full bg-current"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={{ duration: 0.18, ease: NAV_EASE }}
                className="block h-0.5 w-5 rounded-full bg-current"
              />
              <motion.span
                animate={
                  mobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.22, ease: NAV_EASE }}
                className="block h-0.5 w-5 origin-center rounded-full bg-current"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Tablet & Mobile Slide-Down Navigation Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: NAV_EASE }}
            className="max-h-[calc(100vh-4.25rem)] overflow-y-auto border-b border-[#E2E8F0] bg-white shadow-2xl shadow-[#153B70]/15 lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {HEADER_NAV_ITEMS.map((item) => {
                const hasDropdown = Boolean(item.children?.length);
                const isExpanded = openMobileDropdown === item.label;
                const isActive = getPrimaryRouteMatch(item, pathname);

                if (hasDropdown && item.children) {
                  return (
                    <div
                      key={item.label}
                      className="overflow-hidden rounded-lg border border-transparent"
                    >
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setOpenMobileDropdown((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        className={`flex min-h-[44px] w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                          isExpanded
                            ? "bg-[#153B70]/6 text-[#153B70]"
                            : "text-[#172033] hover:bg-[#F7F8FA] hover:text-[#153B70]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#64748B] transition-transform duration-200 ${
                            isExpanded ? "rotate-180 text-[#E97824]" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={
                              prefersReducedMotion
                                ? { opacity: 1 }
                                : { opacity: 0, height: 0 }
                            }
                            animate={{ opacity: 1, height: "auto" }}
                            exit={
                              prefersReducedMotion
                                ? { opacity: 0 }
                                : { opacity: 0, height: 0 }
                            }
                            transition={{ duration: 0.22, ease: NAV_EASE }}
                            className="overflow-hidden"
                          >
                            <div className="mt-1 ml-3 space-y-1 border-l-2 border-[#E2E8F0] pl-3 pb-1.5">
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  onClick={(event) =>
                                    handleLinkNavigation(child.href, event)
                                  }
                                  className="block rounded-md px-3 py-2 text-sm text-[#172033] transition-colors hover:bg-[#F7F8FA] hover:text-[#153B70]"
                                >
                                  <span className="block font-medium">
                                    {child.label}
                                  </span>
                                  {child.description && (
                                    <span className="mt-0.5 block text-xs text-[#64748B]">
                                      {child.description}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => handleLinkNavigation(item.href, event)}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#153B70]/8 font-semibold text-[#153B70]"
                        : "text-[#172033] hover:bg-[#F7F8FA] hover:text-[#153B70]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-2 w-2 rounded-full bg-[#E97824]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}

              {/* Mobile CTA */}
              <Link
                href="/contact"
                onClick={closeAllMenus}
                className="mt-3 flex h-11 items-center justify-center gap-2 rounded-lg bg-[#E97824] px-5 text-sm font-semibold text-white shadow-sm shadow-[#E97824]/25 transition-colors hover:bg-[#d66a19]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              {/* Mobile Contact Info & Socials */}
              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F7F8FA] p-4">
                <p className="text-[11px] font-semibold tracking-wider text-[#153B70] uppercase">
                  {NAVBAR_TOP_BAR.tagline}
                </p>
                <div className="mt-2.5 space-y-2 text-xs text-[#172033]">
                  <a
                    href={NAVBAR_TOP_BAR.phoneHref}
                    className="flex items-center gap-2 font-medium hover:text-[#153B70]"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-[#E97824]"
                      aria-hidden="true"
                    />
                    <span>{NAVBAR_TOP_BAR.phoneDisplay}</span>
                  </a>
                  <a
                    href={`mailto:${NAVBAR_TOP_BAR.email}`}
                    className="flex items-center gap-2 font-medium hover:text-[#153B70]"
                  >
                    <Mail
                      className="h-3.5 w-3.5 text-[#E97824]"
                      aria-hidden="true"
                    />
                    <span className="break-all">{NAVBAR_TOP_BAR.email}</span>
                  </a>
                  <div className="flex items-center gap-2 text-[#64748B]">
                    <MapPin
                      className="h-3.5 w-3.5 text-[#E97824]"
                      aria-hidden="true"
                    />
                    <span>{NAVBAR_TOP_BAR.location}</span>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2 border-t border-[#E2E8F0] pt-3">
                  {NAVBAR_TOP_BAR.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#153B70] transition-colors hover:border-[#E97824] hover:text-[#E97824]"
                    >
                      <SocialGlyph id={social.id} />
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
