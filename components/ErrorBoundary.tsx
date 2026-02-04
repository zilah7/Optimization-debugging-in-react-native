
import React, { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  onError?: (error: Error, errorInfo: ErrorInfo) => void;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center p-12 bg-white rounded-[2rem] border border-red-100 shadow-xl max-w-lg mx-auto mt-20">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6">
            <i className="fas fa-microchip-slash text-2xl"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Engine Stalled</h2>
          <p className="text-slate-500 text-center mb-8">Sebuah error terjadi pada tree component. Laporan telah dikirim ke Console Monitor.</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-all"
          >
            Reboot System
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
