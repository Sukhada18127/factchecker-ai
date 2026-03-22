import React from 'react';

interface ResultCardProps {
  claim: string;
  result: string;
  confidence: number;
  sourceLink?: string;
  matchedFact?: string;
  explanation: string;
  language?: string;
  interpretations?: Array<{
    dimension: string;
    result: string;
    explanation: string;
  }>;
}

export default function ResultCard({ claim, result, confidence, sourceLink, matchedFact, explanation, language, interpretations }: ResultCardProps) {
  let bgColor = "bg-gray-800";
  let textColor = "text-gray-200";
  let badgeColor = "bg-gray-700 text-gray-300";

  switch((result || 'error').toLowerCase()) {
    case 'true':
      bgColor = "bg-emerald-900/40 border-emerald-500/50";
      textColor = "text-emerald-100";
      badgeColor = "bg-emerald-500/20 text-emerald-400 border-emerald-500/50";
      break;
    case 'false':
      bgColor = "bg-rose-900/40 border-rose-500/50";
      textColor = "text-rose-100";
      badgeColor = "bg-rose-500/20 text-rose-400 border-rose-500/50";
      break;
    case 'suspicious':
      bgColor = "bg-amber-900/40 border-amber-500/50";
      textColor = "text-amber-100";
      badgeColor = "bg-amber-500/20 text-amber-400 border-amber-500/50";
      break;
  }

  return (
    <div className={`mt-8 p-6 rounded-2xl border backdrop-blur-md shadow-2xl transition-all duration-500 ${bgColor}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-sm font-semibold tracking-wider text-gray-400 uppercase">Analysis Complete {language ? `• ${language}` : ''}</span>
          <h3 className={`text-2xl font-bold mt-1 ${textColor}`}>Fact-Check: {result}</h3>
        </div>
        <div className={`px-4 py-1.5 rounded-full border text-sm font-bold shadow-inner ${badgeColor}`}>
          {(confidence * 100).toFixed(0)}% Confidence
        </div>
      </div>
      
      <div className="space-y-4 text-gray-300">
        <div className="bg-black/30 p-4 rounded-xl">
          <p className="text-sm text-gray-500 mb-1">Extracted Claim</p>
          <p className="font-medium text-white">{claim}</p>
        </div>

        {matchedFact && (
          <div className="bg-black/30 p-4 rounded-xl border-l-4 border-gray-600">
            <p className="text-sm text-gray-500 mb-1">Matched Verified Fact</p>
            <p className="font-medium text-gray-200">{matchedFact}</p>
          </div>
        )}

        <div>
          <p className="text-sm text-gray-500 mb-1">AI Explanation</p>
          <p className="text-md">{explanation}</p>
        </div>

        {interpretations && interpretations.length > 0 && (
          <div className="bg-black/30 p-4 rounded-xl border-t border-gray-700 mt-4 space-y-3">
            <p className="text-sm text-gray-500 mb-2">Interpretations by Dimension</p>
            {interpretations.map((interp, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-gray-200">{interp.dimension}:</span>
                  <span className={`text-sm px-2 py-0.5 rounded-full border ${
                    interp.result.toLowerCase() === 'true' ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50' :
                    interp.result.toLowerCase() === 'false' ? 'bg-rose-500/20 text-rose-400 border-rose-500/50' :
                    'bg-amber-500/20 text-amber-400 border-amber-500/50'
                  }`}>
                    {interp.result}
                  </span>
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">{interp.explanation}</p>
              </div>
            ))}
          </div>
        )}

        {sourceLink && (
          <div className="pt-2">
            <a href={sourceLink} target="_blank" rel="noreferrer" className="inline-flex items-center text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors">
              View Verified Source
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path></svg>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
