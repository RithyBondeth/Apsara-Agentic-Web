"use client";

import { useEffect, type RefObject } from "react";

export default function LandingMotion({ region }: { region: RefObject<HTMLElement | null> }) {
  useEffect(() => {
    const content = region.current;
    if (!content) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const panels = content.querySelectorAll<HTMLElement>("[data-landing-reveal]");

    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting || motion.matches) continue;
        observer.unobserve(target);
        if (target.matches(":focus-within")) continue;
        target.setAttribute("data-landing-entered", "");
      }
    }, { rootMargin: "0px 0px -24px 0px" });

    for (const panel of panels) {
      if (!panel.closest(".landing-scene")) observer.observe(panel);
    }

    return () => observer.disconnect();
  }, [region]);

  return null;
}
