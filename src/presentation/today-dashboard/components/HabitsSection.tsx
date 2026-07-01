import {
  DashboardCard,
  SectionHeader,
  StatusPill
} from "@/presentation/today-dashboard/components/DashboardCard";
import type { Habit } from "@/presentation/today-dashboard/today-dashboard-data";

type HabitsSectionProps = {
  habits: Habit[];
};

export function HabitsSection({ habits }: HabitsSectionProps) {
  const completed = habits.filter((habit) => habit.done).length;

  return (
    <DashboardCard animationDelayMs={220} className="lg:col-span-4">
      <SectionHeader
        eyebrow="Habits"
        title={`${completed}/${habits.length} complete`}
        trailing={<StatusPill>Codziennie</StatusPill>}
      />

      <div className="mt-6 grid grid-cols-2 gap-3">
        {habits.map((habit) => (
          <div
            className={[
              "flex items-center gap-3 rounded-lg border p-4",
              habit.done
                ? "border-fitness-green/30 bg-fitness-green/10"
                : "border-white/10 bg-black/20"
            ].join(" ")}
            key={habit.id}
          >
            <span
              className={[
                "grid h-7 w-7 shrink-0 place-items-center rounded-full text-sm font-bold",
                habit.done ? "bg-fitness-green text-zinc-950" : "bg-white/10 text-zinc-500"
              ].join(" ")}
            >
              {habit.done ? "✓" : ""}
            </span>
            <span className="text-sm font-semibold text-zinc-100">{habit.label}</span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
