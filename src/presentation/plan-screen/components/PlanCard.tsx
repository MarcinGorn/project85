import type { PropsWithChildren } from "react";

import type { PlanTone } from "@/presentation/plan-screen/plan-screen-data";

type PlanCardProps = PropsWithChildren<{
  className?: string;
  delayMs?: number;
  tone?: PlanTone | "neutral";
}>;

const toneClass = {
  neutral: "border-white/10 bg-white/[0.055]",
  blue: "border-fitness-blue/25 bg-fitness-blue/[0.10]",
  green: "border-fitness-green/25 bg-fitness-green/[0.10]",
  orange: "border-fitness-orange/25 bg-fitness-orange/[0.10]"
};

export function PlanCard({
  children,
  className = "",
  delayMs = 0,
  tone = "neutral"
}: PlanCardProps) {
  return (
    <section
      className={[
        "animate-fade-up rounded-2xl border p-5 shadow-soft backdrop-blur-xl",
        "transition duration-500 ease-out hover:-translate-y-0.5 hover:border-white/20",
        "sm:p-6",
        toneClass[tone],
        className
      ].join(" ")}
      style={{ animationDelay: `${delayMs}ms` }}
    >
      {children}
    </section>
  );
}
