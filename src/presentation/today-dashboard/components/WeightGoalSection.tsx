import {
  DashboardCard,
  ProgressBar,
  SectionHeader
} from "@/presentation/today-dashboard/components/DashboardCard";
import { ProgressRing } from "@/presentation/today-dashboard/components/ProgressRing";

type WeightGoalSectionProps = {
  currentKg: number;
  startKg: number;
  targetKg: number;
  trendLabel: string;
};

export function WeightGoalSection({
  currentKg,
  startKg,
  targetKg,
  trendLabel
}: WeightGoalSectionProps) {
  const progress = Math.round(((startKg - currentKg) / (startKg - targetKg)) * 100);

  return (
    <DashboardCard animationDelayMs={280} className="lg:col-span-4" tone="orange">
      <div className="flex items-start justify-between gap-5">
        <div>
          <SectionHeader accentClass="text-fitness-orange" eyebrow="Weight goal" title="85 kg" />
          <h2 className="mt-3 text-5xl font-semibold tracking-normal text-white">
            {currentKg}
            <span className="text-2xl text-zinc-500"> kg</span>
          </h2>
          <p className="mt-3 text-base text-zinc-300">Target {targetKg} kg</p>
          <p className="mt-1 text-sm font-medium text-fitness-orange">{trendLabel}</p>
        </div>
        <ProgressRing colorClass="text-fitness-orange" label="Goal" size="sm" value={progress} />
      </div>

      <div className="mt-7">
        <ProgressBar colorClass="bg-fitness-orange" value={progress} />
      </div>
      <div className="mt-3 flex justify-between text-xs font-medium text-zinc-500">
        <span>{startKg} kg</span>
        <span>{targetKg} kg</span>
      </div>
    </DashboardCard>
  );
}
