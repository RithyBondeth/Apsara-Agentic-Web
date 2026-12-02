"use client";

import { useState, type ReactNode } from "react";
import type { LandingLocale } from "@/language/landing-copy";
import { cn } from "@/lib/utils";
import DesktopAsciiBackdrop, { BackgroundMotionControl } from "./desktop-ascii-backdrop";

export default function LandingScene({
  children,
  className,
  footer,
  headingId,
  id,
  locale,
}: {
  children: ReactNode;
  className?: string;
  footer?: ReactNode;
  headingId: string;
  id?: string;
  locale: LandingLocale;
}) {
  const [paused, setPaused] = useState(false);

  return (
    <section
      id={id}
      className={cn("landing-scene", className)}
      aria-labelledby={headingId}
      data-motion-paused={paused}
    >
      <DesktopAsciiBackdrop />
      {children}
      <div className="landing-wrap">
        <div className="landing-scene-footer">
          {footer}
          <BackgroundMotionControl locale={locale} paused={paused} onToggle={() => setPaused((value) => !value)} />
        </div>
      </div>
    </section>
  );
}

export function LandingSection({
  children,
  className,
  headingId,
  id,
  locale,
  standalone,
}: {
  children: ReactNode;
  className?: string;
  headingId: string;
  id: string;
  locale: LandingLocale;
  standalone: boolean;
}) {
  if (standalone) {
    return (
      <LandingScene id={id} className={className} headingId={headingId} locale={locale}>
        {children}
      </LandingScene>
    );
  }

  return (
    <section id={id} className={className} aria-labelledby={headingId}>
      {children}
    </section>
  );
}
