import { TrainingPhaseSection } from "@/presentation/plan-screen/components/TrainingPhaseSection";
import { PlanHeader } from "@/presentation/plan-screen/components/PlanHeader";
import { planScreenData } from "@/presentation/plan-screen/plan-screen-data";

export function PlanScreen() {
  return (
    <div className="space-y-6 pb-4">
      <PlanHeader {...planScreenData.hero} />

      <div className="space-y-6">
        {planScreenData.phases.map((phase, index) => (
          <TrainingPhaseSection delayMs={120 + index * 80} key={phase.id} phase={phase} />
        ))}
      </div>
    </div>
  );
}
