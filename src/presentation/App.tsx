import { Outlet } from "react-router-dom";

import { getAppShellSummary } from "@/application/use-cases/get-app-shell-summary";
import { AppShell } from "@/presentation/components/layout/AppShell";

export function App() {
  const summary = getAppShellSummary();

  return (
    <AppShell title={summary.title} subtitle={summary.subtitle}>
      <Outlet />
    </AppShell>
  );
}
