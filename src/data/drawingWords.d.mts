/** [word, difficulty]: 1 easy, 2 medium, 3 hard. */
export type WordEntry = [string, 1 | 2 | 3];
export interface WordCategory {
  id: string;
  name: string;
  words: WordEntry[];
}
export interface Twist {
  id: string;
  name: string;
  rule: string;
}
export const WORD_CATEGORIES: WordCategory[];
export const WORD_COUNT: number;
export const TWISTS: Twist[];
export const TIMER_CHOICES: number[];
