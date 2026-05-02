import { Component, type ErrorInfo, type ReactNode } from "react";
import { Link } from "wouter";

interface AppRouteErrorBoundaryProps {
  children: ReactNode;
  resetKey: string;
}

interface AppRouteErrorBoundaryState {
  hasError: boolean;
}

export class AppRouteErrorBoundary extends Component<AppRouteErrorBoundaryProps, AppRouteErrorBoundaryState> {
  state: AppRouteErrorBoundaryState = {
    hasError: false,
  };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Route failures should show a stable fallback instead of tearing down the app shell.
    void error;
    void errorInfo;
  }

  componentDidUpdate(prevProps: AppRouteErrorBoundaryProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-[50vh] items-center justify-center px-4 py-12">
          <div className="max-w-md rounded-xl border border-[var(--gis-border)] bg-card p-8 text-center shadow-sm">
            <h1 className="mb-3 text-2xl font-bold">Page failed to load</h1>
            <p className="mb-6 text-sm text-muted-foreground">
              Something went wrong while rendering this route. Try another page or return home.
            </p>
            <div className="flex items-center justify-center gap-3">
              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground"
              >
                Go home
              </Link>
              <button
                type="button"
                onClick={() => this.setState({ hasError: false })}
                className="inline-flex h-10 items-center justify-center rounded-md border border-[var(--gis-border)] px-5 text-sm font-medium"
              >
                Try again
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}