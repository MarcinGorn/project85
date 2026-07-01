import { createHashRouter } from "react-router-dom";

import { App } from "@/presentation/App";
import { PlanPage } from "@/presentation/pages/PlanPage";
import { TodayPage } from "@/presentation/pages/TodayPage";

export const router = createHashRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <TodayPage /> },
      { path: "plan", element: <PlanPage /> },
      { path: "*", element: <TodayPage /> }
    ]
  }
]);
