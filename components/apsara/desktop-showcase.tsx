"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Check,
  FileCode2,
  GitPullRequest,
  Globe2,
  History,
  ListChecks,
  MessageSquare,
  Monitor,
  PanelRight,
  Plug,
  ShieldCheck,
  Zap,
} from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";

const FEATURES = [
  {
    id: "modes",
    icon: MessageSquare,
    label: ["Chat, Plan & Agent", "Chat, Plan និង Agent"],
    description: [
      "Ask questions about your code, map out a change, or let Agent mode work through a task. Keep the conversation and project context in the same workspace.",
      "សួរអំពីកូដ រៀបចំផែនការកែប្រែ ឬប្រើ Agent ដើម្បីអនុវត្តកិច្ចការ។ ការសន្ទនា និងព័ត៌មានគម្រោងស្ថិតនៅកន្លែងធ្វើការតែមួយ។",
    ],
    preview: ["Workspace conversation", "ការសន្ទនាក្នុងគម្រោង"],
  },
  {
    id: "review",
    icon: GitPullRequest,
    label: ["Diffs & checkpoints", "Diff និងចំណុចស្ដារ"],
    description: [
      "Inspect Git changes beside the conversation. Review a proposed edit before it is applied, then use a turn checkpoint to undo or restore the change.",
      "មើលការកែប្រែក្នុង Git នៅក្បែរការសន្ទនា។ ពិនិត្យសំណើកែប្រែមុនអនុវត្ត ហើយប្រើចំណុចស្ដារដើម្បីត្រឡប់ ឬស្ដារការកែប្រែវិញ។",
    ],
    preview: ["Changes inspector", "ផ្ទាំងពិនិត្យការកែប្រែ"],
  },
  {
    id: "browser",
    icon: PanelRight,
    label: ["Browser & artifacts", "កម្មវិធីរុករក និងឯកសារលទ្ធផល"],
    description: [
      "Open your local dev server in the built-in browser and inspect code, Markdown, or rendered artifacts in a resizable pane beside the chat.",
      "បើកម៉ាស៊ីនមេអភិវឌ្ឍន៍ក្នុងកម្មវិធីរុករកដែលភ្ជាប់មកជាមួយ ហើយពិនិត្យកូដ Markdown ឬឯកសារលទ្ធផលនៅក្នុងបន្ទះចំហៀងដែលអាចប្ដូរទំហំបាន។",
    ],
    preview: ["Built-in browser", "កម្មវិធីរុករកដែលភ្ជាប់មកជាមួយ"],
  },
] as const;

type Feature = (typeof FEATURES)[number];

