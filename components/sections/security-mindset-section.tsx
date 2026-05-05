"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type SecurityMindset = {
  eyebrow: string;
  title: string;
  description: string;
  items: { title: string; copy: string; icon: string }[];
};

function SecurityIcon({ icon }: { icon: string }) {
  if (icon === "lock") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-emerald-200" fill="none" aria-hidden="true">
        <path d="M7.5 10V8.2a4.5 4.5 0 0 1 9 0V10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <rect x="5.5" y="10" width="13" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }

  if (icon === "check") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="m8.8 12.2 2.1 2.1 4.4-4.8" stroke="#7cf7c8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (icon === "shield") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <path d="M12 3 5.5 5.5v5.9c0 4.4 2.8 8.4 6.5 9.9 3.7-1.5 6.5-5.5 6.5-9.9V5.5L12 3Z" stroke="currentColor" strokeWidth="1.6" />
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

  if (icon === "users") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
        <path d="M7.5 15.5c-1.7.4-3 1.3-3 2.5M16.5 15.5c1.7.4 3 1.3 3 2.5M9 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM15 14a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
      <path d="M6 6.5h12M8.2 12h7.6M9.8 17.5h4.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="4.5" y="4" width="15" height="16" rx="2.4" stroke="#7cf7c8" strokeWidth="1.4" />
    </svg>
  );
}

export function SecurityMindsetSection({ items }: { items: SecurityMindset }) {
  return (
    <SectionShell
      id="security"
      eyebrow={items.eyebrow}
      title={items.title}
      description={items.description}
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06} className={index === 0 ? "xl:col-span-2" : undefined}>
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`group glass-panel relative h-full overflow-hidden rounded-[1.9rem] p-6 ${
                index === 0
                  ? "bg-[linear-gradient(135deg,rgba(124,247,200,0.08),rgba(67,214,255,0.03)_45%,rgba(47,125,246,0.03))]"
                  : "bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02)),linear-gradient(135deg,rgba(124,247,200,0.04),rgba(67,214,255,0.03)_54%,rgba(47,125,246,0.02))]"
              }`}
            >
              <div className="absolute inset-0 rounded-[1.9rem] border border-emerald-300/0 transition duration-300 group-hover:border-emerald-300/18" />
              <div className="absolute -right-10 top-0 h-28 w-28 rounded-full bg-emerald-300/6 blur-3xl transition duration-300 group-hover:bg-emerald-300/12" />

              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emerald-300/15 bg-emerald-300/10 ring-1 ring-white/5">
                  <SecurityIcon icon={item.icon} />
                </div>
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-200/80">
                  What I Bring
                </p>
                <h3 className="mt-3 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.copy}</p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
