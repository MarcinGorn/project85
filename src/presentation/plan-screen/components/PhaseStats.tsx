import type { PlanTone } from "@/presentation/plan-screen/plan-screen-data";

type PhaseStatsProps = {
  stats: Array<{
    label: string;
    value: string;
  }>;
  tone: PlanTone;
};

const valueToneClass = {
  blue: "text-fitness-blue",
  green: "text-fitness-green",
  orange: "text-fitness-orange"
};

export function PhaseStats({ stats, tone }: PhaseStatsProps) {
  return (
    <div className="mt-5 grid grid-cols-3 gap-2">
      {stats.map((stat) => (
        <div className="rounded-lg border border-white/5 bg-black/20 p-3" key={stat.label}>
          <p className={`text-2xl font-semibold tracking-normal ${valueToneClass[tone]}`}>
            {stat.value}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  );
}
