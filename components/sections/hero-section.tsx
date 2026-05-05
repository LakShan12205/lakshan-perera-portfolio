"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionBadge } from "@/components/ui/section-badge";

type HeroButton = {
  label: string;
  href?: string;
  external?: boolean;
  variant?: string;
  disabled?: boolean;
};

type HeroProps = {
  name: string;
  badgeLabel: string;
  title: string;
  subtitle: string;
  focus: string;
  status: string;
  profileImage: string;
  description: string;
  buttons: HeroButton[];
  stats: { label: string; value: string }[];
};

const roleLine =
  "Cybersecurity Undergraduate | SOC Analyst Intern | Cybersecurity-Focused Web Developer";

const dashboardItems = [
  { label: "Secure Build Mode", value: "Active", tone: "cyan" },
  { label: "Client System", value: "Maintained", tone: "green" },
  { label: "SOC Exposure", value: "SIEM / EDR / NDR", tone: "blue" },
  { label: "AppSec Direction", value: "Focused", tone: "green" }
] as const;

export function HeroSection({ hero }: { hero: HeroProps }) {
  const [imageError, setImageError] = useState(false);

  const linkedinHref = useMemo(
    () => hero.buttons.find((button) => button.label.toLowerCase().includes("linkedin"))?.href,
    [hero.buttons]
  );

  const contactHref = useMemo(
    () => hero.buttons.find((button) => button.label.toLowerCase().includes("contact"))?.href ?? "#contact",
    [hero.buttons]
  );

  const actions = [
    {
      label: "View Client Project",
      href: "#featured-case-study",
      primary: true
    },
    {
      label: "Download CV",
      href: "/Kavindu-Lakshan-CV.pdf",
      external: true,
      rel: "noopener noreferrer"
    },
    {
      label: "LinkedIn",
      href: linkedinHref,
      external: true
    },
    {
      label: "Contact Me",
      href: contactHref
    }
  ];

  return (
    <section id="hero" className="relative py-8 sm:py-12 lg:py-14">
      <div className="container-shell relative z-10">
        <div className="mx-auto grid w-full max-w-[1280px] items-center gap-12 lg:min-h-[calc(100vh-9.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(500px,560px)] lg:gap-14">
          <Reveal className="relative w-full max-w-[660px]">
            <div className="relative z-10">
              <SectionBadge label={hero.badgeLabel} />

              <div className="glass-panel mt-6 rounded-[1.75rem] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/18 bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.16),rgba(3,7,17,0.94)_70%)] p-1.5 shadow-[0_0_0_1px_rgba(67,214,255,0.08),0_0_36px_rgba(47,125,246,0.16)]">
                    <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-slate-950">
                      {imageError ? (
                        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.15),rgba(2,7,17,0.96)_70%)] text-xl font-semibold text-cyan-100">
                          LP
                        </div>
                      ) : (
                        <Image
                          src={hero.profileImage}
                          alt="Lakshan Perera profile"
                          fill
                          className="object-cover"
                          onError={() => setImageError(true)}
                          priority
                        />
                      )}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <p className="text-lg font-semibold text-white sm:text-[1.15rem]">{hero.name}</p>
                      <span className="inline-flex rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">
                        {hero.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-slate-300">{roleLine}</p>
                    <p className="mt-2 text-sm text-cyan-100/90">{hero.focus}</p>
                  </div>
                </div>
              </div>

              <p className="mt-7 text-sm font-semibold uppercase tracking-[0.22em] text-cyber-300/90 sm:text-base">
                Secure Web Development • Application Security • Client Systems
              </p>
              <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-[4rem] lg:leading-[1.03] xl:text-[4.3rem]">
                {hero.title}
              </h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{hero.subtitle}</p>

              <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {actions.map((button) => {
                  const isDisabled = !button.href;

                  return isDisabled ? (
                    <span
                      key={button.label}
                      aria-disabled="true"
                      className="inline-flex min-h-[50px] w-full cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-500"
                    >
                      {button.label}
                    </span>
                  ) : (
                    <a
                      key={button.label}
                      href={button.href}
                      target={button.external ? "_blank" : undefined}
                      rel={button.external ? button.rel ?? "noreferrer" : undefined}
                      className={`inline-flex min-h-[50px] w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                        button.primary
                          ? "bg-cyber-500 text-white shadow-glow-soft hover:-translate-y-0.5 hover:bg-cyber-400"
                          : "border border-cyber-300/15 bg-cyber-500/10 text-cyber-100 hover:border-cyber-300/35 hover:bg-cyber-500/18"
                      }`}
                    >
                      {button.label}
                    </a>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap gap-3">
                {hero.stats.map((stat, index) => (
                  <Reveal
                    key={stat.label}
                    delay={0.12 + index * 0.08}
                    className="glass-panel rounded-full px-4 py-3"
                  >
                    <p className="whitespace-nowrap text-sm font-semibold text-slate-100 sm:text-[0.95rem]">
                      {stat.value}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative z-10 mx-auto w-full max-w-[560px] lg:mx-0 lg:justify-self-end">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[2.4rem] border border-cyber-300/15 bg-[linear-gradient(180deg,rgba(8,16,30,0.96),rgba(3,7,18,0.98))] p-5 shadow-[0_22px_70px_rgba(2,7,17,0.44)] sm:p-6"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(67,214,255,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(124,247,200,0.08),transparent_24%)]" />
              <motion.div
                className="pointer-events-none absolute left-1/2 top-8 h-32 w-44 -translate-x-1/2 rounded-full bg-cyan-400/10 blur-[90px]"
                animate={{ opacity: [0.36, 0.7, 0.36], scale: [1, 1.06, 1] }}
                transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="relative">
                <div className="flex items-center gap-2 border-b border-white/10 pb-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a67]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffc857]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#70e6a7]" />
                  <span className="ml-auto rounded-full border border-cyan-300/12 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100/85">
                    Secure Profile
                  </span>
                </div>

                <div className="mt-5 rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-5">
                  <div className="flex items-center gap-4">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-cyan-300/18 bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.16),rgba(3,7,17,0.92)_70%)] p-1">
                      <div className="relative h-full w-full overflow-hidden rounded-full border border-white/10 bg-slate-950">
                        {imageError ? (
                          <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-cyan-100">
                            LP
                          </div>
                        ) : (
                          <Image
                            src={hero.profileImage}
                            alt="Lakshan Perera profile"
                            fill
                            className="object-cover"
                          />
                        )}
                      </div>
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xl font-semibold text-white">{hero.name}</p>
                      <p className="mt-1 text-sm text-cyan-100/90">Cybersecurity-Focused Web Developer</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
                          {hero.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {dashboardItems.map((item) => (
                      <motion.div
                        key={item.label}
                        whileHover={{ y: -2 }}
                        className="rounded-[1.1rem] border border-white/10 bg-slate-950/45 p-4"
                      >
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          {item.label}
                        </p>
                        <p
                          className={`mt-2 text-sm font-semibold ${
                            item.tone === "green"
                              ? "text-emerald-200"
                              : item.tone === "cyan"
                                ? "text-cyan-100"
                                : "text-cyber-100"
                          }`}
                        >
                          {item.value}
                        </p>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-[1.2rem] border border-cyan-300/12 bg-cyan-400/10 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100/80">
                          Professional Direction
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-100">
                          Secure web applications, practical client systems, and cybersecurity-focused tool building.
                        </p>
                      </div>
                      <motion.span
                        className="hidden h-3 w-3 rounded-full bg-emerald-300 shadow-[0_0_18px_rgba(124,247,200,0.55)] sm:block"
                        animate={{ opacity: [0.5, 1, 0.5], scale: [1, 1.2, 1] }}
                        transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
