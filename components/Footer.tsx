import React from "react";
import Image from "next/image";
import { BRAND, LINKS, NAV_LINKS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="w-full bg-varso-ivory text-varso-navy" role="contentinfo">


      {/* Bottom Footer Bar — Layout & Styling matching reference */}
      <div className="w-full text-varso-navy pt-12 sm:pt-16 lg:pt-12">
        <div className="max-w-container-max mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">

            {/* Left Column: Brand Logo & Copyright */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <a
                  href="#"
                  className="inline-block group"
                  aria-label={`${BRAND.name} — Return to top`}
                >
                  <div className="relative w-[130px] sm:w-[150px] lg:w-[170px] h-auto transition-transform duration-300 group-hover:scale-[1.02]">
                    <Image
                      src="/images/foot.png"
                      alt="Varso House logo"
                      width={170}
                      height={112}
                      className="w-full h-auto object-contain [filter:brightness(0)_saturate(100%)_invert(14%)_sepia(28%)_saturate(1510%)_hue-rotate(185deg)] group-hover:opacity-85 transition-opacity"
                      priority
                    />
                  </div>
                </a>
                <p className="font-body text-xs sm:text-sm text-varso-navy/75 mt-4 sm:mt-5 tracking-normal">
                  &copy; {new Date().getFullYear()} Varso House. All Rights Reserved.
                </p>
              </div>
            </div>

            {/* Right Columns: 4 Clean Columns matching reference layout */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-6 lg:gap-8">

              {/* Column 1: Home */}
              <div className="flex flex-col gap-2.5">
                <h3 className="font-sans text-sm sm:text-base font-bold text-varso-navy mb-1 sm:mb-1.5">
                  Home
                </h3>
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="font-body text-xs sm:text-sm text-varso-navy/80 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              {/* Column 2: Gallery / Reservations */}
              <div className="flex flex-col gap-2.5">
                <h3 className="font-sans text-sm sm:text-base font-bold text-varso-navy mb-1 sm:mb-1.5">
                  Reservations
                </h3>
                <a
                  href={LINKS.tablecheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs sm:text-sm text-varso-navy font-semibold hover:underline underline-offset-4 transition-colors w-fit"
                >
                  Reserve a Table &rarr;
                </a>
                <a
                  href="#dining"
                  className="font-body text-xs sm:text-sm text-varso-navy/80 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit"
                >
                  Dining Menu
                </a>
                <a
                  href="#celebrations"
                  className="font-body text-xs sm:text-sm text-varso-navy/80 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit"
                >
                  Celebrations
                </a>
                <a
                  href="#gallery"
                  className="font-body text-xs sm:text-sm text-varso-navy/80 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit"
                >
                  Gallery
                </a>
              </div>

              {/* Column 3: Contact Us */}
              <div className="flex flex-col gap-2.5">
                <h3 className="font-sans text-sm sm:text-base font-bold text-varso-navy mb-1 sm:mb-1.5">
                  Contact Us
                </h3>
                <a
                  href={BRAND.phone.tel}
                  className="font-body text-xs sm:text-sm text-varso-navy/85 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit font-medium"
                >
                  Tel: {BRAND.phone.display}
                </a>
                <span className="font-body text-xs sm:text-sm text-varso-navy/80 leading-snug">
                  {BRAND.address.line1}
                </span>
                <span className="font-body text-xs sm:text-sm text-varso-navy/70 leading-snug">
                  {BRAND.address.line2}
                </span>
                <span className="font-body text-[11px] text-varso-navy/60 pt-0.5">
                  {BRAND.hours.time}
                </span>
              </div>

              {/* Column 4: Follow us */}
              <div className="flex flex-col gap-2.5">
                <h3 className="font-sans text-sm sm:text-base font-bold text-varso-navy mb-1 sm:mb-1.5">
                  Follow us
                </h3>
                <a
                  href={LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs sm:text-sm text-varso-navy/80 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit"
                >
                  Instagram
                </a>
                <a
                  href={LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs sm:text-sm text-varso-navy/80 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit"
                >
                  WhatsApp
                </a>
                <a
                  href={LINKS.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-body text-xs sm:text-sm text-varso-navy/80 hover:text-varso-navy hover:underline underline-offset-4 transition-colors w-fit"
                >
                  Google Maps
                </a>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Top Architectural Elevation Illustration — Inspired by reference */}
      <div className="w-full overflow-hidden flex justify-center items-end bg-[#FAF6EB] pt-10 sm:pt-16 lg:pt-0">
        <div className="w-full">
          <Image
            src="/images/varso1.png"
            alt="Varso House architectural illustration of entrance gates and coastal heritage residence"
            width={1600}
            height={711}
            className="w-full h-auto block select-none pointer-events-none"
            priority
          />
        </div>
      </div>

    </footer>
  );
}
