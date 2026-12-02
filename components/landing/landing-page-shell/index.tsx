"use client";

import type { LandingLocale } from "@/language/landing-copy";
import SiteShell from "@/components/apsara/site-shell";
import {
  CapabilitiesView,
  InstallView,
  NotFoundView,
  ProductView,
  WorkflowView,
} from "@/components/apsara/subpage-views";

type LandingPageShellProps = {
  initialLocale: LandingLocale;
  page:
    | "install"
    | "product"
    | "capabilities"
    | "workflow"
    | "private-alpha"
    | "not-found";
};

export default function LandingPageShell({
  initialLocale,
  page,
}: LandingPageShellProps) {
  return (
    <SiteShell initialLocale={initialLocale}>
      {(locale) => (
        <>
          {page === "not-found" ? <NotFoundView locale={locale} /> : null}
          {page === "product" ? <ProductView locale={locale} /> : null}
          {page === "capabilities" ? <CapabilitiesView locale={locale} /> : null}
          {page === "workflow" ? <WorkflowView locale={locale} /> : null}
          {page === "install" || page === "private-alpha" ? (
            <InstallView locale={locale} />
          ) : null}
        </>
      )}
    </SiteShell>
  );
}
