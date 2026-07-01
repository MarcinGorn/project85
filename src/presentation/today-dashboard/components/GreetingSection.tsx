import { DashboardCard } from "@/presentation/today-dashboard/components/DashboardCard";
import { ProgressRing } from "@/presentation/today-dashboard/components/ProgressRing";

type GreetingSectionProps = {
  name: string;
  dateLabel: string;
  readiness: number;
  message: string;
};

export function GreetingSection({ dateLabel, message, name, readiness }: GreetingSectionProps) {
  return (
    <DashboardCard animationDelayMs={40} className="lg:col-span-8" tone="elevated">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-fitness-blue">
            {dateLabel}
          </p>
          <h1 className="mt-4 max-w-2xl text-5xl font-semibold leading-[0.95] tracking-normal text-white sm:text-7xl">
            Good morning, {name}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-400">{message}</p>
        </div>

        <ProgressRing label="Readiness" size="lg" value={readiness} />
      </div>
    </DashboardCard>
  );
}
