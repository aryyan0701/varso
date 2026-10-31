"use client";

import React, { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion, type Variants } from "framer-motion";

const HOUSE_SLIDES = [
  {
    id: "exterior",
    title: "Varso House Architectural Elevation",
    caption: "Dusk Arrival & Heritage Portico",
    location: "EST. DUMAS, GUJARAT · 21.08° N, 72.71° E",
    image: "/images/house-exterior.png",
    alt: "Varso House dusk exterior with glowing veranda lanterns, arched colonnades, and coastal palms",
  },
  {
    id: "parlour",
    title: "The Grand Dining Parlour",
    caption: "Arched Window Colonnade & Long Tables",
    location: "GROUND LEVEL · COASTAL ENCLAVE",
    image: "/images/test.png",
    alt: "Dining parlour with arched windows, ambient candlelight and table settings",
  },
  {
    id: "courtyard",
    title: "Courtyard & Veranda Grounds",
    caption: "Open-Air Gathering & Evening Glow",
    location: "THE CENTRAL COURTYARD",
    image: "/images/celebration-event.png",
    alt: "Evening celebration and dining tables in the courtyard of Varso House",
  },
  {
    id: "banquet",
    title: "The Banquet & Gathering Hall",
    caption: "Communal Feasts & Heritage Ceilings",
    location: "THE GREAT HALL",
    image: "/images/testone.png",
    alt: "Spacious banqueting hall prepared for group dining",
  },
  {
    id: "pavilion",
    title: "Garden Veranda & Pavilion",
    caption: "Lush Coastal Flora & Outdoor Seating",
    location: "EAST GARDEN TERRACE",
    image: "/images/celebrations/intimate-weddings.jpg",
    alt: "Garden veranda archways and pavilion tables",
  },
];

