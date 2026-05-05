"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";

type TrustCard = {
  title: string;
  description: string;
  icon: string;
};

function TrustIcon({ icon }: { icon: TrustCard["icon"] }) {
  if (icon === "shield") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyber-300" fill="none" aria-hidden="true">
        <path
          d="M12 3 5.5 5.5v5.9c0 4.4 2.8 8.4 6.5 9.9 3.7-1.5 6.5-5.5 6.5-9.9V5.5L12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="m9.4 12.2 1.7 1.7 3.6-4.1"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "briefcase") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyber-300" fill="none" aria-hidden="true">
        <path
          d="M8 7.5V6a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 6v1.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <rect x="4" y="7.5" width="16" height="11.5" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4 12h16" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }

  if (icon === "signal") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyber-300" fill="none" aria-hidden="true">
        <path d="M6 17V13M10 17V9M14 17V11M18 17V7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="18" cy="7" r="1.4" fill="#7cf7c8" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyber-300" fill="none" aria-hidden="true">
      <path
        d="M19 8a7 7 0 1 0 1.5 7"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M19 4.5V8h-3.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 9.5v2.5l1.8 1.8"
        stroke="#7cf7c8"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TrustCardsSection({ cards }: { cards: TrustCard[] }) {
  return (
    <section className="container-shell pb-10 pt-6 sm:pb-12 lg:pt-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200/85">Quick Highlights</p>
          <h2 className="mt-3 text-2xl font-semibold text-white sm:text-[2rem]">
            A faster first scan of what I build and where I am heading.
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-300">
          This row is designed to improve the scroll rhythm after the hero and help recruiters or clients understand my direction in seconds.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card, index) => (
          <Reveal key={card.title} delay={index * 0.08}>
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="group glass-panel relative h-full overflow-hidden rounded-[1.9rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.025)),linear-gradient(135deg,rgba(47,125,246,0.06),rgba(67,214,255,0.035)_45%,rgba(124,247,200,0.03))] p-6"
            >
              <div className="absolute inset-0 rounded-[1.9rem] border border-cyber-400/0 transition duration-300 group-hover:border-cyber-400/25" />
              <div className="absolute -right-8 top-0 h-24 w-24 rounded-full bg-cyber-500/10 blur-2xl transition duration-300 group-hover:bg-cyber-500/20" />

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyber-300/15 bg-cyber-500/10 ring-1 ring-white/5">
                <TrustIcon icon={card.icon} />
              </div>

              <div className="mb-5 mt-6 h-px w-full bg-gradient-to-r from-cyan-300/60 via-cyber-400/25 to-transparent" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">Highlight</p>
              <h3 className="mt-3 text-xl font-semibold text-white">{card.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-slate-300">{card.description}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
