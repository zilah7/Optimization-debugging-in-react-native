import React, { useState, useEffect, useCallback, useMemo } from 'react';
import type { ErrorInfo } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { ErrorLog, AnimationMetrics } from './types';

const App: React.FC = () => {
  const [logs, setLogs] = useState<ErrorLog[]>([]);
  const [metrics, setMetrics] = useState<AnimationMetrics[]>([]);
  const [activeTab, setActiveTab] = useState<'monitor' | 'logs'>('monitor');

  const handleError = useCallback((error: Error, errorInfo: ErrorInfo) => {
    const newLog: ErrorLog = {
      id: Math.random().toString(36).substring(7),
      message: error.message,
      stack: error.stack,
      componentStack: errorInfo.componentStack || undefined,
      timestamp: Date.now(),
      severity: 'error'
    };
    setLogs(prev => [newLog, ...prev].slice(0, 10));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => {
        const next = [...prev, {
          fps: 50 + Math.random() * 10,
          droppedFrames: Math.random() > 0.9 ? 1 : 0,
          renderTime: 5 + Math.random() * 5,
          timestamp: Date.now()
        }];
        return next.slice(-25);
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const avgFps = useMemo(() => {
    if (metrics.length === 0) return '0.0';
    return (metrics.reduce((acc, m) => acc + m.fps, 0) / metrics.length).toFixed(1);
  }, [metrics]);

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col text-slate-800">
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
              <i className="fas fa-wave-square"></i>
            </div>
            <div>
              <h1 className="text-lg font-black">NEXUS LAB</h1>
              <span className="text-[10px] font-bold text-slate-400 uppercase">Performance Monitor</span>
            </div>
          </div>

          <nav className="bg-slate-100 p-1 rounded-xl gap-1 flex">
            {['monitor', 'logs'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-5 py-2 rounded-lg text-sm font-bold ${
                  activeTab === tab
                    ? 'bg-white text-indigo-600 shadow-sm'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {tab.toUpperCase()}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto p-6 md:p-8">
        <ErrorBoundary onError={handleError}>
          {activeTab === 'monitor' && (
            <div className="bg-white p-8 rounded-[2.5rem] border border-slate-200">
              <div className="flex justify-between items-end mb-8">
                <h2 className="text-2xl font-black">Live Telemetry</h2>
                <div className="text-right">
                  <span className="text-4xl font-black text-indigo-600">{avgFps}</span>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Current FPS</p>
                </div>
              </div>

              <div className="flex items-end gap-1.5 h-32">
                {metrics.map((m, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t-lg ${
                      m.droppedFrames > 0 ? 'bg-red-400' : 'bg-indigo-500/30'
                    }`}
                    style={{ height: `${(m.fps / 60) * 100}%` }}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="bg-white rounded-[2.5rem] border border-slate-200 overflow-hidden">
              <div className="p-8 border-b flex justify-between items-center">
                <h2 className="text-xl font-black">Runtime Console</h2>
                <button
                  onClick={() => setLogs([])}
                  className="text-xs font-bold text-red-500"
                >
                  CLEAR LOGS
                </button>
              </div>

              {logs.length === 0 ? (
                <div className="py-20 text-center text-slate-300 italic">
                  No events recorded.
                </div>
              ) : (
                logs.map(log => (
                  <div key={log.id} className="p-6 border-t">
                    <p className="font-bold">{log.message}</p>
                    <pre className="text-xs mt-2 text-slate-500">{log.stack}</pre>
                  </div>
                ))
              )}
            </div>
          )}
        </ErrorBoundary>
      </main>
    </div>
  );
};

export default App;
