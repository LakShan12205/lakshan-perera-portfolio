type FooterProps = {
  text: string;
  links: { label: string; href: string }[];
};

export function Footer({ footer }: { footer: FooterProps }) {
  const safeText = footer.text.replace("Ã‚Â©", "©").replace("Â©", "©");

  return (
    <footer className="container-shell pb-12 pt-6">
      <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(10,18,33,0.7),rgba(3,7,17,0.96))] px-6 py-8 shadow-glow backdrop-blur-xl sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-cyber-300">
              Lakshan Perera
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-400">{safeText}</p>
          </div>
          <a
            href="#hero"
            className="inline-flex rounded-full border border-cyber-300/20 bg-cyber-500/10 px-4 py-2 text-sm font-semibold text-cyber-100 transition hover:-translate-y-0.5 hover:border-cyber-300/40 hover:bg-cyber-500/20"
          >
            Back to Top
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-6 text-sm text-slate-400">
          {footer.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full border border-transparent px-3 py-2 transition hover:border-cyber-300/10 hover:bg-white/[0.04] hover:text-cyber-300"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
