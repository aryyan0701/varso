"use client";

import React, { useEffect } from "react";
import { ReactLenis, useLenis } from "lenis/react";

function LenisAnchorHandler() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;

      const href = target.getAttribute("href");
      if (!href) return;

      // Handle return to top
      if (href === "#") {
        e.preventDefault();
        window.history.pushState(null, "", window.location.pathname);
        lenis.scrollTo(0, {
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
        return;
      }

      // Handle in-page hash sections (#house, #dining, #celebrations, #gallery, #visit, etc.)
      if (href.startsWith("#") && href.length > 1) {
        const element = document.querySelector(href);
        if (element) {
          e.preventDefault();

          // Update URL hash without causing a native jump
          window.history.pushState(null, "", href);

          // Dynamically get the actual height of the fixed header
          const header = document.querySelector("header");
          const headerHeight = header ? Math.round(header.getBoundingClientRect().height) : 76;

          // Calculate exact destination Y so the section top sits flush below the sticky header
          const elementRect = element.getBoundingClientRect();
          const targetY = Math.max(0, Math.round(elementRect.top + lenis.scroll - headerHeight));

          lenis.scrollTo(targetY, {
            duration: 1.2,
            easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          });
        }
      }
    };

    // If page is loaded or refreshed with a hash in the URL, align precisely to that section
    if (window.location.hash) {
      const initialElement = document.querySelector(window.location.hash);
      if (initialElement) {
        setTimeout(() => {
          const header = document.querySelector("header");
          const headerHeight = header ? Math.round(header.getBoundingClientRect().height) : 76;
          const elementRect = initialElement.getBoundingClientRect();
          const targetY = Math.max(0, Math.round(elementRect.top + lenis.scroll - headerHeight));
          lenis.scrollTo(targetY, {
            duration: 0.8,
            immediate: false,
          });
        }, 150);
      }
    }

    document.addEventListener("click", handleAnchorClick, { capture: true });
    return () => document.removeEventListener("click", handleAnchorClick, { capture: true });
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.08,
        duration: 1.2,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.2,
      }}
    >
      <LenisAnchorHandler />
      {children}
    </ReactLenis>
  );
}

