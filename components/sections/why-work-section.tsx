"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type WhyWorkItem = {
  title: string;
  description: string;
  icon: string;
};

type WhyWorkProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: WhyWorkItem[];
};

function WhyWorkIcon({ icon }: { icon: string }) {
  if (icon === "shield") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <path d="M12 3 5.5 5.5v5.9c0 4.4 2.8 8.4 6.5 9.9 3.7-1.5 6.5-5.5 6.5-9.9V5.5L12 3Z" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }

  if (icon === "message") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <path d="M7 17.5 4.5 19V7a2.5 2.5 0 0 1 2.5-2.5h10A2.5 2.5 0 0 1 19.5 7v8A2.5 2.5 0 0 1 17 17.5H7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }

  if (icon === "document") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <path d="M7 6.5h10M7 11.5h10M7 16.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="4.5" y="4" width="15" height="16" rx="2.4" stroke="#7cf7c8" strokeWidth="1.4" />
      </svg>
    );
  }

  if (icon === "target") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="3.5" stroke="#7cf7c8" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="1.4" fill="#7cf7c8" />
      </svg>
    );
  }

  if (icon === "signal") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <path d="M6 17V13M10 17V9M14 17V11M18 17V7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 9.5h8M8 13h5" stroke="#7cf7c8" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function WhyWorkSection({ trust }: { trust: WhyWorkProps }) {
  return (
    <SectionShell
      id="why-work"
      eyebrow={trust.eyebrow}
      title={trust.title}
      description={trust.description}
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {trust.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06}>
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="group glass-panel relative h-full overflow-hidden rounded-[1.85rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02)),linear-gradient(135deg,rgba(47,125,246,0.05),rgba(67,214,255,0.03)_44%,rgba(124,247,200,0.02))] p-6"
            >
              <div className="absolute inset-0 rounded-[1.85rem] border border-cyan-300/0 transition duration-300 group-hover:border-cyan-300/18" />
              <div className="absolute -right-10 top-0 h-28 w-28 rounded-full bg-cyan-400/8 blur-3xl transition duration-300 group-hover:bg-cyan-400/14" />

              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-400/10 ring-1 ring-white/5">
                  <WhyWorkIcon icon={item.icon} />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
                  Trust Signal
                </p>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
