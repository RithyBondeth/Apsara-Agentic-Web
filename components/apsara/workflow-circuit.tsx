"use client";

import { useState } from "react";
import { Check, Copy, KeyRound, ShieldCheck, TerminalSquare } from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./pixel-primitives";
import { LandingSection } from "./landing-scene";

const WORKFLOW_STEPS = [
  {
    icon: TerminalSquare,
    tone: "bg-[var(--blue-dim)] text-[var(--blue)] border-[var(--blue-border)]",
    titleEn: "Open in your repo",
    titleKm: "បើកក្នុងថតគម្រោង",
    descEn:
      "Run apsara right from your project folder. No separate workspace, cloud sync, or account required.",
    descKm:
      "ដំណើរការ apsara ផ្ទាល់ពីថតគម្រោងរបស់អ្នក ដោយមិនចាំបាច់បង្កើតគណនី ឬផ្ទុកកូដឡើង Cloud។",
    command: "cd your-project && apsara",
  },
  {
    icon: KeyRound,
    tone: "bg-[var(--emerald-dim)] text-[var(--emerald)] border-[var(--emerald)]/30",
    titleEn: "Connect your model",
    titleKm: "ភ្ជាប់ម៉ូដែលរបស់អ្នក",
    descEn:
      "Enter your provider API key for this session, save it locally with owner-only permissions, or use Ollama.",
    descKm:
      "បញ្ចូល API key សម្រាប់វគ្គនេះ ឬរក្សាទុកសុវត្ថិភាពក្នុងម៉ាស៊ីន ឬជ្រើសរើស Ollama ក្នុងម៉ាស៊ីនផ្ទាល់។",
    command: "/key set openai",
  },
  {
    icon: ShieldCheck,
    tone: "bg-[var(--gold-dim)] text-[var(--gold)] border-[var(--gold-border)]",
    titleEn: "Review & verify",
    titleKm: "ពិនិត្យ និងផ្ទៀងផ្ទាត់",
    descEn:
      "Approve unified diffs before disk writes, inspect test results, and restore any turn via /undo-turn.",
    descKm:
      "ពិនិត្យ និងអនុម័ត diff មុនអនុវត្ត មើលលទ្ធផលតេស្ត ហើយស្ដារកំណែមុនបានគ្រប់ពេលតាម /undo-turn។",
    command: "/diff · /report · /undo-turn",
  },
];

export default function WorkflowCircuit({
  locale,
  standaloneHeading = false,
}: {
  locale: LandingLocale;
  standaloneHeading?: boolean;
}) {
  const isKhmer = locale === "km";
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  async function copy(cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      setCopiedCmd(cmd);
      window.setTimeout(() => setCopiedCmd(null), 1600);
    } catch {
      setCopiedCmd(null);
    }
  }

  return (
    <LandingSection
      id="workflow"
      className="border-b border-[var(--line-subtle)] py-16 sm:py-24"
      headingId="workflow-section-heading"
      standalone={standaloneHeading}
      locale={locale}
    >
      <div className="landing-wrap">
        <SectionHeader
          id="workflow-section-heading"
          eyebrow={isKhmer ? "របៀបដំណើរការ" : "How it works"}
          title={isKhmer ? "ពីការកំណត់រហូតដល់ការផ្ទៀងផ្ទាត់" : "From setup to verified changes."}
          description={
            isKhmer
              ? "បីជំហានសាមញ្ញដើម្បីចាប់ផ្ដើមសរសេរកូដក្នុង Terminal របស់អ្នក"
              : "Three simple steps from opening your repo to verified, reviewable code."
          }
          headingLevel={standaloneHeading ? "h1" : "h2"}
          locale={locale}
        />

        <div className="relative mt-14">
          <div className="workflow-steps" data-landing-reveal data-landing-preview data-landing-stagger>
            {WORKFLOW_STEPS.map((step) => {
              const Icon = step.icon;
              const isCopied = copiedCmd === step.command;
              return (
                <article
                  key={step.command}
                  className="workflow-step"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "landing-card-icon flex size-10 items-center justify-center rounded-xl border",
                          step.tone,
                        )}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                    </div>

                    <h3
                      className={cn(
                        "mt-5 text-xl font-semibold tracking-[-0.02em] text-[var(--ink-primary)]",
                        isKhmer ? "leading-khmer" : "",
                      )}
                    >
                      {isKhmer ? step.titleKm : step.titleEn}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {isKhmer ? step.descKm : step.descEn}
                    </p>
                  </div>

                  <div className="mt-6 flex min-w-0 items-center justify-between gap-2 rounded-md border border-[var(--line-subtle)] bg-[var(--bg-code)] px-3.5 py-2.5 font-mono text-xs">
                    <div lang="en" className="min-w-0 flex-1 overflow-x-auto">
                      <span className="mr-1.5 text-[var(--gold)]">$</span>
                      <code className="break-all text-[var(--ink-primary)] sm:break-normal">
                        {step.command}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => copy(step.command)}
                      aria-label={`Copy command: ${step.command}`}
                      className="shrink-0 cursor-pointer text-[var(--ink-muted)] transition-colors hover:text-[var(--gold)]"
                    >
                      {isCopied ? (
                        <Check className="size-3.5 text-[var(--emerald)]" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </LandingSection>
  );
}
