"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const orbitDots = [
  { top: "10%", left: "20%", delay: 0.1 },
  { top: "22%", right: "16%", delay: 0.45 },
  { top: "74%", left: "14%", delay: 0.8 },
  { top: "82%", right: "22%", delay: 1.1 }
];

export function FloatingLogo({
  compact = false,
  className = ""
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      className={`group relative ${compact ? "h-[180px] w-[180px]" : "h-[220px] w-[220px]"} ${className}`}
    >
      <motion.div
        className="absolute inset-6 rounded-full bg-cyan-400/14 blur-[46px]"
        animate={{ opacity: [0.45, 0.8, 0.45], scale: [1, 1.08, 1] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute inset-0 rounded-[2rem] border border-cyan-300/10 bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.18),rgba(4,10,20,0.02)_44%,transparent_70%)]"
        animate={{ rotate: [0, 2, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {orbitDots.map((dot) => (
        <motion.span
          key={`${dot.top}-${dot.left ?? dot.right}`}
          className="absolute h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_16px_rgba(67,214,255,0.55)]"
          style={{
            top: dot.top,
            left: dot.left,
            right: dot.right
          }}
          animate={{ opacity: [0.28, 1, 0.28], scale: [1, 1.6, 1], y: [0, -4, 0] }}
          transition={{ duration: 3.8, delay: dot.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      <motion.div
        className="absolute inset-4 overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(8,16,30,0.92),rgba(3,7,18,0.96))] shadow-[0_0_0_1px_rgba(67,214,255,0.06),0_26px_60px_rgba(2,7,17,0.34)] backdrop-blur-xl"
        animate={{ y: [0, -9, 0], rotate: [0, -1.5, 0] }}
        transition={{ duration: 6.4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(67,214,255,0.12),transparent_34%),radial-gradient(circle_at_bottom,rgba(124,247,200,0.08),transparent_28%)]" />
        <motion.div
          className="absolute inset-y-0 left-[-38%] w-[34%] rotate-[18deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.16),transparent)] opacity-0 blur-[1px] group-hover:opacity-100"
          animate={{ left: ["-38%", "118%"] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", repeatDelay: 1.4 }}
        />

        <div className="relative flex h-full w-full items-center justify-center p-5">
          <div className="relative h-full w-full">
            <Image
              src="/projects/logo/logo.png"
              alt="Lakshan Perera 3D logo"
              fill
              className="object-contain drop-shadow-[0_18px_30px_rgba(2,7,17,0.38)]"
              sizes={compact ? "180px" : "240px"}
              priority
            />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
