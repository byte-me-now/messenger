import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "@/app/routing/ui/AppRouter.tsx";
import "@/shared/assets/styles/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>,
);
