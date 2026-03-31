import React from "react";

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("UI crashed:", error, info);
  }

  render() {
    const { hasError } = this.state;
    const { fallback, children } = this.props;

    if (hasError) {
      if (fallback) return fallback;
      return (
        <div className="min-h-screen bg-slate-50 p-8 text-slate-900">
          <h1 className="text-xl font-bold">Something went wrong.</h1>
          <p className="mt-2 text-sm text-slate-600">
            Please refresh the page or try again later.
          </p>
        </div>
      );
    }

    return children;
  }
}

