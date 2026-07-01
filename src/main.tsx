import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { registerServiceWorker } from "@/infrastructure/pwa/register-service-worker";
import { router } from "@/presentation/router/router";
import "@/presentation/styles/global.css";

registerServiceWorker();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
