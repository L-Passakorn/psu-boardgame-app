// Core game types and interfaces

export interface LocalizedText {
  th: string;
  en: string;
}

export interface Coordinates {
  x: number;
  y: number;
}

export type LocationType = 
  | 'faculty' 
  | 'canteen' 
  | 'restaurant' 
  | 'coffee_shop' 
  | 'park' 
  | 'student_union' 
  | 'dorm' 
  | 'library' 
  | 'bus_stop' 
  | 'landmark';

export type LocationEffect = 
  | 'minigame_trigger'
  | 'reduce_hunger'
  | 'reduce_stress'
  | 'reduce_sleepiness'
  | 'double_dice_next_turn'
  | 'bus_pass_buff';

export interface Location {
  id: string;
  name: LocalizedText;
  type: LocationType;
  coordinates: Coordinates;
  effects: LocationEffect[];
  image: string;
  description: LocalizedText;
  position: number;
  isSpecial: boolean;
}

export interface LocationData {
  faculties: Location[];
  landmarks: Location[];
  canteens: Location[];
  restaurants: Location[];
  coffee_shops: Location[];
  parks: Location[];
  student_unions: Location[];
  dorms: Location[];
  libraries: Location[];
  bus_stops: Location[];
}

// Minigame types
export interface EyeSpyQuestion {
  id: string;
  image: string;
  correctAnswer: LocalizedText;
  options: LocalizedText[];
}

export interface GourmetGuruQuestion {
  id: string;
  image: string;
  correctAnswer: LocalizedText;
  options: LocalizedText[];
}

export interface PSUTriviaQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
}

export interface EmojiDecoderQuestion {
  id: string;
  emojis: string;
  correctAnswer: LocalizedText;
  hint: LocalizedText;
}

export interface MinigameData {
  eyeSpyPSU: EyeSpyQuestion[];
  gourmetGuru: GourmetGuruQuestion[];
  psuTrivia: PSUTriviaQuestion[];
  emojiDecoder: EmojiDecoderQuestion[];
}

// Player and game state types
export interface PlayerStats {
  hunger: number;
  stress: number;
  sleepiness: number;
}

export interface Mission {
  locationId: string;
  completed: boolean;
  type: 'own_faculty' | 'different_faculty' | 'landmark';
  unlocked: boolean;
  order: number;
}

export interface Buff {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  turnsRemaining: number;
  effect: 'bus_pass' | 'double_dice' | 'bonus_points';
}

export interface Debuff {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  turnsRemaining: number;
  effect: 'half_dice' | 'reduced_minigame_score' | 'skip_turns';
}

export interface Player {
  id: string;
  name: string;
  color: string;
  position: number; // Board position (0-39 for a 40-space board)
  stats: PlayerStats;
  missions: Mission[];
  buffs: Buff[];
  debuffs: Debuff[];
  universityLifePoints: number;
}

export type GamePhase = 'setup' | 'playing' | 'finished';
export type Language = 'th' | 'en';

export interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  currentTurn: number;
  totalTurns: number;
  gamePhase: GamePhase;
  language: Language;
}

export interface MinigameResult {
  success: boolean;
  score: number;
  reward?: Reward;
  punishment?: Punishment;
}

export interface Reward {
  type: 'buff' | 'points' | 'stat_boost';
  value: number | Buff;
  description: LocalizedText;
}

export interface Punishment {
  type: 'debuff' | 'point_loss' | 'stat_penalty';
  value: number | Debuff;
  description: LocalizedText;
}