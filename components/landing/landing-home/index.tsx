"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Check, Clipboard, FolderSearch, GitBranch,
  History, ListChecks, Plug, ShieldCheck, Terminal,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import LandingLanguageToggle from "@/components/landing/landing-language-toggle";
import { landingCopy, type LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";
import { LANDING_LOCALE_COOKIE } from "@/utils/functions/landing-locale";
import { homeCopy } from "./copy";
import { asciiScene, compactAsciiScene } from "./scene";

const sections = ["#workflow", "#features", "#behind-apsara"];
const featureIcons = [FolderSearch, GitBranch, ListChecks, ShieldCheck, Plug, History];
const footerRoutes = [siteRoutes.product, siteRoutes.workflow, siteRoutes.install, siteRoutes.github, siteRoutes.releases];

type HomeCopy = (typeof homeCopy)[LandingLocale];

function WorkflowDemo({ copy }: { copy: HomeCopy }) {
  const [stage, setStage] = useState(0);

  return (
    <section id="showcase" className="ah-workflow ah-wrap" aria-labelledby="workflow-title">
      <div id="workflow" className="ah-section-heading">
        <p className="ah-label">{copy.workflowLabel}</p>
        <h2 id="workflow-title">{copy.workflowTitle}</h2>
        <p>{copy.workflowIntro}</p>
      </div>
      <div className="ah-demo">
        <div className="ah-stages">
          {copy.stages.map((item, index) => (
            <button
              key={index}
              type="button"
              className="ah-stage"
              aria-pressed={stage === index}
              aria-controls="workflow-output"
              onClick={() => setStage(index)}
            >
              <span className="ah-stage-icon">
                {index === 0 ? <FolderSearch size={19} /> : index === 1 ? <GitBranch size={19} /> : <ListChecks size={19} />}
              </span>
              <span><strong>{item.title}</strong><small>{item.description}</small></span>
              <span className="ah-stage-indicator" aria-hidden="true">{stage === index ? "[x]" : "[ ]"}</span>
            </button>
          ))}
        </div>
        <div className="ah-terminal" id="workflow-output" aria-live="polite" aria-atomic="true">
          <div className="ah-terminal-top">
            <span><Terminal size={15} aria-hidden="true" /> <span lang="en">apsara</span></span>
            <span>{copy.example}</span>
          </div>
          <div className="ah-terminal-body">
            <div className="ah-terminal-task"><span aria-hidden="true">&gt;</span> {copy.task}</div>
            {stage === 0 ? (
              <>
                <p lang="en"><span className="ah-terminal-token">read_file</span> app/routes.py</p>
                <p lang="en"><span className="ah-terminal-token">search_files</span> tests/</p>
                <p className="ah-terminal-result">{copy.found}</p>
              </>
            ) : stage === 1 ? (
              <>
                <p lang="en" className="ah-terminal-token">app/routes.py</p>
                <pre lang="en" className="ah-terminal-diff"><code>{"+ @app.get(\"/health\")\n+ def health():\n+     return {\"status\": \"ok\"}"}</code></pre>
                <p className="ah-terminal-result">{copy.approval}</p>
              </>
            ) : (
              <>
                <p lang="en"><span className="ah-terminal-token">$</span> python -m pytest -q</p>
                <p lang="en" aria-hidden="true" className="ah-terminal-token">............ [100%]</p>
                <p className="ah-terminal-result"><Check size={15} aria-hidden="true" /> {copy.checked}</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function WelcomeScene({ copy }: { copy: HomeCopy }) {
  return (
    <figure className="ah-portrait">
      <div className="ah-scene-art" role="img" aria-label={copy.scene}>
        <pre aria-hidden="true" className="ah-scene-ascii">{asciiScene}</pre>
        <pre aria-hidden="true" className="ah-scene-ascii ah-scene-compact">{compactAsciiScene}</pre>
        <Image
          src="/assets/brand/mascot.png"
          alt=""
          className="ah-scene-mascot"
          width={480}
          height={642}
          sizes="(max-width: 600px) 20vw, 156px"
          preload
        />
      </div>
      <figcaption>
        <span lang="en"><span aria-hidden="true">&gt;_</span> apsara</span>
        <span>{copy.sceneSource}</span>
      </figcaption>
    </figure>
  );
}

export default function LandingHome({ initialLocale }: { initialLocale: LandingLocale }) {
  const [locale, setLocale] = useState(initialLocale);
  const [copyState, setCopyState] = useState<"idle" | "success" | "error">("idle");
  const copy = homeCopy[locale];
  const legacy = landingCopy[locale];
  const command = legacy.install.steps[3].command;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.cookie = `${LANDING_LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  }, [locale]);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopyState("success");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div className="apsara-home" lang={locale} id="top">
      <a className="ah-skip" href="#main-content">{copy.skip}</a>
      <header className="ah-header">
        <div className="ah-wrap ah-nav">
          <Link className="ah-brand" href={siteRoutes.home} aria-label="Apsara Agentic">
            <Image src="/assets/brand/app-icon.png" alt="" width={42} height={42} />
            <span lang="en">Apsara <span>Agentic</span></span>
          </Link>
          <nav aria-label={locale === "km" ? "ម៉ឺនុយចម្បង" : "Main navigation"}>
            {copy.nav.map((label, index) => <a key={sections[index]} href={sections[index]}>{label}</a>)}
          </nav>
          <div className="ah-nav-actions">
            <LandingLanguageToggle locale={locale} onLocaleChange={setLocale} />
            <ThemeToggle />
            <Link className="ah-button ah-button-gold ah-nav-install" href={siteRoutes.install}>{copy.install}</Link>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section id="hero" className="ah-hero" aria-labelledby="home-title">
          <div className="ah-wrap ah-hero-layout">
            <div className="ah-hero-copy">
              <p className="ah-label">{copy.kicker}</p>
              <h1 id="home-title"><span>{copy.title[0]}</span> <em>{copy.title[1]}</em></h1>
              <p className="ah-intro">{copy.intro}</p>
            </div>
            <WelcomeScene copy={copy} />
            <div className="ah-hero-actions ah-actions">
              <Link className="ah-button ah-button-gold" href={siteRoutes.install}>
                <span aria-hidden="true">&gt;_</span> {copy.install}
              </Link>
              <a className="ah-button ah-button-outline" href="#workflow">{copy.viewWorkflow}</a>
            </div>
          </div>
        </section>

        <WorkflowDemo copy={copy} />

        <section id="features" className="ah-features" aria-labelledby="capabilities-title">
          <div className="ah-wrap">
            <div className="ah-features-heading ah-section-heading">
              <div><p className="ah-label">{copy.capabilitiesLabel}</p><h2 id="capabilities-title">{copy.capabilitiesTitle}</h2></div>
              <Link className="ah-text-link" href={siteRoutes.capabilities}>{copy.capabilitiesLink}</Link>
            </div>
            <ul className="ah-feature-grid">
              {legacy.features.cards.map((item, index) => {
                const Icon = featureIcons[index];
                return (
                  <li key={index}>
                    <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="behind-apsara" className="ah-about ah-wrap" aria-labelledby="about-title">
          <Image src="/assets/brand/app-icon.png" alt="" width={136} height={136} sizes="136px" />
          <div className="ah-section-heading">
            <p className="ah-label">{copy.aboutLabel}</p>
            <h2 id="about-title">{copy.aboutTitle}</h2>
            <p>{copy.aboutBody}</p>
            <Link className="ah-text-link" href={siteRoutes.developer}>{copy.aboutLink}</Link>
          </div>
        </section>

        <section id="cta" className="ah-install ah-wrap" aria-labelledby="install-title">
          <div className="ah-install-panel">
            <div className="ah-section-heading">
              <p className="ah-label">{copy.installLabel}</p>
              <h2 id="install-title">{copy.installTitle}</h2>
              <p>{copy.installBody}</p>
              <div className="ah-actions">
                <Link className="ah-button ah-button-gold" href={siteRoutes.install}>{copy.install}</Link>
                <Link className="ah-text-link" href={siteRoutes.github}>{copy.source}</Link>
              </div>
            </div>
            <div className="ah-terminal ah-command">
              <div className="ah-terminal-top">
                <span>{copy.quickStart}</span>
                <button type="button" className="ah-copy" onClick={copyCommand}>
                  {copyState === "success" ? <Check size={16} aria-hidden="true" /> : <Clipboard size={16} aria-hidden="true" />}
                  {copyState === "success" ? copy.copied : copy.copy}
                </button>
              </div>
              <pre lang="en"><code>{command}</code></pre>
              <span role="status" className={copyState === "error" ? "ah-copy-error" : "sr-only"}>
                {copyState === "error" ? copy.copyError : copyState === "success" ? copy.copied : ""}
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer className="ah-footer">
        <div className="ah-wrap ah-footer-content">
          <div>
            <a href="#top" className="ah-brand" aria-label="Apsara Agentic">
              <Image src="/assets/brand/app-icon.png" alt="" width={38} height={38} />
              <span lang="en">Apsara <span>Agentic</span></span>
            </a>
            <p>{copy.footerTagline}</p>
          </div>
          <nav aria-label={locale === "km" ? "តំណបន្ថែម" : "Footer links"}>
            {copy.footerLinks.map((label, index) => <Link key={footerRoutes[index]} href={footerRoutes[index]}>{label}</Link>)}
          </nav>
        </div>
      </footer>
    </div>
  );
}
