import {
  DashboardCard,
  SectionHeader,
  StatusPill
} from "@/presentation/today-dashboard/components/DashboardCard";

type EveningActivitySectionProps = {
  title: string;
  time: string;
  duration: string;
  label: string;
  description: string;
};

export function EveningActivitySection({
  description,
  duration,
  label,
  time,
  title
}: EveningActivitySectionProps) {
  return (
    <DashboardCard animationDelayMs={160} className="lg:col-span-3" tone="blue">
      <SectionHeader
        accentClass="text-fitness-blue"
        eyebrow="Evening activity"
        title={title}
      />
      <div className="mt-6 flex items-center gap-3">
        <StatusPill tone="blue">{time}</StatusPill>
        <span className="text-sm font-medium text-zinc-400">{duration}</span>
      </div>
      <p className="mt-5 text-sm font-semibold uppercase tracking-[0.16em] text-fitness-blue">
        {label}
      </p>
      <p className="mt-6 text-base leading-7 text-zinc-300">{description}</p>
    </DashboardCard>
  );
}
