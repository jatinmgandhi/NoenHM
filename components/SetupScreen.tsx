import React from 'react';
import { GameConfig, Difficulty } from '../types';
import { BrainCircuit, Keyboard, Play } from 'lucide-react';

interface SetupScreenProps {
  config: GameConfig;
  setConfig: React.Dispatch<React.SetStateAction<GameConfig>>;
  onStart: () => void;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ config, setConfig, onStart }) => {
  return (
    <div className="w-full max-w-2xl bg-neon-surface p-8 rounded-2xl border border-gray-800 shadow-2xl shadow-neon-blue/10">
      <h1 className="text-4xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">
        NEON HANGMAN
      </h1>

      <div className="space-y-8">
        {/* Mode Selection */}
        <div className="flex gap-4 p-1 bg-gray-900 rounded-lg">
          <button
            onClick={() => setConfig({ ...config, mode: 'AI' })}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md transition-all duration-300 ${
              config.mode === 'AI' 
                ? 'bg-neon-blue text-black font-bold shadow-[0_0_15px_rgba(0,243,255,0.4)]' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BrainCircuit size={20} />
            AI Generator
          </button>
          <button
            onClick={() => setConfig({ ...config, mode: 'CUSTOM' })}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-md transition-all duration-300 ${
              config.mode === 'CUSTOM' 
                ? 'bg-neon-pink text-black font-bold shadow-[0_0_15px_rgba(255,0,255,0.4)]' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Keyboard size={20} />
            Custom Words
          </button>
        </div>

        {/* AI Configuration */}
        {config.mode === 'AI' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <label className="block text-neon-blue text-sm font-semibold mb-2">TOPIC</label>
              <input
                type="text"
                value={config.aiTopic}
                onChange={(e) => setConfig({ ...config, aiTopic: e.target.value })}
                placeholder="e.g., Space, Movies, Animals"
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none focus:ring-1 focus:ring-neon-blue transition-colors"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-neon-blue text-sm font-semibold mb-2">DIFFICULTY</label>
                <select
                  value={config.aiDifficulty}
                  onChange={(e) => setConfig({ ...config, aiDifficulty: e.target.value as Difficulty })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none"
                >
                  {Object.values(Difficulty).map((diff) => (
                    <option key={diff} value={diff}>{diff}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-neon-blue text-sm font-semibold mb-2">WORD COUNT (10-15)</label>
                <input
                  type="number"
                  min={10}
                  max={15}
                  value={config.aiCount}
                  onChange={(e) => setConfig({ ...config, aiCount: Math.min(15, Math.max(10, parseInt(e.target.value) || 10)) })}
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-blue focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        {/* Custom Configuration */}
        {config.mode === 'CUSTOM' && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div>
              <label className="block text-neon-pink text-sm font-semibold mb-2">
                ENTER WORDS (Comma or Newline separated)
              </label>
              <textarea
                value={config.customWords}
                onChange={(e) => setConfig({ ...config, customWords: e.target.value })}
                placeholder="REACT, TYPESCRIPT, GEMINI, TAILWIND..."
                rows={5}
                className="w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white focus:border-neon-pink focus:outline-none focus:ring-1 focus:ring-neon-pink transition-colors font-mono"
              />
              <p className="text-xs text-gray-500 mt-2">
                Please provide between 10 and 15 words for the best experience.
              </p>
            </div>
          </div>
        )}

        <button
          onClick={onStart}
          disabled={config.mode === 'AI' ? !config.aiTopic : config.customWords.length < 5}
          className="w-full bg-gradient-to-r from-neon-blue to-neon-purple hover:from-cyan-400 hover:to-fuchsia-500 text-black font-bold py-4 rounded-lg shadow-lg transform transition hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Play size={24} fill="black" />
          START GAME
        </button>
      </div>
    </div>
  );
};
