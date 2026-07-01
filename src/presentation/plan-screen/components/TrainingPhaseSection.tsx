import type { TrainingPhase } from "@/presentation/plan-screen/plan-screen-data";
import { PhaseStats } from "@/presentation/plan-screen/components/PhaseStats";
import { PlanCard } from "@/presentation/plan-screen/components/PlanCard";
import { WeeklyTrainingCard } from "@/presentation/plan-screen/components/WeeklyTrainingCard";

type TrainingPhaseSectionProps = {
  delayMs: number;
  phase: TrainingPhase;
};

const accentClass = {
  blue: "text-fitness-blue",
  green: "text-fitness-green",
  orange: "text-fitness-orange"
};

export function TrainingPhaseSection({ delayMs, phase }: TrainingPhaseSectionProps) {
  return (
    <section className="space-y-4">
      <PlanCard delayMs={delayMs} tone={phase.tone}>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className={`text-sm font-semibold uppercase tracking-[0.16em] ${accentClass[phase.tone]}`}>
              {phase.timeframe}
            </p>
            <h2 className="mt-3 text-4xl font-semibold tracking-normal text-white">
              {phase.title}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-300">{phase.goal}</p>
          </div>
        </div>

        <PhaseStats stats={phase.stats} tone={phase.tone} />
      </PlanCard>

      {phase.weeks.map((week) => (
        <WeeklyTrainingCard key={week.id} week={week} />
      ))}
    </section>
  );
}
