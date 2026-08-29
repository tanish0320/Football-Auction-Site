import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[React ErrorBoundary Caught Exception]:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex-grow flex flex-col items-center justify-center p-6 text-center select-none z-50">
          <div className="bento-panel max-w-md w-full p-8 border-2 border-error/80 shadow-[0_0_30px_rgba(255,0,0,0.3)] clip-corner flex flex-col items-center">
            <span className="material-symbols-outlined text-6xl text-error mb-2 animate-bounce">
              warning
            </span>
            <h2 className="font-headline-xl text-3xl text-on-surface uppercase italic tracking-tight">
              AUCTION RECOVERY MODE
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant my-3">
              An unexpected render error occurred during the live market sequence.
            </p>
            <button
              onClick={() => {
                this.setState({ hasError: false, error: null });
                if (this.props.onReset) this.props.onReset();
                else window.location.reload();
              }}
              className="mt-2 px-6 py-3 bg-primary-fixed-dim hover:bg-primary-fixed text-background font-headline-xl text-lg uppercase italic font-bold tracking-wider clip-corner-sm transition-all"
            >
              RETURN TO ARENA
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
