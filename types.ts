export enum GameState {
  SETUP = 'SETUP',
  LOADING = 'LOADING',
  PLAYING = 'PLAYING',
  SUMMARY = 'SUMMARY',
}

export interface WordHistory {
  word: string;
  solved: boolean;
  mistakes: number;
}

export enum Difficulty {
  EASY = 'Easy',
  MEDIUM = 'Medium',
  HARD = 'Hard',
}

export interface GameConfig {
  mode: 'AI' | 'CUSTOM';
  customWords: string;
  aiTopic: string;
  aiDifficulty: Difficulty;
  aiCount: number;
}

export const MAX_MISTAKES = 6;
export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
