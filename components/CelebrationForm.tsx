"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { OCCASIONS } from "@/lib/content";

interface CelebrationFormProps {
  isOpen: boolean;
  onClose: () => void;
  presetOccasion?: string;
}

export function CelebrationForm({ isOpen, onClose, presetOccasion = "Private dinners" }: CelebrationFormProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [occasion, setOccasion] = useState(presetOccasion);
  const [date, setDate] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [notes, setNotes] = useState("");
  const [contactMethod, setContactMethod] = useState("WhatsApp");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (presetOccasion) {
      setOccasion(presetOccasion);
    }
  }, [presetOccasion]);

  // Focus trap and Escape key listener
  useEffect(() => {
    if (!isOpen) {
      setSubmitted(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          id="enquiry-modal"
          className="fixed inset-0 z-drawer flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
        >
          {/* Dimmer Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-varso-navy-deep/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Card */}
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.96, y: shouldReduceMotion ? 0 : 15 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-[720px] max-h-[90dvh] overflow-y-auto bg-varso-ivory-elevated border border-varso-navy/15 rounded-xs p-6 sm:p-10 lg:p-12 shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 sm:top-8 sm:right-8 w-9 h-9 flex items-center justify-center border border-varso-navy/20 rounded-xs text-varso-navy hover:bg-varso-ceramic transition-colors"
              aria-label="Close celebration enquiry modal"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            {!submitted ? (
              <div>
                {/* Header */}
                <div className="mb-8 pr-10">
                  <span className="font-grotesk text-[10px] font-semibold tracking-widest uppercase text-varso-brass mb-2 block">
                    PLAN A GATHERING
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl lg:text-[2.5rem] font-normal leading-tight text-varso-navy mb-3" id="enquiry-modal-title">
                    Tell us about your celebration.
                  </h3>
                  <p className="font-body text-sm font-light leading-relaxed text-varso-navy/70">
                    Share your vision with our hospitality team. We curate every menu, seating arrangement, and timing with care.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 sm:gap-6">
                  {/* Row 1: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="enquiry-name" className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="enquiry-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        placeholder="e.g. Ananya Mehta"
                        className="w-full px-4 py-3 bg-varso-ivory border border-varso-navy/20 rounded-xs text-varso-navy font-body text-sm focus:outline-none focus:border-varso-brass focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="enquiry-phone" className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="enquiry-phone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 bg-varso-ivory border border-varso-navy/20 rounded-xs text-varso-navy font-body text-sm focus:outline-none focus:border-varso-brass focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email & Occasion */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="enquiry-email" className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="enquiry-email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        placeholder="ananya@example.com"
                        className="w-full px-4 py-3 bg-varso-ivory border border-varso-navy/20 rounded-xs text-varso-navy font-body text-sm focus:outline-none focus:border-varso-brass focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="enquiry-occasion" className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                        Occasion Type *
                      </label>
                      <select
                        id="enquiry-occasion"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        required
                        className="w-full px-4 py-3 bg-varso-ivory border border-varso-navy/20 rounded-xs text-varso-navy font-body text-sm focus:outline-none focus:border-varso-brass focus:bg-white transition-colors"
                      >
                        {OCCASIONS.map((occ) => (
                          <option key={occ.slug} value={occ.name}>
                            {occ.name}
                          </option>
                        ))}
                        <option value="Other Celebration">Other Gathering</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Preferred Date & Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="enquiry-date" className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        id="enquiry-date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full px-4 py-3 bg-varso-ivory border border-varso-navy/20 rounded-xs text-varso-navy font-body text-sm focus:outline-none focus:border-varso-brass focus:bg-white transition-colors"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="enquiry-guests" className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                        Approximate Guest Count
                      </label>
                      <input
                        type="number"
                        id="enquiry-guests"
                        min="2"
                        max="150"
                        value={guestCount}
                        onChange={(e) => setGuestCount(e.target.value)}
                        placeholder="e.g. 18 or 50"
                        className="w-full px-4 py-3 bg-varso-ivory border border-varso-navy/20 rounded-xs text-varso-navy font-body text-sm focus:outline-none focus:border-varso-brass focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 4: Gathering Notes */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="enquiry-notes" className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                      Tell us about your gathering
                    </label>
                    <textarea
                      id="enquiry-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share specific spaces preferred (courtyard, verandah, parlour), dietary requests (Jain variants, etc.), or timing thoughts..."
                      className="w-full px-4 py-3 bg-varso-ivory border border-varso-navy/20 rounded-xs text-varso-navy font-body text-sm focus:outline-none focus:border-varso-brass focus:bg-white transition-colors resize-y min-h-[90px]"
                    />
                  </div>

                  {/* Row 5: Preferred Contact Method */}
                  <div className="flex flex-col gap-2 pt-1">
                    <span className="font-grotesk text-xs font-semibold uppercase tracking-wider text-varso-navy">
                      Preferred Contact Method
                    </span>
                    <div className="flex flex-wrap items-center gap-6">
                      {["WhatsApp", "Phone Call", "Email"].map((method) => (
                        <label key={method} className="inline-flex items-center gap-2 cursor-pointer font-body text-sm text-varso-navy">
                          <input
                            type="radio"
                            name="contactMethod"
                            value={method}
                            checked={contactMethod === method}
                            onChange={() => setContactMethod(method)}
                            className="text-varso-brass focus:ring-varso-brass"
                          />
                          <span>{method}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="mt-3 w-full py-3.5 px-6 bg-varso-navy text-varso-ivory font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy hover:bg-varso-navy-deep hover:border-varso-brass hover:text-white transition-all shadow-md"
                    id="enquiry-submit-btn"
                  >
                    <span>Send Celebration Enquiry</span>
                  </button>
                </form>
              </div>
            ) : (
              /* Success State */
              <div className="flex flex-col items-center text-center py-6 sm:py-8" aria-live="polite">
                <div className="relative w-16 h-16 rounded-xs overflow-hidden mb-6 shadow-md border border-varso-navy/15 flex-shrink-0">
                  <Image
                    src="/images/varso_logo.jpg"
                    alt="Varso House logo"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl text-varso-navy font-normal mb-3">
                  We look forward to welcoming you.
                </h3>
                <p className="font-body text-sm font-light text-varso-navy/70 leading-relaxed max-w-[480px] mb-8">
                  Thank you for considering Varso for your celebration. Our team will be in touch to help shape an occasion worth remembering.
                </p>

                {/* Summary Box */}
                <div className="w-full max-w-[480px] bg-varso-ceramic/70 border border-varso-navy/10 rounded-xs p-5 mb-8 flex flex-col gap-3 font-grotesk text-xs text-left">
                  <div className="flex justify-between border-b border-varso-navy/10 pb-2">
                    <span className="text-varso-navy/60 uppercase">Name</span>
                    <span className="font-semibold text-varso-navy">{name}</span>
                  </div>
                  <div className="flex justify-between border-b border-varso-navy/10 pb-2">
                    <span className="text-varso-navy/60 uppercase">Occasion</span>
                    <span className="font-semibold text-varso-navy">{occasion}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-varso-navy/60 uppercase">Contact via</span>
                    <span className="font-semibold text-varso-navy">{contactMethod} ({phone || email})</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-8 py-3 bg-varso-navy text-varso-ivory font-grotesk text-xs font-semibold uppercase tracking-wider rounded-xs border border-varso-navy hover:bg-varso-navy-deep hover:border-varso-brass transition-all"
                >
                  <span>Close Window</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
