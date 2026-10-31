import React from "react";
import Image from "next/image";
import { LINKS } from "@/lib/constants";
import { DINING_CALLOUTS } from "@/lib/content";

export function DiningSection() {
  return (
    <section
      id="dining"
      className="relative bg-varso-ivory py-20 sm:py-28 lg:py-36 overflow-hidden border-b border-varso-navy/10 scroll-mt-[76px] lg:scroll-mt-[84px]"
      aria-label="The Table — Progressive Vegetarian Dining"
    >
      <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Grid: Title and Narrative */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 sm:gap-12 lg:gap-16 items-end mb-14 sm:mb-20">
          <div className="flex flex-col items-start">
            <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-navy/60 mb-4 flex items-center gap-3">
              <span className="inline-block w-4 h-[1px] bg-varso-brass" aria-hidden="true" />
              <span>THE TABLE</span>
            </span>
            <h2 className="font-serif text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] font-normal leading-[1.12] tracking-tight text-varso-navy text-balance">
              Vegetarian dining, without the familiar script.
            </h2>
          </div>

          <div className="flex flex-col gap-6">
            <p className="font-body text-base sm:text-[1.125rem] font-light leading-relaxed text-varso-navy/75">
              Varso reimagines Indian recipes through ingredients, regions, textures, and thoughtful technique. From preservative-free A2-milk paneer sourced from family-run Gir cow farms to dishes shaped by Kashmiri, Rajasthani, Punjabi, and global influences, every plate is made to invite conversation.
            </p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <a
                href={LINKS.tablecheck}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-varso-navy text-varso-ivory font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy hover:bg-varso-navy-deep hover:border-varso-brass hover:text-white transition-all shadow-sm"
                id="dining-reserve-btn"
              >
                <span>Reserve a Table</span>
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-3 px-6 py-3.5 bg-transparent text-varso-navy font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy/20 hover:bg-varso-ceramic hover:border-varso-navy transition-all"
                id="dining-menu-btn"
              >
                <span>Explore the Menu</span>
              </a>
            </div>
          </div>
        </div>

        {/* Culinary Visual Showcase: Striking Large Dish + Supporting Collage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 mb-16 sm:mb-24">
          {/* Large Major Plated Dish */}
          <div className="lg:col-span-8 relative aspect-[4/3] rounded-xs overflow-hidden shadow-elevated bg-varso-ceramic group">
            <Image
              src="/images/dining-main-dish.png"
              alt="Progressive vegetarian plated dish featuring seared artisanal A2 Gir cow paneer, saffron reduction, edible petals and charcoal stoneware"
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 w-full p-4 sm:p-6 bg-gradient-to-t from-varso-navy-deep/80 via-varso-navy-deep/40 to-transparent">
              <span className="font-grotesk text-[10px] sm:text-xs uppercase tracking-wider text-varso-ivory font-semibold">
                Plated Dish · Seared A2 Paneer &amp; Saffron Emulsion
              </span>
            </div>
          </div>

          {/* Supporting Collage Details */}
          <div className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-7">
            {/* Detail 1: Sourced Ingredients */}
            <div className="relative aspect-square rounded-xs overflow-hidden shadow-elevated bg-varso-ceramic group">
              <Image
                src="/images/dining-ingredients.png"
                alt="Parchment and aged brass spoon with pure Kashmiri saffron strands, green cardamom, and rock salt"
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 w-full p-3 sm:p-4 bg-gradient-to-t from-varso-navy-deep/80 to-transparent flex flex-col font-grotesk text-[10px] sm:text-xs text-varso-ivory">
                <span className="font-semibold uppercase">Every sauce on this plate has a different address</span>
                {/* <span className="text-varso-brass-light text-[9px] uppercase tracking-wider">Origin Detail</span> */}
              </div>
            </div>

            {/* Detail 2: Artisanal Ceramics */}
            <div className="relative aspect-square rounded-xs overflow-hidden shadow-elevated bg-varso-ceramic group">
              <Image
                src="/images/dining-ceramics2.png"
                alt="Hand-thrown speckled earthenware bowl with slow-simmered regional reduction and fresh herbs"
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 w-full p-3 sm:p-4 bg-gradient-to-t from-varso-navy-deep/80 to-transparent flex flex-col font-grotesk text-[10px] sm:text-xs text-varso-ivory">
                <span className="font-semibold uppercase">Golden Zest</span>
                {/* <span className="text-varso-brass-light text-[9px] uppercase tracking-wider">Slow Reductions</span> */}
              </div>
            </div>
          </div>
        </div>

        {/* Four Restrained Editorial Callouts */}
        <div className="pt-12 sm:pt-16 border-t border-varso-navy/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {DINING_CALLOUTS.map((callout) => (
              <div key={callout.index} className="flex flex-col items-start">
                <span className="font-grotesk text-xs font-semibold tracking-wider text-varso-brass mb-3">
                  {callout.index}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-varso-navy mb-2.5">
                  {callout.title}
                </h3>
                <p className="font-body text-sm font-light leading-relaxed text-varso-navy/70">
                  {callout.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
