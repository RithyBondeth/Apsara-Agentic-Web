"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Check,
  CheckCircle2,
  Eye,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { cn } from "@/lib/utils";
import { PixelWordmark, SectionHeader } from "./pixel-primitives";
import { MASCOT_STATES, type MascotStateId } from "./mascot-states";

type ScenarioId = "health" | "auth" | "mcp";

type ScenarioStage = {
  id: string;
  code: string;
  labelEn: string;
  labelKm: string;
  descEn: string;
  descKm: string;
  mascot: MascotStateId;
  contextPct: number;
  tokens: string;
  turns: number;
  elapsed: string;
};

type ScenarioData = {
  id: ScenarioId;
  tabEn: string;
  tabKm: string;
  promptEn: string;
  promptKm: string;
  workspace: string;
  model: string;
  provider: string;
  fileTarget: string;
  toolReads: { tool: string; arg: string; meta: string }[];
  planNoteEn: string;
  planNoteKm: string;
  diffLines: { type: "ctx" | "add" | "del"; text: string }[];
  verifyCmd: string;
  verifyOutput: string;
  verifySummaryEn: string;
  verifySummaryKm: string;
};

const SCENARIOS: ScenarioData[] = [
  {
    id: "health",
    tabEn: "Add /health endpoint",
    tabKm: "បន្ថែម /health endpoint",
    promptEn: "Add a /health endpoint that returns status ok and version metadata.",
    promptKm: "បន្ថែម /health endpoint ដែលត្រឡប់ status ok និងព័ត៌មានកំណែ។",
    workspace: "~/projects/api-service",
    model: "Space Bunny Free",
    provider: "OpenCode Zen",
    fileTarget: "src/app/routes.py",
    toolReads: [
      { tool: "read_file", arg: "src/app/routes.py", meta: "142 lines" },
      { tool: "search_files", arg: "tests/test_routes.py", meta: "6 matches" },
    ],
    planNoteEn:
      "Located the FastAPI router and test suite. Prepared an exact-match patch for src/app/routes.py.",
    planNoteKm:
      "បានរកឃើញ FastAPI router និងឯកសារតេស្ត។ បានរៀបចំការកែប្រែសម្រាប់ src/app/routes.py។",
    diffLines: [
      { type: "ctx", text: "  @router.get(\"/status\")" },
      { type: "ctx", text: "  def status(): return {\"ready\": True}" },
      { type: "add", text: "+ @router.get(\"/health\")" },
      { type: "add", text: "+ def health():" },
      { type: "add", text: "+     return {\"status\": \"ok\", \"version\": APP_VERSION}" },
    ],
    verifyCmd: "python -m pytest tests/test_routes.py -q",
    verifyOutput: "............ [100%] · 12 passed in 0.42s",
    verifySummaryEn: "completed_verified · Checkpoint #04 saved",
    verifySummaryKm: "បានផ្ទៀងផ្ទាត់ · រក្សាទុកចំណុចស្ដារ #04",
  },
  {
    id: "auth",
    tabEn: "Fix refresh race",
    tabKm: "កែកំហុស token refresh",
    promptEn: "Fix the concurrent refresh-token race condition in auth/session.ts.",
    promptKm: "កែកំហុស race condition ក្នុង auth/session.ts ពេល refresh token ដំណាលគ្នា។",
    workspace: "~/projects/web-core",
    model: "qwen2.5-coder:32b",
    provider: "Ollama (Local)",
    fileTarget: "src/auth/session.ts",
    toolReads: [
      { tool: "find_symbols", arg: "refreshSession", meta: "3 refs" },
      { tool: "read_file", arg: "src/auth/session.ts", meta: "96 lines" },
    ],
    planNoteEn:
      "Parallel expired requests trigger duplicate refresh calls. Sharing a single in-flight promise fixes it.",
    planNoteKm:
      "សំណើដំណាលគ្នាហៅ refresh ស្ទួនគ្នា។ ប្រើ in-flight promise រួមគ្នាដើម្បីដោះស្រាយ។",
    diffLines: [
      { type: "del", text: "- export async function refreshSession() {" },
      { type: "del", text: "-   return await postRefreshToken();" },
      { type: "add", text: "+ let inflight: Promise<Session> | null = null;" },
      { type: "add", text: "+ export function refreshSession() {" },
      { type: "add", text: "+   return (inflight ??= postRefreshToken().finally(() => { inflight = null; }));" },
    ],
    verifyCmd: "npm test -- session.spec.ts",
    verifyOutput: "PASS tests/session.spec.ts · 9 passed (0.31s)",
    verifySummaryEn: "completed_verified · Ollama local",
    verifySummaryKm: "បានផ្ទៀងផ្ទាត់ · Ollama ក្នុងម៉ាស៊ីន",
  },
  {
    id: "mcp",
    tabEn: "MCP schema check",
    tabKm: "ពិនិត្យតាម MCP",
    promptEn: "Inspect staging schema via MCP postgres server and add missing index migration.",
    promptKm: "ពិនិត្យ schema តាម MCP server ហើយបង្កើត migration បន្ថែម index ដែលខ្វះ។",
    workspace: "~/projects/ledger-api",
    model: "gpt-4.1",
    provider: "OpenAI BYOK",
    fileTarget: "migrations/014_add_idx.sql",
    toolReads: [
      { tool: "mcp.pg_describe", arg: "invoices", meta: "read-only" },
      { tool: "search_files", arg: "migrations/*.sql", meta: "13 files" },
    ],
    planNoteEn:
      "Detected sequential scan on invoices(org_id, created_at). Drafted an idempotent index migration.",
    planNoteKm:
      "បានរកឃើញ sequential scan លើ invoices(org_id, created_at)។ បានរៀបចំ SQL migration។",
    diffLines: [
      { type: "ctx", text: "  -- Migration 014: composite lookup index" },
      { type: "add", text: "+ CREATE INDEX CONCURRENTLY IF NOT EXISTS" },
      { type: "add", text: "+   idx_invoices_org_created" },
      { type: "add", text: "+   ON invoices (org_id, created_at DESC);" },
    ],
    verifyCmd: "cargo test --test migration_lint",
    verifyOutput: "test result: ok. 7 passed; 0 failed",
    verifySummaryEn: "completed_verified · MCP write guard intact",
    verifySummaryKm: "បានផ្ទៀងផ្ទាត់ · MCP ការពារការកែទិន្នន័យ",
  },
];

