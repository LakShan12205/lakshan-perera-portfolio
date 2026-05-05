"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type AboutStat = {
  value: string;
  label: string;
};

type SummaryCard = {
  title: string;
  value: string;
  detail: string;
  accent: string;
};

type SocialLink = {
  label: string;
  href: string;
};

type About = {
  eyebrow: string;
  title: string;
  description: string;
  roleLine: string;
  intro: string;
  profileText: string;
  profileImage: string;
  status: string;
  qualities: string[];
  summaryCards: SummaryCard[];
  stats: AboutStat[];
  socialLinks: SocialLink[];
};

const currentFocus = [
  "Application Security",
  "Secure Full-Stack Systems",
  "SOC Monitoring",
  "AI for Cybersecurity"
];

const itemEase = [0.22, 1, 0.36, 1] as const;

function SocialIcon({ label }: { label: string }) {
  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M9 18c-4 1.2-4-2-5.5-2.5M14.5 20v-3.1a2.7 2.7 0 0 0-.8-2.1c2.6-.3 5.3-1.3 5.3-5.8a4.6 4.6 0 0 0-1.2-3.1 4.2 4.2 0 0 0-.1-3.1s-1-.3-3.2 1.2a11.1 11.1 0 0 0-5.8 0C6.5 2.5 5.5 2.8 5.5 2.8a4.2 4.2 0 0 0-.1 3.1A4.6 4.6 0 0 0 4.2 9c0 4.5 2.7 5.5 5.3 5.8a2.7 2.7 0 0 0-.8 2.1V20"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M8 10v8M8 6.5v.1M12.5 18V13.6c0-1.5 1.2-2.6 2.7-2.6s2.8 1.1 2.8 2.6V18M5 18h14"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="4.5" y="4.5" width="15" height="15" rx="3" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
      <path
        d="M4.5 7.5 12 13l7.5-5.5M5.5 19h13a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-13a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccentBadge({ accent }: { accent: string }) {
  const tone =
    accent === "green"
      ? "text-emerald-200 border-emerald-300/15 bg-emerald-300/10"
      : accent === "cyan"
        ? "text-cyan-100 border-cyan-300/15 bg-cyan-400/10"
        : accent === "violet"
          ? "text-violet-100 border-violet-300/15 bg-violet-400/10"
          : "text-cyber-100 border-cyber-300/15 bg-cyber-500/10";

  return (
    <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${tone}`}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path
          d="M12 4.5 5.5 8v8L12 19.5 18.5 16V8L12 4.5Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m9.3 11.8 1.7 1.7 3.7-4.1"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function AboutSection({ about }: { about: About }) {
  const [imageError, setImageError] = useState(false);

  return (
    <SectionShell
      id="about"
      eyebrow={about.eyebrow}
      title="Professional Profile Dashboard"
      description="A fast, structured view of my education, internship exposure, secure development direction, and real project delivery."
    >
      <div className="grid gap-6 xl:grid-cols-[0.98fr_1.02fr]">
        <Reveal>
          <motion.article
            whileHover={{ y: -4 }}
            transition={{ duration: 0.26, ease: itemEase }}
            className="glass-panel relative overflow-hidden rounded-[2rem] p-7 sm:p-8"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(67,214,255,0.14),transparent_26%),radial-gradient(circle_at_bottom_left,rgba(124,247,200,0.08),transparent_24%)]" />

            <div className="relative">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full border border-cyan-300/18 bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.18),rgba(3,7,17,0.94)_70%)] p-1.5 shadow-[0_0_0_1px_rgba(67,214,255,0.08),0_0_38px_rgba(47,125,246,0.16)]">
                  <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-slate-950">
                    {imageError ? (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.16),rgba(2,7,17,0.96)_70%)] text-xl font-semibold text-cyan-100">
                        LP
                      </div>
                    ) : (
                      <Image
                        src={about.profileImage}
                        alt="Lakshan Perera profile"
                        fill
                        className="object-cover"
                        onError={() => setImageError(true)}
                      />
                    )}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                      {about.status}
                    </span>
                    <span className="rounded-full border border-cyan-300/12 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/85">
                      Identity
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-semibold text-white">Lakshan Perera</h3>
                  <p className="mt-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyber-300/90">
                    {about.roleLine}
                  </p>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{about.intro}</p>
                </div>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {about.qualities.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.42, delay: index * 0.04, ease: itemEase }}
                    className="rounded-[1.2rem] border border-white/10 bg-slate-950/45 px-4 py-3 text-sm text-slate-200"
                  >
                    <span className="inline-flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(124,247,200,0.45)]" />
                      <span>{item}</span>
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100/80">
                  Current Focus
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {currentFocus.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-cyan-300/12 bg-cyan-400/10 px-3 py-2 text-[12px] font-medium text-cyan-100/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                {about.socialLinks.map((link) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                    whileHover={{ y: -2, scale: 1.02 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-cyber-300/15 bg-cyber-500/10 text-cyber-100 transition hover:border-cyber-300/25 hover:bg-cyber-500/16"
                    aria-label={link.label}
                  >
                    <SocialIcon label={link.label} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.article>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {about.summaryCards.map((card, index) => (
            <Reveal key={card.title} delay={index * 0.06}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ duration: 0.26, ease: itemEase }}
                className="glass-panel group relative h-full overflow-hidden rounded-[1.75rem] p-6"
              >
                <div className="absolute inset-0 rounded-[1.75rem] border border-cyan-300/0 transition duration-300 group-hover:border-cyan-300/16" />
                <div className="absolute -right-8 top-0 h-24 w-24 rounded-full bg-cyan-400/8 blur-3xl transition duration-300 group-hover:bg-cyan-400/14" />
                <div className="relative">
                  <AccentBadge accent={card.accent} />
                  <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    {card.title}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{card.value}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{card.detail}</p>
                </div>
              </motion.article>
            </Reveal>
          ))}

          <Reveal delay={0.18} className="sm:col-span-2">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.26, ease: itemEase }}
              className="glass-panel relative overflow-hidden rounded-[1.9rem] p-6"
            >
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(47,125,246,0.08),rgba(67,214,255,0.03)_48%,rgba(124,247,200,0.025))]" />
              <div className="relative">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-100/80">
                  Profile Snapshot
                </p>
                <div className="mt-5 grid gap-4 md:grid-cols-4">
                  {about.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[1.35rem] border border-white/10 bg-slate-950/45 p-4"
                    >
                      <p className="text-lg font-semibold text-white">{stat.value}</p>
                      <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-slate-400">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </SectionShell>
  );
}
