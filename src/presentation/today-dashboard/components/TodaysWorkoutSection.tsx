import {
  DashboardCard,
  MetricTile,
  SectionHeader,
  StatusPill
} from "@/presentation/today-dashboard/components/DashboardCard";
import type { WorkoutMetric } from "@/presentation/today-dashboard/today-dashboard-data";

type TodaysWorkoutSectionProps = {
  title: string;
  subtitle: string;
  duration: string;
  status: string;
  focus: string;
  metrics: WorkoutMetric[];
};

export function TodaysWorkoutSection({
  duration,
  focus,
  metrics,
  status,
  subtitle,
  title
}: TodaysWorkoutSectionProps) {
  return (
    <DashboardCard animationDelayMs={100} className="lg:col-span-5" tone="green">
      <SectionHeader
        accentClass="text-fitness-green"
        eyebrow="Today's workout"
        title={title}
        trailing={<StatusPill tone="green">{status}</StatusPill>}
      />
      <p className="mt-2 text-lg text-zinc-300">{subtitle}</p>

      <div className="mt-8 flex items-end justify-between gap-6">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-zinc-500">Duration</p>
          <p className="mt-1 text-5xl font-semibold tracking-normal text-white">{duration}</p>
        </div>
        <div className="h-20 w-20 rounded-full border-[10px] border-fitness-green/90 border-r-fitness-green/20 animate-soft-pulse" />
      </div>

      <p className="mt-7 text-lg leading-8 text-zinc-300">{focus}</p>

      <div className="mt-7 grid grid-cols-3 gap-3">
        {metrics.map((metric) => (
          <MetricTile key={metric.label} label={metric.label} value={metric.value} />
        ))}
      </div>
    </DashboardCard>
  );
}