function FeaturePreview({ feature, language }: { feature: Feature; language: 0 | 1 }) {
  const isKhmer = language === 1;
  const Icon = feature.icon;

  return (
    <div className="desktop-feature-preview">
      <div className="desktop-feature-toolbar">
        <span><Icon aria-hidden="true" />{feature.preview[language]}</span>
        <span>{isKhmer ? "ឧទាហរណ៍" : "Example"}</span>
      </div>
      <div key={feature.id} className="desktop-feature-content landing-panel-change">
        {feature.id === "modes" && (
          <ul className="desktop-mode-outline">
            {[
              { name: "Chat", icon: MessageSquare, detail: isKhmer ? "ស្វែងយល់ពីគម្រោង" : "Understand the codebase" },
              { name: "Plan", icon: ListChecks, detail: isKhmer ? "រៀបចំផែនការកែប្រែ" : "Outline a change" },
              { name: "Agent", icon: Zap, detail: isKhmer ? "អនុវត្ត និងផ្ទៀងផ្ទាត់" : "Implement and verify" },
            ].map(({ name, icon: ModeIcon, detail }) => (
              <li key={name}>
                <ModeIcon aria-hidden="true" />
                <strong lang="en">{name}</strong>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
        {feature.id === "review" && (
          <div className="desktop-review-preview">
            <p lang="en"><FileCode2 aria-hidden="true" /> tests/parser.test.ts</p>
            <pre lang="en"><code><span>+ it(&quot;handles empty input&quot;, () =&gt; &#123;</span>{"\n"}<span>+   expect(parseInput(&quot;&quot;)).toBeNull();</span>{"\n"}<span>+ &#125;);</span></code></pre>
            <p className="desktop-checkpoint"><History aria-hidden="true" />{isKhmer ? "មានចំណុចស្ដារវគ្គការងារ" : "Turn checkpoint available"}</p>
          </div>
        )}
        {feature.id === "browser" && (
          <div className="desktop-browser-preview">
            <div className="desktop-browser-address">
              <span lang="en"><Globe2 aria-hidden="true" /> localhost:3000</span>
              <span>{isKhmer ? "ទិដ្ឋភាពជាមុន" : "Local preview"}</span>
            </div>
            <div className="desktop-browser-result">
              <Check aria-hidden="true" />
              <strong>{isKhmer ? "ការមើលជាមុនរួចរាល់" : "Preview ready"}</strong>
              <code lang="en">GET / 200</code>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function DesktopShowcase({
  locale,
  showProductLink = true,
}: {
  locale: LandingLocale;
  showProductLink?: boolean;
}) {
  const [feature, setFeature] = useState<Feature>(FEATURES[0]);
  const isKhmer = locale === "km";
  const language = isKhmer ? 1 : 0;

  return (
    <section id="desktop" className="desktop-showcase" aria-labelledby="desktop-showcase-title">
      <div className="landing-wrap">
        <div className="desktop-showcase-intro" data-landing-reveal>
          <p className="landing-kicker"><Monitor aria-hidden="true" /> Apsara Agentic Desktop</p>
          <h2 id="desktop-showcase-title">
            {isKhmer ? "ពីការសន្ទនាដល់ការពិនិត្យកូដ។" : "From first prompt to final diff."}
          </h2>
          <p>
            {isKhmer
              ? "Apsara Desktop ជាកម្មវិធីសម្រាប់ macOS, Windows និង Linux។ វាភ្ជាប់ការសន្ទនា ឯកសារលទ្ធផល និងការពិនិត្យ Git ជាមួយម៉ាស៊ីន Apsara CLI ក្នុងម៉ាស៊ីនរបស់អ្នក។"
              : "Apsara Desktop is the native workspace for the local Apsara engine on macOS, Windows, and Linux. Chat with your repo, inspect changes in a split pane, and preview what you build without leaving the app."}
          </p>
        </div>

        <div className="desktop-showcase-layout" data-landing-reveal>
          <div className="desktop-feature-list" role="group" aria-label={isKhmer ? "ស្វែងយល់ពីមុខងារ Desktop" : "Explore Desktop features"}>
            {FEATURES.map((option) => {
              const Icon = option.icon;
              const active = option === feature;
              return (
                <button key={option.id} type="button" aria-pressed={active} onClick={() => setFeature(option)}>
                  <span className="desktop-feature-icon"><Icon aria-hidden="true" /></span>
                  <span>{option.label[language]}</span>
                </button>
              );
            })}
          </div>
          <div className="desktop-feature-detail" aria-live="polite">
            <FeaturePreview feature={feature} language={language} />
            <p key={feature.id} className="landing-panel-change">{feature.description[language]}</p>
          </div>
        </div>

        <div className="desktop-showcase-meta">
          <ul>
            <li><Plug aria-hidden="true" /> {isKhmer ? "MCP និង Agent Skills" : "MCP plugins & agent skills"}</li>
            <li><ShieldCheck aria-hidden="true" /> {isKhmer ? "API key ផ្ទាល់ខ្លួន ឬ Ollama" : "Your API key or Ollama"}</li>
          </ul>
          <div className="desktop-showcase-links">
            {showProductLink && (
              <Link href={siteRoutes.product} className="pixel-btn-primary px-4 py-3 text-sm">
                {isKhmer ? "ស្វែងយល់បន្ថែមពី Desktop" : "Explore the Desktop app"}
              </Link>
            )}
            <Link href={siteRoutes.desktop} className="pixel-btn-secondary px-4 py-3 text-sm">
              {isKhmer ? "មើលកូដ Desktop" : "View Desktop source"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