const STAGES: ScenarioStage[] = [
  {
    id: "explore",
    code: "01",
    labelEn: "Explore workspace",
    labelKm: "ស្វែងយល់ពីកូដ",
    descEn: "Scoped file reads, AST symbols, and Git history.",
    descKm: "អានឯកសារ ស្វែងរកសញ្ញា និងប្រវត្តិ Git។",
    mascot: "tools",
    contextPct: 14,
    tokens: "18.4k",
    turns: 1,
    elapsed: "1.2s",
  },
  {
    id: "diff",
    code: "02",
    labelEn: "Propose diff",
    labelKm: "ស្នើការកែប្រែ",
    descEn: "Exact-match patch previewed before touching disk.",
    descKm: "បង្ហាញ diff មុនពេលកែប្រែឯកសារពិត។",
    mascot: "thinking",
    contextPct: 19,
    tokens: "24.1k",
    turns: 2,
    elapsed: "2.4s",
  },
  {
    id: "approve",
    code: "03",
    labelEn: "Approve change",
    labelKm: "អនុម័តការកែប្រែ",
    descEn: "Review lines, approve, or restore a checkpoint.",
    descKm: "ពិនិត្យ អនុម័ត ឬត្រឡប់តាមចំណុចស្ដារ។",
    mascot: "approval",
    contextPct: 22,
    tokens: "28.0k",
    turns: 2,
    elapsed: "waiting",
  },
  {
    id: "verify",
    code: "04",
    labelEn: "Verify & checkpoint",
    labelKm: "ផ្ទៀងផ្ទាត់",
    descEn: "Runs project checks before marking verified.",
    descKm: "ដំណើរការតេស្តគម្រោងមុនបញ្ជាក់ជោគជ័យ។",
    mascot: "success",
    contextPct: 26,
    tokens: "33.1k",
    turns: 3,
    elapsed: "3.1s",
  },
];

