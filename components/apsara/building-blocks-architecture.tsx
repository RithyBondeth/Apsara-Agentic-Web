"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FolderSearch,
  GitBranch,
  History,
  ListChecks,
  Plug,
  ShieldCheck,
} from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./pixel-primitives";
import { LandingSection } from "./landing-scene";

export type EngineBlock = {
  id: string;
  tone: "blue" | "gold" | "emerald";
  icon: typeof FolderSearch;
  titleEn: string;
  titleKm: string;
  summaryEn: string;
  summaryKm: string;
  tools: string[];
  guardEn: string;
  guardKm: string;
};

export const ENGINE_BLOCKS: EngineBlock[] = [
  {
    id: "workspace",
    tone: "blue",
    icon: FolderSearch,
    titleEn: "Workspace intelligence",
    titleKm: "ស្វែងយល់ពីកូដក្នុងគម្រោង",
    summaryEn:
      "Read files, trace AST symbols, and inspect Git history — strictly scoped to your repository root.",
    summaryKm:
      "អានឯកសារ តាមដានមុខងារតាម AST និងអានប្រវត្តិ Git តែក្នុងថតគម្រោងរបស់អ្នក។",
    tools: ["read_file", "search_files", "find_symbols", "git_log"],
    guardEn: "Confined to workspace root",
    guardKm: "កំណត់ព្រំដែនតែក្នុងថតគម្រោង",
  },
  {
    id: "diffs",
    tone: "gold",
    icon: GitBranch,
    titleEn: "Approval-gated diffs",
    titleKm: "កែប្រែដោយអាចពិនិត្យបាន",
    summaryEn:
      "Every edit previews an exact-match unified diff and saves an instant checkpoint before touching disk.",
    summaryKm:
      "គ្រប់ការកែប្រែបង្ហាញ diff មុនអនុវត្ត និងរក្សាទុកចំណុចស្ដារដោយស្វ័យប្រវត្តិ។",
    tools: ["edit_file", "/diff", "/undo", "/undo-turn"],
    guardEn: "Diff preview + local snapshot",
    guardKm: "បង្ហាញ diff និងចំណុចស្ដារ",
  },
  {
    id: "verify",
    tone: "emerald",
    icon: ListChecks,
    titleEn: "Verification engine",
    titleKm: "សាកល្បង និងត្រួតពិនិត្យកូដ",
    summaryEn:
      "Detects Pytest, npm, Go, and Cargo suites and requires passing checks before verified completion.",
    summaryKm:
      "រកឃើញ Pytest, npm, Go និង Cargo ដោយស្វ័យប្រវត្តិ ហើយបង្ហាញលទ្ធផលជាប់ ឬធ្លាក់យ៉ាងច្បាស់។",
    tools: ["verify_project", "request_critic", "/report"],
    guardEn: "Truthful pass / fail checks",
    guardKm: "រាយការណ៍លទ្ធផលពិតប្រាកដ",
  },
  {
    id: "shell",
    tone: "gold",
    icon: ShieldCheck,
    titleEn: "Allowlisted shell",
    titleKm: "អនុម័តពាក្យបញ្ជាក្នុង Terminal",
    summaryEn:
      "Commands stay off until enabled. Curated presets inspect each pipe and chain stage individually.",
    summaryKm:
      "បើកពាក្យបញ្ជាតាមតម្រូវការជាមួយ preset និងស្នើការអនុម័តមុនដំណើរការ។",
    tools: ["--allow-bash", "@verify", "@read", "@git"],
    guardEn: "Per-stage pipe inspection",
    guardKm: "ពិនិត្យគ្រប់ដំណាក់កាលពាក្យបញ្ជា",
  },
  {
    id: "mcp",
    tone: "blue",
    icon: Plug,
    titleEn: "MCP external tools",
    titleKm: "ភ្ជាប់ឧបករណ៍ខាងក្រៅតាម MCP",
    summaryEn:
      "Connect stdio or streamable-HTTP MCP servers with digest trust and approval on external writes.",
    summaryKm:
      "ភ្ជាប់សេវា MCP តាម stdio និង HTTP ដោយមានការអនុម័តសម្រាប់សកម្មភាពកែទិន្នន័យ។",
    tools: ["apsara mcp", "apsara trust", "stdio", "http"],
    guardEn: "Digest trust + write gate",
    guardKm: "ផ្ទៀងផ្ទាត់ digest និងការពារការកែប្រែ",
  },
  {
    id: "sessions",
    tone: "emerald",
    icon: History,
    titleEn: "Local sessions & BYOK",
    titleKm: "រក្សាទុកក្នុងម៉ាស៊ីន និងជ្រើសម៉ូដែល",
    summaryEn:
      "Resume saved JSON sessions, track tokens locally, and connect directly to your provider or Ollama.",
    summaryKm:
      "បន្តការសន្ទនាដែលបានរក្សាទុក និងភ្ជាប់ផ្ទាល់ទៅម៉ូដែល ឬ Ollama ក្នុងម៉ាស៊ីន។",
    tools: ["apsara sessions", "/model", "/usage", "ollama"],
    guardEn: "Zero cloud relay · BYOK",
    guardKm: "គ្មានម៉ាស៊ីនមេកណ្ដាល",
  },
];

