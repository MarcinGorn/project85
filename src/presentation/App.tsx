import { Outlet } from "react-router-dom";

import { AppShell } from "@/presentation/components/layout/AppShell";

export function App() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
