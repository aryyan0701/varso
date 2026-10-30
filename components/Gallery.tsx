import React from "react";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/lib/content";
import { LINKS, BRAND } from "@/lib/constants";

export function Gallery() {
  return (
    <section
      id="gallery"
      className="relative bg-varso-ivory bg-varso-navy py-16 sm:py-24 lg:py-28 overflow-hidden border-b border-varso-navy/10 scroll-mt-28"
      aria-label="Moments at the House — Gallery"
    >
      <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col items-start max-w-[680px] mb-12 sm:mb-16">
          <span className="font-grotesk text-xs font-semibold tracking-widest uppercase text-varso-ivory/60 mb-4 flex items-center gap-3">
            <span className="inline-block w-4 h-[1px] bg-varso-brass" aria-hidden="true" />
            <span>GALLERY · THE HOUSE ARCHIVE</span>
          </span>
          <h2 className="font-serif text-[2.35rem] sm:text-[3.25rem] lg:text-[3.85rem] font-normal leading-[1.12] tracking-tight text-varso-ivory">
            Moments at the House.
          </h2>
        </div>

        {/* Asymmetric Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-6 mb-12 sm:mb-16">
          {GALLERY_ITEMS.map((item) => {
            if (item.type === "breathing") {
              return (
                <div
                  key={item.id}
                  className={`${item.spanClass} flex flex-col justify-center items-center text-center p-6 bg-varso-ceramic border border-varso-navy/10 rounded-xs shadow-sm`}
                  aria-hidden="true"
                >
                  <div className="relative w-[100px] h-fit rounded-xs overflow-hidden mb-4">
                    <img
                      src="/images/varso_logo.png"
                      alt="Varso House logo"
                      className="object-cover"
                    />
                  </div>
                  <p className="font-serif italic text-base sm:text-lg leading-relaxed text-varso-navy max-w-[240px]">
                    {BRAND.poeticStatement}
                  </p>
                  <span className="font-grotesk text-[10px] tracking-widest uppercase text-varso-navy/50 mt-3">
                    Varso House · Dumas
                  </span>
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className={`relative rounded-xs overflow-hidden bg-varso-ceramic shadow-sm group ${item.spanClass}`}
              >
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.alt || ""}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                )}

                {/* Caption Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-varso-navy-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 sm:p-5 pointer-events-none">
                  <span className="font-serif text-lg sm:text-xl text-varso-ivory leading-tight">
                    {item.title}
                  </span>
                  <span className="font-grotesk text-[10px] tracking-wider uppercase text-varso-brass-light mt-1">
                    {item.meta}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Gallery Footer Text Link */}
        <div className="flex items-center justify-center pt-4">
          <a
            href={LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-ivory py-2 group hover:text-varso-walnut transition-colors"
            id="gallery-instagram-follow"
          >
            <svg
              className="w-4 h-4 text-varso-brass"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            <span>Follow @varso.house</span>
            <svg
              className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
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
    </section>
  );
}
