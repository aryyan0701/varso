"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { NAV_LINKS, LINKS, BRAND } from "@/lib/constants";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const drawerRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Close on Escape & trap focus
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dimmer Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[950] bg-varso-navy-deep/60 backdrop-blur-sm lg:hidden"
            aria-hidden="true"
          />

          {/* Drawer Panel */}
          <motion.aside
            ref={drawerRef}
            id="mobile-nav-drawer"
            initial={{ x: shouldReduceMotion ? 0 : "100%" }}
            animate={{ x: 0 }}
            exit={{ x: shouldReduceMotion ? 0 : "100%" }}
            transition={{ type: "tween", duration: shouldReduceMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="fixed top-0 right-0 z-[1000] w-full max-w-[420px] h-[100dvh] bg-varso-ivory-elevated shadow-drawer flex flex-col justify-between overflow-y-auto lg:hidden"
            aria-label="Mobile Navigation Drawer"
            role="dialog"
            aria-modal="true"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-varso-navy-faint">
              <div className="relative h-[50px] w-auto aspect-[540/385]">
                <Image
                  src="/images/varso-header-logo-dark.png"
                  alt="Varso House — Dumas, Surat"
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center border border-varso-navy-faint rounded-xs text-varso-navy hover:bg-varso-ceramic transition-colors"
                aria-label="Close navigation drawer"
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
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* Navigation Links */}
            <nav className="flex-1 py-8 px-6 flex flex-col justify-center" aria-label="Mobile House Directory">
              {NAV_LINKS.map((link) => (
                <div key={link.href} className="border-b border-varso-navy-faint/60">
                  <a
                    href={link.href}
                    onClick={onClose}
                    className="flex items-center justify-between py-4 text-varso-navy font-serif text-2xl tracking-wide hover:text-varso-brass transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="font-grotesk text-xs tracking-wider text-varso-brass">
                      {link.index}
                    </span>
                  </a>
                </div>
              ))}
            </nav>

            {/* Footer */}
            <div className="p-6 border-t border-varso-navy-faint flex flex-col gap-5">
              <a
                href={LINKS.tablecheck}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-3.5 px-6 bg-varso-navy text-varso-ivory font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy hover:bg-varso-navy-deep hover:border-varso-brass transition-all"
              >
                <span>Book a Table</span>
              </a>

              <div className="flex items-center justify-center gap-6 pt-2">
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-grotesk text-xs uppercase tracking-wider text-varso-navy hover:text-varso-brass transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>

                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-grotesk text-xs uppercase tracking-wider text-varso-navy hover:text-varso-brass transition-colors"
                >
                  <svg
                    width="16"
                    height="16"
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
                  <span>Instagram</span>
                </a>
              </div>

              <p className="text-center font-grotesk text-[10px] text-varso-navy/60 tracking-wider uppercase">
                Dumas, Surat, Gujarat, India<br />
                Progressive Vegetarian Dining House &amp; All-Day Café
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
