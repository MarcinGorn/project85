type PlanHeaderProps = {
  description: string;
  eyebrow: string;
  title: string;
};

export function PlanHeader({ description, eyebrow, title }: PlanHeaderProps) {
  return (
    <header className="animate-fade-up py-3">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fitness-blue">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-3xl text-5xl font-semibold leading-[0.95] tracking-normal text-white sm:text-7xl">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-400">{description}</p>
    </header>
  );
}
