"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Languages, Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import type { LandingLocale } from "@/language/landing-copy";
import { siteRoutes } from "@/utils/constants/site-routes";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  labelEn: string;
  labelKm: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: siteRoutes.product, labelEn: "Desktop", labelKm: "កម្មវិធី Desktop" },
  { href: siteRoutes.capabilities, labelEn: "Capabilities", labelKm: "លក្ខណៈពិសេស" },
  { href: siteRoutes.workflow, labelEn: "How it works", labelKm: "របៀបដំណើរការ" },
  { href: siteRoutes.install, labelEn: "Install", labelKm: "ដំឡើង" },
];

export default function SiteHeader({
  locale,
  activePath,
  onLocaleChange,
}: {
  locale: LandingLocale;
  activePath: string;
  onLocaleChange: (locale: LandingLocale) => void;
}) {
  const isKhmer = locale === "km";
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isRouteActive = (href: string) => {
    if (href === "/install" && activePath === "/private-alpha") return true;
    return activePath === href;
  };

  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--line-subtle)] bg-[var(--bg-nav)] backdrop-blur-md"
      onKeyDown={(e) => {
        if (e.key === "Escape" && mobileOpen) {
          setMobileOpen(false);
          menuButtonRef.current?.focus();
        }
      }}
    >
      <div className="landing-wrap flex h-[4.25rem] items-center justify-between gap-2 sm:gap-4">
        <Link
          href={siteRoutes.home}
          lang="en"
          onClick={() => setMobileOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
        >
          <Image
            src="/assets/brand/logo-mark.png"
            alt=""
            width={30}
            height={30}
            priority
            className="pixel-sprite size-[30px] object-contain"
          />
          <span className="text-[16px] font-bold tracking-[-0.02em]">
            <span className="text-[var(--gold)]">Apsara</span>{" "}
            <span className="font-medium text-[var(--ink-primary)]">Agentic</span>
          </span>
        </Link>

        <nav
          aria-label={isKhmer ? "ម៉ឺនុយចម្បង" : "Main navigation"}
          className="hidden items-center gap-7 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "landing-nav-link text-sm transition-colors",
                  active
                    ? "font-semibold text-[var(--ink-primary)]"
                    : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]",
                )}
              >
                {isKhmer ? item.labelKm : item.labelEn}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => onLocaleChange(isKhmer ? "en" : "km")}
            aria-label={isKhmer ? "ប្ដូរទៅភាសាអង់គ្លេស" : "Switch to Khmer"}
            title={isKhmer ? "Switch to English" : "ប្ដូរទៅភាសាខ្មែរ"}
            className="landing-icon-toggle"
          >
            <Languages className="size-4" aria-hidden="true" />
          </button>

          <ThemeToggle />

          <Link
            href={siteRoutes.install}
            className="pixel-btn-primary ml-1 hidden h-9 px-4 text-sm sm:inline-flex"
          >
            <span>{isKhmer ? "ចាប់ផ្ដើម" : "Get started"}</span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-controls="apsara-mobile-nav"
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? isKhmer
                  ? "បិទម៉ឺនុយ"
                  : "Close menu"
                : isKhmer
                  ? "បើកម៉ឺនុយ"
                  : "Open menu"
            }
            onClick={() => setMobileOpen((prev) => !prev)}
            className="landing-icon-toggle lg:hidden"
          >
            {mobileOpen ? (
              <X className="size-4" aria-hidden="true" />
            ) : (
              <Menu className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        id="apsara-mobile-nav"
        inert={!mobileOpen}
        aria-hidden={!mobileOpen}
        className={cn(
          "overflow-hidden border-t border-[var(--line-subtle)] bg-[var(--bg-canvas)] transition-all duration-300 ease-out lg:hidden",
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 border-t-0 opacity-0",
        )}
      >
        <div className="landing-wrap space-y-2 py-4">
          <nav
            aria-label={isKhmer ? "ម៉ឺនុយទូរស័ព្ទ" : "Mobile navigation"}
            className="flex flex-col"
          >
            {[
              { href: siteRoutes.home, labelEn: "Home", labelKm: "ទំព័រដើម" },
              ...NAV_ITEMS,
            ].map((item) => {
              const active =
                item.href === "/" ? activePath === "/" : isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-sm transition-colors",
                    active
                      ? "bg-[var(--bg-panel)] font-semibold text-[var(--ink-primary)]"
                      : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]",
                  )}
                >
                  {isKhmer ? item.labelKm : item.labelEn}
                </Link>
              );
            })}
          </nav>

          <div className="pt-2">
            <Link
              href={siteRoutes.install}
              onClick={() => setMobileOpen(false)}
              className="pixel-btn-primary h-10 w-full text-sm"
            >
              <span>{isKhmer ? "ដំឡើង Apsara" : "Install Apsara"}</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
