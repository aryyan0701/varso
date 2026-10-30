"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { OCCASIONS, OccasionType } from "@/lib/content";
import { CelebrationForm } from "./CelebrationForm";

export function CelebrationsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState("Private dinners");
  const [hoveredOccasion, setHoveredOccasion] = useState<OccasionType | null>(null);
  const [isCursorOnRight, setIsCursorOnRight] = useState(true);

  const shouldReduceMotion = useReducedMotion();

  // Mouse tracking with dampened spring physics for floating preview portal
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 24, stiffness: 220, mass: 0.6 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
    setIsCursorOnRight(e.clientX > 600);
  };

  const handleMouseEnter = (occ: OccasionType, e: React.MouseEvent) => {
    mouseX.set(e.clientX);
    mouseY.set(e.clientY);
    setIsCursorOnRight(e.clientX > 600);
    setHoveredOccasion(occ);
  };

  const openWithOccasion = (occ: string) => {
    setSelectedOccasion(occ);
    setIsModalOpen(true);
  };

  return (
    <>
      <section
        id="celebrations"
        className="relative bg-varso-ivory overflow-hidden border-b border-varso-navy/10 scroll-mt-28"
        aria-label="Celebrations at Varso"
      >
        {/* Full-Width Immersive Visual Gateway */}
        <div className="relative w-full h-[380px] sm:h-[460px] lg:h-[650px] overflow-hidden bg-varso-navy-deep">
          <Image
            src="/images/celebration-event.png"
            alt="Intimate evening celebration gathering in the courtyard of Varso House with warm glowing lanterns"
            fill
            sizes="100vw"
            className="object-cover transition-transform duration-1000 hover:scale-105"
            priority={false}
          />

          {/* Subtle blend overlay: heritage navy + soft blush aura */}
          <div className="absolute inset-0 bg-gradient-to-t from-varso-navy-deep/85 via-varso-navy-deep/30 to-varso-navy-deep/45 flex items-end pb-8 sm:pb-12">
            <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12 w-full">
              <span className="inline-flex items-center gap-2 py-1.5 px-3.5 bg-varso-navy-deep/75 backdrop-blur-md border border-varso-ivory/20 rounded-xs font-grotesk text-[10px] tracking-wider uppercase text-varso-ivory">
                <span>Intimate Gatherings &amp; Celebrations · Dumas, Surat</span>
              </span>
            </div>
          </div>
        </div>

        {/* Narrative & Occasions Showcase Block */}
        <div className="py-16 sm:py-24 lg:py-28 bg-varso-ivory relative">
          <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 sm:gap-16 lg:gap-20 items-start">
              {/* Left Column: Narrative & Actions */}
              <div className="flex flex-col items-start">
                <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-navy/60 mb-4 flex items-center gap-3">
                  <span className="inline-block w-4 h-[1px] bg-varso-brass" aria-hidden="true" />
                  <span>CELEBRATIONS AT VARSO</span>
                </span>

                <h2 className="font-serif text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] font-normal leading-[1.12] tracking-tight text-varso-navy mb-6 text-balance">
                  Every occasion has its own story.
                </h2>

                <p className="font-body text-base sm:text-[1.125rem] font-light leading-relaxed text-varso-navy/75 mb-8 max-w-[620px]">
                  From long lunches to intimate weddings, private dinners to celebrations worth gathering for, Varso gives every occasion a setting with warmth, character, and care.
                </p>

                {/* Primary and Secondary Conversion CTAs */}
                <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                  <button
                    type="button"
                    onClick={() => openWithOccasion("Private dinners")}
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-varso-navy text-varso-ivory font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy hover:bg-varso-navy-deep hover:border-varso-brass hover:text-white transition-all shadow-sm"
                    id="celebration-plan-cta"
                  >
                    <span>Plan a Celebration</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openWithOccasion("Large group dining")}
                    className="inline-flex items-center justify-center px-6 py-3.5 bg-transparent text-varso-navy font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy/20 hover:bg-varso-ceramic hover:border-varso-navy transition-all"
                    id="celebration-group-cta"
                  >
                    <span>Group Dining Enquiry</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Occasion Types Editorial Directory */}
              <div className="flex flex-col w-full">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-brass block">
                    OCCASION TYPES
                  </span>
                  <span className="font-grotesk text-[10px] tracking-wider uppercase text-varso-navy/50 hidden lg:inline-block">
                    Hover to preview
                  </span>
                </div>

                <div
                  className="flex flex-col border-t border-varso-navy/10"
                  role="list"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={() => setHoveredOccasion(null)}
                >
                  {OCCASIONS.map((occ) => {
                    const isHovered = hoveredOccasion?.slug === occ.slug;
                    return (
                      <button
                        key={occ.slug}
                        type="button"
                        onMouseEnter={(e) => handleMouseEnter(occ, e)}
                        onClick={() => openWithOccasion(occ.name)}
                        className={`w-full flex items-center justify-between py-4 sm:py-5 border-b border-varso-navy/10 text-left transition-all duration-300 group relative ${
                          isHovered
                            ? "border-varso-brass/50 bg-varso-ceramic/35 px-3 -mx-3 rounded-xs"
                            : "px-0"
                        }`}
                        role="listitem"
                      >
                        <div className="flex items-center gap-4 sm:gap-6 min-w-0 pr-3">
                          <span
                            className={`font-grotesk text-xs tracking-wider transition-colors duration-300 ${
                              isHovered ? "text-varso-brass font-semibold" : "text-varso-navy/40"
                            }`}
                          >
                            {occ.index}
                          </span>
                          <div className="flex flex-col min-w-0">
                            <span
                              className={`font-serif text-xl sm:text-2xl transition-all duration-300 text-varso-navy ${
                                isHovered ? "translate-x-1 font-medium text-varso-navy-deep" : ""
                              }`}
                            >
                              {occ.name}
                            </span>
                            <span className="font-body text-xs text-varso-navy/60 hidden sm:block font-light mt-0.5 truncate">
                              {occ.tagline}
                            </span>
                          </div>
                        </div>

                        {/* Right side: mobile thumbnail + arrow */}
                        <div className="flex items-center gap-3 shrink-0">
                          {/* Mobile visual thumbnail */}
                          <div className="relative w-14 h-11 rounded-xs overflow-hidden shrink-0 border border-varso-navy/15 lg:hidden bg-varso-navy-deep shadow-xs">
                            <Image
                              src={occ.image}
                              alt={occ.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          </div>

                          <div className="flex items-center gap-2">
                            <span
                              className={`font-grotesk text-[10px] tracking-wider uppercase text-varso-brass hidden sm:inline-block transition-opacity duration-300 ${
                                isHovered ? "opacity-100" : "opacity-0"
                              }`}
                            >
                              Enquire
                            </span>
                            <svg
                              className={`w-5 h-5 transition-all duration-300 ${
                                isHovered
                                  ? "text-varso-brass translate-x-1"
                                  : "text-varso-navy/40 group-hover:text-varso-brass group-hover:translate-x-1"
                              }`}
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
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Occasion Image Preview Portal (Desktop Hover) */}
      <AnimatePresence>
        {hoveredOccasion && !shouldReduceMotion && (
          <motion.div
            key="occasion-floating-portal"
            style={{
              left: smoothX,
              top: smoothY,
            }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: isCursorOnRight ? "-110%" : "15%",
              y: "-50%",
            }}
            exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
            transition={{
              opacity: { duration: 0.2 },
              scale: { duration: 0.25, ease: "easeOut" },
              x: { type: "spring", stiffness: 350, damping: 28 },
              y: { type: "spring", stiffness: 350, damping: 28 },
            }}
            className="fixed pointer-events-none z-50 hidden lg:block"
          >
            <div className="w-[340px] aspect-[16/10] rounded-xs overflow-hidden shadow-2xl border border-varso-brass/35 bg-varso-navy-deep relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={hoveredOccasion.slug}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <Image
                    src={hoveredOccasion.image}
                    alt={hoveredOccasion.name}
                    fill
                    sizes="340px"
                    className="object-cover"
                    priority
                  />
                  {/* Subtle dark vignette overlay for legibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-varso-navy-deep/95 via-varso-navy-deep/30 to-transparent" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 bg-varso-navy-deep/80 backdrop-blur-md rounded-xs border border-varso-ivory/15 font-grotesk text-[10px] tracking-wider uppercase text-varso-brass-light">
                    {hoveredOccasion.index} · Varso Occasion
                  </div>

                  {/* Bottom Caption */}
                  <div className="absolute bottom-0 left-0 w-full p-3.5 flex flex-col gap-0.5">
                    <span className="font-serif text-lg font-medium text-varso-ivory leading-snug">
                      {hoveredOccasion.name}
                    </span>
                    <span className="font-body text-xs text-varso-ivory/80 font-light line-clamp-1">
                      {hoveredOccasion.tagline}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Celebration Enquiry Modal */}
      <CelebrationForm
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        presetOccasion={selectedOccasion}
      />
    </>
  );
}
