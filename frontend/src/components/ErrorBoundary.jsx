import { Component } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

/**
 * ErrorBoundary — Graceful crash recovery
 * ═══════════════════════════════════════════
 *
 * Catches unhandled React rendering errors and shows
 * a branded fallback instead of a white screen of death.
 *
 * DESIGN:
 * • Uses cream / charcoal / gold palette
 * • Provides "Reload" action
 * • Logs errors to console (replace with Sentry in prod)
 *
 * Usage:
 *   <ErrorBoundary>
 *     <App />
 *   </ErrorBoundary>
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    // TODO: Replace with Sentry / LogRocket in production
    console.error("[ErrorBoundary]", error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
          {/* Icon */}
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gold/10">
            <AlertTriangle className="h-10 w-10 text-gold" />
          </div>

          {/* Message */}
          <h1 className="mb-2 font-serif text-heading-lg text-charcoal">
            Something went wrong
          </h1>
          <p className="mb-8 max-w-md text-charcoal-lighter">
            We encountered an unexpected error. Please try reloading the page.
            If the problem persists, contact us at{" "}
            <a
              href="mailto:info@aakargroup.in"
              className="font-medium text-gold underline underline-offset-2"
            >
              info@aakargroup.in
            </a>
          </p>

          {/* Reload button */}
          <button
            onClick={this.handleReload}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-8 py-3 text-sm font-semibold text-cream-50 transition-colors duration-300 hover:bg-gold-600"
          >
            <RefreshCw className="h-4 w-4" />
            Reload Page
          </button>

          {/* Error details (dev only) */}
          {import.meta.env.DEV && this.state.error && (
            <pre className="mt-8 max-w-lg overflow-auto rounded-xl bg-charcoal/5 p-4 text-left text-xs text-charcoal-lighter">
              {this.state.error.toString()}
            </pre>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
