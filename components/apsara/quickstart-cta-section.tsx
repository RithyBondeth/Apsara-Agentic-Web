"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Terminal } from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";

const QUICKSTART_STEPS = [
  {
    labelEn: "Build",
    labelKm: "បង្កើត",
    command: "git clone https://github.com/RithyBondeth/Apsara-Agentic-Cli.git\ncd Apsara-Agentic-Cli && python3 -m build",
  },
  {
    labelEn: "Install",
    labelKm: "ដំឡើង",
    command: "pipx install ./dist/apsara_agentic-0.1.0a2-py3-none-any.whl",
  },
  {
    labelEn: "Launch",
    labelKm: "ចាប់ផ្ដើម",
    command: "cd /path/to/your/project\napsara",
  },
];

export default function QuickstartCtaSection({ locale }: { locale: LandingLocale }) {
  const isKhmer = locale === "km";
  const [step, setStep] = useState(QUICKSTART_STEPS[0]);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);
  const copied = copiedCommand === step.command;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(step.command);
      setCopiedCommand(step.command);
    } catch {
      setCopiedCommand(null);
    }
  }

  return (
    <section id="get-started" className="landing-section-tinted border-t border-[var(--line-subtle)] py-16 sm:py-24">
      <div className="landing-wrap grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16" data-landing-reveal data-landing-stagger>
        <div>
          <p className="landing-kicker"><Terminal aria-hidden="true" /> {isKhmer ? "ចាប់ផ្ដើមប្រើ CLI" : "CLI quickstart"}</p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            {isKhmer ? "ដំណើរការ Apsara ក្នុងគម្រោងរបស់អ្នក។" : "Run Apsara in your repo."}
          </h2>
          <p className="mt-4 max-w-md leading-relaxed text-[var(--ink-secondary)]">
            {isKhmer
              ? "បង្កើត CLI ពីកូដប្រភព ដំឡើងតាម pipx រួចបើក Apsara ពីថតគម្រោងរបស់អ្នក។"
              : "Build the alpha from source, install it with pipx, then launch Apsara from your project folder."}
          </p>
          <div className="landing-hero-actions">
            <Link href={siteRoutes.install} className="pixel-btn-primary px-4 py-3 text-sm">
              {isKhmer ? "ការណែនាំដំឡើង" : "View install guide"}
            </Link>
            <Link href={siteRoutes.github} className="pixel-btn-secondary px-4 py-3 text-sm">
              {isKhmer ? "មើលកូដ CLI" : "View CLI source"}
            </Link>
          </div>
        </div>

        <div className="quickstart-terminal">
          <div className="quickstart-terminal-toolbar">
            <div role="group" aria-label={isKhmer ? "ជំហានដំឡើង" : "Install steps"}>
              {QUICKSTART_STEPS.map((item) => (
                <button
                  key={item.labelEn}
                  type="button"
                  aria-pressed={item === step}
                  onClick={() => {
                    setStep(item);
                    setCopiedCommand(null);
                  }}
                >
                  {isKhmer ? item.labelKm : item.labelEn}
                </button>
              ))}
            </div>
            <button type="button" onClick={handleCopy} aria-live="polite">
              {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
              {copied ? (isKhmer ? "បានចម្លង" : "Copied") : (isKhmer ? "ចម្លង" : "Copy")}
            </button>
          </div>
          <pre key={step.command} lang="en" className="landing-panel-change"><code>{step.command}</code></pre>
        </div>
      </div>
    </section>
  );
}
