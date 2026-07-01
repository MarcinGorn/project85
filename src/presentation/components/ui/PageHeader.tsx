type PageHeaderProps = {
  title: string;
  description: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-5">
      <h2 className="text-3xl font-semibold tracking-normal">{title}</h2>
      <p className="mt-2 text-base leading-7 text-zinc-400">{description}</p>
    </div>
  );
}
