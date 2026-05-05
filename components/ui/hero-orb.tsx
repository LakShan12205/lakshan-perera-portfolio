"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";

const floatingChips = [
  { label: "OWASP Checks", top: "11%", left: "2%", delay: 0.2, tone: "cyan" },
  { label: "Auth Guard", top: "19%", right: "1%", delay: 0.45, tone: "green" },
  { label: "Secure API", top: "66%", left: "5%", delay: 0.7, tone: "blue" },
  { label: "Input Validation", top: "74%", right: "4%", delay: 0.95, tone: "cyan" },
  { label: "SOC Mindset", top: "4%", left: "34%", delay: 1.2, tone: "green" }
];

const networkNodes = [
  { top: "12%", left: "18%", size: "sm", delay: 0.1 },
  { top: "21%", left: "82%", size: "md", delay: 0.6 },
  { top: "33%", left: "8%", size: "sm", delay: 1.1 },
  { top: "49%", left: "92%", size: "sm", delay: 0.8 },
  { top: "61%", left: "16%", size: "md", delay: 1.4 },
  { top: "77%", left: "78%", size: "sm", delay: 1.8 },
  { top: "88%", left: "28%", size: "sm", delay: 0.4 }
];

const codeLines = [
  { label: 'const authGuard = true', width: "78%", tone: "blue", delay: 0.1 },
  { label: "sanitize(input)", width: "62%", tone: "cyan", delay: 0.2 },
  { label: "validateToken()", width: "56%", tone: "green", delay: 0.3 },
  { label: 'scanStatus: "No issues"', width: "74%", tone: "blue", delay: 0.4 },
  { label: "OWASP checks passed", width: "64%", tone: "green", delay: 0.5 }
];

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8 text-cyan-100" fill="none" aria-hidden="true">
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

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 text-cyan-100" fill="none" aria-hidden="true">
      <path
        d="M7.5 10V8.2a4.5 4.5 0 0 1 9 0V10"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <rect x="5.5" y="10" width="13" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="15" r="1.3" fill="#7cf7c8" />
    </svg>
  );
}

function TerminalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 text-cyan-100" fill="none" aria-hidden="true">
      <path d="m7 9 3 3-3 3M12 15h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="4.5" y="5" width="15" height="14" rx="2.3" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function Chip({
  label,
  tone,
  style,
  delay
}: {
  label: string;
  tone: "blue" | "cyan" | "green";
  style: CSSProperties;
  delay: number;
}) {
  const toneClasses =
    tone === "green"
      ? "border-emerald-300/18 bg-emerald-300/10 text-emerald-100"
      : tone === "blue"
        ? "border-cyber-300/18 bg-cyber-500/12 text-cyber-100"
        : "border-cyan-300/18 bg-cyan-400/10 text-cyan-100";

  return (
    <motion.div
      className={`absolute rounded-full border px-3 py-2 text-[11px] font-semibold tracking-[0.14em] shadow-[0_10px_28px_rgba(2,7,17,0.24)] backdrop-blur-xl ${toneClasses}`}
      style={style}
      animate={{ y: [0, -7, 0], opacity: [0.78, 1, 0.78] }}
      transition={{ duration: 5.4, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      {label}
    </motion.div>
  );
}

export function HeroOrb() {
  return (
    <div className="relative mx-auto h-[420px] w-full max-w-[560px] overflow-hidden sm:h-[500px] lg:h-[560px]">
      <div className="absolute inset-0 rounded-[2.75rem] bg-[radial-gradient(circle_at_48%_18%,rgba(67,214,255,0.16),transparent_24%),radial-gradient(circle_at_84%_22%,rgba(47,125,246,0.18),transparent_20%),radial-gradient(circle_at_80%_78%,rgba(124,247,200,0.08),transparent_20%),radial-gradient(circle_at_20%_82%,rgba(146,118,255,0.08),transparent_18%)]" />
      <motion.div
        className="absolute left-1/2 top-12 h-40 w-56 -translate-x-1/2 rounded-full bg-cyan-400/12 blur-[90px]"
        animate={{ opacity: [0.42, 0.72, 0.42], scale: [1, 1.05, 1] }}
        transition={{ duration: 7.6, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-8 rounded-[2.5rem] border border-cyber-400/10 bg-grid bg-[size:44px_44px] opacity-[0.08]" />

      <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 560 560" fill="none" aria-hidden="true">
        <path d="M86 148C136 178 184 190 252 202" stroke="rgba(67,214,255,0.18)" strokeWidth="1.2" />
        <path d="M452 126C398 152 360 176 308 214" stroke="rgba(67,214,255,0.16)" strokeWidth="1.2" />
        <path d="M112 366C188 344 232 330 282 316" stroke="rgba(124,247,200,0.16)" strokeWidth="1.2" />
        <path d="M440 390C404 356 370 336 314 304" stroke="rgba(67,214,255,0.16)" strokeWidth="1.2" />
      </svg>

      {networkNodes.map((node) => (
        <motion.span
          key={`${node.top}-${node.left}`}
          className={`absolute rounded-full bg-cyan-200 shadow-[0_0_18px_rgba(67,214,255,0.55)] ${
            node.size === "md" ? "h-2.5 w-2.5" : "h-1.5 w-1.5"
          }`}
          style={{ top: node.top, left: node.left }}
          animate={{ opacity: [0.24, 1, 0.24], scale: [1, 1.5, 1], y: [0, -5, 0] }}
          transition={{
            duration: 3.6,
            delay: node.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      ))}

      {floatingChips.map((chip) => (
        <Chip
          key={chip.label}
          label={chip.label}
          tone={chip.tone as "blue" | "cyan" | "green"}
          style={{
            top: chip.top,
            left: "left" in chip ? chip.left : undefined,
            right: "right" in chip ? chip.right : undefined
          }}
          delay={chip.delay}
        />
      ))}

      <motion.div
        className="absolute right-[8%] top-[8%] flex h-20 w-20 items-center justify-center rounded-[1.7rem] border border-cyan-300/18 bg-[linear-gradient(180deg,rgba(9,18,34,0.95),rgba(4,10,20,0.88))] shadow-[0_0_0_1px_rgba(67,214,255,0.08),0_24px_60px_rgba(47,125,246,0.18)]"
        animate={{
          y: [0, -8, 0],
          boxShadow: [
            "0 0 0 1px rgba(67,214,255,0.08),0 24px 60px rgba(47,125,246,0.18)",
            "0 0 0 1px rgba(67,214,255,0.12),0 28px 70px rgba(47,125,246,0.24)",
            "0 0 0 1px rgba(67,214,255,0.08),0 24px 60px rgba(47,125,246,0.18)"
          ]
        }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ShieldIcon />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute left-[6%] top-[18%] w-[82%] rounded-[2rem] border border-cyber-300/14 bg-[linear-gradient(180deg,rgba(10,18,33,0.96),rgba(4,9,19,0.98))] p-4 shadow-[0_0_0_1px_rgba(88,166,255,0.05),0_28px_70px_rgba(47,125,246,0.18)] backdrop-blur-xl sm:p-5"
        animate={{ y: [0, -10, 0], rotate: [0, -1, 0] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff7a67]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#ffc857]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#70e6a7]" />
          <div className="ml-3 flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1">
            <TerminalIcon />
            <span className="text-[11px] uppercase tracking-[0.22em] text-slate-400">secure-build.tsx</span>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[1.4rem] border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Scan Progress</span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">No issues</span>
            </div>
            <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className="h-full rounded-full bg-[linear-gradient(90deg,rgba(29,78,216,0.9),rgba(67,214,255,0.9),rgba(124,247,200,0.88))]"
                animate={{ x: ["-30%", "0%", "18%"], width: ["44%", "74%", "58%"] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            <div className="mt-5 space-y-3">
              {codeLines.map((line) => (
                <motion.div
                  key={line.label}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: line.delay, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-xl border border-white/8 bg-white/[0.02] px-3 py-2.5"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`h-2 w-2 rounded-full ${
                        line.tone === "green"
                          ? "bg-emerald-300 shadow-[0_0_12px_rgba(124,247,200,0.5)]"
                          : line.tone === "cyan"
                            ? "bg-cyan-300 shadow-[0_0_12px_rgba(67,214,255,0.48)]"
                            : "bg-cyber-300 shadow-[0_0_12px_rgba(47,125,246,0.45)]"
                      }`}
                    />
                    <span className="font-mono text-[12px] text-slate-200">{line.label}</span>
                  </div>
                  <div className="mt-2 h-[2px] rounded-full bg-white/[0.05]">
                    <div
                      className={`h-full rounded-full ${
                        line.tone === "green"
                          ? "bg-emerald-300/80"
                          : line.tone === "cyan"
                            ? "bg-cyan-300/80"
                            : "bg-cyber-300/80"
                      }`}
                      style={{ width: line.width }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="rounded-[1.4rem] border border-cyan-300/14 bg-[linear-gradient(180deg,rgba(10,20,36,0.88),rgba(4,9,19,0.98))] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">Runtime Status</p>
                <p className="mt-2 text-base font-semibold text-white">Secure Code Lab</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-300/16 bg-cyan-400/10">
                <LockIcon />
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {[
                { label: "Auth", tone: "blue" },
                { label: "API", tone: "cyan" },
                { label: "Input", tone: "green" },
                { label: "Headers", tone: "cyan" }
              ].map((item) => (
                <div key={item.label} className="rounded-[1rem] border border-white/8 bg-white/[0.03] p-3">
                  <div
                    className={`h-1.5 w-10 rounded-full ${
                      item.tone === "green"
                        ? "bg-emerald-300/85"
                        : item.tone === "cyan"
                          ? "bg-cyan-300/85"
                          : "bg-cyber-300/85"
                    }`}
                  />
                  <div className="mt-3 h-2 w-4/5 rounded-full bg-white/[0.08]" />
                  <div className="mt-2 h-2 w-3/5 rounded-full bg-white/[0.08]" />
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-[1rem] border border-white/8 bg-white/[0.03] p-3">
              <div className="flex items-center justify-between text-[12px] text-slate-300">
                <span>OWASP checks passed</span>
                <span className="font-semibold text-emerald-200">5 / 5</span>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-2">
                {[0, 1, 2, 3, 4].map((item) => (
                  <motion.span
                    key={item}
                    className="h-10 rounded-xl border border-emerald-300/14 bg-emerald-300/10"
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.8, delay: item * 0.18, repeat: Infinity, ease: "easeInOut" }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
