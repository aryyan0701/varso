import React from "react";
import Image from "next/image";
import { BRAND, LINKS } from "@/lib/constants";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[100dvh] w-full flex flex-col justify-end pt-28 pb-8 sm:pb-20 bg-[#120B06] overflow-hidden"
      aria-label="Varso House Welcome"
    >
      {/* Background Imagery with next/image */}
      <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/images/hero-dining2.png"
          alt="Varso House courtyard dining at twilight with candlelight and illuminated arches"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%]"
        />

        {/* Warm editorial overlays harmonized with the candlelit courtyard photography */}
        {/* <div className="absolute inset-0 bg-gradient-to-b from-[#120B06]/35 via-transparent to-[#120B06]/25" /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#120B06]/35 via-[#18100A]/25 to-transparent hidden md:block" />
        <div className="absolute inset-0 bg-[#120B06]/45 md:hidden" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-container-max mx-auto w-full px-5 sm:px-8 lg:px-12 flex flex-col justify-end gap-10 sm:gap-14">
        {/* Editorial Body */}
        <div className="max-w-[820px] flex flex-col items-start">
          {/* Overline */}
          {/* <span className="font-grotesk text-xs font-semibold tracking-spaced uppercase text-varso-brass-light flex items-center gap-3 mb-5 opacity-95">
            <span className="inline-block w-6 h-[1px] bg-varso-brass" aria-hidden="true" />
            <span>{BRAND.overline}</span>
          </span> */}

          {/* Main Headline */}
          <h1 className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-[4.1rem] font-normal leading-[1.200] tracking-tight text-varso-ivory mb-6 text-balance drop-shadow-sm">
            {BRAND.tagline}
          </h1>

          {/* Supporting Subline */}
          <p className="font-body text-base sm:text-lg lg:text-[1.2rem] font-light leading-relaxed text-varso-ivory/90 max-w-[580px] mb-8">
            {BRAND.subline}
          </p>

          {/* CTA Group */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href={LINKS.tablecheck}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 py-3.5 bg-varso-ivory text-varso-navy font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-ivory hover:bg-varso-brass hover:border-varso-brass hover:text-white transition-all shadow-md"
              id="hero-reserve-cta"
            >
              <span>Reserve a Table</span>
            </a>

            <a
              href="#welcome"
              className="inline-flex items-center gap-2.5 font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-ivory hover:text-varso-brass transition-colors group"
            >
              <span>Explore the House</span>
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        {/* <div className="pt-6 border-t border-varso-ivory/15 flex flex-wrap items-center justify-between gap-4 font-grotesk text-[11px] sm:text-xs tracking-wider uppercase text-varso-ivory/70">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-varso-brass" aria-hidden="true" />
            <span>Mon–Sun · 11:30 AM–11:30 PM</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-varso-brass" aria-hidden="true" />
            <span>Dumas, Surat</span>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-varso-ivory/50" aria-hidden="true">
            <span>Scroll to enter</span>
            <span className="w-1 h-3 border border-varso-ivory/30 rounded-full animate-bounce" />
          </div>
        </div> */}
      </div>
    </section>
  );
}
