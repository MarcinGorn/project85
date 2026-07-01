import type { TrainingDay } from "@/presentation/plan-screen/plan-screen-data";

type TrainingDayRowProps = {
  day: TrainingDay;
};

export function TrainingDayRow({ day }: TrainingDayRowProps) {
  return (
    <article className="grid grid-cols-[3.25rem_1fr] gap-4 rounded-xl border border-white/[0.08] bg-black/20 p-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm font-bold text-zinc-950">
        {day.day}
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-zinc-300">
            {day.type}
          </span>
          <span className="text-xs font-medium text-zinc-500">{day.duration}</span>
          <span className="text-xs font-medium text-zinc-500">{day.intensity}</span>
        </div>
        <h4 className="mt-3 text-lg font-semibold tracking-normal text-white">{day.title}</h4>
        <p className="mt-1 text-sm leading-6 text-zinc-400">{day.note}</p>
      </div>
    </article>
  );
}
