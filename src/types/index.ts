export type Dimension = 'EI' | 'SN' | 'TF' | 'JP';
export type MbtiLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type MbtiType = string;
export type AppStep = 'start' | 'question' | 'loading' | 'result';

export interface Question {
  id: number;
  dimension: Dimension;
  text: string;
  options: {
    A: { text: string; score: MbtiLetter };
    B: { text: string; score: MbtiLetter };
  };
}

export interface Answer {
  questionId: number;
  selected: 'A' | 'B';
  score: MbtiLetter;
}

export interface Scores {
  E: number; I: number;
  S: number; N: number;
  T: number; F: number;
  J: number; P: number;
}

export interface MbtiTypeInfo {
  type: MbtiType;
  nickname: string;
  emoji: string;
  color: string;
  bgClass: string;
  textClass: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  careers: string[];
}

export interface AppState {
  step: AppStep;
  currentIndex: number;
  answers: Answer[];
  result: MbtiType | null;
}

export type AppAction =
  | { type: 'START_TEST' }
  | { type: 'ANSWER'; payload: Answer }
  | { type: 'SHOW_RESULT'; payload: MbtiType }
  | { type: 'RESET' }
  | { type: 'GO_BACK' };
