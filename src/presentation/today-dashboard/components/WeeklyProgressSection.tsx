import {
  DashboardCard,
  SectionHeader,
  StatusPill
} from "@/presentation/today-dashboard/components/DashboardCard";
import type { StreakDay } from "@/presentation/today-dashboard/today-dashboard-data";

type WeeklyProgressSectionProps = {
  days: StreakDay[];
};

const heightClass = {
  rest: "h-8",
  light: "h-14",
  solid: "h-20",
  strong: "h-28"
};

export function WeeklyProgressSection({ days }: WeeklyProgressSectionProps) {
  const completed = days.filter((day) => day.completed).length;

  return (
    <DashboardCard animationDelayMs={340} className="lg:col-span-4">
      <SectionHeader
        eyebrow="Weekly progress"
        title={`${completed} days active`}
        trailing={<StatusPill>{completed}/7</StatusPill>}
      />

      <div className="mt-8 flex h-32 items-end justify-between gap-2">
        {days.map((day) => (
          <div className="flex flex-1 flex-col items-center gap-3" key={day.id}>
            <div
              className={[
                "w-full rounded-full transition-all duration-500 ease-out",
                heightClass[day.intensity],
                day.completed ? "bg-fitness-red shadow-[0_0_30px_rgb(255_69_58_/_0.22)]" : "bg-white/10"
              ].join(" ")}
            />
            <span className="text-xs font-semibold text-zinc-500">{day.label}</span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
