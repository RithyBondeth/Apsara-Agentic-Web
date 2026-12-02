"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Minimalist pixel-art Lotus icon inspired by the Apsara mascot's lotus pedestal.
 */
export function PixelLotus({ className = "size-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 12"
      fill="none"
      aria-hidden="true"
      shapeRendering="crispEdges"
      className={cn("shrink-0", className)}
    >
      <rect x="7" y="1" width="2" height="2" fill="#f7a8be" />
      <rect x="6" y="3" width="4" height="4" fill="#f289a8" />
      <rect x="3" y="3" width="2" height="4" fill="#e8799a" />
      <rect x="11" y="3" width="2" height="4" fill="#e8799a" />
      <rect x="5" y="4" width="1" height="3" fill="#f7a8be" />
      <rect x="10" y="4" width="1" height="3" fill="#f7a8be" />
      <rect x="7" y="5" width="2" height="2" fill="#f4d088" />
      <rect x="2" y="7" width="12" height="2" fill="#49b482" />
      <rect x="5" y="9" width="6" height="2" fill="#328a62" />
    </svg>
  );
}

/**
 * Interactive 29x5 pixel-block APSARA matrix wordmark used inside terminals.
 */
const PIXEL_GLYPHS: Record<string, readonly string[]> = {
  A: [".XX.", "X..X", "XXXX", "X..X", "X..X"],
  P: ["XXX.", "X..X", "XXX.", "X...", "X..."],
  R: ["XXX.", "X..X", "XXX.", "X.X.", "X..X"],
  S: [".XXX", "X...", ".XX.", "...X", "XXX."],
};

const LEFT_COLORS = ["#5ca2ff", "#72b0ff", "#8ac0ff", "#72b0ff", "#5ca2ff"];
const RIGHT_COLORS = ["#f4d088", "#f7da9e", "#fce4b3", "#f7da9e", "#f4d088"];

const MATRIX_CELLS = Array.from({ length: 5 }, (_, row) =>
  "APSARA".split("").flatMap((letter, letterIndex) => {
    const cells = (PIXEL_GLYPHS[letter]?.[row] ?? "....")
      .split("")
      .map((ch, colIndex) => ({
        active: ch === "X",
        color: letterIndex < 3 ? LEFT_COLORS[row] : RIGHT_COLORS[row],
        key: `${row}-${letterIndex}-${colIndex}`,
      }));
    if (letterIndex < 5) {
      cells.push({
        active: false,
        color: "transparent",
        key: `${row}-${letterIndex}-gap`,
      });
    }
    return cells;
  }),
).flat();

export function PixelWordmark({
  pixelSize = 6,
  className,
}: {
  pixelSize?: number;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label="APSARA"
      className={cn("inline-grid select-none gap-[2px]", className)}
      style={{
        gridTemplateColumns: `repeat(29, ${pixelSize}px)`,
        gridTemplateRows: `repeat(5, ${pixelSize}px)`,
      }}
    >
      {MATRIX_CELLS.map((cell) => (
        <span
          key={cell.key}
          aria-hidden="true"
          className="block"
          style={{
            width: pixelSize,
            height: pixelSize,
            backgroundColor: cell.active ? cell.color : "transparent",
          }}
        />
      ))}
    </div>
  );
}

/**
 * Clean modern section header inspired by elearning.apsara.social:
 * compact pill eyebrow, Kantumruy Pro / Ubuntu display heading, and calm lead copy.
 */
export function SectionHeader({
  id,
  eyebrow,
  title,
  highlight,
  description,
  headingLevel = "h2",
  align = "left",
  locale = "en",
  action,
  className,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  description?: string;
  headingLevel?: "h1" | "h2";
  align?: "left" | "center";
  locale?: "en" | "km";
  action?: ReactNode;
  className?: string;
}) {
  const Heading = headingLevel;
  const isCentered = align === "center";

  return (
    <div
      data-landing-reveal={headingLevel === "h2" ? "" : undefined}
      className={cn(
        "flex flex-col gap-5",
        isCentered
          ? "mx-auto max-w-2xl items-center text-center"
          : "md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className={cn(isCentered ? "flex flex-col items-center" : "max-w-2xl")} data-landing-intro={headingLevel === "h1" ? "" : undefined}>
        <p className="landing-kicker">{eyebrow}</p>

        <Heading
          id={id}
          className={cn(
            "mt-3 font-bold tracking-[-0.04em] text-[var(--ink-primary)]",
            locale === "km" ? "leading-khmer" : "leading-[1.12]",
            headingLevel === "h1"
              ? "text-4xl sm:text-5xl lg:text-[3.35rem]"
              : "text-3xl sm:text-4xl lg:text-[2.75rem]",
          )}
        >
          {title}
          {highlight ? (
            <>
              {" "}
              <span className="section-accent">{highlight}</span>
            </>
          ) : null}
        </Heading>

        {description ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)] sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/**
 * Clean minimalist card container with subtle cursor spotlight.
 */
export function VoxelCard({
  children,
  className,
  interactive = true,
  ...rest
}: {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-voxel-spotlight={interactive ? "" : undefined}
      className={cn(
        interactive ? "landing-interactive-card voxel-block-spotlight" : "minimal-block",
        "overflow-hidden",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
