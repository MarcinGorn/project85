import type { CSSProperties } from "react";

type ProgressRingProps = {
  value: number;
  label: string;
  colorClass?: string;
  size?: "sm" | "md" | "lg";
};

const sizeClass = {
  sm: "h-20 w-20 text-xl",
  md: "h-28 w-28 text-3xl",
  lg: "h-36 w-36 text-4xl"
};

export function ProgressRing({
  value,
  label,
  colorClass = "text-fitness-green",
  size = "md"
}: ProgressRingProps) {
  const clampedValue = Math.min(Math.max(value, 0), 100);

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        aria-label={`${label}: ${clampedValue}%`}
        className={[
          "grid shrink-0 place-items-center rounded-full",
          "bg-[conic-gradient(currentColor_var(--progress),rgb(255_255_255_/_0.1)_0)]",
          colorClass,
          sizeClass[size]
        ].join(" ")}
        style={{ "--progress": `${clampedValue}%` } as CSSProperties}
      >
        <div className="grid h-[78%] w-[78%] place-items-center rounded-full bg-[#0b0b10]">
          <span className="font-semibold tracking-normal text-zinc-50">{clampedValue}</span>
        </div>
      </div>
      <p className="text-center text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
        {label}
      </p>
    </div>
  );
}
