'use client';

import React, { useState } from 'react';
import ResultCard from '../components/ResultCard';

export default function Home() {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleCheck = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/factcheck', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ text, language: null })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.detail || 'API error occurred');
      }
      setResult(data);
    } catch (e: any) {
      console.error(e);
      setResult({
        extracted_claim: text,
        verdict: 'Error',
        confidence: 0.0,
        interpretations: [],
        final_explanation: e.message || 'Failed to connect to backend server. Make sure FastAPI is running.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-neutral-950 text-white selection:bg-indigo-500/30">
      {/* Background gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-900/20 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[120px]"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12 flex flex-col items-center">
        {/* Header */}
        <header className="text-center mb-16 space-y-4">
          <div className="inline-block px-3 py-1 mb-4 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium tracking-wide">
            AUTOMATED FACT-CHECKER
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight bg-gradient-to-br from-white via-indigo-100 to-indigo-500 text-transparent bg-clip-text">
            Truth over <br className="hidden md:block"/> Misinformation.
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto pt-4 leading-relaxed">
            Instantly verify social media claims and news in English, Hindi, and Marathi against our AI-powered database of verified facts.
          </p>
        </header>

        {/* Search Box */}
        <div className="w-full max-w-3xl">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-neutral-900 p-2 rounded-2xl border border-white/10 shadow-2xl flex flex-col md:flex-row items-center gap-2">
              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste a news clipping, WhatsApp forward, or claim here..."
                className="w-full bg-transparent text-white placeholder-gray-500 p-4 outline-none resize-none min-h-[80px]"
                rows={3}
              />
              <button 
                onClick={handleCheck}
                disabled={loading || !text.trim()}
                className="w-full md:w-auto px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-sm flex-shrink-0"
              >
                {loading ? 'Analyzing...' : 'Check Fact'}
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="w-full max-w-3xl mt-4">
          {result && (
            <ResultCard 
              claim={result.extracted_claim}
              result={result.verdict}
              confidence={result.confidence}
              explanation={result.final_explanation}
              matchedFact={result.matched_fact_statement}
              sourceLink={result.verified_source_link}
              language={result.language}
              interpretations={result.interpretations}
            />
          )}
        </div>

      </div>
    </main>
  );
}
