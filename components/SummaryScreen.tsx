import React from 'react';
import { WordHistory } from '../types';
import { RefreshCcw, Trophy, XCircle, CheckCircle2 } from 'lucide-react';

interface SummaryScreenProps {
  history: WordHistory[];
  onRestart: () => void;
}

export const SummaryScreen: React.FC<SummaryScreenProps> = ({ history, onRestart }) => {
  const solvedCount = history.filter(h => h.solved).length;
  const score = Math.round((solvedCount / history.length) * 100);
  
  let message = "Good Effort!";
  if (score === 100) message = "Perfect Game!";
  else if (score >= 80) message = "Amazing Skills!";
  else if (score >= 50) message = "Well Done!";

  return (
    <div className="w-full max-w-2xl bg-neon-surface p-8 rounded-2xl border border-gray-800 shadow-2xl flex flex-col items-center animate-in zoom-in-95 duration-500">
      
      <div className="relative mb-8">
        <Trophy size={64} className="text-yellow-500 drop-shadow-[0_0_15px_rgba(234,179,8,0.5)]" />
      </div>

      <h2 className="text-3xl font-bold text-white mb-2">{message}</h2>
      <p className="text-gray-400 mb-8">
        You solved <span className="text-neon-blue font-bold">{solvedCount}</span> out of <span className="text-white">{history.length}</span> words.
      </p>

      {/* History List */}
      <div className="w-full bg-gray-900/50 rounded-lg p-4 max-h-80 overflow-y-auto mb-8 border border-gray-800">
        <div className="grid grid-cols-1 gap-2">
          {history.map((item, idx) => (
            <div key={idx} className="flex justify-between items-center p-3 rounded bg-neon-surface border border-gray-800">
              <span className="font-mono text-lg tracking-wider text-gray-200">
                {item.word}
              </span>
              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-500 font-mono">
                  {item.mistakes} MISTAKES
                </span>
                {item.solved ? (
                  <CheckCircle2 className="text-neon-green" size={20} />
                ) : (
                  <XCircle className="text-neon-pink" size={20} />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onRestart}
        className="px-8 py-3 bg-neon-blue text-black font-bold rounded-full hover:bg-cyan-300 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:shadow-[0_0_30px_rgba(0,243,255,0.5)]"
      >
        <RefreshCcw size={20} />
        PLAY AGAIN
      </button>

    </div>
  );
};
