import { Component, type ErrorInfo, type ReactNode } from 'react';
import { getErrorMessage } from '../../shared/functions.ts';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error | null): ErrorBoundaryState {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, info.componentStack);
  }

  handleReset = () => {
    this.setState({ error: null });
  };

  render() {
    const { error } = this.state;

    if (error) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-slate-900 px-4 text-white">
          <div
            role="alert"
            className="flex max-w-md flex-col gap-4 rounded-xl border border-red-400/40 bg-slate-800 p-6"
          >
            <h1 className="text-2xl font-bold text-red-300">Something went wrong</h1>
            <p className="text-slate-300">{getErrorMessage(error)}</p>
            <button
              type="button"
              onClick={this.handleReset}
              className="hover:cursor-pointer disabled:cursor-not-allowed self-start rounded-lg bg-sky-700 px-4 py-2 font-medium hover:bg-sky-600"
            >
              Try again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