function badgeToneClass(tone: EngineBlock["tone"]) {
  switch (tone) {
    case "blue":
      return "bg-[var(--blue-dim)] text-[var(--blue)] border-[var(--blue-border)]";
    case "emerald":
      return "bg-[var(--emerald-dim)] text-[var(--emerald)] border-[var(--emerald)]/30";
    default:
      return "bg-[var(--gold-dim)] text-[var(--gold)] border-[var(--gold-border)]";
  }
}

export default function BuildingBlocksArchitecture({
  locale,
  standaloneHeading = false,
  showExploreLink = true,
}: {
  locale: LandingLocale;
  standaloneHeading?: boolean;
  showExploreLink?: boolean;
}) {
  const isKhmer = locale === "km";
  const [selectedId, setSelectedId] = useState<string>(ENGINE_BLOCKS[0].id);
  const selected =
    ENGINE_BLOCKS.find((b) => b.id === selectedId) ?? ENGINE_BLOCKS[0];

  const SelectedIcon = selected.icon;

  return (
    <LandingSection
      id="capabilities"
      className="landing-section-tinted border-y border-[var(--line-subtle)] py-16 sm:py-24"
      headingId="capabilities-heading"
      standalone={standaloneHeading}
      locale={locale}
    >
      <div className="landing-wrap">
        <SectionHeader
          id="capabilities-heading"
          eyebrow={isKhmer ? "លក្ខណៈពិសេស" : "Capabilities"}
          title={isKhmer ? "ឧបករណ៍សម្រាប់គម្រោងរបស់អ្នក" : "Know what your agent can do."}
          description={isKhmer
            ? "ស្វែងយល់ពីឧបករណ៍របស់ CLI និងដែនកំណត់នៃសកម្មភាពនីមួយៗ។"
            : "Explore the tools that power Desktop and the CLI, and the limits that keep each action reviewable."}
          headingLevel={standaloneHeading ? "h1" : "h2"}
          locale={locale}
        />

        <div className="capability-workspace mt-8 sm:mt-10" data-landing-reveal data-landing-preview>
          <div className="capability-sidebar" role="group" aria-label={isKhmer ? "ជ្រើសមុខងារ" : "Choose a capability"}>
            {ENGINE_BLOCKS.map(({ id, icon: Icon, titleEn, titleKm }) => (
              <button key={id} type="button" onClick={() => setSelectedId(id)} aria-pressed={id === selected.id}>
                <Icon aria-hidden="true" />
                {isKhmer ? titleKm : titleEn}
              </button>
            ))}
          </div>

          <div className="capability-detail" aria-live="polite">
            <div key={selected.id} className="landing-panel-change">
              <span className={cn("flex size-11 items-center justify-center rounded-lg border", badgeToneClass(selected.tone))}>
                <SelectedIcon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-2xl font-bold tracking-tight">{isKhmer ? selected.titleKm : selected.titleEn}</h3>
              <p className="mt-2 max-w-xl leading-relaxed text-[var(--ink-secondary)]">{isKhmer ? selected.summaryKm : selected.summaryEn}</p>
              <ul className="capability-commands" lang="en">
                {selected.tools.map((tool) => <li key={tool}><code>{tool}</code></li>)}
              </ul>
              <p className="capability-guard"><ShieldCheck aria-hidden="true" /> {isKhmer ? selected.guardKm : selected.guardEn}</p>
            </div>
          </div>
        </div>

        {showExploreLink && (
          <Link href={siteRoutes.capabilities} className="mt-6 inline-flex font-medium text-[var(--gold)] underline underline-offset-4">
            {isKhmer ? "មើលពាក្យបញ្ជាទាំងអស់" : "Browse all commands"}
          </Link>
        )}
      </div>
    </LandingSection>
  );
}
