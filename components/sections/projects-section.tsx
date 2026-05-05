"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type ProjectLink = {
  label: string;
  href?: string;
  disabled?: boolean;
};

type ProjectScreenshot = {
  title: string;
  note: string;
  labels: string[];
  image?: string;
  fit?: string;
};

type Project = {
  title: string;
  category: string;
  description: string;
  screenshots?: ProjectScreenshot[];
  highlights?: string[];
  problem?: string;
  solution?: string;
  role?: string;
  stack: string[];
  security: string;
  result: string;
  featured?: boolean;
  links: ProjectLink[];
};

type ProjectsProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: Project[];
};

type ProjectTheme = {
  primary: string;
  mid: string;
  light: string;
  badgeBg: string;
  badgeText: string;
  glow: string;
  status: string;
};

const itemEase = [0.22, 1, 0.36, 1] as const;

function getTheme(project: Project, index: number): ProjectTheme {
  if (project.featured || index === 0) {
    return {
      primary: "#2563eb",
      mid: "#60a5fa",
      light: "#dbeafe",
      badgeBg: "rgba(29, 78, 216, 0.22)",
      badgeText: "#a5d8ff",
      glow: "rgba(37, 99, 235, 0.18)",
      status: "Delivered + Currently Maintained"
    };
  }

  if (project.category.toLowerCase().includes("cybersecurity") || project.category.toLowerCase().includes("ai")) {
    return {
      primary: "#0f766e",
      mid: "#2dd4bf",
      light: "#ccfbf1",
      badgeBg: "rgba(15, 118, 110, 0.22)",
      badgeText: "#93f5e6",
      glow: "rgba(45, 212, 191, 0.16)",
      status: "Built & explored"
    };
  }

  return {
    primary: "#475569",
    mid: "#94a3b8",
    light: "#e2e8f0",
    badgeBg: "rgba(71, 85, 105, 0.22)",
    badgeText: "#dbe4ef",
    glow: "rgba(148, 163, 184, 0.12)",
    status: "Lab & learning"
  };
}

function getPreviewFit(screenshot?: ProjectScreenshot) {
  if (!screenshot?.image) return "contain";
  return screenshot.fit === "landscape" ? "cover" : "contain";
}

function snippet(text?: string, max = 140) {
  if (!text) return "Not provided.";
  if (text.length <= max) return text;
  return `${text.slice(0, max).trimEnd()}...`;
}

function ProjectLinkButton({
  link,
  theme,
  primary
}: {
  link: ProjectLink;
  theme: ProjectTheme;
  primary?: boolean;
}) {
  if (link.disabled) {
    return (
      <span className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm font-semibold text-slate-500 opacity-75">
        {link.label}
      </span>
    );
  }

  return (
    <motion.a
      href={link.href}
      target={link.href?.startsWith("#") ? undefined : "_blank"}
      rel={link.href?.startsWith("#") ? undefined : "noreferrer"}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className={`inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-sm font-semibold transition duration-300 hover:opacity-85 ${
        primary ? "text-white" : "border text-slate-100"
      }`}
      style={
        primary
          ? {
              background: `linear-gradient(135deg, ${theme.primary}, ${theme.mid})`,
              boxShadow: `0 12px 28px ${theme.glow}`
            }
          : {
              borderColor: "rgba(148, 163, 184, 0.2)",
              background: "rgba(255,255,255,0.03)"
            }
      }
    >
      {link.label}
    </motion.a>
  );
}

