"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  SlideUp,
  StaggerItem,
  StaggerReveal,
} from "@/components/animations/MotionPrimitives";
import { CORE_SERVICES } from "@/data/site-config";

export default function HomeServicesSection() {
  const reduced = useReducedMotion();

  return (
    <section
      id="our-services"
      aria-labelledby="services-heading"
      className="overflow-x-hidden border-t border-[#E2E8F0] bg-white bg-architectural-grid py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SlideUp className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#153B70]/15 bg-[#F7F8FA] px-4 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-[#153B70]">
            <span
              className="h-2 w-2 rounded-full bg-[#92236F]"
              aria-hidden="true"
            />
            <span>Our Services</span>
          </div>

          <h2
            id="services-heading"
            className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#172033]"
          >
            Integrated <span className="text-[#153B70]">Real Estate</span>,{" "}
            <span className="text-[#2185C5]">Architecture</span> &amp;{" "}
            <span className="text-[#E97824]">Construction</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-[#64748B]">
            Three coordinated service divisions designed to guide land owners,
            property buyers, and future homeowners from concept through handover.
          </p>
        </SlideUp>

        <StaggerReveal
          amount={0.1}
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          {CORE_SERVICES.map((service) => (
            <StaggerItem key={service.id} className="h-full">
              <motion.article
                whileHover={reduced ? undefined : { y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F8FA] shadow-[0_10px_30px_rgba(21,59,112,0.05)] transition-colors hover:border-[#2185C5]/45 hover:bg-white"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E2E8F0]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${service.badgeBg}`}
                    >
                      {service.subtitle}
                    </span>

                    <h3 className="mt-4 font-display text-2xl font-extrabold text-[#172033]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#64748B]">
                      {service.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-[#172033]"
                        >
                          <CheckCircle2
                            className={`mt-0.5 h-4 w-4 shrink-0 ${service.accent}`}
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[#E2E8F0] pt-5">
                    <Link
                      href={service.href}
                      className="inline-flex min-h-10 items-center gap-2 text-sm font-bold text-[#153B70] transition-colors hover:text-[#E97824] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E97824] rounded-xs"
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  );
}
