"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type SkillGroup = {
  name: string;
  accent: string;
  items: string[];
};

type SkillsProps = {
  eyebrow: string;
  title: string;
  description: string;
  groups: SkillGroup[];
};

function accentClasses(accent: string) {
  if (accent === "green") {
    return {
      badge: "border border-emerald-300/20 bg-emerald-300/10 text-emerald-200",
      line: "from-emerald-300/45 via-emerald-300/15 to-transparent",
      chip: "border border-emerald-300/15 bg-emerald-300/10 text-emerald-100"
    };
  }

  if (accent === "cyan") {
    return {
      badge: "border border-cyan-300/20 bg-cyan-400/10 text-cyan-100",
      line: "from-cyan-300/45 via-cyan-300/15 to-transparent",
      chip: "border border-cyan-300/15 bg-cyan-400/10 text-cyan-100"
    };
  }

  return {
    badge: "border border-cyber-300/20 bg-cyber-500/10 text-cyber-100",
    line: "from-cyber-300/45 via-cyber-400/15 to-transparent",
    chip: "border border-cyber-300/15 bg-cyber-500/10 text-cyber-100"
  };
}

export function SkillsSection({ groups }: { groups: SkillsProps }) {
  const featuredTools = Array.from(new Set(groups.groups.flatMap((group) => group.items))).slice(0, 12);

  return (
    <SectionShell
      id="skills"
      eyebrow={groups.eyebrow}
      title={groups.title}
      description={groups.description}
    >
      <Reveal className="glass-panel rounded-[2rem] p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-100/85">Main Tools</p>
            <h3 className="mt-3 text-2xl font-semibold text-white">A compact stack strip for faster scanning.</h3>
          </div>
          <p className="max-w-2xl text-sm leading-7 text-slate-300">
            The goal here is to show the most relevant tools quickly before breaking them into smaller categories.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {featuredTools.map((tool, index) => (
            <motion.div
              key={tool}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: index * 0.03, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-[1.25rem] border border-white/10 bg-slate-950/45 px-4 py-4 text-sm font-medium text-slate-100 transition duration-300 hover:border-cyan-300/20 hover:shadow-[0_16px_34px_rgba(2,7,17,0.26),0_0_0_1px_rgba(67,214,255,0.06)]"
            >
              {tool}
            </motion.div>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {groups.groups.map((group, index) => {
          const styles = accentClasses(group.accent);

          return (
            <Reveal key={group.name} delay={index * 0.08}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="glass-panel h-full rounded-[2rem] p-6 transition duration-300 hover:border-cyan-300/18 hover:shadow-[0_22px_48px_rgba(2,7,17,0.3),0_0_0_1px_rgba(67,214,255,0.08)]"
              >
                <div className={`inline-flex rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] ${styles.badge}`}>
                  {group.name}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{group.name}</h3>
                <div className={`mt-4 h-px w-full bg-gradient-to-r ${styles.line}`} />
                <div className="mt-5 flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span key={item} className={`rounded-full px-3 py-2 text-xs font-medium ${styles.chip}`}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
