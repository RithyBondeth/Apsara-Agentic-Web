"use client";

import Link from "next/link";
import { GitPullRequest, KeyRound, Monitor, RotateCcw, Terminal } from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";
import SiteShell from "./site-shell";
import DesktopPreview from "./desktop-preview";
import LandingScene from "./landing-scene";
import DesktopShowcase from "./desktop-showcase";
import InteractiveTuiPlayground from "./interactive-tui-playground";
import BuildingBlocksArchitecture from "./building-blocks-architecture";
import WorkflowCircuit from "./workflow-circuit";
import MascotStateLab from "./mascot-state-lab";
import QuickstartCtaSection from "./quickstart-cta-section";

const WORKSPACE_FEATURES = [
  { icon: KeyRound, en: "Your model or Ollama", km: "ម៉ូដែលរបស់អ្នក ឬ Ollama" },
  { icon: GitPullRequest, en: "Review diffs before edits", km: "ពិនិត្យ diff មុនអនុវត្ត" },
  { icon: RotateCcw, en: "Restore from checkpoints", km: "ស្ដារពីចំណុចរក្សាទុក" },
];

function HeroSection({ locale }: { locale: LandingLocale }) {
  const isKhmer = locale === "km";

  return (
    <LandingScene
      id="hero"
      className="landing-hero"
      headingId="hero-title"
      locale={locale}
      footer={
        <ul className="landing-workspace-features">
          {WORKSPACE_FEATURES.map(({ icon: Icon, en, km }) => (
            <li key={en}><Icon aria-hidden="true" />{isKhmer ? km : en}</li>
          ))}
        </ul>
      }
    >
      <div className="landing-wrap">
        <div className="landing-hero-layout">
          <div className="landing-hero-copy" data-landing-intro>
            <p className="landing-kicker">
              <Monitor aria-hidden="true" />
              {isKhmer ? "Desktop និង Terminal" : "Desktop & terminal"}
            </p>
            <h1 id="hero-title">
              {isKhmer ? "ជំនួយការកូដ AI" : "Your local-first"}{" "}
              <span>{isKhmer ? "ក្នុងម៉ាស៊ីនរបស់អ្នក" : "coding agent."}</span>
            </h1>
            <p className="landing-hero-description">
              {isKhmer
                ? "Apsara Agentic មានកម្មវិធី Desktop និង CLI សម្រាប់ Terminal។ រៀបចំផែនការ ពិនិត្យ diff និងផ្ទៀងផ្ទាត់ការកែប្រែ ដោយប្រើម៉ូដែលរបស់អ្នក ឬ Ollama ក្នុងម៉ាស៊ីន។"
                : "Apsara Agentic gives you a native desktop workspace and a terminal CLI. Plan changes, review diffs, and verify edits with your model provider or local Ollama."}
            </p>
            <div className="landing-hero-actions">
              <a href="#desktop" className="pixel-btn-primary px-4 py-3 text-sm">
                <Monitor className="size-4" aria-hidden="true" />
                {isKhmer ? "ស្វែងយល់ពី Desktop" : "Explore Desktop"}
              </a>
              <Link href={siteRoutes.install} className="pixel-btn-secondary px-4 py-3 text-sm">
                <Terminal className="size-4" aria-hidden="true" />
                {isKhmer ? "ដំឡើង CLI" : "Install the CLI"}
              </Link>
            </div>
          </div>
          <div className="landing-hero-demo" data-landing-preview>
            <DesktopPreview locale={locale} />
          </div>
        </div>
      </div>
    </LandingScene>
  );
}

export default function HomeView({ initialLocale }: { initialLocale: LandingLocale }) {
  return (
    <SiteShell initialLocale={initialLocale}>
      {(locale) => (
        <>
          <HeroSection locale={locale} />
          <DesktopShowcase locale={locale} />
          <BuildingBlocksArchitecture locale={locale} />
          <WorkflowCircuit locale={locale} />
          <InteractiveTuiPlayground locale={locale} />
          <MascotStateLab locale={locale} />
          <QuickstartCtaSection locale={locale} />
        </>
      )}
    </SiteShell>
  );
}
