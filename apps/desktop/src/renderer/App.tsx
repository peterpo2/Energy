import { useEffect } from "react";
import { useLocation, useRoutes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { routes } from "./app/routes";

export function App(): JSX.Element {
  const location = useLocation();
  const element = useRoutes(routes);

  useEffect(() => {
    void window.energyApi.logRendererEvent({
      level: "INFO",
      message: "Renderer route change",
      route: `${location.pathname}${location.search}${location.hash}`,
      details: location.state ? JSON.stringify(location.state) : undefined,
    });
  }, [location.hash, location.pathname, location.search, location.state]);

  return <AppShell>{element}</AppShell>;
}
