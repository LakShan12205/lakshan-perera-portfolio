"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

const processSteps = [
  {
    title: "Understand Business Flow",
    description:
      "Identify what the system must do, who will use it, and what workflows matter most."
  },
  {
    title: "Identify Sensitive Data",
    description:
      "Recognize data that needs privacy, protection, validation, or restricted access."
  },
  {
    title: "Design Access Control",
    description:
      "Plan login, protected routes, user roles, sessions, and safe access boundaries."
  },
  {
    title: "Build Secure APIs",
    description:
      "Use validation, environment variables, structured errors, and clear backend boundaries."
  },
  {
    title: "Test Edge Cases",
    description:
      "Check forms, database relations, broken flows, permissions, and real user scenarios."
  },
  {
    title: "Deploy Safely",
    description:
      "Configure production environment variables, database, storage, hosting, and safe deployment checks."
  },
  {
    title: "Maintain & Improve",
    description:
      "Fix bugs, improve features, support client requests, and keep the system stable after delivery."
  }
] as const;

function StepMarker({ index }: { index: number }) {
  return (
    <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-cyber-300/15 bg-cyber-500/10 text-cyan-100 shadow-[0_0_0_1px_rgba(67,214,255,0.06)]">
      <span className="text-sm font-semibold tracking-[0.08em]">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

function StepIcon({ index }: { index: number }) {
  const icons = [
    <path key="a" d="M6 7.5h12M6 12h8M6 16.5h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />,
    <path key="b" d="M12 4.5 6.5 7v4.8c0 3.4 2.1 6.5 5.5 7.7 3.4-1.2 5.5-4.3 5.5-7.7V7L12 4.5Z" stroke="currentColor" strokeWidth="1.6" />,
    <path key="c" d="M7.5 10V8.4a4.5 4.5 0 0 1 9 0V10M6 10h12v9H6z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />,
    <path key="d" d="M8 8.5h8M8 12h8M8 15.5h5M5.5 5.5h13v13h-13z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />,
    <path key="e" d="m8.8 12.2 2.1 2.1 4.4-4.8M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />,
    <path key="f" d="M7 16.5V8.2M12 16.5V6.5M17 16.5v-5.8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />,
    <path key="g" d="M6.5 17.5h11M8.5 14.5h7M10 11.5h4M12 5v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  ];

  return (
    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-300/12 bg-emerald-300/10 text-emerald-200">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        {icons[index]}
      </svg>
    </div>
  );
}

export function SecureDevelopmentProcessSection() {
  return (
    <SectionShell
      id="secure-development-process"
      eyebrow="Secure Development"
      title="How I Think About Secure Development"
      description="A practical workflow I follow when building business systems and cybersecurity-focused applications."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-7">
        {processSteps.map((step, index) => (
          <Reveal
            key={step.title}
            delay={index * 0.05}
            className={index === processSteps.length - 1 ? "md:col-span-2 xl:col-span-1" : undefined}
          >
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="group glass-panel relative h-full overflow-hidden rounded-[1.8rem] p-5"
            >
              <div className="absolute inset-0 rounded-[1.8rem] border border-cyan-300/0 transition duration-300 group-hover:border-cyan-300/18" />
              <div className="absolute -right-8 top-0 h-24 w-24 rounded-full bg-cyan-400/8 blur-3xl transition duration-300 group-hover:bg-cyan-400/14" />

              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <StepMarker index={index} />
                  <StepIcon index={index} />
                </div>
                <div className="mt-5 h-px w-full bg-gradient-to-r from-cyan-300/60 via-cyber-400/20 to-transparent" />
                <h3 className="mt-5 text-lg font-semibold leading-6 text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
