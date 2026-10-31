"use client";

import React, { useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { SIGNATURE_DISHES } from "@/lib/content";

// Duplicate dishes 3 times to achieve a seamless, continuous infinite loop in both directions
const TRIPLE_DISHES = [
  ...SIGNATURE_DISHES.map((dish, i) => ({ ...dish, uniqueKey: `set0-${dish.id}-${i}` })),
  ...SIGNATURE_DISHES.map((dish, i) => ({ ...dish, uniqueKey: `set1-${dish.id}-${i}` })),
  ...SIGNATURE_DISHES.map((dish, i) => ({ ...dish, uniqueKey: `set2-${dish.id}-${i}` })),
];

export function SignatureDishes() {
  const shouldReduceMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);

  const isPausedRef = useRef(false);
  const scrollPosRef = useRef(0);
  const isResettingRef = useRef(false);
  const setWidthRef = useRef(0);
  const resumeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Mouse drag states
  const isMouseDownRef = useRef(false);
  const startXRef = useRef(0);
  const startScrollLeftRef = useRef(0);

  const pauseAutoScroll = useCallback((durationMs?: number) => {
    isPausedRef.current = true;
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    if (durationMs) {
      resumeTimeoutRef.current = setTimeout(() => {
        isPausedRef.current = false;
      }, durationMs);
    }
  }, []);

  const resumeAutoScroll = useCallback(() => {
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    isPausedRef.current = false;
  }, []);

  const handleScroll = useCallback(() => {
    if (!trackRef.current || isResettingRef.current) return;
    const track = trackRef.current;
    const setWidth = setWidthRef.current;
    if (!setWidth) return;

    // When scrolled to or past the end of the 2nd set, seamlessly wrap back to 1st set
    if (track.scrollLeft >= setWidth * 2) {
      isResettingRef.current = true;
      track.scrollLeft -= setWidth;
      scrollPosRef.current = track.scrollLeft;
      requestAnimationFrame(() => {
        isResettingRef.current = false;
      });
    } else if (track.scrollLeft <= setWidth * 0.1) {
      // When scrolled backwards past the 1st set, seamlessly wrap forward to 2nd set
      isResettingRef.current = true;
      track.scrollLeft += setWidth;
      scrollPosRef.current = track.scrollLeft;
      requestAnimationFrame(() => {
        isResettingRef.current = false;
      });
    } else {
      scrollPosRef.current = track.scrollLeft;
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measureSetWidth = () => {
      const items = track.children;
      if (items.length >= 12) {
        const item0 = items[0] as HTMLElement;
        const item6 = items[6] as HTMLElement;
        const measured = item6.offsetLeft - item0.offsetLeft;
        if (measured > 0) {
          setWidthRef.current = measured;
          if (track.scrollLeft < measured * 0.4) {
            track.scrollLeft = measured;
            scrollPosRef.current = measured;
          }
        }
      }
    };

    measureSetWidth();
    window.addEventListener("resize", measureSetWidth);

    let animationFrameId: number;
    let lastTime = performance.now();
    const SPEED_PX_PER_SEC = 35; // Slow, refined editorial pace (~0.58px per frame at 60fps)

    const step = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      // Ensure measurement is loaded if initial layout was pending
      if (setWidthRef.current === 0) {
        measureSetWidth();
      }

      if (!isPausedRef.current && setWidthRef.current > 0 && !shouldReduceMotion) {
        const move = SPEED_PX_PER_SEC * Math.min(delta, 0.1);
        scrollPosRef.current += move;
        track.scrollLeft = scrollPosRef.current;
        handleScroll();
      } else {
        scrollPosRef.current = track.scrollLeft;
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", measureSetWidth);
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, [handleScroll, shouldReduceMotion]);

  const scrollStep = (direction: "left" | "right") => {
    const track = trackRef.current;
    if (!track) return;
    pauseAutoScroll(2800);

    let stepWidth = 460;
    const items = track.children;
    if (items.length >= 2) {
      const card0 = items[0] as HTMLElement;
      const card1 = items[1] as HTMLElement;
      const measured = card1.offsetLeft - card0.offsetLeft;
      if (measured > 0) {
        stepWidth = measured;
      }
    }

    track.scrollBy({
      left: direction === "left" ? -stepWidth : stepWidth,
      behavior: "smooth",
    });
  };

  // Mouse Drag handlers for desktop drag-to-scroll
  const handleMouseDown = (e: React.MouseEvent) => {
    isMouseDownRef.current = true;
    startXRef.current = e.pageX - (trackRef.current?.offsetLeft || 0);
    startScrollLeftRef.current = trackRef.current?.scrollLeft || 0;
    pauseAutoScroll();
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDownRef.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - (trackRef.current.offsetLeft || 0);
    const walk = (x - startXRef.current) * 1.4;
    trackRef.current.scrollLeft = startScrollLeftRef.current - walk;
    scrollPosRef.current = trackRef.current.scrollLeft;
  };

  const handleMouseUpOrLeave = () => {
    if (isMouseDownRef.current) {
      isMouseDownRef.current = false;
      pauseAutoScroll(2000);
    } else {
      resumeAutoScroll();
    }
  };

  const handleFullMenuClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (trackRef.current && setWidthRef.current) {
      trackRef.current.scrollTo({ left: setWidthRef.current, behavior: "smooth" });
    }
    const section = document.querySelector("#signature-dishes");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="signature-dishes"
      className="relative bg-varso-ivory py-20 sm:py-28 lg:py-36 overflow-hidden border-b border-varso-navy/10 scroll-mt-[76px] lg:scroll-mt-[84px]"
      aria-label="Signature Dishes — A Curated Edit"
    >
      {/* Anchor for #menu */}
      <span id="menu" className="absolute top-0 left-0 w-[1px] h-[1px] opacity-0 pointer-events-none -scroll-mt-[76px] lg:-scroll-mt-[84px]" aria-hidden="true" />

      <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-[620px]">
            <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-navy/60 mb-4 flex items-center gap-3">
              <span className="inline-block w-4 h-[1px] bg-varso-brass" aria-hidden="true" />
              <span>A CURATED EDIT</span>
            </span>
            <h2 className="font-serif text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] font-normal leading-[1.12] tracking-tight text-varso-navy text-balance">
              A few reasons to stay longer.
            </h2>
          </div>

          {/* Infinite Navigation Arrow Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3" aria-label="Dish sequence navigation">
            <button
              type="button"
              onClick={() => scrollStep("left")}
              className="w-11 h-11 inline-flex items-center justify-center border border-varso-navy/20 rounded-xs bg-varso-ivory-elevated text-varso-navy hover:bg-varso-navy hover:text-varso-ivory transition-all shadow-sm active:scale-95 cursor-pointer"
              aria-label="Previous dishes"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => scrollStep("right")}
              className="w-11 h-11 inline-flex items-center justify-center border border-varso-navy/20 rounded-xs bg-varso-ivory-elevated text-varso-navy hover:bg-varso-navy hover:text-varso-ivory transition-all shadow-sm active:scale-95 cursor-pointer"
              aria-label="Next dishes"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </button>
          </div>
        </div>

        {/* Dishes Track: Seamless infinite auto-scrolling swiper */}
        <div className="w-full relative">
          <div
            ref={trackRef}
            onScroll={handleScroll}
            onMouseEnter={() => pauseAutoScroll()}
            onMouseLeave={handleMouseUpOrLeave}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onTouchStart={() => pauseAutoScroll()}
            onTouchEnd={() => pauseAutoScroll(2000)}
            className="flex flex-row overflow-x-auto no-scrollbar gap-6 sm:gap-8 lg:gap-10 pb-4 select-none cursor-grab active:cursor-grabbing"
            role="region"
            aria-label="Curated dishes sequence"
          >
            {TRIPLE_DISHES.map((dish, idx) => {
              const isOdd = idx % 2 === 0;
              return (
                <article
                  key={dish.uniqueKey}
                  className="w-[280px] sm:w-[340px] md:w-[380px] lg:w-[420px] shrink-0 flex flex-col group"
                >
                  {/* Meta Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-varso-navy/10 mb-4">
                    <span className="font-grotesk text-xs font-semibold tracking-wider text-varso-brass">
                      {dish.number}
                    </span>
                    <span className="font-grotesk text-[10px] tracking-widest uppercase text-varso-navy/50">
                      {dish.edition}
                    </span>
                  </div>

                  {/* Visual Frame */}
                  <div
                    className={`relative w-full aspect-[4/3] rounded-xs overflow-hidden mb-5 shadow-elevated ${isOdd ? "bg-varso-walnut" : "bg-varso-ceramic"
                      }`}
                  >
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      sizes="(max-width: 768px) 280px, 420px"
                      className="object-cover transition-transform duration-1000 group-hover:scale-105 pointer-events-none"
                    />
                    <div
                      className={`absolute inset-2.5 border pointer-events-none ${isOdd ? "border-varso-ivory/30" : "border-varso-navy/15"
                        }`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex flex-col pt-1">
                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-varso-navy mb-2 group-hover:text-varso-walnut transition-colors">
                      {dish.name}
                    </h3>
                    <p className="font-body text-sm font-light leading-relaxed text-varso-navy/70">
                      {dish.ingredients}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Section Outro */}
        <div className="mt-16 sm:mt-24 pt-10 sm:pt-14 border-t border-varso-navy/10 flex flex-col items-center text-center gap-6">
          <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2.25rem] font-normal leading-snug text-varso-navy max-w-[640px]">
            “Made for long conversations and one more course.”
          </p>
          <a
            href="https://drive.google.com/file/d/1CVTswnmCNQPU7hOWNa7ztO98R5bY_Eqz/view"
            target="_blank"
            className="inline-flex items-center justify-center px-8 py-3.5 bg-transparent text-varso-navy font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy hover:bg-varso-navy hover:text-varso-ivory transition-all shadow-sm"
            id="dishes-full-menu-btn"
          >
            <span>See the Full Menu</span>
          </a>
        </div>
      </div>
    </section>
  );
}
