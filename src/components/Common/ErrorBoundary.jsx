import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, errorInfo: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Uncaught error:', error, errorInfo);
    this.setState({ errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-rose-50 flex items-center justify-center p-6 text-slate-800">
          <div className="bg-white p-8 rounded-3xl shadow-xl max-w-lg w-full border border-rose-200">
            <h2 className="text-xl font-bold text-rose-600 mb-2">Terjadi Kesalahan (Runtime Error)</h2>
            <p className="text-xs text-slate-600 mb-4 font-medium">
              Detail error berikut akan membantu perbaikan:
            </p>
            <div className="bg-slate-900 text-rose-300 p-4 rounded-2xl text-xs font-mono overflow-x-auto mb-4">
              {this.state.error && this.state.error.toString()}
            </div>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.reload();
              }}
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-full text-xs shadow-md"
            >
              Reset Data & Muat Ulang Halaman
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
