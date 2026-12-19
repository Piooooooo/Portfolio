import Image from "next/image";
import type { IconType } from "react-icons";
import { techMeta } from "./tech-icons";

/** Category palette. Works against both the light and dark surfaces. */
const HUES = [
  "#8B5CF6",
  "#0EA5E9",
  "#10B981",
  "#F59E0B",
  "#F43F5E",
  "#6366F1",
  "#14B8A6",
  "#EC4899",
];

/** Stable hue from a string, so a card keeps its colour between renders. */
export function hueFor(seed: string) {
  let total = 0;
  for (const char of seed) total += char.charCodeAt(0);
  return HUES[total % HUES.length];
}

type Styled = React.CSSProperties & Record<"--cat", string>;
const withHue = (hue: string) => ({ ["--cat"]: hue }) as Styled;

/** Small rounded tile holding a section or card icon. */
export function IconTile({
  Icon,
  hue,
  className = "",
}: {
  Icon: IconType;
  hue: string;
  className?: string;
}) {
  return (
    <span aria-hidden className={`cat-icon ${className}`} style={withHue(hue)}>
      <Icon className="h-[1.05rem] w-[1.05rem]" />
    </span>
  );
}

/**
 * Stand-in artwork for projects, activities and posts: a tinted gradient
 * panel with a large watermark icon. Deliberately not a fake screenshot.
 */
export function CoverArt({
  Icon,
  hue,
  className = "",
}: {
  Icon: IconType;
  hue: string;
  className?: string;
}) {
  return (
    <div aria-hidden className={`cover ${className}`} style={withHue(hue)}>
      <Icon className="cover-icon" />
    </div>
  );
}

/** Technology chip with its brand mark, coloured on hover. */
export function TechPill({ label }: { label: string }) {
  const meta = techMeta[label];
  const Icon = meta?.Icon;
  const style = { ["--brand"]: meta?.color ?? "var(--ink)" } as React.CSSProperties &
    Record<"--brand", string>;

  return (
    <span className="pill" style={style}>
      {Icon && <Icon className="pill-icon h-3.5 w-3.5" />}
      {label}
    </span>
  );
}

/** Compact metadata chip: an icon plus a short value. */
export function MetaChip({
  Icon,
  children,
}: {
  Icon: IconType;
  children: React.ReactNode;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-3 py-1 text-xs text-muted">
      <Icon className="h-3.5 w-3.5 text-accent" />
      {children}
    </span>
  );
}

/**
 * A project's visual: a real screenshot when the project has one, otherwise
 * the generated cover art. Keeps every card the same shape either way.
 */
export function ProjectVisual({
  thumbnail,
  alt,
  Icon,
  hue,
  className = "",
  sizes = "(max-width: 1024px) 100vw, 60vw",
}: {
  thumbnail?: string;
  alt: string;
  Icon: IconType;
  hue: string;
  className?: string;
  sizes?: string;
}) {
  if (!thumbnail) {
    return <CoverArt Icon={Icon} hue={hue} className={className} />;
  }

  return (
    <div className={`relative overflow-hidden bg-canvas-alt ${className}`}>
      <Image
        src={thumbnail}
        alt={alt}
        fill
        sizes={sizes}
        /* object-top keeps the app's header and nav in frame when cropped */
        className="object-cover object-top"
      />
    </div>
  );
}