export function HouseSection() {
  const shouldReduceMotion = useReducedMotion();
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % HOUSE_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + HOUSE_SLIDES.length) % HOUSE_SLIDES.length);
  }, []);

  const goToSlide = (index: number) => {
    if (index === current) return;
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
  };

  // Auto-scroll: advance slides automatically every 5 seconds (pausing on hover/touch)
  useEffect(() => {
    if (isPaused || shouldReduceMotion) return;

    const timer = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % HOUSE_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused, shouldReduceMotion, current]);

  const slideVariants: Variants = {
    enter: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir > 0 ? "100%" : "-100%",
      opacity: shouldReduceMotion ? 0 : 0.4,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 280, damping: 30 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: shouldReduceMotion ? 0 : dir < 0 ? "100%" : "-100%",
      opacity: shouldReduceMotion ? 0 : 0.4,
      transition: {
        x: { type: "spring", stiffness: 280, damping: 30 },
        opacity: { duration: 0.35 },
      },
    }),
  };

  return (
    <section
      id="house"
      className="relative bg-varso-navy text-varso-ivory py-20 sm:py-28 lg:py-36 overflow-hidden border-t border-b border-varso-ivory/10 scroll-mt-[76px] lg:scroll-mt-[84px]"
      aria-label="The House — Heritage & Gathering"
    >
      {/* Background Architectural Grid Texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(250, 246, 230, 0.3) 1px, transparent 1px), linear-gradient(to bottom, rgba(250, 246, 230, 0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Narrow Copy Column + Folk Bird Reveal */}
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 lg:gap-16 mb-8 sm:mb-12 lg:mb-16">
          <div className="flex flex-col items-start max-w-[680px]">
            <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-brass-light mb-4 flex items-center gap-3">
              <span className="inline-block w-4 h-[1px] bg-varso-brass" aria-hidden="true" />
              <span>ARCHITECTURAL HERITAGE</span>
            </span>

            <h2 className="font-serif text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] font-normal leading-[1.12] tracking-tight text-varso-ivory mb-6 text-balance">
              A house with a history of gathering.
            </h2>

            <div className="max-w-[580px] flex flex-col gap-4 font-body text-base sm:text-[1.125rem] font-light leading-relaxed text-varso-ivory/80">
              <p>
                Inspired by the Indo-Portuguese character of Dumas, Varso is imagined as a home where evenings find their way to long tables, and stories choose to stay.
              </p>
              <p>
                Its rooms, gardens, and quiet corners now hold a contemporary expression of Indian dining.
              </p>
            </div>
          </div>

          {/* Traditional Folk Bird Emblem — Glides and peeks up from behind the Architectural Reveal Stage */}
          {/* <motion.div
            initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: 320, opacity: 0.2 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 1.4,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="self-center lg:self-center w-full max-w-[190px] sm:max-w-[230px] lg:max-w-[350px] flex justify-center lg:justify-end shrink-0 pointer-events-none select-none"
            aria-hidden="true"
          >
            <Image
              src="/images/bird.png"
              alt="Traditional Varso folk bird emblem"
              width={270}
              height={309}
              className="w-full h-auto object-contain drop-shadow-sm"
              priority={false}
            />
          </motion.div> */}
        </div>

        {/* Architectural Reveal Stage Carousel (Higher Z-Index: bird rises from behind its top border) */}
        <div
          className="relative z-20 w-full max-w-full border border-varso-ivory/15 bg-varso-navy-deep rounded-xs overflow-hidden shadow-2xl focus:outline-none"
          aria-label="Varso House architectural spaces carousel"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") prevSlide();
            if (e.key === "ArrowRight") nextSlide();
          }}
        >
          {/* Top Frame Bar with Dynamic Title & Location */}
          <div className="flex items-center justify-between py-3 px-5 sm:px-6 border-b border-varso-ivory/10 bg-varso-navy-deep/95 font-grotesk text-[10px] sm:text-xs tracking-wider uppercase text-varso-ivory/70 transition-colors">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="font-semibold text-varso-ivory">
                {HOUSE_SLIDES[current].title}
              </span>
              <span className="text-varso-brass">·</span>
              <span className="text-varso-ivory/60">
                {String(current + 1).padStart(2, "0")} / {String(HOUSE_SLIDES.length).padStart(2, "0")}
              </span>
            </div>
            <span className="hidden sm:inline text-varso-ivory/60">
              {HOUSE_SLIDES[current].location}
            </span>
          </div>

          {/* Viewport with Living Photograph Carousel */}
          <div
            className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-varso-navy-deep select-none"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={HOUSE_SLIDES[current].id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing"
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragStart={() => setIsPaused(true)}
                onDragEnd={(_, { offset, velocity }) => {
                  setIsPaused(false);
                  const swipe = Math.abs(offset.x) > 50 || Math.abs(velocity.x) > 500;
                  if (swipe) {
                    if (offset.x > 0) {
                      prevSlide();
                    } else {
                      nextSlide();
                    }
                  }
                }}
              >
                <Image
                  src={HOUSE_SLIDES[current].image}
                  alt={HOUSE_SLIDES[current].alt}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1920px"
                  className="object-cover pointer-events-none"
                  priority={current === 0}
                />
                {/* Subtle vignette/overlay for cinematic depth and badge contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-varso-navy-deep/80 via-transparent to-black/20 pointer-events-none" />
              </motion.div>
            </AnimatePresence>

            {/* Left Corner Arrow Button */}
            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-varso-navy-deep/80 hover:bg-varso-navy text-varso-ivory/85 hover:text-varso-ivory border border-varso-ivory/20 hover:border-varso-brass backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-varso-brass cursor-pointer"
              aria-label="Previous architectural slide"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:-translate-x-0.5"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>

            {/* Right Corner Arrow Button */}
            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-varso-navy-deep/80 hover:bg-varso-navy text-varso-ivory/85 hover:text-varso-ivory border border-varso-ivory/20 hover:border-varso-brass backdrop-blur-md flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-varso-brass cursor-pointer"
              aria-label="Next architectural slide"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            {/* Bottom Left: Architectural Caption Badge */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 z-20 pointer-events-none hidden sm:flex flex-col gap-0.5 bg-varso-navy-deep/85 backdrop-blur-md px-3.5 py-2 rounded-xs border border-varso-ivory/15">
              <span className="font-serif text-sm sm:text-base text-varso-ivory font-medium">
                {HOUSE_SLIDES[current].caption}
              </span>
              <span className="font-grotesk text-[10px] uppercase tracking-wider text-varso-brass-light">
                {HOUSE_SLIDES[current].location}
              </span>
            </div>

            {/* Bottom Right / Center: Pagination Dot Pills */}
            <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 sm:left-auto sm:right-6 sm:translate-x-0 z-30 flex items-center gap-2 px-3 py-1.5 rounded-full bg-varso-navy-deep/80 backdrop-blur-md border border-varso-ivory/15">
              {HOUSE_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus:outline-none cursor-pointer ${idx === current
                    ? "w-6 bg-varso-brass"
                    : "w-2 bg-varso-ivory/40 hover:bg-varso-ivory/70"
                    }`}
                  aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                  aria-current={idx === current ? "true" : undefined}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
