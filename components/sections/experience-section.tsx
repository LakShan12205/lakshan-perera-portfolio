"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type ExperienceItem = {
  role: string;
  organization: string;
  period: string;
  summary: string;
  icon: string;
};

type ExperienceProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: ExperienceItem[];
};

function ExperienceIcon({ icon }: { icon: string }) {
  if (icon === "shield") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-100" fill="none" aria-hidden="true">
        <path
          d="M12 3 5.5 5.5v5.9c0 4.4 2.8 8.4 6.5 9.9 3.7-1.5 6.5-5.5 6.5-9.9V5.5L12 3Z"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="m9.4 12.2 1.7 1.7 3.6-4.1"
          stroke="#7cf7c8"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "project") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-100" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="14" rx="2.6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 9.5h8M8 13h5" stroke="#7cf7c8" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === "signal") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-100" fill="none" aria-hidden="true">
        <path d="M6 17V13M10 17V9M14 17V11M18 17V7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  if (icon === "compass") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-100" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2 5.2-2.4Z" stroke="#7cf7c8" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-100" fill="none" aria-hidden="true">
      <path d="M7 6.5h10M7 11.5h10M7 16.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="4.5" y="4" width="15" height="16" rx="2.4" stroke="#7cf7c8" strokeWidth="1.4" />
    </svg>
  );
}

export function ExperienceSection({ experience }: { experience: ExperienceProps }) {
  return (
    <SectionShell
      id="experience"
      eyebrow={experience.eyebrow}
      title={experience.title}
      description={experience.description}
    >
      <div className="grid gap-6 xl:grid-cols-[0.72fr_1.28fr]">
        <Reveal className="glass-panel relative overflow-hidden rounded-[2rem] p-7 sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.08),transparent_44%),linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))]" />
          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyber-300">
              Journey Snapshot
            </p>
            <h3 className="mt-5 text-2xl font-semibold text-white">Learning, building, and moving toward secure delivery.</h3>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              This timeline creates a clearer bridge between academic foundations, SOC exposure, project delivery, and the kind of application security work I want to grow into.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
              <div className="rounded-[1.35rem] border border-white/10 bg-slate-950/45 p-4">
                <p className="text-base font-semibold text-white">Cybersecurity + Development</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Combining defense-oriented thinking with practical product and system building.
                </p>
              </div>
              <div className="rounded-[1.35rem] border border-cyan-300/12 bg-cyan-400/10 p-4">
                <p className="text-base font-semibold text-cyan-50">Current Direction</p>
                <p className="mt-2 text-sm leading-6 text-cyan-100/85">
                  Application security, secure business systems, SOC growth, and stronger real-world delivery.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="relative space-y-6 before:absolute before:left-[23px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-gradient-to-b before:from-cyan-300/40 before:via-cyan-300/16 before:to-transparent">
          {experience.items.map((item, index) => (
            <Reveal key={`${item.role}-${item.organization}`} delay={index * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="group relative pl-14"
              >
                <div className="absolute left-0 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-300/15 bg-cyan-400/10 ring-1 ring-white/5 shadow-[0_0_18px_rgba(67,214,255,0.12)]">
                  <ExperienceIcon icon={item.icon} />
                </div>

                <div className="glass-panel rounded-[1.85rem] p-6 transition duration-300 group-hover:border-cyan-300/18 group-hover:shadow-[0_22px_52px_rgba(2,7,17,0.34),0_0_0_1px_rgba(67,214,255,0.08)] sm:p-7">
                  <div className="flex flex-col gap-3 border-b border-white/10 pb-5 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">{item.period}</p>
                      <h3 className="mt-3 text-xl font-semibold text-white">{item.role}</h3>
                      <p className="mt-2 text-sm text-cyber-300">{item.organization}</p>
                    </div>
                    <span className="inline-flex self-start rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                      Milestone
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-300">{item.summary}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
