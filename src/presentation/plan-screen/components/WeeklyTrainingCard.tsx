import type { TrainingWeek } from "@/presentation/plan-screen/plan-screen-data";
import { PlanCard } from "@/presentation/plan-screen/components/PlanCard";
import { TrainingDayRow } from "@/presentation/plan-screen/components/TrainingDayRow";

type WeeklyTrainingCardProps = {
  week: TrainingWeek;
};

export function WeeklyTrainingCard({ week }: WeeklyTrainingCardProps) {
  return (
    <PlanCard>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">
            {week.focus}
          </p>
          <h3 className="mt-3 text-3xl font-semibold tracking-normal text-white">{week.title}</h3>
        </div>
        <p className="max-w-md text-sm leading-6 text-zinc-400">{week.summary}</p>
      </div>

      <div className="mt-6 space-y-3">
        {week.days.map((day) => (
          <TrainingDayRow day={day} key={day.id} />
        ))}
      </div>
    </PlanCard>
  );
}