export default function InteractiveTuiPlayground({
  locale,
  standaloneHeading = false,
}: {
  locale: LandingLocale;
  standaloneHeading?: boolean;
}) {
  const isKhmer = locale === "km";
  const [scenarioId, setScenarioId] = useState<ScenarioId>("health");
  const [stageIdx, setStageIdx] = useState(2);
  const [autoPlay, setAutoPlay] = useState(false);
  const [expandedDiff, setExpandedDiff] = useState(false);
  const [undoFlash, setUndoFlash] = useState(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const currentStage = STAGES[stageIdx] ?? STAGES[0];
  const mascotInfo =
    MASCOT_STATES.find((m) => m.id === currentStage.mascot) ?? MASCOT_STATES[0];

  useEffect(() => {
    if (!autoPlay) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % STAGES.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [autoPlay]);

  const filledBlocks = Math.max(1, Math.round((currentStage.contextPct / 100) * 10));
  const emptyBlocks = 10 - filledBlocks;

  return (
    <section
      id="playground"
      className="py-16 sm:py-24"
      aria-labelledby="playground-heading"
    >
      <div className="landing-wrap">
        <SectionHeader
          id="playground-heading"
          eyebrow={isKhmer ? "សាកល្បង Terminal" : "Terminal preview"}
          title={
            isKhmer
              ? "ពីសំណើរបស់អ្នក ទៅការកែប្រែ"
              : "From request to reviewed diff."
          }
          highlight={isKhmer ? "ដែលអាចពិនិត្យបាន។" : undefined}
          description={
            isKhmer
              ? "ជ្រើសរើសឧទាហរណ៍ ហើយចុចតាមដំណាក់កាលនីមួយៗ ដើម្បីមើលរបៀបដែល Apsara អានកូដ ស្នើ diff និងផ្ទៀងផ្ទាត់។"
              : "Switch tasks, step through the loop, or approve the diff directly inside the terminal preview."
          }
          headingLevel={standaloneHeading ? "h1" : "h2"}
          align="left"
          locale={locale}
          action={
            <button
              type="button"
              onClick={() => setAutoPlay((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--gold)]"
            >
              {autoPlay ? (
                <Pause className="size-3.5 text-[var(--gold)]" aria-hidden="true" />
              ) : (
                <Play className="size-3.5 text-[var(--gold)]" aria-hidden="true" />
              )}
              <span>
                {autoPlay
                  ? isKhmer
                    ? "ផ្អាក"
                    : "Pause auto-cycle"
                  : isKhmer
                    ? "លេងស្វ័យប្រវត្តិ"
                    : "Auto-play"}
              </span>
            </button>
          }
        />

        {/* Modern Segmented Pill Scenario Tabs */}
        <div
          data-landing-reveal
          className="mt-10 inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--line-subtle)] bg-[var(--bg-surface)] p-1"
          role="group"
          aria-label={isKhmer ? "ឧទាហរណ៍ការងារ" : "Example coding tasks"}
        >
          {SCENARIOS.map((item) => {
            const active = item.id === scenarioId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setScenarioId(item.id);
                  setStageIdx(0);
                  setExpandedDiff(false);
                  setUndoFlash(false);
                }}
                className={cn(
                  "cursor-pointer rounded-full px-4 py-1.5 text-xs transition-all duration-200 sm:text-sm",
                  active
                    ? "bg-[var(--bg-panel)] font-semibold text-[var(--ink-primary)] shadow-[inset_0_1px_0_var(--specular),0_1px_3px_rgba(0,0,0,0.12)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]",
                )}
              >
                {isKhmer ? item.tabKm : item.tabEn}
              </button>
            );
          })}
        </div>

        {/* Clean 2-Column Layout: Minimal Stepper + Obsidian Terminal */}
        <div
          data-landing-reveal
          className="mt-8 grid gap-8 lg:grid-cols-[0.34fr_0.66fr] lg:items-start"
        >
          {/* Left: Clean Hairline Step List */}
          <div className="min-w-0">
            <div className="divide-y divide-[var(--line-subtle)] border-y border-[var(--line-subtle)]">
              {STAGES.map((st, idx) => {
                const active = idx === stageIdx;
                const completed = idx < stageIdx;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setAutoPlay(false);
                      setStageIdx(idx);
                      setUndoFlash(false);
                    }}
                    className={cn(
                      "group relative flex w-full cursor-pointer items-start gap-3.5 py-4 pr-3 pl-4 text-left transition-colors",
                      active ? "bg-[var(--bg-panel)]" : "hover:bg-[var(--bg-surface)]/60",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute top-0 bottom-0 left-0 w-0.5 transition-colors",
                        active
                          ? "bg-[var(--gold)]"
                          : completed
                            ? "bg-[var(--emerald)]/60"
                            : "bg-transparent",
                      )}
                    />
                    <span
                      lang="en"
                      className={cn(
                        "mt-0.5 font-mono text-xs font-medium",
                        active
                          ? "text-[var(--gold)]"
                          : completed
                            ? "text-[var(--emerald)]"
                            : "text-[var(--ink-muted)]",
                      )}
                    >
                      {completed ? "✓" : st.code}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p
                        className={cn(
                          "text-sm font-bold",
                          active ? "text-[var(--ink-primary)]" : "text-[var(--ink-secondary)]",
                        )}
                      >
                        {isKhmer ? st.labelKm : st.labelEn}
                      </p>
                      <p className="mt-1 text-xs leading-5 text-[var(--ink-muted)]">
                        {isKhmer ? st.descKm : st.descEn}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <p className="mt-4 font-mono text-[11px] leading-5 text-[var(--ink-muted)]">
              {isKhmer
                ? "ឧទាហរណ៍បង្ហាញការប្រើប្រាស់ មិនដំណើរការពាក្យបញ្ជាពិតទេ។"
                : "Illustrative preview — no commands or disk writes run here."}
            </p>
          </div>

          {/* Right: Clean Obsidian TUI Shell */}
          <div className="minimal-terminal flex min-w-0 flex-col overflow-hidden" aria-live="polite">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--terminal-border)] bg-[var(--bg-terminal-bar)] px-4 py-2.5 font-mono text-xs text-[var(--terminal-muted)]" lang="en">
              <span>apsara --tui</span>
              <span className="text-[var(--terminal-muted)]">{scenario.workspace}</span>
            </div>

            <div className="grid min-h-[430px] md:grid-cols-[1fr_200px]">
              {/* Transcript */}
              <div className="flex min-w-0 flex-col justify-between p-5">
                <div key={scenario.workspace} className="space-y-4 landing-panel-change">
                  <div className="flex justify-center border-b border-[var(--terminal-border)] pb-4">
                    <PixelWordmark pixelSize={5} />
                  </div>

                  <div className="border-l-2 border-[var(--terminal-blue)] pl-3 font-mono text-xs text-[var(--terminal-ink)]">
                    <span className="mr-2 text-[var(--terminal-blue)]">&gt;</span>
                    <span>{isKhmer ? scenario.promptKm : scenario.promptEn}</span>
                  </div>

                  <div className="space-y-1 font-mono text-[11px]" lang="en">
                    {scenario.toolReads.map((call) => (
                      <div key={call.tool + call.arg} className="flex flex-wrap items-center gap-2">
                        <span className="text-[var(--terminal-success)]">✓</span>
                        <span className="text-[var(--terminal-blue)]">{call.tool}</span>
                        <span className="text-[var(--terminal-secondary)]">{call.arg}</span>
                        <span className="text-[var(--terminal-muted)]">· {call.meta}</span>
                      </div>
                    ))}
                  </div>

                  {stageIdx >= 1 ? (
                    <div className="space-y-2.5 landing-panel-change">
                      <p className="text-xs leading-6 text-[var(--terminal-secondary)]">
                        {isKhmer ? scenario.planNoteKm : scenario.planNoteEn}
                      </p>

                      <div className="rounded border border-[var(--terminal-border)] bg-[var(--bg-terminal)] p-3 font-mono text-[11px]" lang="en">
                        <p className="mb-2 text-[10px] text-[var(--terminal-gold)]">
                          {scenario.fileTarget}
                        </p>
                        <div className="space-y-0.5 overflow-x-auto">
                          {scenario.diffLines.map((line, i) => (
                            <pre
                              key={i}
                              className={cn(
                                "whitespace-pre-wrap break-all leading-5",
                                line.type === "add"
                                  ? "bg-[var(--terminal-success)]/10 text-[var(--terminal-success)]"
                                  : line.type === "del"
                                    ? "bg-[var(--terminal-danger)]/10 text-[var(--terminal-danger)]"
                                    : "text-[var(--terminal-muted)]",
                              )}
                            >
                              {line.text}
                            </pre>
                          ))}
                          {expandedDiff ? (
                            <pre className="mt-1 border-t border-[var(--terminal-border)] pt-1 text-[var(--terminal-muted)]">
                              {"  @@ snapshot: .apsara/checkpoints/ckpt_04.json @@"}
                            </pre>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ) : null}

                  {stageIdx === 2 ? (
                    <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px]">
                      <button
                        type="button"
                        onClick={() => {
                          setAutoPlay(false);
                          setUndoFlash(false);
                          setStageIdx(3);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[var(--terminal-success)] px-3 py-1.5 font-semibold text-[var(--terminal-action-ink)] transition-opacity hover:opacity-90"
                      >
                        <Check className="size-3.5" aria-hidden="true" />
                        <span>{isKhmer ? "↵ អនុម័ត" : "↵ Approve"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setExpandedDiff((v) => !v)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--terminal-border)] px-2.5 py-1.5 text-[var(--terminal-secondary)] transition-colors hover:border-[var(--terminal-blue)]"
                      >
                        <Eye className="size-3.5" aria-hidden="true" />
                        <span>{expandedDiff ? (isKhmer ? "បង្រួម" : "Hide meta") : isKhmer ? "មើលលម្អិត" : "Full diff"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAutoPlay(false);
                          setUndoFlash(true);
                          setStageIdx(1);
                          window.setTimeout(() => setUndoFlash(false), 1800);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[var(--terminal-border)] px-2.5 py-1.5 text-[var(--terminal-gold)] transition-colors hover:border-[var(--terminal-gold)]"
                      >
                        <RotateCcw className="size-3.5" aria-hidden="true" />
                        <span lang="en">/undo</span>
                      </button>
                    </div>
                  ) : null}

                  {undoFlash ? (
                    <p className="font-mono text-[11px] text-[var(--terminal-gold)]">
                      ↺ {isKhmer ? "បានស្ដារឯកសារត្រឡប់វិញ។" : "Restored from checkpoint."}
                    </p>
                  ) : null}

                  {stageIdx === 3 ? (
                    <div className="space-y-1 border-l-2 border-[var(--terminal-success)] pl-3 font-mono text-[11px]">
                      <p lang="en" className="text-[var(--terminal-secondary)]">
                        <span className="text-[var(--terminal-gold)]">$</span> {scenario.verifyCmd}
                      </p>
                      <p lang="en" className="text-[var(--terminal-success)]">
                        {scenario.verifyOutput}
                      </p>
                      <p className="flex items-center gap-1.5 pt-0.5 text-[var(--terminal-success)]">
                        <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{isKhmer ? scenario.verifySummaryKm : scenario.verifySummaryEn}</span>
                      </p>
                    </div>
                  ) : null}
                </div>

                {/* Minimal Input Footer */}
                <div
                  lang="en"
                  className="mt-5 flex items-center justify-between border-t border-[var(--terminal-border)] pt-3 font-mono text-[10px] text-[var(--terminal-muted)]"
                >
                  <span>
                    <strong className="text-[var(--terminal-blue)]">Build</strong> · {scenario.model}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span>{currentStage.elapsed}</span>
                    <span className="pixel-blink inline-block h-3 w-1 bg-[var(--terminal-gold)]" />
                  </span>
                </div>
              </div>

              {/* Quiet Sidebar with Live Pixel Mascot */}
              <aside
                lang="en"
                className="flex flex-col justify-between border-t border-[var(--terminal-border)] bg-[var(--terminal-surface)] p-4 font-mono text-[10px] leading-5 text-[var(--terminal-muted)] md:border-t-0 md:border-l"
              >
                <div key={scenario.workspace} className="space-y-4 landing-panel-change">
                  <div className="flex flex-col items-center py-2 text-center">
                    <div key={mascotInfo.id} className="animate-sprite-enter">
                      <Image
                        src={mascotInfo.src}
                        alt={`Apsara mascot: ${mascotInfo.labelEn}`}
                        width={150}
                        height={198}
                        className="pixel-sprite h-[82px] w-auto object-contain"
                      />
                    </div>
                    <p
                      className="mt-2 font-medium"
                      style={{ color: mascotInfo.color }}
                    >
                      {mascotInfo.labelEn}
                    </p>
                  </div>

                  <div className="border-t border-[var(--terminal-border)] pt-3">
                    <p className="text-[var(--terminal-blue)]">Context</p>
                    <p className="mt-1">
                      <span className="text-[var(--terminal-success)]">{"▰".repeat(filledBlocks)}</span>
                      <span className="text-[var(--terminal-border)]">{"▱".repeat(emptyBlocks)}</span>{" "}
                      {currentStage.contextPct}%
                    </p>
                    <p className="text-[var(--terminal-secondary)]">{currentStage.tokens} tokens</p>
                  </div>

                  <div className="border-t border-[var(--terminal-border)] pt-3">
                    <p className="text-[var(--terminal-gold)]">Model</p>
                    <p className="mt-1 text-[var(--terminal-ink)]">{scenario.model}</p>
                    <p>{scenario.provider}</p>
                  </div>
                </div>

                <p className="mt-4 border-t border-[var(--terminal-border)] pt-3 text-[var(--terminal-muted)]">
                  /diff · /undo · /report
                </p>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
