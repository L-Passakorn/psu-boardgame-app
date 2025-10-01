export interface PlayerStats {
  hunger: number;
  stress: number;
  sleepiness: number;
}

export interface Mission {
  id: string;
  locationId: string;
  type: 'own_faculty' | 'other_faculty' | 'landmark';
  completed: boolean;
  name: { th: string; en: string };
}

export interface Buff {
  id: string;
  name: { th: string; en: string };
  description: { th: string; en: string };
  type: 'bus_pass' | 'double_dice' | 'instant_coffee' | 'extra_points';
  duration: number; // turns remaining
  value?: number;
}

export interface Debuff {
  id: string;
  name: { th: string; en: string };
  description: { th: string; en: string };
  type: 'hunger_penalty' | 'stress_penalty' | 'sleepiness_penalty';
  duration: number; // turns remaining
  value?: number;
}

export interface Player {
  id: string;
  name: string;
  color: string;
  position: string;
  stats: PlayerStats;
  missions: Mission[];
  buffs: Buff[];
  debuffs: Debuff[];
  universityLifePoints: number;
  turnsToSkip: number; // for sleepiness penalty
}

export interface LocationEffect {
  type: 'stat_change' | 'buff' | 'minigame' | 'mission_complete';
  statType?: 'hunger' | 'stress' | 'sleepiness';
  value?: number;
  buffType?: string;
  minigameType?: string;
}

export interface Location {
  id: string;
  name: { th: string; en: string };
  type: 'faculty' | 'canteen' | 'park' | 'dorm' | 'library' | 'bus_stop' | 'landmark' | 'restaurant' | 'coffee_shop' | 'student_union';
  coordinates: { x: number; y: number };
  effects: LocationEffect[];
  facultyType?: string; // for faculty buildings
}

export interface Reward {
  type: 'buff' | 'points' | 'stat_boost';
  value: number;
  buffType?: string;
  statType?: 'hunger' | 'stress' | 'sleepiness';
}

export interface Punishment {
  type: 'debuff' | 'points_loss' | 'stat_penalty' | 'skip_turn';
  value: number;
  debuffType?: string;
  statType?: 'hunger' | 'stress' | 'sleepiness';
}

export interface MinigameResult {
  success: boolean;
  score: number;
  timeBonus: number;
  reward?: Reward;
  punishment?: Punishment;
}

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  currentTurn: number;
  totalTurns: number;
  gamePhase: 'setup' | 'playing' | 'finished';
  language: 'th' | 'en';
  lastDiceRoll?: number;
  gameStartTime: number;
}

export interface MinigameQuestion {
  id: string;
  type: 'eye_spy' | 'gourmet_guru' | 'psu_trivia' | 'emoji_decoder';
  question?: { th: string; en: string };
  image?: string;
  emojis?: string;
  correctAnswer: { th: string; en: string };
  options?: { th: string; en: string }[];
  correctIndex?: number;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number; // seconds
}