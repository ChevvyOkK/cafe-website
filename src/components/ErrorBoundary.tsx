import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "./ui/Button";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Brew & Co crashed:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-espresso px-6 text-center text-cream">
          <p className="font-display text-4xl text-gold">Something spilled</p>
          <p className="mt-3 max-w-sm text-muted">
            We hit an unexpected snag brewing this page. Try refreshing.
          </p>
          <Button className="mt-8" onClick={() => window.location.assign("/")}>
            Reload
          </Button>
        </div>
      );
    }
    return this.props.children;
  }
}
