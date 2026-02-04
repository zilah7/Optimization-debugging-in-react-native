import React from 'react';
import { OptimizationLog, ErrorLog } from '../types';

interface ReportProps {
  optLogs: OptimizationLog[];
  errorLogs: ErrorLog[];
}

const OptimizationReport: React.FC<ReportProps> = ({ optLogs, errorLogs }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-12 pb-20">
      <section className="max-w-4xl mx-auto text-center space-y-4">
        <h1 className="text-4xl font-black text-slate-900 leading-tight">Project Report</h1>
        <p className="text-lg text-slate-500 max-w-2xl mx-auto">
          Detailed analysis of the performance enhancements and debugging implementations for the Session 14 assignment.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
            <i className="fas fa-memory text-xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Technique 1: Memoization</h2>
          <div className="prose prose-slate text-slate-600 space-y-4">
            <p>
              We utilized <strong>React.memo</strong> across all core UI components. 
              This prevents a cascade of re-renders when parent state changes.
            </p>
            <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
              <code className="text-xs text-indigo-300">
                {`const SwipeableCard = React.memo(({ data, onSwipe }) => { ... });`}
              </code>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
            <i className="fas fa-link text-xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Technique 2: Hook Optimization</h2>
          <div className="prose prose-slate text-slate-600 space-y-4">
            <p>
              Implemented <strong>useCallback</strong> and <strong>useMemo</strong> to stabilize identity of callback functions.
            </p>
            <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
              <code className="text-xs text-indigo-300">
                {`const handleSwipe = useCallback((id) => { ... }, []);`}
              </code>
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
          <i className="fas fa-bug-slash text-rose-500"></i>
          Debugging Results
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <h3 className="font-bold text-slate-700 uppercase tracking-widest text-xs">Logic Implementation</h3>
            <p className="text-slate-600 leading-relaxed">
              The application uses a high-level <strong>ErrorBoundary</strong> to catch uncaught exceptions, 
              preventing a total app crash and logging the stack trace for developers.
            </p>
          </div>
          <div className="space-y-6">
            <h3 className="font-bold text-slate-700 uppercase tracking-widest text-xs">Optimization Logs</h3>
            <div className="max-h-60 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
              {optLogs.length > 0 ? optLogs.map((log) => (
                <div key={log.id} className="p-4 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-xs font-bold text-slate-800">{log.technique}</p>
                  <p className="text-[10px] text-slate-500">{log.impact}</p>
                </div>
              )) : (
                <p className="text-sm text-slate-400 italic">No logs generated yet.</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OptimizationReport;