"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { NAV_LINKS, LINKS, BRAND } from "@/lib/constants";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Section Observer for active links
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const sectionElements = document.querySelectorAll<HTMLElement>("section[id]");
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-80px 0px -65% 0px",
        threshold: 0,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-header transition-all duration-300 ${isScrolled
            ? "h-[76px] lg:h-fit bg-varso-ivory/95 backdrop-blur-md border-b border-varso-navy/10 shadow-sm"
            : "h-[76px] lg:h-fit bg-transparent border-b border-varso-ivory/15"
          }`}
        role="banner"
      >
        <div className="max-w-container-max mx-auto h-full px-5 py-3 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#"
            className="group relative flex items-center transition-opacity duration-200 hover:opacity-90 py-1"
            aria-label={`${BRAND.name} — Return to top`}
          >
            <div className="relative w-[90px] h-fit transition-transform duration-300 group-hover:scale-[1.02]">
              {/* Light logo (for dark hero background) */}
              {/* <Image
                src="/images/varso-header-logo-light.png"
                alt="Varso House — Dumas, Surat"
                fill
                sizes="(max-width: 640px) 76px, (max-width: 1024px) 85px, 96px"
                className={`object-contain transition-opacity duration-300 ${isScrolled ? "opacity-0 pointer-events-none" : "opacity-100"
                  }`}
                priority
              /> */}

              <img src="/images/varso_logo.png" alt="Varso House logo" />
              {/* Dark logo (for scrolled warm ivory header) */}
              {/* <Image
                src="/images/varso-header-logo-dark.png"
                alt="Varso House — Dumas, Surat"
                fill
                sizes="(max-width: 640px) 76px, (max-width: 1024px) 85px, 96px"
                className={`object-contain transition-opacity duration-300 ${isScrolled ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                priority
              /> */}
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden lg:flex items-center gap-7 xl:gap-9"
            role="navigation"
            aria-label="Main Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 font-grotesk text-[13px] font-medium tracking-wider uppercase transition-colors duration-200 group ${isScrolled
                      ? isActive
                        ? "text-varso-navy"
                        : "text-varso-navy/70 hover:text-varso-navy"
                      : isActive
                        ? "text-varso-ivory"
                        : "text-varso-ivory/85 hover:text-varso-ivory"
                    }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 w-full h-[1px] bg-varso-brass transition-transform duration-300 origin-left ${isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Actions: "Book a Table" & Mobile Menu Toggle */}
          <div className="flex items-center gap-3 sm:gap-4">
            <a
              href={LINKS.tablecheck}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center px-4 py-2 sm:px-5 sm:py-2.5 font-grotesk text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-xs transition-all duration-300 ${isScrolled
                  ? "bg-varso-navy text-varso-ivory border border-varso-navy hover:bg-varso-navy-deep hover:border-varso-brass hover:text-white shadow-sm"
                  : "bg-varso-navy-deep/40 text-varso-ivory border border-varso-ivory/35 backdrop-blur-sm hover:bg-varso-ivory hover:text-varso-navy hover:border-varso-ivory shadow-sm"
                }`}
              id="nav-reserve-btn"
              aria-label="Book a Table at Varso House (opens TableCheck)"
            >
              <span>Book a Table</span>
            </a>

            {/* Mobile Menu Hamburger Toggle */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className={`lg:hidden w-10 h-10 inline-flex items-center justify-center rounded-xs border transition-colors cursor-pointer ${
                isScrolled
                  ? "border-varso-navy/20 text-varso-navy hover:bg-varso-navy/5"
                  : "border-varso-ivory/30 text-varso-ivory bg-varso-navy-deep/40 backdrop-blur-sm hover:bg-varso-ivory/15"
              }`}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label="Open navigation menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
}
