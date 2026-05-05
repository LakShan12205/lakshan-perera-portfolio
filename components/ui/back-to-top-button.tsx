"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function BackToTopButton() {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);

      setIsVisible(scrollY > 300);
      setProgress(Math.min(scrollY / maxScroll, 1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  };

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={scrollToTop}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
          whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-[18px] right-[18px] z-[9999] inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/55 bg-[rgba(8,18,36,0.95)] text-[#67e8f9] shadow-[0_0_18px_rgba(34,211,238,0.35),0_18px_34px_rgba(2,7,17,0.42)] backdrop-blur-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/55 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 hover:border-cyan-200/80 hover:bg-[rgba(10,24,46,0.98)] hover:shadow-[0_0_26px_rgba(34,211,238,0.48),0_20px_36px_rgba(2,7,17,0.48)] sm:bottom-[28px] sm:right-[28px] sm:h-[52px] sm:w-[52px]"
        >
          <svg
            viewBox="0 0 48 48"
            className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="rgba(148, 163, 184, 0.18)"
              strokeWidth="1.5"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="rgba(103,232,249,0.95)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-150"
            />
          </svg>

          <span className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_30%_20%,rgba(103,232,249,0.26),transparent_58%)] opacity-70 transition duration-300 group-hover:opacity-100" />

          <svg viewBox="0 0 24 24" className="relative z-10 h-[22px] w-[22px] sm:h-6 sm:w-6" fill="none" aria-hidden="true">
            <path
              d="m7.5 13.5 4.5-4.5 4.5 4.5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M12 9.2V16.5"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
