import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { App } from "./App";
import { AppStateProvider } from "./app/store";
import { RendererErrorBoundary } from "./components/common/RendererErrorBoundary";
import "./styles/index.css";

window.addEventListener("error", (event) => {
  void window.energyApi.logRendererEvent({
    level: "ERROR",
    message: `window.error: ${event.message || "Unknown error"}`,
    details: event.error instanceof Error ? event.error.stack ?? event.error.message : String(event.error ?? ""),
    route: `${window.location.hash || "#/"}`,
  });
});

window.addEventListener("unhandledrejection", (event) => {
  const reason = event.reason instanceof Error ? event.reason.stack ?? event.reason.message : String(event.reason);
  void window.energyApi.logRendererEvent({
    level: "ERROR",
    message: "window.unhandledrejection",
    details: reason,
    route: `${window.location.hash || "#/"}`,
  });
});

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <RendererErrorBoundary>
      <HashRouter>
        <AppStateProvider>
          <App />
        </AppStateProvider>
      </HashRouter>
    </RendererErrorBoundary>
  </React.StrictMode>,
);
