'use client';

import React, { Component, type ReactNode } from 'react';
import { trackError } from '@/lib/error-tracking';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  showDetails: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null, showDetails: false };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    trackError(error, `React ErrorBoundary: ${errorInfo.componentStack}`);
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, error: null, showDetails: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <div className="flex min-h-[300px] flex-col items-center justify-center gap-4 rounded-xl border border-red-500/20 bg-red-500/5 p-8 text-center">
          {/* Vestor concerned face */}
          <div className="text-5xl">&#x1F616;</div>
          <h2 className="text-lg font-semibold text-white">Something went wrong</h2>
          <p className="max-w-md text-sm text-white/60">
            Vestor hit an unexpected error. This has been logged for debugging.
          </p>

          <div className="flex gap-3">
            <button
              onClick={this.handleRetry}
              className="rounded-lg bg-cyan-500/20 px-4 py-2 text-sm font-medium text-cyan-300 transition-colors hover:bg-cyan-500/30"
            >
              Try Again
            </button>
            <button
              onClick={() => this.setState((s) => ({ showDetails: !s.showDetails }))}
              className="rounded-lg bg-white/5 px-4 py-2 text-sm text-white/50 transition-colors hover:bg-white/10"
            >
              {this.state.showDetails ? 'Hide' : 'Show'} Details
            </button>
          </div>

          {this.state.showDetails && this.state.error && (
            <div className="mt-4 w-full max-w-lg overflow-auto rounded-lg bg-black/40 p-4 text-left">
              <p className="mb-2 font-mono text-xs text-red-400">
                {this.state.error.message}
              </p>
              {this.state.error.stack && (
                <pre className="font-mono text-[10px] text-white/30 whitespace-pre-wrap">
                  {this.state.error.stack}
                </pre>
              )}
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}
