"use client";

import { FormEvent, useMemo, useState } from "react";

import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

type ContactButton = {
  label: string;
  href?: string;
  external?: boolean;
  disabled?: boolean;
};

type ContactCard = {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

type ContactProps = {
  eyebrow: string;
  title: string;
  description: string;
  email: string;
  linkedin: string;
  github: string;
  location: string;
  note: string;
  buttons: ContactButton[];
};

const inquiryCards = [
  "I need a portfolio website",
  "I need a business website",
  "I need an admin dashboard",
  "I need help with a cybersecurity project"
] as const;

function ContactDetailCard({ card }: { card: ContactCard }) {
  const content = (
    <div className="group rounded-[1.35rem] border border-white/10 bg-slate-950/45 p-4 transition duration-300 hover:border-cyber-300/20 hover:bg-slate-950/60 hover:shadow-[0_0_0_1px_rgba(88,166,255,0.06),0_18px_38px_rgba(47,125,246,0.14)]">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200/85">
        {card.label}
      </p>
      <p className="mt-2 truncate text-sm font-semibold text-white">{card.value}</p>
    </div>
  );

  if (!card.href) {
    return content;
  }

  return (
    <a
      href={card.href}
      target={card.external ? "_blank" : undefined}
      rel={card.external ? "noreferrer" : undefined}
      className="block rounded-[1.35rem] focus-visible:rounded-[1.35rem]"
    >
      {content}
    </a>
  );
}

export function ContactSection({ contact }: { contact: ContactProps }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent("Portfolio Project Inquiry");
    const body = encodeURIComponent(
      `Name: ${name || "Website Visitor"}\n\nMessage:\n${message || "Hi Lakshan, I'd like to discuss a project."}`
    );
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }, [contact.email, message, name]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.href = mailtoHref;
  }

  const cards: ContactCard[] = [
    {
      label: "EMAIL",
      value: contact.email,
      href: `mailto:${contact.email}`
    },
    {
      label: "LINKEDIN",
      value: "View LinkedIn Profile",
      href: contact.linkedin,
      external: true
    },
    {
      label: "GITHUB",
      value: "View GitHub Profile",
      href: contact.github,
      external: true
    },
    {
      label: "LOCATION",
      value: contact.location
    }
  ];

  const actionButtons = [
    {
      label: "Email Me",
      href: `mailto:${contact.email}`,
      primary: true
    },
    {
      label: "LinkedIn",
      href: contact.linkedin,
      external: true
    },
    {
      label: "View GitHub",
      href: contact.github,
      external: true
    },
    {
      label: "Download CV",
      href: "/Kavindu-Lakshan-CV.pdf",
      external: true,
      rel: "noopener noreferrer"
    }
  ];

  return (
    <SectionShell
      id="contact"
      eyebrow={contact.eyebrow}
      title={contact.title}
      description={contact.description}
    >
      <div className="grid gap-6 lg:grid-cols-[1.06fr_0.94fr]">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-cyber-300/20 bg-[linear-gradient(135deg,rgba(10,18,33,0.9),rgba(3,7,17,0.98))] p-8 shadow-[0_0_0_1px_rgba(88,166,255,0.08),0_26px_90px_rgba(47,125,246,0.18)]">
          <div className="absolute -right-12 top-0 h-44 w-44 rounded-full bg-cyber-500/15 blur-3xl" />
          <div className="absolute inset-0 rounded-[2rem] border border-cyber-300/10" />

          <div className="relative">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
              Contact Options
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-200">{contact.note}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {actionButtons.map((button) => (
                <a
                  key={button.label}
                  href={button.href}
                  target={button.external ? "_blank" : undefined}
                  rel={button.external ? button.rel ?? "noreferrer" : undefined}
                  className={`inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5 ${
                    button.primary
                      ? "bg-cyber-500 text-white shadow-glow-soft hover:bg-cyber-400"
                      : "border border-cyber-300/15 bg-cyber-500/10 text-cyber-100 hover:border-cyber-300/35 hover:bg-cyber-500/20"
                  }`}
                >
                  {button.label}
                </a>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {cards.map((card) => (
                <ContactDetailCard key={card.label} card={card} />
              ))}
            </div>

            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-100/80">
                Common Inquiries
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {inquiryCards.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1.35rem] border border-white/10 bg-slate-950/40 px-4 py-4 text-sm text-slate-200 transition duration-300 hover:border-cyber-300/18 hover:bg-slate-950/55"
                  >
                    <span className="inline-flex items-start gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(124,247,200,0.45)]" />
                      <span>{item}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="glass-panel rounded-[2rem] p-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyber-300">
            Quick Message
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Frontend-only contact form with a mailto fallback. It opens your default email app and
            pre-fills your message so recruiters and clients can reach out quickly.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="contact-name" className="text-sm text-slate-300">
                Name
              </label>
              <input
                id="contact-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyber-300/30"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="text-sm text-slate-300">
                Message
              </label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                rows={5}
                placeholder="Tell me a little about your project or idea."
                className="mt-2 w-full resize-none rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-cyber-300/30"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-cyber-500 px-6 py-3 text-sm font-semibold text-white shadow-glow-soft transition hover:-translate-y-0.5 hover:bg-cyber-400"
              >
                Send Message
              </button>
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyber-400/30 hover:bg-white/10"
              >
                Open Email App
              </a>
            </div>
          </form>
        </Reveal>
      </div>
    </SectionShell>
  );
}
