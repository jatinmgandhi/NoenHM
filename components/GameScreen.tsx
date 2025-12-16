import React, { useEffect } from 'react';
import { MAX_MISTAKES, ALPHABET } from '../types';
import { HangmanDrawing } from './HangmanDrawing';
import { Heart, AlertTriangle, LogOut } from 'lucide-react';

interface GameScreenProps {
  currentWord: string;
  guessedLetters: Set<string>;
  wrongGuesses: number;
  currentRound: number;
  totalRounds: number;
  onGuess: (letter: string) => void;
  onNextRound: () => void; // Used if user is stuck or wants to give up (optional but good UX)
  onQuit: () => void;
  roundStatus: 'PLAYING' | 'WON' | 'LOST';
}

export const GameScreen: React.FC<GameScreenProps> = ({
  currentWord,
  guessedLetters,
  wrongGuesses,
  currentRound,
  totalRounds,
  onGuess,
  onNextRound,
  onQuit,
  roundStatus,
}) => {
  const isGameOver = roundStatus !== 'PLAYING';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const char = e.key.toUpperCase();

      if (isGameOver) {
        if (char === 'ENTER') {
          onNextRound();
        }
        return;
      }

      if (ALPHABET.includes(char) && !guessedLetters.has(char)) {
        onGuess(char);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guessedLetters, isGameOver, onGuess, onNextRound]);

  return (
    <div className="w-full max-w-4xl flex flex-col items-center gap-6 animate-in fade-in zoom-in-95 duration-500">
      
      {/* Header Info */}
      <div className="w-full grid grid-cols-3 items-center bg-neon-surface px-6 py-3 rounded-full border border-gray-800 shadow-lg shadow-neon-blue/5">
        <div className="flex items-center justify-start gap-2 text-neon-blue font-mono font-bold">
          <span className="hidden sm:inline">ROUND</span>
          <span className="sm:hidden">R</span>
          <span className="text-white text-xl">{currentRound}</span>
          <span className="text-gray-500">/</span>
          <span className="text-gray-500">{totalRounds}</span>
        </div>
        
        <div className="flex items-center justify-center gap-2 text-neon-pink font-mono font-bold">
          <Heart size={20} fill={wrongGuesses >= MAX_MISTAKES ? "transparent" : "#ff00ff"} />
          <span className="text-white text-xl">{MAX_MISTAKES - wrongGuesses}</span>
          <span className="text-gray-500 hidden sm:inline">LIVES</span>
        </div>

        <div className="flex items-center justify-end">
          <button 
            onClick={onQuit}
            className="flex items-center gap-2 text-gray-400 hover:text-red-500 transition-colors font-mono text-sm font-bold group"
            title="Quit Game"
          >
            <span className="hidden sm:inline group-hover:text-red-400">QUIT</span>
            <LogOut size={20} className="group-hover:text-red-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {/* Left: Drawing */}
        <div className="bg-neon-surface rounded-2xl p-6 border border-gray-800 flex items-center justify-center shadow-inner shadow-black/50">
          <HangmanDrawing mistakes={wrongGuesses} />
        </div>

        {/* Right: Word & Keyboard */}
        <div className="flex flex-col justify-between bg-neon-surface rounded-2xl p-6 border border-gray-800 shadow-lg">
          
          {/* Word Display */}
          <div className="flex flex-wrap gap-2 justify-center items-end min-h-[80px] mb-8">
            {currentWord.split('').map((letter, index) => {
              const isGuessed = guessedLetters.has(letter);
              const isMissingAndLost = roundStatus === 'LOST' && !isGuessed;
              
              return (
                <span
                  key={index}
                  className={`w-10 h-12 border-b-4 flex items-center justify-center text-3xl font-mono font-bold transition-all
                    ${isGuessed ? 'border-neon-blue text-white' : ''}
                    ${isMissingAndLost ? 'border-neon-pink text-neon-pink' : ''}
                    ${!isGuessed && !isMissingAndLost ? 'border-gray-600 text-transparent' : ''}
                  `}
                >
                  {isGuessed || isMissingAndLost ? letter : '_'}
                </span>
              );
            })}
          </div>

          {/* Feedback Message */}
          <div className="h-8 mb-4 flex justify-center">
            {roundStatus === 'WON' && (
              <div className="text-neon-green font-bold text-xl animate-bounce">
                PERFECT! NEXT ROUND COMING...
              </div>
            )}
            {roundStatus === 'LOST' && (
              <div className="text-neon-pink font-bold text-xl animate-pulse flex items-center gap-2">
                <AlertTriangle size={20} />
                GAME OVER! WORD WAS: {currentWord}
              </div>
            )}
          </div>

          {/* Keyboard */}
          <div className="grid grid-cols-7 gap-2">
            {ALPHABET.map((letter) => {
              const isGuessed = guessedLetters.has(letter);
              const isCorrect = isGuessed && currentWord.includes(letter);
              const isWrong = isGuessed && !currentWord.includes(letter);

              return (
                <button
                  key={letter}
                  onClick={() => onGuess(letter)}
                  disabled={isGuessed || isGameOver}
                  className={`
                    aspect-square rounded-md font-bold text-lg transition-all duration-200
                    ${!isGuessed 
                      ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white shadow-sm shadow-black/50' 
                      : ''}
                    ${isCorrect ? 'bg-neon-green/20 text-neon-green border border-neon-green shadow-[0_0_10px_rgba(0,255,159,0.3)]' : ''}
                    ${isWrong ? 'bg-neon-pink/20 text-neon-pink border border-neon-pink opacity-50' : ''}
                    disabled:cursor-not-allowed
                  `}
                >
                  {letter}
                </button>
              );
            })}
          </div>
          
          {/* Next Round Button (Only visible if round ended) */}
          {isGameOver && (
             <button 
             onClick={onNextRound}
             className="mt-6 w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-gray-200 transition-colors animate-in fade-in slide-in-from-bottom-2 shadow-lg"
           >
             CONTINUE &rarr; (Enter)
           </button>
          )}

        </div>
      </div>
    </div>
  );
};
