import React from "react";

interface RendererErrorBoundaryProps {
  children: React.ReactNode;
}

interface RendererErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

function formatErrorDetails(error: Error, info: React.ErrorInfo): string {
  const stack = error.stack ?? error.message;
  const componentStack = info.componentStack?.trim() ?? "";
  return componentStack ? `${stack}\n${componentStack}` : stack;
}

export class RendererErrorBoundary extends React.Component<
  RendererErrorBoundaryProps,
  RendererErrorBoundaryState
> {
  state: RendererErrorBoundaryState = {
    hasError: false,
    errorMessage: null,
  };

  static getDerivedStateFromError(error: Error): RendererErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message,
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    void window.energyApi.logRendererEvent({
      level: "ERROR",
      message: "RendererErrorBoundary caught an exception",
      details: formatErrorDetails(error, info),
      route: `${window.location.hash || "#/"}`,
    });
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <main className="workspace">
          <section className="page-grid">
            <article className="panel panel-primary panel-span-2">
              <h2 className="panel-title">Renderer failure</h2>
              <p className="panel-text">
                {this.state.errorMessage ?? "Unexpected renderer error."}
              </p>
              <p className="panel-text mono">
                Check the app log for the renderer stack trace, then restart the app.
              </p>
            </article>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}
