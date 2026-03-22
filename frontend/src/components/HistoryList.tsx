import React from 'react';

export default function HistoryList() {
  const dummyHistory = [
    { id: 1, text: "RBI issues new 1000 rupee notes with nano GPS tracking", result: "False", date: "2 mins ago" },
    { id: 2, text: "Mumbai local trains to be suspended for 3 days", result: "False", date: "15 mins ago" },
    { id: 3, text: "Govt announced free laptops for students", result: "False", date: "1 hr ago" },
  ];

  return (
    <div className="bg-neutral-900 border border-white/10 p-6 rounded-2xl shadow-xl h-full">
      <h3 className="text-xl font-bold text-white mb-6">Recent Checks</h3>
      
      <div className="space-y-4">
        {dummyHistory.map(item => (
          <div key={item.id} className="p-4 rounded-xl border border-white/5 bg-black/40 hover:bg-black/60 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <span className={`text-xs font-bold px-2 py-1 rounded border uppercase tracking-wider ${
                item.result === 'False' ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' : 
                'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
              }`}>
                {item.result}
              </span>
              <span className="text-xs text-gray-500">{item.date}</span>
            </div>
            <p className="text-sm text-gray-300 line-clamp-2">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
