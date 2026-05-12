import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('React render error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">
          <div className="max-w-xl rounded-3xl border border-white/10 bg-slate-900/95 p-8 text-center shadow-xl">
            <h1 className="text-3xl font-semibold mb-4">Something went wrong</h1>
            <p className="text-slate-300 mb-6">The application encountered an error while loading. Please refresh the page.</p>
            <button
              onClick={() => window.location.reload()}
              className="rounded-2xl bg-indigo-500 px-6 py-3 text-white font-semibold hover:bg-indigo-400"
            >
              Refresh
            </button>
            <pre className="mt-6 max-h-40 overflow-y-auto rounded-xl bg-slate-950 p-4 text-left text-xs text-slate-300">{String(this.state.error)}</pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
