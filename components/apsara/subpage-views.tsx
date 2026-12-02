"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Check, Copy } from "lucide-react";
import { landingCopy, type LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";
import { cn } from "@/lib/utils";
import DesktopPreview from "./desktop-preview";
import LandingScene from "./landing-scene";
import DesktopShowcase from "./desktop-showcase";
import InteractiveTuiPlayground from "./interactive-tui-playground";
import BuildingBlocksArchitecture from "./building-blocks-architecture";
import WorkflowCircuit from "./workflow-circuit";
import MascotStateLab from "./mascot-state-lab";
import QuickstartCtaSection from "./quickstart-cta-section";
import { SectionHeader } from "./pixel-primitives";

const CLI_REFERENCE = [
  { cmd: "apsara", group: "cli", en: "Launch the full-screen interactive terminal UI", km: "បើកផ្ទាំង Terminal ពេញអេក្រង់" },
  { cmd: "apsara --classic", group: "cli", en: "Use classic scrolling terminal chat mode", km: "ប្រើទម្រង់សន្ទនា Terminal បែបសាមញ្ញ" },
  { cmd: 'apsara run "<task>"', group: "cli", en: "Run a one-shot coding task and exit", km: "ដំណើរការកិច្ចការមួយលើក រួចបញ្ចប់" },
  { cmd: "apsara init", group: "cli", en: "Create a project-local .apsara/config.toml", km: "បង្កើត .apsara/config.toml ក្នុងគម្រោង" },
  { cmd: "apsara sessions", group: "cli", en: "List and resume saved workspace conversations", km: "មើល និងបន្តការសន្ទនាដែលបានរក្សាទុក" },
  { cmd: "apsara mcp", group: "cli", en: "Inspect configured MCP servers and verify links", km: "ពិនិត្យ និងផ្ទៀងផ្ទាត់ការតភ្ជាប់ MCP" },
  { cmd: "apsara trust", group: "cli", en: "Review or revoke digest-pinned workspace approvals", km: "ពិនិត្យ ឬដកសិទ្ធិទំនុកចិត្តគម្រោង" },
  { cmd: "apsara doctor [--live]", group: "cli", en: "Check Python, Git, keys, tools, and model access", km: "ត្រួតពិនិត្យបរិស្ថាន ឧបករណ៍ និងម៉ូដែល" },
  { cmd: "apsara eval suite.json", group: "cli", en: "Score recorded or live runs against fixtures", km: "វាយតម្លៃដំណើរការជាមួយសំណុំតេស្ត" },
  { cmd: "/model", group: "slash", en: "Switch model provider or local Ollama mid-session", km: "ប្ដូរម៉ូដែល ឬ Ollama កណ្ដាលវគ្គ" },
  { cmd: "/diff", group: "slash", en: "Review accumulated unified diffs in the session", km: "ពិនិត្យ diff សរុបក្នុងវគ្គសន្ទនា" },
  { cmd: "/undo · /undo-turn", group: "slash", en: "Restore the previous file or full multi-file turn", km: "ស្ដារឯកសារមុន ឬវគ្គកែប្រែទាំងមូល" },
  { cmd: "/usage · /report", group: "slash", en: "Inspect token budgets and export a run report", km: "មើលការប្រើប្រាស់ token និងនាំចេញរបាយការណ៍" },
  { cmd: "/memory · /help", group: "slash", en: "Manage local project notes and list all commands", km: "គ្រប់គ្រងកំណត់ត្រា និងបង្ហាញពាក្យបញ្ជាទាំងអស់" },
];

/* ── 1. INSTALL PAGE ─────────────────────────────────────────────────────── */
export function InstallView({ locale }: { locale: LandingLocale }) {
  const isKhmer = locale === "km";
  const copy = landingCopy[locale].install;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  const treeSitterCmd = "pipx inject apsara-agentic 'tree-sitter-language-pack>=1.0.0'";

  async function copyCommand(command: string) {
    try {
      await navigator.clipboard.writeText(command);
      setCopiedKey(command);
      setCopyStatus(copy.copiedLabel);
      window.setTimeout(() => {
        setCopiedKey(null);
        setCopyStatus("");
      }, 1800);
    } catch {
      setCopiedKey(null);
      setCopyStatus(
        isKhmer
          ? "មិនអាចចម្លងបាន។ សូមជ្រើសពាក្យបញ្ជា ហើយចម្លងដោយខ្លួនឯង។"
          : "Copy failed. Select the command to copy manually.",
      );
    }
  }

  return (
    <>
      <LandingScene className="landing-guide-intro" headingId="install-title" locale={locale}>
        <div className="landing-wrap">
          <SectionHeader
            id="install-title"
            eyebrow={copy.eyebrow}
            title={copy.titleLead}
            highlight={copy.titleHighlight}
            description={copy.description}
            headingLevel="h1"
            align="center"
            locale={locale}
          />
          <div className="landing-guide-actions" data-landing-preview>
            <a href="#install-steps" className="pixel-btn-primary px-4 py-3 text-sm">
              {isKhmer ? "មើលជំហានដំឡើង" : "View install steps"}
            </a>
            <p>{copy.promise}</p>
          </div>
        </div>
      </LandingScene>

      <section id="install-steps" className="landing-guide" aria-labelledby="install-steps-title">
        <div className="landing-wrap landing-guide-width">
          <h2 id="install-steps-title" className="text-2xl font-bold tracking-tight" data-landing-reveal>
            {isKhmer ? "បង្កើត និងដំឡើង CLI" : "Build and install the CLI"}
          </h2>
          {/* Quiet Alpha Notice */}
          <p
            data-landing-reveal
            className="mt-4 rounded-md border border-[var(--line-subtle)] bg-[var(--bg-panel)] px-5 py-4 text-sm leading-7 text-[var(--ink-secondary)]"
          >
            {isKhmer
              ? "កំណែ 0.1.0a2 ត្រូវបង្កើត និងដំឡើងពីកូដប្រភព។ កំណែចាស់ 0.1.0a1 មិនទាន់មានផ្ទាំង TUI និងការកែលម្អបច្ចុប្បន្នទេ។"
              : "Version 0.1.0a2 is built from source. The older 0.1.0a1 release does not include the current TUI or verification engine updates."}
          </p>

          {/* Flush Hairline Install Steps */}
          <div
            data-landing-reveal data-landing-stagger
            className="mt-6 divide-y divide-[var(--line-subtle)] overflow-hidden rounded-lg border border-[var(--line-subtle)] bg-[var(--bg-panel)]"
          >
            {copy.steps.map((step) => {
              const isCopied = copiedKey === step.command;
              return (
                <div
                  key={step.number}
                  className="grid gap-5 p-6 lg:grid-cols-[3rem_0.9fr_1.1fr] lg:items-center"
                >
                  <span lang="en" className="font-mono text-xs font-medium text-[var(--gold)]">
                    {step.number}
                  </span>

                  <div className="min-w-0">
                    <h2 className="text-base font-bold text-[var(--ink-primary)] sm:text-lg">
                      {step.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-6 text-[var(--ink-secondary)]">
                      {step.description}
                    </p>
                  </div>

                  <div className="flex min-w-0 items-center gap-3 rounded-md border border-[var(--terminal-border)] bg-[var(--bg-terminal)] px-4 py-3 text-[var(--terminal-ink)]">
                    <span lang="en" className="font-mono text-xs text-[var(--terminal-success)]">
                      $
                    </span>
                    <pre
                      lang="en"
                      className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-xs leading-6 text-[var(--terminal-secondary)]"
                    >
                      {step.command}
                    </pre>
                    <button
                      type="button"
                      onClick={() => copyCommand(step.command)}
                      aria-label={`${copy.copyLabel}: ${step.command}`}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[11px] text-[var(--terminal-muted)] transition-colors hover:text-[var(--terminal-gold)]"
                    >
                      {isCopied ? (
                        <Check className="size-3.5 text-[var(--terminal-success)]" aria-hidden="true" />
                      ) : (
                        <Copy className="size-3.5" aria-hidden="true" />
                      )}
                      <span className="hidden sm:inline">
                        {isCopied ? copy.copiedLabel : copy.copyLabel}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}

            {/* Optional Tree-sitter AST Pack */}
            <div
              className="grid gap-5 bg-[var(--bg-surface)]/45 p-6 lg:grid-cols-[3rem_0.9fr_1.1fr] lg:items-center"
            >
              <span lang="en" className="font-mono text-[11px] text-[var(--blue)]">
                OPT
              </span>
              <div className="min-w-0">
                <h2 className="text-base font-bold text-[var(--ink-primary)]">
                  {isKhmer ? "Tree-sitter AST (ជម្រើស)" : "Optional Tree-sitter symbols"}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-[var(--ink-secondary)]">
                  {isKhmer
                    ? "បន្ថែមការវិភាគ symbol សម្រាប់ JS/TS, Go, Rust, Java, Ruby, PHP, C# និង C/C++។"
                    : "Parser-accurate symbols across JS/TS, Go, Rust, Java, Ruby, PHP, C#, and C/C++."}
                </p>
              </div>
              <div className="flex min-w-0 items-center gap-3 rounded-md border border-[var(--terminal-border)] bg-[var(--bg-terminal)] px-4 py-3 text-[var(--terminal-ink)]">
                <span lang="en" className="font-mono text-xs text-[var(--terminal-blue)]">
                  $
                </span>
                <pre
                  lang="en"
                  className="min-w-0 flex-1 whitespace-pre-wrap break-words font-mono text-xs leading-6 text-[var(--terminal-secondary)]"
                >
                  {treeSitterCmd}
                </pre>
                <button
                  type="button"
                  onClick={() => copyCommand(treeSitterCmd)}
                  aria-label={`${copy.copyLabel}: ${treeSitterCmd}`}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-[11px] text-[var(--terminal-muted)] transition-colors hover:text-[var(--terminal-gold)]"
                >
                  {copiedKey === treeSitterCmd ? (
                    <Check className="size-3.5 text-[var(--terminal-success)]" aria-hidden="true" />
                  ) : (
                    <Copy className="size-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <p role="status" className="mt-3 min-h-5 font-mono text-xs text-[var(--gold)]">
            {copyStatus}
          </p>

          {/* Requirements & Privacy Split */}
          <div className="mt-8 grid gap-8 border-t border-[var(--line-subtle)] pt-10 lg:grid-cols-[0.75fr_1.25fr]">
            <div data-landing-reveal>
              <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                {copy.requirementsTitle}
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-6 text-[var(--ink-secondary)]">
                {copy.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs text-[var(--emerald)]">✓</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-landing-reveal>
              <h2 className="text-lg font-bold text-[var(--ink-primary)]">
                {copy.privacyTitle}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[var(--ink-secondary)]">
                {copy.privacyDescription}
              </p>
              <div className="mt-6 grid gap-5 sm:grid-cols-3">
                {copy.privacyPoints.map((pt) => (
                  <div key={pt.title} className="border-t border-[var(--line-subtle)] pt-3.5">
                    <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                      {pt.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-[var(--ink-secondary)]">
                      {pt.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href={siteRoutes.github}
              target="_blank"
              rel="noreferrer"
              className="pixel-btn-primary h-10 px-5 text-sm"
            >
              <span>{copy.githubLabel}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              href={siteRoutes.releases}
              target="_blank"
              rel="noreferrer"
              className="pixel-btn-secondary h-10 px-5 text-sm"
            >
              <span>{copy.releasesLabel}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── 2. PRODUCT OVERVIEW PAGE ────────────────────────────────────────────── */
export function ProductView({ locale }: { locale: LandingLocale }) {
  const copy = landingCopy[locale].showcase;
  const isKhmer = locale === "km";

  return (
    <>
      <LandingScene className="product-intro" headingId="product-title" locale={locale}>
        <div className="landing-wrap product-intro-layout">
          <div data-landing-intro>
            <p className="landing-kicker" lang="en">Apsara Agentic Desktop</p>
            <h1 id="product-title">
              {isKhmer ? "កន្លែងធ្វើការសម្រាប់គម្រោងកូដរបស់អ្នក" : "A desktop workspace for your code."}
            </h1>
            <p className="landing-hero-description">
              {isKhmer
                ? "ស្វែងយល់ រៀបចំផែនការ និងកែប្រែកូដជាមួយ Apsara។ ពិនិត្យ diff និងលទ្ធផលក្នុងបន្ទះចំហៀង ដោយប្រើម៉ាស៊ីន CLI ដដែល។"
                : "Switch between Chat, Plan, and Agent, then inspect diffs and artifacts alongside your conversation. The desktop app uses the same local engine as the CLI."}
            </p>
            <div className="landing-hero-actions">
              <Link href={siteRoutes.desktop} className="pixel-btn-primary px-4 py-3 text-sm">
                {isKhmer ? "មើលកូដ Desktop" : "View Desktop source"}
              </Link>
              <a href="#desktop" className="pixel-btn-secondary px-4 py-3 text-sm">
                {isKhmer ? "ស្វែងយល់ពីមុខងារ" : "Explore Desktop features"}
              </a>
            </div>
          </div>
          <div className="landing-hero-demo" data-landing-preview>
            <DesktopPreview locale={locale} />
          </div>
        </div>
      </LandingScene>

      <DesktopShowcase locale={locale} showProductLink={false} />
      <InteractiveTuiPlayground locale={locale} />

      <section className="border-t border-[var(--line-subtle)] py-20 sm:py-28">
        <div className="landing-wrap">
          <SectionHeader
            eyebrow={copy.whyEyebrow}
            title={copy.whyTitle}
            description={copy.whyDescription}
            locale={locale}
          />

          <div
            data-landing-reveal data-landing-stagger
            className="mt-12 grid divide-y divide-[var(--line-subtle)] border-y border-[var(--line-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {copy.notes.map((note) => (
              <div
                key={note.title}
                className="py-7 md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                  {note.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-secondary)]">
                  {note.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MascotStateLab locale={locale} />
      <QuickstartCtaSection locale={locale} />
    </>
  );
}

/* ── 3. CAPABILITIES PAGE ────────────────────────────────────────────────── */
export function CapabilitiesView({ locale }: { locale: LandingLocale }) {
  const isKhmer = locale === "km";
  const [filter, setFilter] = useState<"all" | "cli" | "slash">("all");

  const visibleCommands = CLI_REFERENCE.filter(
    (item) => filter === "all" || item.group === filter,
  );

  return (
    <>
      <BuildingBlocksArchitecture
        locale={locale}
        standaloneHeading
        showExploreLink={false}
      />

      <section className="py-16 sm:py-24">
        <div className="landing-wrap">
          <SectionHeader
            eyebrow={isKhmer ? "ឯកសារយោងពាក្យបញ្ជា" : "Command Reference"}
            title={isKhmer ? "ពាក្យបញ្ជា CLI និង Slash។" : "CLI & slash commands."}
            description={
              isKhmer
                ? "គ្រប់ពាក្យបញ្ជាដែលអាចប្រើបានក្នុង Apsara Agentic 0.1.0a2។"
                : "Every subcommand and in-session shortcut available in Apsara 0.1.0a2."
            }
            locale={locale}
            action={
              <div className="flex items-center gap-4 text-xs font-medium">
                {(
                  [
                    { id: "all", en: "All", km: "ទាំងអស់" },
                    { id: "cli", en: "CLI", km: "CLI" },
                    { id: "slash", en: "Slash /", km: "Slash /" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    aria-pressed={filter === tab.id}
                    className={cn(
                      "cursor-pointer pb-1 font-mono transition-colors",
                      filter === tab.id
                        ? "border-b border-[var(--gold)] text-[var(--gold)]"
                        : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]",
                    )}
                  >
                    {isKhmer ? tab.km : tab.en}
                  </button>
                ))}
              </div>
            }
          />

          <div
            data-landing-reveal
            className="mt-10 divide-y divide-[var(--line-subtle)] border-y border-[var(--line-subtle)]"
          >
            {visibleCommands.map((item) => (
              <div
                key={item.cmd}
                className="grid gap-1.5 py-3.5 sm:grid-cols-[240px_1fr_auto] sm:items-center sm:gap-4"
              >
                <code
                  lang="en"
                  className="font-mono text-xs font-semibold text-[var(--gold)] sm:text-[13px]"
                >
                  {item.cmd}
                </code>
                <p className="text-sm text-[var(--ink-secondary)]">
                  {isKhmer ? item.km : item.en}
                </p>
                <span lang="en" className="font-mono text-[10px] uppercase text-[var(--ink-muted)]">
                  {item.group}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuickstartCtaSection locale={locale} />
    </>
  );
}

/* ── 4. WORKFLOW PAGE ────────────────────────────────────────────────────── */
export function WorkflowView({ locale }: { locale: LandingLocale }) {
  const isKhmer = locale === "km";

  return (
    <>
      <WorkflowCircuit locale={locale} standaloneHeading />

      <section className="border-t border-[var(--line-subtle)] py-20 sm:py-28">
        <div className="landing-wrap">
          <SectionHeader
            eyebrow={isKhmer ? "ការការពារ និងការស្ដារ" : "Verification & Rollback"}
            title={isKhmer ? "ចំណុចស្ដារ និងការផ្ទៀងផ្ទាត់។" : "Checkpoints & verification."}
            locale={locale}
          />

          <div
            data-landing-reveal data-landing-stagger
            className="mt-12 grid divide-y divide-[var(--line-subtle)] border-y border-[var(--line-subtle)] md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            {[
              {
                enTitle: "Instant turn rollback",
                kmTitle: "ស្ដារវគ្គការងារភ្លាមៗ",
                enDesc:
                  "Every approved edit writes a local snapshot so /undo or /undo-turn restores files cleanly.",
                kmDesc:
                  "រាល់ការកែប្រែរក្សាទុក snapshot ក្នុងម៉ាស៊ីន ដើម្បីស្ដារវិញដោយ /undo ឬ /undo-turn។",
              },
              {
                enTitle: "Truthful verification",
                kmTitle: "ការផ្ទៀងផ្ទាត់ពិតប្រាកដ",
                enDesc:
                  "Detects Pytest, npm, Go, and Cargo suites and requires passing checks for completed_verified.",
                kmDesc:
                  "រកឃើញ Pytest, npm, Go និង Cargo ហើយបង្ហាញលទ្ធផលជាប់ ឬធ្លាក់យ៉ាងស្មោះត្រង់។",
              },
              {
                enTitle: "Multi-file critic pass",
                kmTitle: "ការពិនិត្យឡើងវិញលើឯកសារច្រើន",
                enDesc:
                  "Changes spanning multiple files trigger an independent critic review before handoff.",
                kmDesc:
                  "ការកែប្រែច្រើនឯកសារដំណើរការការត្រួតពិនិត្យបន្ថែមមុនពេលបញ្ចប់។",
              },
            ].map((item) => (
              <div
                key={item.enTitle}
                className="py-7 md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                  {isKhmer ? item.kmTitle : item.enTitle}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--ink-secondary)]">
                  {isKhmer ? item.kmDesc : item.enDesc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <QuickstartCtaSection locale={locale} />
    </>
  );
}

/* ── 5. NOT FOUND (404) PAGE ─────────────────────────────────────────────── */
export function NotFoundView({ locale }: { locale: LandingLocale }) {
  const isKhmer = locale === "km";

  return (
    <LandingScene className="landing-guide-intro landing-not-found" headingId="not-found-title" locale={locale}>
      <div className="mx-auto max-w-xl px-4 text-center sm:px-6" data-landing-intro>
        <Image
          src="/assets/brand/states/error.png"
          alt={isKhmer ? "តួអង្គអប្សរាបង្ហាញកំហុស 404" : "Apsara pixel mascot error pose"}
          width={160}
          height={212}
          priority
          className="pixel-sprite mx-auto h-36 w-auto object-contain"
        />
        <p lang="en" className="mt-6 font-mono text-xs tracking-[0.2em] text-[var(--coral)]">
          404
        </p>
        <h1 id="not-found-title" className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-4xl">
          {isKhmer ? "រកមិនឃើញទំព័រនេះទេ។" : "This route leads nowhere."}
        </h1>
        <p className="mt-3 text-sm leading-7 text-[var(--ink-secondary)] sm:text-base">
          {isKhmer
            ? "ត្រឡប់ទៅទំព័រដើម ឬមើលការណែនាំដំឡើង CLI។"
            : "The requested path is outside the workspace. Head back home or open the install guide."}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={siteRoutes.home} className="pixel-btn-primary h-10 px-5 text-sm">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>{isKhmer ? "ទៅទំព័រដើម" : "Back to home"}</span>
          </Link>
          <Link href={siteRoutes.install} className="pixel-btn-secondary h-10 px-5 text-sm">
            {isKhmer ? "ការណែនាំដំឡើង" : "Install guide"}
          </Link>
        </div>
      </div>
    </LandingScene>
  );
}
