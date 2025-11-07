
export type GameState = 'start' | 'playing' | 'gameover';

export interface Level {
  name: string;
  keys: string[];
}

export interface LilyPad {
  id: number;
  char: string;
  x: number;
  y: number;
}

export interface GameStats {
  score: number;
  accuracy: number;
  wpm: number;
}

export interface KeyPressFeedback {
  key: string;
  correct: boolean;
}
