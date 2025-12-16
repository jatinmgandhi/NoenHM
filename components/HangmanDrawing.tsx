import React from 'react';

interface HangmanDrawingProps {
  mistakes: number;
}

export const HangmanDrawing: React.FC<HangmanDrawingProps> = ({ mistakes }) => {
  const strokeColor = "#00f3ff"; // Neon Blue
  const strokeWidth = 4;

  return (
    <div className="relative flex justify-center items-center h-64 w-full">
      <svg viewBox="0 0 200 250" className="h-full w-auto overflow-visible">
        {/* Base */}
        <line x1="20" y1="240" x2="180" y2="240" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
        {/* Pole */}
        <line x1="50" y1="240" x2="50" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
        {/* Top Bar */}
        <line x1="50" y1="20" x2="140" y2="20" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round" />
        {/* Rope */}
        <line x1="140" y1="20" x2="140" y2="50" stroke={strokeColor} strokeWidth={2} />

        {/* Head */}
        {mistakes >= 1 && (
          <circle cx="140" cy="70" r="20" stroke={strokeColor} strokeWidth={strokeWidth} fill="transparent" 
            className="animate-[pulse_0.5s_ease-out]" />
        )}

        {/* Body */}
        {mistakes >= 2 && (
          <line x1="140" y1="90" x2="140" y2="170" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round"
            className="animate-[pulse_0.5s_ease-out]" />
        )}

        {/* Left Arm */}
        {mistakes >= 3 && (
          <line x1="140" y1="110" x2="110" y2="150" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round"
            className="animate-[pulse_0.5s_ease-out]" />
        )}

        {/* Right Arm */}
        {mistakes >= 4 && (
          <line x1="140" y1="110" x2="170" y2="150" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round"
            className="animate-[pulse_0.5s_ease-out]" />
        )}

        {/* Left Leg */}
        {mistakes >= 5 && (
          <line x1="140" y1="170" x2="110" y2="220" stroke={strokeColor} strokeWidth={strokeWidth} strokeLinecap="round"
            className="animate-[pulse_0.5s_ease-out]" />
        )}

        {/* Right Leg */}
        {mistakes >= 6 && (
          <line x1="140" y1="170" x2="170" y2="220" stroke="#ff00ff" strokeWidth={strokeWidth} strokeLinecap="round"
            className="animate-[pulse_0.5s_ease-out]" />
        )}
      </svg>
    </div>
  );
};
