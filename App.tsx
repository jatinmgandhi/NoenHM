import React, { useState, useEffect, useCallback } from 'react';
import { GameState, GameConfig, Difficulty, WordHistory, MAX_MISTAKES } from './types';
import { SetupScreen } from './components/SetupScreen';
import { GameScreen } from './components/GameScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { generateWordList } from './services/geminiService';
import { Loader2 } from 'lucide-react';

export default function App() {
  // --- State ---
  const [gameState, setGameState] = useState<GameState>(GameState.SETUP);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Configuration
  const [config, setConfig] = useState<GameConfig>({
    mode: 'AI',
    customWords: '',
    aiTopic: 'Technology',
    aiDifficulty: Difficulty.MEDIUM,
    aiCount: 10,
  });

  // Gameplay Data
  const [words, setWords] = useState<string[]>([]);
  const [history, setHistory] = useState<WordHistory[]>([]);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);

  // Current Round State
  const [guessedLetters, setGuessedLetters] = useState<Set<string>>(new Set());
  const [wrongGuesses, setWrongGuesses] = useState(0);
  const [roundStatus, setRoundStatus] = useState<'PLAYING' | 'WON' | 'LOST'>('PLAYING');

  // --- Effects ---

  // Check win/loss condition
  useEffect(() => {
    if (gameState !== GameState.PLAYING || roundStatus !== 'PLAYING') return;

    const currentWord = words[currentWordIndex];
    
    // Check Loss
    if (wrongGuesses >= MAX_MISTAKES) {
      setRoundStatus('LOST');
      return;
    }

    // Check Win
    const isWon = currentWord.split('').every(letter => guessedLetters.has(letter));
    if (isWon) {
      setRoundStatus('WON');
      return;
    }
  }, [guessedLetters, wrongGuesses, gameState, roundStatus, words, currentWordIndex]);


  // Auto-advance after win (optional delay)
  useEffect(() => {
    if (roundStatus === 'WON') {
      const timer = setTimeout(() => {
        handleNextRound();
      }, 1500); // 1.5s delay to celebrate
      return () => clearTimeout(timer);
    }
  }, [roundStatus]);


  // --- Handlers ---

  const handleStartGame = async () => {
    setLoading(true);
    setErrorMsg(null);
    setHistory([]);
    setCurrentWordIndex(0);
    resetRound();

    try {
      let gameWords: string[] = [];

      if (config.mode === 'CUSTOM') {
        gameWords = config.customWords
          .toUpperCase()
          .split(/[\n,]+/)
          .map(w => w.trim().replace(/[^A-Z]/g, ''))
          .filter(w => w.length > 0);

        if (gameWords.length < 1) throw new Error("Please enter at least one valid word.");
      } else {
        // AI Mode
        gameWords = await generateWordList(config.aiTopic, config.aiCount, config.aiDifficulty);
      }

      setWords(gameWords);
      setGameState(GameState.PLAYING);
    } catch (err) {
      setErrorMsg("Failed to start game. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const resetRound = () => {
    setGuessedLetters(new Set());
    setWrongGuesses(0);
    setRoundStatus('PLAYING');
  };

  const handleGuess = (letter: string) => {
    if (roundStatus !== 'PLAYING') return;
    
    setGuessedLetters(prev => {
      const newSet = new Set(prev);
      newSet.add(letter);
      return newSet;
    });

    if (!words[currentWordIndex].includes(letter)) {
      setWrongGuesses(prev => prev + 1);
    }
  };

  const handleNextRound = useCallback(() => {
    // Save history
    setHistory(prev => [
      ...prev,
      {
        word: words[currentWordIndex],
        solved: roundStatus === 'WON',
        mistakes: wrongGuesses
      }
    ]);

    if (currentWordIndex + 1 < words.length) {
      setCurrentWordIndex(prev => prev + 1);
      resetRound();
    } else {
      setGameState(GameState.SUMMARY);
    }
  }, [currentWordIndex, words, roundStatus, wrongGuesses]);

  const handleQuit = () => {
    // Record the current word as failed since we are quitting
    setHistory(prev => [
      ...prev,
      {
        word: words[currentWordIndex],
        solved: false,
        mistakes: wrongGuesses
      }
    ]);
    setGameState(GameState.SUMMARY);
  };

  const handleRestart = () => {
    setGameState(GameState.SETUP);
    setConfig(prev => ({ ...prev, customWords: '' }));
  };

  // --- Render ---

  return (
    <div className="min-h-screen bg-neon-dark text-white font-sans selection:bg-neon-pink selection:text-white flex flex-col items-center justify-center p-4">
      
      {/* Background Decor */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-neon-blue/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl"></div>
      </div>

      <div className="z-10 w-full flex flex-col items-center">
        
        {loading && (
          <div className="flex flex-col items-center justify-center space-y-4">
            <Loader2 className="w-16 h-16 text-neon-blue animate-spin" />
            <p className="text-xl font-mono animate-pulse">GENERATING WORDS...</p>
          </div>
        )}

        {!loading && gameState === GameState.SETUP && (
          <SetupScreen 
            config={config} 
            setConfig={setConfig} 
            onStart={handleStartGame} 
          />
        )}

        {!loading && gameState === GameState.PLAYING && words.length > 0 && (
          <GameScreen
            currentWord={words[currentWordIndex]}
            guessedLetters={guessedLetters}
            wrongGuesses={wrongGuesses}
            currentRound={currentWordIndex + 1}
            totalRounds={words.length}
            onGuess={handleGuess}
            onNextRound={handleNextRound}
            onQuit={handleQuit}
            roundStatus={roundStatus}
          />
        )}

        {!loading && gameState === GameState.SUMMARY && (
          <SummaryScreen 
            history={history} 
            onRestart={handleRestart} 
          />
        )}

        {errorMsg && !loading && (
          <div className="mt-4 p-4 bg-red-900/50 border border-red-500 rounded text-red-200">
            {errorMsg}
          </div>
        )}
      </div>
    </div>
  );
}
