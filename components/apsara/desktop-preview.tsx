"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowUp,
  Check,
  CircleHelp,
  Code2,
  Folder,
  FolderOpen,
  GitBranch,
  ListChecks,
  MessageSquare,
  PanelLeft,
  Play,
  Plug,
  Plus,
  Search,
  ShieldCheck,
  Square,
  Zap,
} from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";

const MODES = [
  {
    name: "Chat",
    icon: MessageSquare,
    sprite: "idle",
    prompt: ["Explain this codebase", "ពន្យល់អំពីកូដក្នុងគម្រោងនេះ"],
    response: [
      "The entry point is src/index.ts. Workspace helpers are in src/workspace, and tests live in tests/.",
      "កូដចាប់ផ្ដើមពី src/index.ts។ មុខងារជំនួយស្ថិតនៅ src/workspace ហើយតេស្តស្ថិតនៅ tests/។",
    ],
  },
  {
    name: "Plan",
    icon: ListChecks,
    sprite: "thinking",
    prompt: ["Plan a change to input validation", "រៀបចំផែនការកែការផ្ទៀងផ្ទាត់ទិន្នន័យបញ្ចូល"],
    response: [
      "Trace the parser, check where empty values enter, then add a regression test before changing the implementation.",
      "តាមដាន parser ពិនិត្យប្រភពនៃតម្លៃទទេ រួចបន្ថែមតេស្តមុនកែប្រែកូដ។",
    ],
  },
  {
    name: "Agent",
    icon: Zap,
    sprite: "tools",
    prompt: ["Add a test for empty input", "បន្ថែមតេស្តសម្រាប់ទិន្នន័យបញ្ចូលទទេ"],
    response: [
      "One change is ready in tests/parser.test.ts. Review the proposed diff before applying it.",
      "ការកែប្រែមួយក្នុង tests/parser.test.ts រួចរាល់។ ពិនិត្យ diff មុនអនុវត្ត។",
    ],
  },
] as const;

type DesktopMode = (typeof MODES)[number];
type PreviewState = "ready" | "result" | "verified";

const WALKTHROUGH = [
  { after: 700, mode: MODES[0], state: "result" },
  { after: 2150, mode: MODES[1], state: "ready" },
  { after: 2950, mode: MODES[1], state: "result" },
  { after: 4400, mode: MODES[2], state: "ready" },
  { after: 5200, mode: MODES[2], state: "result" },
] as const;

