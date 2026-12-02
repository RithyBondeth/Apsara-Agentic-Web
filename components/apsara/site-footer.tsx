"use client";

import Image from "next/image";
import Link from "next/link";
import type { LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";
import { PixelLotus } from "./pixel-primitives";

export default function SiteFooter({ locale }: { locale: LandingLocale }) {
  const isKhmer = locale === "km";

  return (
    <footer className="mt-auto border-t border-[var(--line-subtle)] bg-[var(--bg-surface)]">
      <div className="landing-wrap py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          {/* Brand Column */}
          <div className="max-w-sm space-y-3.5">
            <Link href={siteRoutes.home} lang="en" className="inline-flex items-center gap-2.5">
              <Image
                src="/assets/brand/logo-mark.png"
                alt=""
                width={28}
                height={28}
                className="pixel-sprite size-7 object-contain"
              />
              <span className="text-base font-bold tracking-[-0.02em]">
                <span className="text-[var(--gold)]">Apsara</span>{" "}
                <span className="font-medium text-[var(--ink-primary)]">Agentic</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
              {isKhmer
                ? "ជំនួយការ AI សម្រាប់សរសេរកូដក្នុង Desktop និង Terminal។ បង្កើតនៅភ្នំពេញ កម្ពុជា។"
                : "A local-first coding agent for desktop and terminal. Built in Phnom Penh, Cambodia."}
            </p>
          </div>

          {/* 2 Clean Link Columns matching elearning.apsara.social */}
          <div className="flex flex-wrap gap-14 sm:gap-20">
            <div className="space-y-3">
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                {isKhmer ? "ផលិតផល" : "Platform"}
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { href: siteRoutes.product, en: "Desktop", km: "កម្មវិធី Desktop" },
                  { href: siteRoutes.capabilities, en: "Capabilities", km: "លក្ខណៈពិសេស" },
                  { href: siteRoutes.workflow, en: "How it works", km: "របៀបដំណើរការ" },
                  { href: siteRoutes.install, en: "Install CLI", km: "ដំឡើង CLI" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                    >
                      {isKhmer ? link.km : link.en}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                {isKhmer ? "កូដប្រភព" : "Open Source"}
              </p>
              <ul className="space-y-2.5 text-sm">
                {[
                  { href: siteRoutes.desktop, en: "Desktop on GitHub", km: "Desktop លើ GitHub" },
                  { href: siteRoutes.github, en: "CLI on GitHub", km: "CLI លើ GitHub" },
                  { href: siteRoutes.releases, en: "Releases", km: "កំណែចេញផ្សាយ" },
                  { href: siteRoutes.developer, en: "Bondeth", km: "Bondeth" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                    >
                      <span>{isKhmer ? link.km : link.en}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--line-subtle)] pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center">
          <p className="flex items-center gap-2">
            <span>&copy; {new Date().getFullYear()} Apsara Agentic.</span>
            <PixelLotus className="h-3 w-3.5" />
          </p>
          <p lang="en" className="font-mono text-[11px]">
            MIT License · v0.1.0a2
          </p>
        </div>
      </div>
    </footer>
  );
}
