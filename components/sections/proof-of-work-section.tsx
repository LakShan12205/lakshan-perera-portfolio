"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

const proofItems = [
  {
    title: "Real Client System Delivered",
    description:
      "Designed, developed, deployed, and handed over an Office Workstation Inventory Management System.",
    accent: "blue"
  },
  {
    title: "Currently Maintaining",
    description:
      "Continue to support improvements, bug fixes, feature updates, and deployment stability.",
    accent: "cyan"
  },
  {
    title: "SOC Exposure",
    description:
      "Hands-on learning around SIEM, EDR, NDR, alert monitoring, and threat analysis workflows.",
    accent: "green"
  },
  {
    title: "Secure Development Mindset",
    description:
      "Build with authentication, protected routes, environment security, and privacy-aware handling.",
    accent: "emerald"
  }
] as const;

function ProofIcon({ accent }: { accent: (typeof proofItems)[number]["accent"] }) {
  const tone =
    accent === "green" || accent === "emerald"
      ? "text-emerald-200 border-emerald-300/15 bg-emerald-300/10"
      : accent === "cyan"
        ? "text-cyan-100 border-cyan-300/15 bg-cyan-400/10"
        : "text-cyber-100 border-cyber-300/15 bg-cyber-500/10";

  return (
    <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${tone}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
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
    </div>
  );
}

export function ProofOfWorkSection() {
  return (
    <SectionShell
      id="proof-of-work"
      eyebrow="Proof of Work"
      title="Proof of Work"
      description="Real projects, security exposure, and practical delivery that show how I work."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {proofItems.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.06}>
            <motion.article
              whileHover={{ y: -5 }}
              transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
              className="group glass-panel relative h-full overflow-hidden rounded-[1.9rem] p-6"
            >
              <div className="absolute inset-0 rounded-[1.9rem] border border-cyber-400/0 transition duration-300 group-hover:border-cyber-400/20" />
              <div className="absolute -right-8 top-0 h-24 w-24 rounded-full bg-cyan-400/8 blur-3xl transition duration-300 group-hover:bg-cyan-400/14" />

              <div className="relative">
                <ProofIcon accent={item.accent} />
                <div className="mb-5 mt-6 h-px w-full bg-gradient-to-r from-cyan-300/60 via-cyber-400/25 to-transparent" />
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
                  Proof Point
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
