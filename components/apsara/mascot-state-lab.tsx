"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";
import { cn } from "@/lib/utils";
import { MASCOT_STATES, type MascotStateId } from "./mascot-states";
import { SectionHeader } from "./pixel-primitives";

export default function MascotStateLab({
  locale,
}: {
  locale: LandingLocale;
}) {
  const isKhmer = locale === "km";
  const [selectedState, setSelectedState] = useState<MascotStateId>("idle");
  const current =
    MASCOT_STATES.find((s) => s.id === selectedState) ?? MASCOT_STATES[0];

  return (
    <section
      id="behind-apsara"
      className="py-24 sm:py-28"
      aria-labelledby="behind-heading"
    >
      <div className="landing-wrap">
        <SectionHeader
          id="behind-heading"
          eyebrow={isKhmer ? "រឿងរ៉ាវរបស់ Apsara" : "Behind Apsara"}
          title={isKhmer ? "ឫសគល់សិល្បៈខ្មែរ។" : "Khmer roots."}
          highlight={isKhmer ? "ឧបករណ៍សម្រាប់អ្នកអភិវឌ្ឍន៍។" : "A developer’s tool."}
          description={
            isKhmer
              ? "ម្កុដមាស និងស្បៃខៀវរបស់តួអង្គអប្សរា ទទួលការបំផុសគំនិតពីរបាំបុរាណខ្មែរ ហើយផ្លាស់ប្តូរកាយវិការតាមស្ថានភាព CLI។"
              : "The Apsara dancer draws on Khmer classical dance and shifts pose live in your terminal as the agent thinks, runs tools, or waits for approval."
          }
          locale={locale}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
          {/* Left: Clean Minimalist 7-State Pixel Mascot Gallery */}
          <div
            data-landing-reveal
            className="minimal-block flex min-w-0 flex-col justify-between p-6 sm:p-8"
          >
            <div className="minimal-terminal grid items-center gap-6 p-5 sm:grid-cols-[164px_1fr] sm:p-6">
              <div className="flex flex-col items-center justify-center py-2">
                <div key={current.id} className="animate-sprite-enter pixel-float">
                  <Image
                    src={current.src}
                    alt={
                      isKhmer
                        ? `តួអង្គអប្សរាស្ថានភាព ${current.labelKm}`
                        : `Apsara pixel mascot — ${current.labelEn}`
                    }
                    width={317}
                    height={420}
                    className="pixel-sprite h-[138px] w-auto object-contain"
                  />
                </div>
              </div>

              <div className="min-w-0 space-y-3">
                <p
                  lang="en"
                  className="font-mono text-[11px]"
                  style={{ color: current.color }}
                >
                  state · {current.id}
                </p>
                <h3 className="text-xl font-bold text-[var(--terminal-ink)]">
                  {isKhmer ? current.labelKm : current.labelEn}
                </h3>
                <p className="text-sm leading-6 text-[var(--terminal-muted)]">
                  {isKhmer ? current.statusKm : current.statusEn}
                </p>
                <pre
                  lang="en"
                  className="whitespace-pre-wrap break-words rounded border border-[var(--terminal-border)] bg-[var(--bg-terminal)] px-3 py-2 font-mono text-[11px] leading-5 text-[var(--terminal-gold)]"
                >
                  <code>{current.eventJson}</code>
                </pre>
              </div>
            </div>

            {/* Quiet 7-Pose Picker Row */}
            <div className="mt-6 grid grid-cols-4 gap-2 sm:grid-cols-7">
              {MASCOT_STATES.map((st) => {
                const active = st.id === selectedState;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setSelectedState(st.id)}
                    aria-pressed={active}
                    className={cn(
                      "flex cursor-pointer flex-col items-center gap-1.5 rounded-md border py-2.5 px-1 text-center transition-colors",
                      active
                        ? "border-[var(--gold-border)] bg-[var(--gold-dim)]"
                        : "border-transparent hover:border-[var(--line-subtle)] hover:bg-[var(--bg-surface)]",
                    )}
                  >
                    <Image
                      src={st.src}
                      alt=""
                      width={56}
                      height={74}
                      className="pixel-sprite h-9 w-auto object-contain"
                    />
                    <span
                      className={cn(
                        "font-mono text-[10px]",
                        active
                          ? "font-semibold text-[var(--gold)]"
                          : "text-[var(--ink-muted)]",
                      )}
                    >
                      {isKhmer ? st.labelKm : st.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Quiet Editorial Creator Card */}
          <div
            data-landing-reveal
            className="minimal-block flex min-w-0 flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                {isKhmer ? "អ្នកអភិវឌ្ឍន៍" : "Creator"}
              </p>

              <div className="mt-5 flex items-center gap-3.5">
                <Image
                  src="/assets/brand/logo-mark.png"
                  alt="Apsara Agentic icon"
                  width={48}
                  height={48}
                  className="pixel-sprite size-12 object-contain"
                />
                <div>
                  <h3 className="text-xl font-bold text-[var(--ink-primary)]">
                    Bondeth
                  </h3>
                  <p className="text-sm text-[var(--ink-secondary)]">
                    {isKhmer ? "អ្នកបង្កើត Apsara Agentic" : "Developer of Apsara Agentic"}
                  </p>
                </div>
              </div>

              <p className="mt-6 text-sm leading-7 text-[var(--ink-secondary)] sm:text-base">
                {isKhmer
                  ? "Bondeth បង្កើត Apsara Agentic ដោយផ្សំឧបករណ៍សរសេរកូដក្នុងម៉ាស៊ីនផ្ទាល់ ជាមួយនឹងអត្តសញ្ញាណសិល្បៈខ្មែរ ដែលផ្តល់ភាពច្បាស់លាស់ និងសុវត្ថិភាព។"
                  : "Bondeth builds Apsara Agentic to bring calm, local-first coding tools and Khmer pixel craft into the everyday terminal."}
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 border-t border-[var(--line-subtle)] pt-6 text-sm font-medium">
              <Link
                href={siteRoutes.developer}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--gold)] transition-opacity hover:opacity-80"
              >
                <span>{isKhmer ? "មើល GitHub" : "GitHub profile"}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href={siteRoutes.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
              >
                <span>{isKhmer ? "មើលកូដប្រភព" : "Explore source"}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
