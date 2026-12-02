"use client";

import { startTransition, useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import type { LandingLocale } from "@/language/landing-copy";
import { LANDING_LOCALE_COOKIE } from "@/utils/functions/landing-locale";
import { cn } from "@/lib/utils";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import LandingMotion from "./landing-motion";

export default function SiteShell({
  initialLocale,
  children,
}: {
  initialLocale: LandingLocale;
  children: (locale: LandingLocale) => ReactNode;
}) {
  const [locale, setLocale] = useState<LandingLocale>(initialLocale);
  const pathname = usePathname() || "/";
  const mainRef = useRef<HTMLElement>(null);
  const isKhmer = locale === "km";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.cookie = `${LANDING_LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  }, [locale]);

  const handleLocaleChange = (nextLocale: LandingLocale) => {
    if (nextLocale === locale) return;
    startTransition(() => {
      setLocale(nextLocale);
    });
  };

  return (
    <div
      id="apsara-root"
      lang={locale}
      data-locale={locale}
      className={cn(
        "relative flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--ink-primary)]",
        isKhmer ? "locale-km" : "",
      )}
    >
      <a href="#main-content" className="apsara-skip-link">
        {isKhmer ? "ទៅមាតិកាចម្បង" : "Skip to main content"}
      </a>

      <SiteHeader
        locale={locale}
        activePath={pathname}
        onLocaleChange={handleLocaleChange}
      />

      <main ref={mainRef} id="main-content" tabIndex={-1} className="relative flex-1">
        {children(locale)}
        <LandingMotion key={pathname} region={mainRef} />
      </main>

      <SiteFooter locale={locale} />
    </div>
  );
}
