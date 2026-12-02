"use client";

import { useEffect, useRef } from "react";
import { Pause, Play } from "lucide-react";
import type { LandingLocale } from "@/language/landing-copy";
import { attachDesktopAsciiPainter } from "./desktop-ascii-painter";

export default function DesktopAsciiBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = canvas?.closest<HTMLElement>(".landing-scene");
    if (canvas && section) return attachDesktopAsciiPainter(canvas, section);
  }, []);

  return <canvas ref={canvasRef} className="desktop-ascii-backdrop" aria-hidden="true" />;
}

export function BackgroundMotionControl({
  locale,
  paused,
  onToggle,
}: {
  locale: LandingLocale;
  paused: boolean;
  onToggle: () => void;
}) {
  const isKhmer = locale === "km";
  return (
    <button type="button" className="landing-motion-control" onClick={onToggle}>
      {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
      {paused
        ? (isKhmer ? "បន្តចលនាផ្ទៃខាងក្រោយ" : "Play background")
        : (isKhmer ? "ផ្អាកចលនាផ្ទៃខាងក្រោយ" : "Pause background")}
    </button>
  );
}
