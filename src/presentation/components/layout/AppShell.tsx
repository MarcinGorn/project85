import type { PropsWithChildren } from "react";

import { PrimaryNavigation } from "@/presentation/components/navigation/PrimaryNavigation";

type AppShellProps = PropsWithChildren<{
  title: string;
  subtitle: string;
}>;

export function AppShell({ children, title, subtitle }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-surface-app text-zinc-50 antialiased">
      <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-5 pb-8 pt-[max(1.25rem,env(safe-area-inset-top))]">
        <header className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-fitness-blue">
            Personal PWA
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-normal">{title}</h1>
          <p className="mt-3 text-lg text-zinc-400">{subtitle}</p>
        </header>

        <PrimaryNavigation />

        <main className="mt-6 flex-1">{children}</main>
      </div>
    </div>
  );
}