export default function DesktopPreview({ locale }: { locale: LandingLocale }) {
  const [mode, setMode] = useState<DesktopMode>(MODES[0]);
  const [state, setState] = useState<PreviewState>("ready");
  const [playing, setPlaying] = useState(false);
  const isKhmer = locale === "km";
  const language = isKhmer ? 1 : 0;

  useEffect(() => {
    if (!playing) return;

    const timers = WALKTHROUGH.map((step, index) => window.setTimeout(() => {
      setMode(step.mode);
      setState(step.state);
      if (index === WALKTHROUGH.length - 1) setPlaying(false);
    }, step.after));

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [playing]);

  function selectMode(nextMode: DesktopMode) {
    setPlaying(false);
    setMode(nextMode);
    setState("ready");
  }

  function toggleWalkthrough() {
    if (playing) {
      setPlaying(false);
      return;
    }
    setMode(MODES[0]);
    setState("ready");
    setPlaying(true);
  }

  return (
    <figure className="desktop-demo" aria-labelledby="desktop-preview-caption">
      <div className="desktop-window" data-walkthrough={playing}>
        {playing && <div className="desktop-walkthrough-progress" aria-hidden="true" />}
        <div className="desktop-titlebar">
          <div className="desktop-window-dots" aria-hidden="true">
            <span /><span /><span />
          </div>
          <span lang="en">Apsara Agentic Desktop</span>
          <PanelLeft aria-hidden="true" className="size-3.5" />
        </div>

        <div className="desktop-window-body">
          <div className="desktop-sidebar" aria-hidden="true" lang="en">
            <div className="desktop-sidebar-brand">
              <Image src="/assets/brand/logo-mark.png" width={20} height={20} alt="" className="pixel-sprite shrink-0" />
              <strong>Apsara Agentic</strong>
            </div>
            <div className="desktop-sidebar-new"><Plus /> New chat</div>
            <div className="desktop-sidebar-row"><Search /> Search</div>
            <div className="desktop-sidebar-row"><FolderOpen /> Projects</div>
            <div className="desktop-sidebar-row"><Plug /> Plugins &amp; Skills</div>
            <div className="desktop-sidebar-label">Recents</div>
            <div className="desktop-sidebar-row desktop-sidebar-selected"><MessageSquare /> Workspace review</div>
            <div className="desktop-sidebar-row"><MessageSquare /> Parser tests</div>
            <div className="desktop-sidebar-row desktop-sidebar-help"><CircleHelp /> Settings &amp; help</div>
          </div>

          <div className="desktop-stage">
            <div className="desktop-breadcrumb" lang="en"><Folder /> <span>sample-workspace</span></div>

            <div className="desktop-stage-content">
              <div className="desktop-mode-select" data-mode={mode.name.toLowerCase()} role="group" aria-label={isKhmer ? "របៀបដំណើរការ" : "Execution mode"}>
                {MODES.map((option) => {
                  const Icon = option.icon;
                  return (
                    <button key={option.name} type="button" lang="en" aria-pressed={option === mode} onClick={() => selectMode(option)}>
                      <Icon aria-hidden="true" /> {option.name}
                    </button>
                  );
                })}
              </div>

              <div className="desktop-greeting">
                <Image
                  src={`/assets/brand/states/${state === "verified" ? "success" : mode.sprite}.png`}
                  alt=""
                  width={48}
                  height={60}
                  key={state === "verified" ? "success" : mode.sprite}
                  className="pixel-sprite desktop-mascot-motion"
                  unoptimized
                />
                <p>{isKhmer ? "តើយើងចាប់ផ្ដើមពីអ្វី?" : "What are we building?"}</p>
              </div>

              <div className="desktop-composer">
                <p key={mode.name} className="landing-panel-change">{mode.prompt[language]}</p>
                <div className="desktop-composer-controls">
                  <span><Code2 aria-hidden="true" /> {isKhmer ? "សំណើគំរូ" : "Example prompt"}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setState(state === "ready" ? "result" : "ready");
                    }}
                    className="desktop-send"
                    aria-label={state === "ready"
                      ? (isKhmer ? "ដំណើរការឧទាហរណ៍" : "Run example")
                      : (isKhmer ? "កំណត់ឧទាហរណ៍ឡើងវិញ" : "Reset example")}
                  >
                    {state === "ready" ? <ArrowUp aria-hidden="true" /> : <Check aria-hidden="true" />}
                  </button>
                </div>
              </div>

              <div className="desktop-result" data-result={state} aria-live="polite">
                {state === "ready" ? (
                  <p>{isKhmer ? "ជ្រើស Chat, Plan ឬ Agent រួចដំណើរការឧទាហរណ៍។" : "Pick a mode and run the example."}</p>
                ) : state === "verified" ? (
                  <p className="desktop-result-success"><Check aria-hidden="true" /> {isKhmer ? "តេស្តជាប់ក្នុងការសាកល្បងនេះ។" : "Example applied and tests passed."}</p>
                ) : (
                  <>
                    <p key={mode.name}>{mode.response[language]}</p>
                    {mode.name === "Agent" && (
                      <details className="desktop-diff">
                        <summary>{isKhmer ? "ពិនិត្យការកែប្រែ" : "Review example diff"}</summary>
                        <pre lang="en"><code>{"+ expect(parseInput('')).toBeNull();"}</code></pre>
                        <button type="button" onClick={() => setState("verified")}>
                          <ShieldCheck aria-hidden="true" /> {isKhmer ? "អនុម័តឧទាហរណ៍" : "Approve example"}
                        </button>
                      </details>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="desktop-statusbar">
          <span lang="en"><GitBranch aria-hidden="true" /> main</span>
          <span>{isKhmer ? "ការសាកល្បងក្នុងគេហទំព័រ" : "Interactive demo"}</span>
        </div>
      </div>
      <figcaption className="desktop-demo-caption">
        <p id="desktop-preview-caption">
          {isKhmer ? "សាកល្បងរបៀបដំណើរការទាំងបីក្នុង Apsara Desktop។" : "Try all three modes in the Desktop preview."}
        </p>
        <button type="button" onClick={toggleWalkthrough} className="desktop-demo-play">
          {playing ? <Square aria-hidden="true" /> : <Play aria-hidden="true" />}
          {playing ? (isKhmer ? "បញ្ឈប់ការបង្ហាញ" : "Stop walkthrough") : (isKhmer ? "ចាក់ការបង្ហាញ" : "Play walkthrough")}
        </button>
      </figcaption>
    </figure>
  );
}
