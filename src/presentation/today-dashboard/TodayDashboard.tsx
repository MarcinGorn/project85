import { EveningActivitySection } from "@/presentation/today-dashboard/components/EveningActivitySection";
import { GreetingSection } from "@/presentation/today-dashboard/components/GreetingSection";
import { HabitsSection } from "@/presentation/today-dashboard/components/HabitsSection";
import { MotivationSection } from "@/presentation/today-dashboard/components/MotivationSection";
import { TodaysWorkoutSection } from "@/presentation/today-dashboard/components/TodaysWorkoutSection";
import { WeeklyProgressSection } from "@/presentation/today-dashboard/components/WeeklyProgressSection";
import { WeightGoalSection } from "@/presentation/today-dashboard/components/WeightGoalSection";
import { todayDashboardData } from "@/presentation/today-dashboard/today-dashboard-data";

export function TodayDashboard() {
  const data = todayDashboardData;

  return (
    <div className="space-y-4 sm:space-y-6">
      <GreetingSection {...data.greeting} />

      <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-8">
        <TodaysWorkoutSection {...data.workout} />
        <EveningActivitySection {...data.eveningActivity} />
        <HabitsSection habits={data.habits} />
        <WeightGoalSection {...data.weightGoal} />
        <WeeklyProgressSection days={data.weeklyProgress} />
        <MotivationSection {...data.motivation} />
      </div>
    </div>
  );
}
