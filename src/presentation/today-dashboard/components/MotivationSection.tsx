import {
  DashboardCard,
  SectionHeader
} from "@/presentation/today-dashboard/components/DashboardCard";

type MotivationSectionProps = {
  quote: string;
  detail: string;
};

export function MotivationSection({ detail, quote }: MotivationSectionProps) {
  return (
    <DashboardCard animationDelayMs={400} className="lg:col-span-8" tone="elevated">
      <SectionHeader eyebrow="Motivation" title="One clean vote" />
      <blockquote className="mt-4 max-w-4xl text-3xl font-semibold leading-tight tracking-normal text-white sm:text-5xl">
        {quote}
      </blockquote>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">{detail}</p>
    </DashboardCard>
  );
}
