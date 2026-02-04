
import React from 'react';
import { ErrorLog } from '../types';
import ButtonAnimated from './ButtonAnimated';

interface DebuggerProps {
  errorLogs: ErrorLog[];
  onSimulateError: () => void;
}

const Debugger: React.FC<DebuggerProps> = ({ errorLogs, onSimulateError }) => {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="font-bold flex items-center gap-2">
          <i className="fas fa-vial text-amber-500"></i>
          Debugger Tools
        </h3>
        <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[10px] font-bold uppercase tracking-widest">Dev Mode</span>
      </div>

      <div className="space-y-4">
        <div className="p-4 bg-slate-50 rounded-2xl space-y-3">
          <p className="text-xs text-slate-500 font-medium">Task: Simulate 1 error and debug with DevTools</p>
          <ButtonAnimated 
            label="Simulate Runtime Error" 
            onClick={onSimulateError}
            variant="danger"
            className="w-full"
          />
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
            Error Console
            <span className="bg-rose-100 text-rose-600 px-2 py-0.5 rounded-full text-[10px]">{errorLogs.length}</span>
          </h4>
          <div className="max-h-40 overflow-y-auto space-y-2 pr-1 text-[10px]">
            {errorLogs.length > 0 ? errorLogs.map((err) => (
              <div key={err.id} className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-800 font-mono">
                <p className="font-bold mb-1">[{new Date(err.timestamp).toLocaleTimeString()}] Error: {err.message}</p>
                <p className="opacity-70 line-clamp-2">{err.stack?.slice(0, 100)}...</p>
              </div>
            )) : (
              <div className="p-4 text-center text-slate-300 border border-dashed border-slate-200 rounded-xl">
                No errors recorded yet.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Debugger;
