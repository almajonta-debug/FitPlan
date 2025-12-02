export enum ExerciseType {
  STRENGTH = 'Strength',
  HIIT = 'HIIT',
  WARMUP = 'Warmup',
}

export interface Exercise {
  id: string;
  name: string;
  sets?: number;
  reps?: string;
  durationSec?: number; // For HIIT
  restSec?: number;     // For HIIT
  description: string;
  category: 'Upper' | 'Lower' | 'Full' | 'Core';
}

export interface Workout {
  id: string;
  title: string;
  type: ExerciseType;
  durationMin: number;
  exercises: Exercise[];
  description: string;
}

export interface UserProfile {
  weightKg: number;
  heightCm: number;
  goal: string;
}

export enum Tab {
  HOME = 'home',
  WORKOUT = 'workout',
  NUTRITION = 'nutrition',
  AI_COACH = 'ai_coach',
}