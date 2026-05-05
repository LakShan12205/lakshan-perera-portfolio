import { ReactNode } from "react";

import { Reveal } from "@/components/ui/reveal";

type SectionShellProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children
}: SectionShellProps) {
  return (
    <section id={id} className="container-shell py-24 sm:py-28 lg:py-32">
      <Reveal className="max-w-3xl">
        <p className="section-heading">{eyebrow}</p>
        <h2 className="section-title">{title}</h2>
        <p className="section-copy">{description}</p>
      </Reveal>
      <div className="mt-12">{children}</div>
    </section>
  );
}
