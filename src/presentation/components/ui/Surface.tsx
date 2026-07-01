import type { PropsWithChildren } from "react";

type SurfaceProps = PropsWithChildren<{
  className?: string;
}>;

export function Surface({ children, className = "" }: SurfaceProps) {
  return (
    <section className={`rounded-lg border border-white/10 bg-surface-panel p-5 shadow-soft ${className}`}>
      {children}
    </section>
  );
}
