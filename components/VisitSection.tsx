import React from "react";
import Image from "next/image";
import { BRAND, LINKS } from "@/lib/constants";

export function VisitSection() {
  return (
    <>
      <section
        id="visit"
        className="relative bg-varso-ivory py-20 sm:py-28 lg:py-36 overflow-hidden scroll-mt-[76px] lg:scroll-mt-[84px]"
        aria-label="Visit Varso House in Dumas"
      >
        <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 sm:gap-16 lg:gap-20 items-center">
            {/* Left Column: Location Details & Prominent Actions */}
            <div className="flex flex-col items-start">
              <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-navy/60 mb-4 flex items-center gap-3">
                <span className="inline-block w-4 h-[1px] bg-varso-brass" aria-hidden="true" />
                <span>LOCATION &amp; TIMINGS</span>
              </span>

              <h2 className="font-serif text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] font-normal leading-[1.12] tracking-tight text-varso-navy mb-10 text-balance">
                Come by. Stay awhile.
              </h2>

              {/* Address & Hours Two-Column Block */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-10 pb-10 mb-10 border-b border-varso-navy/10">
                {/* Address Column */}
                <div className="flex flex-col gap-2">
                  <span className="font-grotesk text-[10px] font-semibold tracking-widest uppercase text-varso-brass">
                    Residence Address
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-varso-navy leading-snug">
                    {BRAND.name}
                  </h3>
                  <p className="font-body text-sm font-light leading-relaxed text-varso-navy/70">
                    {BRAND.address.line1},<br />
                    {BRAND.address.line2}
                  </p>
                </div>

                {/* Hours Column */}
                <div className="flex flex-col gap-2">
                  <span className="font-grotesk text-[10px] font-semibold tracking-widest uppercase text-varso-brass">
                    Dining &amp; Café Hours
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-medium text-varso-navy leading-snug">
                    {BRAND.hours.main}
                  </h3>
                  <p className="font-body text-sm font-light leading-relaxed text-varso-navy/70">
                    {BRAND.hours.time}<br />
                    {BRAND.hours.sub}
                  </p>
                </div>
              </div>

              {/* Three Prominent Actions */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-10">
                {/* Action 1: Reserve a Table */}
                <a
                  href={LINKS.tablecheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-7 py-3.5 bg-varso-navy text-varso-ivory font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy hover:bg-varso-navy-deep hover:border-varso-brass hover:text-white transition-all shadow-sm"
                  id="visit-reserve-cta"
                >
                  <span>Reserve a Table</span>
                </a>

                {/* Action 2: Get Directions */}
                <a
                  href={LINKS.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent text-varso-navy font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy/20 hover:bg-varso-ceramic hover:border-varso-navy transition-all"
                  id="visit-directions-cta"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="3 11 22 2 13 21 11 13 3 11" />
                  </svg>
                  <span>Get Directions</span>
                </a>

                {/* Action 3: WhatsApp Us */}
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent text-varso-navy font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy/20 hover:bg-varso-blush hover:border-varso-brass transition-all"
                  id="visit-whatsapp-cta"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Practical Note & Direct Phone Contact */}
              {/* <div className="w-full flex flex-col gap-3 p-5 sm:p-6 bg-varso-ceramic border-l-2 border-varso-brass rounded-xs">
                <p className="font-body text-xs sm:text-sm font-light leading-relaxed text-varso-navy/70">
                  For groups of 15 guests or more, or if your preferred time is unavailable, please contact the Varso team directly.
                </p>
                <a
                  href={BRAND.phone.tel}
                  className="inline-flex items-center gap-2 font-grotesk text-sm font-semibold tracking-wider text-varso-navy hover:text-varso-brass transition-colors w-fit"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <span>{BRAND.phone.display}</span>
                </a>
              </div> */}
            </div>

            {/* Right Column: Architectural Orientation Visual Frame */}
            <div
              className="relative w-full aspect-[4/3] rounded-xs overflow-hidden shadow-elevated border border-varso-navy/15 bg-varso-navy-deep group"
              aria-label="Varso House architectural courtyard and arrival orientation"
            >
              <Image
                src="/images/house-exterior.jpg"
                alt="Dusk photograph of Varso House coastal residence in Dumas, Surat"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover brightness-[0.75] contrast-[1.05] transition-transform duration-1000 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-varso-navy-deep/40 via-transparent to-varso-navy-deep/80 p-5 sm:p-8 flex flex-col justify-between text-varso-ivory">
                <div className="self-start inline-flex items-center gap-2 py-1.5 px-3 bg-varso-navy-deep/85 backdrop-blur-md border border-varso-ivory/20 rounded-xs font-grotesk text-[10px] uppercase tracking-wider">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>Dumas Coastal Enclave</span>
                </div>

                <div className="flex flex-col gap-1">
                  <span className="font-serif text-lg sm:text-xl font-medium text-varso-ivory">
                    Varso House Residence
                  </span>
                  <span className="font-grotesk text-[10px] tracking-wider text-varso-ivory/70">
                    {BRAND.address.coordinates} · Sultanabad, Dumas
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discreet Mobile-Only Floating WhatsApp Action */}
      <a
        href={LINKS.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-header md:hidden inline-flex items-center gap-2 px-4 py-2.5 bg-varso-navy text-varso-ivory border border-varso-ivory/25 rounded-xs shadow-xl font-grotesk text-[11px] font-semibold tracking-wider uppercase active:scale-95 transition-transform"
        id="floating-whatsapp-btn"
        aria-label="Contact Varso House on WhatsApp"
      >
        <svg className="w-4 h-4 text-varso-brass-light" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>WhatsApp</span>
      </a>
    </>
  );
}
