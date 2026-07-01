import { createHashRouter } from "react-router-dom";

import { App } from "@/presentation/App";
import { TodayPage } from "@/presentation/pages/TodayPage";

export const router = createHashRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <TodayPage /> },
      { path: "*", element: <TodayPage /> }
    ]
  }
]);
