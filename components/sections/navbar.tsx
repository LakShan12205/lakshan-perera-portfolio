"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type NavbarProps = {
  navItems: NavItem[];
};

export function Navbar({ navItems }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#hero");
  const [hasScrolled, setHasScrolled] = useState(false);

  const allSections = useMemo(
    () => [{ label: "Home", href: "#hero" }, ...navItems],
    [navItems]
  );

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setHasScrolled(scrollY > 16);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = allSections
      .map((item) => document.getElementById(item.href.replace("#", "")))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(`#${visibleEntry.target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.2, 0.4, 0.6]
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [allSections]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className={`sticky top-0 z-[1000] w-full border-b backdrop-blur-[16px] transition-all duration-300 ${
        hasScrolled
          ? "border-white/10 bg-[rgba(3,7,18,0.9)] shadow-[0_14px_34px_rgba(2,7,17,0.28)]"
          : "border-white/8 bg-[rgba(3,7,18,0.82)]"
      }`}
    >
      <div className="container-shell">
        <div className="flex min-h-[72px] items-center justify-between gap-4">
          <a
            href="#hero"
            className="rounded-full border border-white/5 bg-white/[0.03] px-4 py-2 text-sm font-semibold uppercase tracking-[0.3em] text-white transition hover:border-cyber-300/20 hover:bg-white/[0.05]"
          >
            Lakshan Perera
          </a>

          <nav className="hidden items-center gap-4 lg:flex">
            {allSections.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-2 text-[1rem] transition ${
                    isActive
                      ? "border border-cyber-300/20 bg-cyber-500/10 text-cyber-100"
                      : "border border-transparent text-slate-300 hover:border-cyber-300/10 hover:bg-white/[0.04] hover:text-cyber-300"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded-full border border-cyber-400/20 bg-cyber-500/10 px-4 py-2 text-[0.95rem] font-medium text-cyber-300 transition hover:-translate-y-0.5 hover:border-cyber-300/40 hover:bg-cyber-500/20 sm:inline-flex"
            >
              Let&apos;s Talk
            </a>

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-slate-200 transition hover:border-cyber-300/20 hover:text-cyber-300 lg:hidden"
            >
              <span className="relative h-4 w-5">
                <span
                  className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition ${
                    isOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition ${
                    isOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition ${
                    isOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/5 lg:hidden"
            >
              <div className="flex flex-col gap-2 pb-4">
                {allSections.map((item) => {
                  const isActive = activeSection === item.href;
                  return (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`rounded-2xl px-4 py-3 text-sm transition ${
                        isActive
                          ? "border border-cyber-300/20 bg-cyber-500/10 text-cyber-100"
                          : "border border-white/5 bg-white/[0.03] text-slate-300 hover:border-cyber-300/10 hover:text-cyber-300"
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 inline-flex justify-center rounded-2xl bg-cyber-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyber-400"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
