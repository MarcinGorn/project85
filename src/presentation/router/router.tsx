import { createBrowserRouter } from "react-router-dom";

import { App } from "@/presentation/App";
import { LibraryPage } from "@/presentation/pages/LibraryPage";
import { PlanPage } from "@/presentation/pages/PlanPage";
import { ProgressPage } from "@/presentation/pages/ProgressPage";
import { SettingsPage } from "@/presentation/pages/SettingsPage";
import { TodayPage } from "@/presentation/pages/TodayPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <TodayPage /> },
      { path: "plan", element: <PlanPage /> },
      { path: "progress", element: <ProgressPage /> },
      { path: "library", element: <LibraryPage /> },
      { path: "settings", element: <SettingsPage /> }
    ]
  }
]);
