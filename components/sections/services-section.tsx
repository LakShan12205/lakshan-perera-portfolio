"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type Service = {
  title: string;
  description: string;
  bullets: string[];
  icon: string;
};

type ServicesProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: Service[];
  ctaText: string;
  ctaButton: { label: string; href: string };
};

function ServiceIcon({ icon }: { icon: string }) {
  if (icon === "code") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyber-300" fill="none" aria-hidden="true">
        <path
          d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5 10.5 19"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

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
          stroke="#7cf7c8"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (icon === "dashboard") {
    return (
      <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyber-300" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="7" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13" y="4" width="7" height="4" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        <rect x="13" y="10" width="7" height="10" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        <rect x="4" y="13" width="7" height="7" rx="1.8" stroke="#7cf7c8" strokeWidth="1.6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyber-300" fill="none" aria-hidden="true">
      <path
        d="M12 6.5v5l3 1.8M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ServicesSection({ services }: { services: ServicesProps }) {
  return (
    <SectionShell
      id="services"
      eyebrow={services.eyebrow}
      title="Services I Can Build"
      description="Practical web and security-focused solutions for small businesses, professionals, and learning projects."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {services.items.map((service, index) => (
          <Reveal key={service.title} delay={index * 0.08}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="group glass-panel relative h-full overflow-hidden rounded-[2rem] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02)),linear-gradient(135deg,rgba(47,125,246,0.08),rgba(67,214,255,0.04)_52%,rgba(124,247,200,0.02))] p-7"
            >
              <div className="absolute inset-0 rounded-[2rem] border border-cyber-400/0 transition duration-300 group-hover:border-cyber-400/25" />
              <div className="absolute -right-10 top-2 h-28 w-28 rounded-full bg-cyan-400/8 blur-3xl transition duration-300 group-hover:bg-cyan-400/16" />

              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyber-300/15 bg-cyber-500/10 ring-1 ring-white/5">
                    <ServiceIcon icon={service.icon} />
                  </div>
                  <span className="rounded-full border border-cyan-300/12 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
                    Client-Focused
                  </span>
                </div>

                <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
                  Service Area
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-300">{service.description}</p>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Deliverables / Best For
                  </p>
                </div>
                <div className="mt-4 space-y-3">
                {service.bullets.map((bullet) => (
                  <div
                    key={bullet}
                    className="rounded-2xl border border-cyber-400/10 bg-slate-950/40 px-4 py-3 text-sm text-slate-200"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(124,247,200,0.55)]" />
                      <span>{bullet}</span>
                    </span>
                  </div>
                ))}
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.18} className="mt-8">
        <div className="glass-panel rounded-[2rem] bg-[linear-gradient(135deg,rgba(47,125,246,0.08),rgba(67,214,255,0.03)_46%,rgba(124,247,200,0.025))] p-6 sm:p-7">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
                Next Step
              </p>
              <p className="mt-3 text-lg leading-8 text-slate-100">
                Need a secure website, dashboard, or portfolio? Let&apos;s build something practical.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={services.ctaButton.href}
                className="inline-flex items-center justify-center rounded-full bg-cyber-500 px-6 py-3 text-sm font-semibold text-white shadow-glow-soft transition hover:-translate-y-0.5 hover:bg-cyber-400"
              >
                {services.ctaButton.label}
              </a>
              <a
                href="#projects"
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:-translate-y-0.5 hover:border-cyber-400/30 hover:bg-white/10"
              >
                View Projects
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}
