"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

const techStack = [
  "Next.js",
  "React",
  "Tailwind CSS",
  "TypeScript",
  "Express.js",
  "PostgreSQL",
  "Prisma",
  "Neon",
  "Vercel",
  "Supabase Storage"
];

const featureChips = [
  "Dashboard",
  "Workstations",
  "Assets",
  "Repairs",
  "Replacements",
  "Alerts",
  "Invoice Upload",
  "Secure Login",
  "Protected Routes",
  "Ongoing Maintenance"
];

const beforeItems = [
  "Manual asset records",
  "Difficult repair tracking",
  "No clear replacement history",
  "Hard to check asset status"
];

const afterItems = [
  "Dashboard overview",
  "Asset lifecycle tracking",
  "Repair and replacement logs",
  "Alerts and invoice records"
];

function ComparisonCard({
  title,
  items,
  tone
}: {
  title: string;
  items: string[];
  tone: "before" | "after";
}) {
  const labelTone =
    tone === "after"
      ? "text-emerald-200 border-emerald-300/15 bg-emerald-300/10"
      : "text-slate-200 border-white/10 bg-white/[0.04]";

  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/45 p-5">
      <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${labelTone}`}>
        {title}
      </span>
      <div className="mt-4 space-y-3">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-300">
            <span
              className={`mt-2 h-2 w-2 shrink-0 rounded-full ${
                tone === "after"
                  ? "bg-emerald-300 shadow-[0_0_12px_rgba(124,247,200,0.45)]"
                  : "bg-slate-500"
              }`}
            />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardMock() {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[2rem] border border-cyber-300/15 bg-[linear-gradient(180deg,rgba(6,12,24,0.96),rgba(3,7,17,0.98))] p-5 shadow-[0_20px_60px_rgba(2,7,17,0.42)]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(67,214,255,0.16),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(124,247,200,0.08),transparent_24%)]" />
      <div className="relative">
        <div className="flex items-center gap-2 border-b border-white/8 pb-4">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a67]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffc857]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#70e6a7]" />
          <span className="ml-auto rounded-full border border-cyan-300/15 bg-cyan-400/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan-100/85">
            Real Client Workflow
          </span>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          {[
            ["Workstations", "128 tracked"],
            ["Repairs", "12 active"],
            ["Replacements", "7 pending"],
            ["Invoices", "24 uploaded"]
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-[1.1rem] border border-white/10 bg-white/[0.04] p-4"
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                {label}
              </p>
              <p className="mt-2 text-lg font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-white">Lifecycle Overview</p>
            <span className="rounded-full border border-emerald-300/15 bg-emerald-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200">
              Stable
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {[
              ["Assigned Assets", "bg-cyan-400/80 w-[78%]"],
              ["Repair Queue", "bg-amber-300/80 w-[42%]"],
              ["Replacement History", "bg-blue-400/80 w-[64%]"],
              ["Invoice Uploads", "bg-emerald-300/80 w-[56%]"]
            ].map(([label, bar]) => (
              <div key={label}>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{label}</span>
                  <span>Updated</span>
                </div>
                <div className="mt-2 h-2.5 rounded-full bg-white/8">
                  <div className={`h-2.5 rounded-full ${bar}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          <div className="rounded-[1.3rem] border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-white">Security Notes</p>
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-100/80">
                Protected Access
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Secure Login", "Protected Routes", "Privacy Aware", "Role Visibility"].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-300/12 bg-cyan-400/10 px-3 py-2 text-[11px] font-medium text-cyan-100/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedCaseStudySection() {
  return (
    <SectionShell
      id="featured-case-study"
      eyebrow="Featured Case Study"
      title="Featured Case Study"
      description="Real projects, security exposure, and practical delivery that show how I work."
    >
      <div className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Reveal className="glass-panel rounded-[2rem] p-7 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-cyan-300/15 bg-cyan-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/90">
              Real Client Project • Delivered • Currently Maintained
            </span>
          </div>

          <h3 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-[2.25rem]">
            Office Workstation Inventory Management System
          </h3>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
                Problem
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                The client needed a better way to track office workstations, assigned assets,
                repairs, temporary/permanent replacements, alerts, and invoice records instead of
                relying on scattered manual records.
              </p>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
                Solution
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-300">
                I built a full-stack inventory management system with dashboard monitoring,
                workstation details, asset lifecycle tracking, repair workflows, replacement
                handling, alerts, secure login, and invoice upload support.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
                  My Role
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Designed, developed, deployed, tested, handed over, and currently maintain the
                  system.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-emerald-300/15 bg-emerald-300/[0.05] p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200/85">
                  Impact
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-200">
                  Improved asset visibility, repair tracking, replacement follow-up, and daily
                  operational clarity for the client.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
              Tech Stack
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {techStack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] font-medium text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-100/80">
              Feature Highlights
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {featureChips.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-cyan-300/12 bg-cyan-400/10 px-3 py-2 text-[12px] font-medium text-cyan-100/90"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <ComparisonCard title="Before" items={beforeItems} tone="before" />
            <ComparisonCard title="After" items={afterItems} tone="after" />
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <DashboardMock />
        </Reveal>
      </div>
    </SectionShell>
  );
}
