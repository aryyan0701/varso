import React from "react";
import Image from "next/image";

export function WelcomeSection() {
  return (
    <section
      id="welcome"
      className="relative bg-varso-ivory py-20 sm:py-28 lg:py-36 overflow-hidden scroll-mt-[76px] lg:scroll-mt-[84px]"
      aria-label="Welcome to Varso"
    >
      <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 sm:gap-16 lg:gap-24 items-center">
          {/* Left Column: Editorial Content */}
          <div className="flex flex-col items-start max-w-[580px]">
            {/* Main Varso House logo emblem */}
            <div className="relative w-[70px] h-fit rounded-xs overflow-hidden mb-6 transition-transform duration-500 hover:scale-105" aria-hidden="true">
              <Image
                src="/images/varso_logo.png"
                alt="Varso House emblem"
                width={100}
                height={100}
                className="object-cover"
              />
            </div>

            <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-navy/60 mb-4 flex items-center gap-3">
              <span className="inline-block w-4 h-[1px] bg-varso-brass" aria-hidden="true" />
              <span>WELCOME TO VARSO</span>
            </span>

            <h2 className="font-serif text-[2.25rem] sm:text-[3rem] lg:text-[3.6rem] font-normal leading-[1.14] tracking-tight text-varso-navy mb-6 text-balance">
              Where every corner remembers.
            </h2>

            <div className="flex flex-col gap-4 mb-8 font-body text-base sm:text-[1.125rem] font-light leading-relaxed text-varso-navy/75">
              <p>
                Once, this house held quiet afternoons and stories waiting to be told. Today, it welcomes long lunches, late dinners, celebrations, and the people who make them memorable.
              </p>
              <p>
                Varso brings together the character of Dumas, the generosity of Indian hospitality, and a new expression of vegetarian dining.
              </p>
            </div>

            {/* Quiet text link */}
            <a
              href="#house"
              className="inline-flex items-center gap-3 font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy group hover:text-varso-walnut transition-colors"
            >
              <span>Discover the House</span>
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

          {/* Right Column: Warm Visual of the Quietly Set Table */}
          <div className="w-full flex flex-col">
            <div className="relative w-full aspect-[3/4] max-w-[500px] mx-auto lg:ml-auto rounded-xs overflow-hidden shadow-elevated bg-varso-ceramic">
              <Image
                src="/images/welcome-table2.png"
                alt="Quietly set dining table with handcrafted ceramics, linen napkin and afternoon sunlight at Varso House"
                fill
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-2.5 border border-varso-ivory/30 pointer-events-none" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between mt-3 font-grotesk text-[10px] tracking-wider uppercase text-varso-navy/60 max-w-[500px] mx-auto lg:ml-auto w-full px-1">
              <span>Table Setting · The Sunlit Parlour</span>
              <span>Dumas Residence</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
