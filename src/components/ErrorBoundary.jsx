import { Component } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090b10] text-[#eef0f5] flex items-center justify-center px-4">
          <div className="surface-card rounded-2xl p-8 max-w-md w-full text-center">
            <div className="w-10 h-10 rounded-lg bg-[#191e2a] border border-[#eef0f5]/10 flex items-center justify-center text-[#a3a9b8] mx-auto">
              <AlertTriangle className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <h1 className="mt-5 text-xl font-medium text-[#eef0f5]">
              Something went wrong
            </h1>
            <p className="mt-2 text-sm text-[#a3a9b8]">
              An unexpected error occurred while loading this page.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="btn-primary inline-flex items-center gap-2 px-4 min-h-[44px] rounded-lg text-sm font-medium cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                Reload page
              </button>
              <Link
                to="/"
                onClick={() => this.setState({ hasError: false })}
                className="btn-secondary inline-flex items-center px-4 min-h-[44px] rounded-lg text-sm font-medium"
              >
                Go home
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