function PreviewFrame({
  screenshot,
  theme,
  index,
  compact = false,
  expanded = false
}: {
  screenshot?: ProjectScreenshot;
  theme: ProjectTheme;
  index: number;
  compact?: boolean;
  expanded?: boolean;
}) {
  const fitMode = getPreviewFit(screenshot);

  return (
    <motion.div
      initial={{ opacity: 0, x: 18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: itemEase }}
      whileHover={{ y: -3 }}
      className="relative overflow-hidden rounded-[22px] border"
      style={{
        minHeight: expanded ? 320 : compact ? 220 : 290,
        aspectRatio: compact ? "16 / 9" : "16 / 10",
        borderColor: "rgba(148,163,184,0.14)",
        background: "rgba(3,7,18,0.82)",
        boxShadow: `0 22px 44px rgba(2,7,17,0.28), 0 0 0 1px ${theme.glow}`
      }}
    >
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-10 flex items-center gap-2 border-b border-white/8 bg-[rgba(3,7,18,0.66)] px-4 py-3 backdrop-blur-sm">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a67]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#ffc857]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#70e6a7]" />
        <span className="ml-auto text-[12px] font-medium text-white/50">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(circle at top right, ${theme.glow}, transparent 30%), radial-gradient(circle at bottom left, ${theme.glow}, transparent 22%)`
        }}
      />

      {screenshot?.image ? (
        <div className="relative h-full w-full pt-[3.25rem]">
          <motion.div className="relative h-full w-full" whileHover={{ scale: 1.015 }} transition={{ duration: 0.3 }}>
            <Image
              src={screenshot.image}
              alt={screenshot.title}
              fill
              className={
                fitMode === "cover"
                  ? "object-cover object-top"
                  : "object-contain object-center p-3"
              }
              sizes={
                expanded
                  ? "(max-width: 1024px) 100vw, 60vw"
                  : compact
                    ? "(max-width: 1024px) 100vw, 40vw"
                    : "(max-width: 1024px) 100vw, 520px"
              }
              priority={index === 0}
            />
          </motion.div>
        </div>
      ) : (
        <div className="relative flex h-full w-full items-center justify-center px-6 pt-[3.25rem]">
          <div className="w-full rounded-[18px] border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-center justify-between">
              <div className="h-3 w-2/5 rounded-full bg-white/10" />
              <div className="h-3 w-16 rounded-full bg-cyan-400/20" />
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="h-16 rounded-[14px] bg-white/[0.04]" />
              <div className="h-16 rounded-[14px] bg-white/[0.04]" />
              <div className="h-24 rounded-[14px] bg-white/[0.04] sm:col-span-2" />
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function ExpandedProjectDetails({
  project,
  theme,
  index,
  onClose
}: {
  project: Project;
  theme: ProjectTheme;
  index: number;
  onClose: () => void;
}) {
  const screenshots = project.screenshots ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeShot = screenshots[activeIndex] ?? screenshots[0];

  return (
    <motion.div
      initial={{ opacity: 0, height: 0, y: 14 }}
      animate={{ opacity: 1, height: "auto", y: 0 }}
      exit={{ opacity: 0, height: 0, y: -8 }}
      transition={{ duration: 0.34, ease: itemEase }}
      className="overflow-hidden"
    >
      {activeShot ? (
        <div className="mt-6 rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(7,12,22,0.96),rgba(4,8,18,0.98))] p-4 shadow-[0_20px_50px_rgba(2,7,17,0.4)]">
          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <PreviewFrame screenshot={activeShot} theme={theme} index={index} expanded />
              {screenshots.length > 1 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {screenshots.map((shot, previewIndex) => (
                    <motion.button
                      key={shot.title}
                      type="button"
                      onClick={() => setActiveIndex(previewIndex)}
                      whileHover={{ y: -1 }}
                      className="rounded-full px-3 py-2 text-[11px] font-medium uppercase tracking-[0.16em] transition"
                      style={{
                        background:
                          activeIndex === previewIndex ? theme.badgeBg : "rgba(255,255,255,0.03)",
                        color:
                          activeIndex === previewIndex
                            ? theme.badgeText
                            : "rgba(226,232,240,0.82)",
                        border: `0.5px solid ${
                          activeIndex === previewIndex ? theme.primary : "rgba(148,163,184,0.16)"
                        }`
                      }}
                    >
                      {previewIndex === 0 ? "Preview 1" : `Preview ${previewIndex + 1}`}
                    </motion.button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="rounded-[22px] border border-white/10 bg-white/[0.03] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em]" style={{ color: theme.badgeText }}>
                {activeShot.title}
              </p>
              <p className="mt-4 text-[14px] leading-[1.7] text-slate-300">{activeShot.note}</p>
              <p className="mt-4 text-[12px] font-medium text-emerald-200/85">
                Client-sensitive details are removed or blurred for privacy.
              </p>
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {project.problem ? (
          <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Problem</p>
            <p className="mt-3 text-[14px] leading-[1.7] text-slate-200">{project.problem}</p>
          </div>
        ) : null}

        {project.solution ? (
          <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">Built</p>
            <p className="mt-3 text-[14px] leading-[1.7] text-slate-200">{project.solution}</p>
          </div>
        ) : null}

        {project.role ? (
          <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">My Role</p>
            <p className="mt-3 text-[14px] leading-[1.7] text-slate-200">{project.role}</p>
          </div>
        ) : null}

        <div
          className="rounded-[20px] p-5"
          style={{
            border: `0.5px solid ${theme.primary}`,
            background: theme.badgeBg
          }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: theme.badgeText }}>
            Security
          </p>
          <p className="mt-3 text-[14px] leading-[1.7] text-slate-100">{project.security}</p>
        </div>
      </div>

      <div className="mt-6 rounded-[20px] border border-emerald-300/15 bg-emerald-400/[0.06] p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200/85">Learned / Result</p>
        <p className="mt-3 text-[14px] leading-[1.7] text-slate-200">{project.result}</p>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.links.map((link, linkIndex) => (
          <ProjectLinkButton key={link.label} link={link} theme={theme} primary={linkIndex === 0 && !link.disabled} />
        ))}
        <motion.button
          type="button"
          onClick={onClose}
          whileHover={{ y: -2, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-4 text-sm font-semibold text-slate-100 transition duration-300 hover:opacity-85"
        >
          Collapse
        </motion.button>
      </div>
    </motion.div>
  );
}

function FeaturedProjectCard({
  project,
  index,
  isOpen,
  onToggle
}: {
  project: Project;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const theme = getTheme(project, index);
  const previewShot = project.screenshots?.[0];

  return (
    <Reveal delay={0.02}>
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.28, ease: itemEase }}
        className="group relative overflow-hidden rounded-[30px] border border-cyber-300/15 bg-[linear-gradient(180deg,rgba(8,14,28,0.95),rgba(5,10,18,0.98))] p-7 shadow-[0_22px_70px_rgba(2,7,17,0.44)]"
      >
        <div
          className="pointer-events-none absolute inset-y-7 left-0 w-[3px] rounded-full"
          style={{ background: `linear-gradient(180deg, ${theme.mid}, ${theme.primary})` }}
        />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(96,165,250,0.12),transparent_24%)]" />

        <div className="grid gap-7 lg:grid-cols-[minmax(0,1.05fr)_minmax(380px,520px)] lg:items-stretch">
          <div className="relative z-10 flex h-full flex-col pl-4">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="inline-flex rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em]"
                style={{ background: theme.badgeBg, color: theme.badgeText }}
              >
                {project.category}
              </span>
              <span className="inline-flex items-center gap-2 text-[13px] font-medium text-slate-300">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: theme.mid, boxShadow: `0 0 12px ${theme.mid}` }}
                />
                {theme.status}
              </span>
            </div>

            <h3 className="mt-5 max-w-[620px] text-[30px] font-semibold leading-[1.08] text-slate-50 sm:text-[2.35rem]">
              {project.title}
            </h3>
            <p className="mt-5 max-w-[620px] text-[15px] leading-[1.75] text-slate-300">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.slice(0, 8).map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[12px] font-medium text-slate-200"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {(project.highlights ?? []).slice(0, 3).map((item) => (
                <div
                  key={item}
                  className="rounded-[18px] border border-white/10 bg-white/[0.03] px-4 py-4 text-[14px] leading-[1.5] text-slate-200"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className="mt-[2px] inline-flex h-[18px] w-[18px] shrink-0 rounded-[5px]"
                      style={{ background: theme.light, boxShadow: `0 0 14px ${theme.glow}` }}
                    />
                    <span>{item}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[18px] border border-white/10 bg-slate-950/45 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Problem</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{snippet(project.problem, 110)}</p>
              </div>
              <div className="rounded-[18px] border border-white/10 bg-slate-950/45 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">Built</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{snippet(project.solution, 110)}</p>
              </div>
              <div className="rounded-[18px] border border-emerald-300/15 bg-emerald-400/[0.05] p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-200/85">Learned / Result</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">{snippet(project.result, 110)}</p>
              </div>
            </div>

            <div className="relative z-20 mt-auto flex flex-wrap gap-2 pt-8">
              <motion.button
                type="button"
                onClick={onToggle}
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full px-5 text-sm font-semibold text-white transition duration-300 hover:opacity-85"
                style={{
                  background: `linear-gradient(135deg, ${theme.primary}, ${theme.mid})`,
                  boxShadow: `0 12px 28px ${theme.glow}`
                }}
              >
                {isOpen ? "Hide Details" : "View Details"}
              </motion.button>
              {project.links.filter((link) => link.label !== "Case Study").map((link) => (
                <ProjectLinkButton key={link.label} link={link} theme={theme} />
              ))}
            </div>
          </div>

          <div className="relative z-10">
            <PreviewFrame screenshot={previewShot} theme={theme} index={index} />
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen ? (
            <ExpandedProjectDetails project={project} theme={theme} index={index} onClose={onToggle} />
          ) : null}
        </AnimatePresence>
      </motion.article>
    </Reveal>
  );
}

function LabProjectCard({
  project,
  index,
  isOpen,
  onToggle
}: {
  project: Project;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const theme = getTheme(project, index);
  const previewShot = project.screenshots?.[0];

  return (
    <Reveal delay={index * 0.05}>
      <motion.article
        whileHover={{ y: -5 }}
        transition={{ duration: 0.26, ease: itemEase }}
        className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-[linear-gradient(180deg,rgba(8,14,28,0.92),rgba(5,10,18,0.96))] p-6 shadow-[0_16px_52px_rgba(2,7,17,0.38)]"
      >
        <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100" style={{ boxShadow: `inset 0 0 0 0.5px ${theme.primary}` }} />

        <div className="grid gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex rounded-full px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.12em]"
              style={{ background: theme.badgeBg, color: theme.badgeText }}
            >
              {project.category}
            </span>
            <span className="inline-flex items-center gap-2 text-[12px] font-medium text-slate-400">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: theme.mid, boxShadow: `0 0 12px ${theme.mid}` }} />
              {theme.status}
            </span>
          </div>

          <PreviewFrame screenshot={previewShot} theme={theme} index={index} compact />

          <div>
            <h3 className="text-[22px] font-semibold leading-[1.18] text-white">{project.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] font-medium text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>

          {(project.highlights ?? []).length ? (
            <div className="space-y-2">
              {(project.highlights ?? []).slice(0, 2).map((item) => (
                <div key={item} className="rounded-[16px] border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-slate-200">
                  <span className="inline-flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(124,247,200,0.45)]" />
                    <span>{item}</span>
                  </span>
                </div>
              ))}
            </div>
          ) : null}

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[16px] border border-white/10 bg-slate-950/45 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Problem</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{snippet(project.problem, 90)}</p>
            </div>
            <div className="rounded-[16px] border border-white/10 bg-slate-950/45 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">Built</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">{snippet(project.solution || project.role, 90)}</p>
            </div>
            <div className="rounded-[16px] border border-emerald-300/15 bg-emerald-400/[0.05] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-200/85">Learned / Result</p>
              <p className="mt-2 text-sm leading-6 text-slate-200">{snippet(project.result, 90)}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <motion.button
              type="button"
              onClick={onToggle}
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-full px-4 text-sm font-semibold text-white transition duration-300 hover:opacity-85"
              style={{
                background: `linear-gradient(135deg, ${theme.primary}, ${theme.mid})`,
                boxShadow: `0 12px 28px ${theme.glow}`
              }}
            >
              {isOpen ? "Hide Details" : "View Details"}
            </motion.button>
            {project.links.filter((link) => link.label !== "Case Study").map((link) => (
              <ProjectLinkButton key={link.label} link={link} theme={theme} />
            ))}
          </div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen ? (
            <ExpandedProjectDetails project={project} theme={theme} index={index} onClose={onToggle} />
          ) : null}
        </AnimatePresence>
      </motion.article>
    </Reveal>
  );
}

export function ProjectsSection({ projects }: { projects: ProjectsProps }) {
  const [openProject, setOpenProject] = useState<string | null>(null);
  const [featuredProject, ...labProjects] = projects.items;

  return (
    <SectionShell
      id="projects"
      eyebrow="Project Lab"
      title="Project Lab"
      description="Selected builds that connect secure thinking, business logic, and hands-on technical learning."
    >
      <div className="space-y-8">
        {featuredProject ? (
          <FeaturedProjectCard
            project={featuredProject}
            index={0}
            isOpen={openProject === featuredProject.title}
            onToggle={() =>
              setOpenProject((current) => (current === featuredProject.title ? null : featuredProject.title))
            }
          />
        ) : null}

        <div className="grid gap-6 xl:grid-cols-2">
          {labProjects.map((project, index) => (
            <LabProjectCard
              key={project.title}
              project={project}
              index={index + 1}
              isOpen={openProject === project.title}
              onToggle={() =>
                setOpenProject((current) => (current === project.title ? null : project.title))
              }
            />
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
