export interface Note {
  id: string;
  name: string;      // Hangul Name (e.g., 태)
  hanja: string;     // Chinese Character (e.g., 汰)
  western: string;   // Western Note (e.g., F)
  frequency: number; // Hz
  description: string; // Description like "No holes blocked"
  color: string;     // Visual color for the note
}

export interface HoleConfig {
  id: number;
  label: string;
  isBack: boolean;
}

export type FingeringState = boolean[]; // Array of booleans representing if a hole is closed (true) or open (false)