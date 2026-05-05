type SectionBadgeProps = {
  label: string;
};

export function SectionBadge({ label }: SectionBadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-cyber-400/20 bg-cyber-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-cyber-300">
      {label}
    </span>
  );
}
