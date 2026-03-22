import React from 'react';

export default function AnalyticsPanel() {
  return (
    <div className="bg-neutral-900 border border-white/10 p-6 rounded-2xl shadow-xl">
      <h3 className="text-xl font-bold text-white mb-6">Analytics Overview</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-black/40 rounded-xl border border-white/5">
          <p className="text-sm font-medium text-gray-400">Total Analyzed</p>
          <p className="text-3xl font-extrabold text-white mt-2">1,248</p>
        </div>
        <div className="p-4 bg-rose-900/20 rounded-xl border border-rose-500/20">
          <p className="text-sm font-medium text-rose-400">Misinformation Detected</p>
          <p className="text-3xl font-extrabold text-rose-300 mt-2">42.5%</p>
        </div>
        <div className="p-4 bg-indigo-900/20 rounded-xl border border-indigo-500/20">
          <p className="text-sm font-medium text-indigo-400">Avg Confidence Score</p>
          <p className="text-3xl font-extrabold text-indigo-300 mt-2">89%</p>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center p-8 bg-black/20 rounded-xl border border-dashed border-white/10">
        <p className="text-gray-500 text-sm">Interactive charts will appear here (e.g. Chart.js or Recharts integration)</p>
      </div>
    </div>
  );
}
