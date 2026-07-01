import type { PropsWithChildren } from "react";

type AppShellProps = PropsWithChildren;

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-dvh bg-surface-app text-zinc-50 antialiased">
      <div className="mx-auto min-h-dvh w-full max-w-6xl px-4 pb-8 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 lg:px-8">
        <main>{children}</main>
      </div>
    </div>
  );
}
