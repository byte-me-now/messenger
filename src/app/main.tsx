import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "@/app/routing/ui/AppRouter.tsx";
import { Provider } from "@/app/hero-ui/provider.tsx";
import "@/app/globals.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider>
      <AppRouter />
    </Provider>
  </React.StrictMode>,
);
