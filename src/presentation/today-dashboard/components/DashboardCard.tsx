import type { CSSProperties, PropsWithChildren, ReactNode } from "react";

type DashboardCardProps = PropsWithChildren<{
  animationDelayMs?: number;
  className?: string;
  tone?: "default" | "elevated" | "blue" | "green" | "orange";
}>;

const toneClass = {
  default: "border-white/10 bg-white/[0.055]",
  elevated: "border-white/10 bg-surface-elevated",
  blue: "border-fitness-blue/30 bg-fitness-blue/[0.12]",
  green: "border-fitness-green/30 bg-fitness-green/[0.10]",
  orange: "border-fitness-orange/30 bg-fitness-orange/[0.11]"
};

export function DashboardCard({
  animationDelayMs = 0,
  children,
  className = "",
  tone = "default"
}: DashboardCardProps) {
  return (
    <section
      className={[
        "animate-fade-up rounded-2xl border p-5 shadow-soft backdrop-blur-xl",
        "transition duration-500 ease-out hover:-translate-y-0.5 hover:border-white/20",
        "sm:p-6",
        toneClass[tone],
        className
      ].join(" ")}
      style={{ animationDelay: `${animationDelayMs}ms` }}
    >
      {children}
    </section>
  );
}

type SectionHeaderProps = {
  accentClass?: string;
  eyebrow: string;
  title: string;
  trailing?: ReactNode;
};

export function SectionHeader({
  accentClass = "text-zinc-500",
  eyebrow,
  title,
  trailing
}: SectionHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className={`text-sm font-semibold uppercase tracking-[0.16em] ${accentClass}`}>
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-normal text-white sm:text-4xl">
          {title}
        </h2>
      </div>
      {trailing}
    </div>
  );
}

type StatusPillProps = {
  children: ReactNode;
  tone?: "default" | "green" | "blue" | "orange";
};

const pillToneClass = {
  default: "border-white/10 bg-white/10 text-zinc-300",
  green: "border-fitness-green/30 bg-fitness-green/15 text-fitness-green",
  blue: "border-fitness-blue/30 bg-fitness-blue/15 text-fitness-blue",
  orange: "border-fitness-orange/30 bg-fitness-orange/15 text-fitness-orange"
};

export function StatusPill({ children, tone = "default" }: StatusPillProps) {
  return (
    <span
      className={`shrink-0 rounded-full border px-3 py-1 text-sm font-semibold ${pillToneClass[tone]}`}
    >
      {children}
    </span>
  );
}

type MetricTileProps = {
  label: string;
  value: string;
};

export function MetricTile({ label, value }: MetricTileProps) {
  return (
    <div className="rounded-lg border border-white/5 bg-black/20 p-3">
      <p className="text-xs uppercase tracking-[0.14em] text-zinc-500">{label}</p>
      <p className="mt-2 text-base font-semibold text-white">{value}</p>
    </div>
  );
}

type ProgressBarProps = {
  colorClass?: string;
  value: number;
};

export function ProgressBar({ colorClass = "bg-fitness-green", value }: ProgressBarProps) {
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className="h-2 overflow-hidden rounded-full bg-white/10">
      <div
        className={`h-full rounded-full transition-all duration-700 ease-out ${colorClass}`}
        style={{ width: `${clampedValue}%` } as CSSProperties}
      />
    </div>
  );
}
