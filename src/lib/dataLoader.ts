// Enhanced location interface for the flexible movement system
export interface BoardLocation {
  id: string;
  name: { th: string; en: string };
  type: 'faculty' | 'canteen' | 'restaurant' | 'coffee_shop' | 'park' | 'student_union' | 'dorm' | 'library' | 'bus_stop' | 'landmark' | 'minigame' | 'random_event' | 'normal';
  position: number;
  effects: string[];
  isSpecial: boolean;
  description?: { th: string; en: string };
}

export interface LocationType {
  icon: string;
  color: string;
  description: { th: string; en: string };
}

export interface MinigameQuestion {
  id: string;
  image?: string;
  emojis?: string;
  question?: { th: string; en: string };
  correctAnswer: { th: string; en: string };
  options: { th: string; en: string }[];
  correctIndex: number;
  hint?: { th: string; en: string };
}

export interface RewardPunishment {
  id: string;
  type: 'points' | 'buff' | 'debuff' | 'stat_restore' | 'stat_penalty';
  value?: number;
  duration?: number;
  stat?: string;
  name: { th: string; en: string };
  description: { th: string; en: string };
}

export interface BoardData {
  locations: BoardLocation[];
  totalPositions: number;
  boardInfo: {
    description: { th: string; en: string };
    startPosition: number;
    isCircular: boolean;
  };
  locationTypes: Record<string, LocationType>;
}

export interface MinigameData {
  eyeSpyPSU: MinigameQuestion[];
  gourmetGuru: MinigameQuestion[];
  psuTrivia: MinigameQuestion[];
  emojiDecoder: MinigameQuestion[];
  rewards: RewardPunishment[];
  punishments: RewardPunishment[];
}

// Data validation functions
function validateBoardData(data: unknown): BoardData {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid board data format');
  }

  const boardData = data as Record<string, unknown>;
  
  if (!Array.isArray(boardData.locations)) {
    throw new Error('Missing or invalid locations array');
  }

  if (typeof boardData.totalPositions !== 'number') {
    throw new Error('Missing or invalid totalPositions');
  }

  if (!boardData.locationTypes || typeof boardData.locationTypes !== 'object') {
    throw new Error('Missing or invalid locationTypes');
  }

  return boardData as unknown as BoardData;
}

function validateMinigameData(data: unknown): MinigameData {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid minigame data format');
  }

  const minigameData = data as Record<string, unknown>;
  const requiredCategories = ['eyeSpyPSU', 'gourmetGuru', 'psuTrivia', 'emojiDecoder'];

  for (const category of requiredCategories) {
    if (!Array.isArray(minigameData[category])) {
      throw new Error(`Missing or invalid minigame category: ${category}`);
    }
  }

  if (!Array.isArray(minigameData.rewards)) {
    throw new Error('Missing or invalid rewards array');
  }

  if (!Array.isArray(minigameData.punishments)) {
    throw new Error('Missing or invalid punishments array');
  }

  return minigameData as unknown as MinigameData;
}

// Main data loading functions
export async function loadBoardData(): Promise<BoardData> {
  try {
    const response = await fetch('/data/locations.json');
    if (!response.ok) {
      throw new Error(`Failed to load board data: ${response.statusText}`);
    }
    
    const data = await response.json();
    return validateBoardData(data);
  } catch (error) {
    console.error('Error loading board data:', error);
    // Return fallback data
    return getFallbackBoardData();
  }
}

export async function loadMinigameData(): Promise<MinigameData> {
  try {
    const response = await fetch('/data/minigames.json');
    if (!response.ok) {
      throw new Error(`Failed to load minigame data: ${response.statusText}`);
    }
    
    const data = await response.json();
    return validateMinigameData(data);
  } catch (error) {
    console.error('Error loading minigame data:', error);
    // Return fallback data
    return getFallbackMinigameData();
  }
}

function getFallbackBoardData(): BoardData {
  return {
    locations: [
      {
        id: 'main_gate',
        name: { th: 'ประตูหลัก', en: 'Main Gate' },
        type: 'bus_stop',
        position: 0,
        effects: ['bus_pass_buff'],
        isSpecial: true,
        description: { th: 'จุดเริ่มต้นของการเดินทาง', en: 'Starting point of your journey' }
      },
      {
        id: 'engineering',
        name: { th: 'คณะวิศวกรรมศาสตร์', en: 'Faculty of Engineering' },
        type: 'faculty',
        position: 5,
        effects: ['minigame_trigger'],
        isSpecial: true,
        description: { th: 'ศูนย์กลางของนวัตกรรม', en: 'Center of innovation' }
      }
    ],
    totalPositions: 40,
    boardInfo: {
      description: { th: 'แผนที่มหาวิทยาลัย', en: 'University Map' },
      startPosition: 0,
      isCircular: true
    },
    locationTypes: {
      'bus_stop': {
        icon: '🚌',
        color: '#6B7280',
        description: { th: 'ป้ายรถเมล์', en: 'Bus Stops' }
      },
      'faculty': {
        icon: '🏛️',
        color: '#3B82F6',
        description: { th: 'คณะต่างๆ', en: 'Faculties' }
      }
    }
  };
}

// Utility functions for working with board data
export function getLocationsByType(boardData: BoardData, type: string): BoardLocation[] {
  return boardData.locations.filter(location => location.type === type);
}

export function getLocationsWithinRange(
  boardData: BoardData, 
  currentPosition: number, 
  range: number
): BoardLocation[] {
  return boardData.locations.filter(location => {
    if (location.position === currentPosition) return false;
    
    // Calculate distance based on position difference
    const distance = Math.abs(location.position - currentPosition);
    
    // Handle circular board - check both directions
    const circularDistance = Math.min(
      distance,
      boardData.totalPositions - distance
    );
    
    return circularDistance <= range;
  });
}

export function searchLocations(
  boardData: BoardData, 
  searchTerm: string, 
  language: 'th' | 'en' = 'en'
): BoardLocation[] {
  const term = searchTerm.toLowerCase();
  return boardData.locations.filter(location => {
    const name = location.name[language].toLowerCase();
    const description = location.description?.[language]?.toLowerCase() || '';
    return name.includes(term) || description.includes(term);
  });
}

export function filterLocationsByCategory(
  boardData: BoardData, 
  category: string
): BoardLocation[] {
  if (category === 'all') {
    return boardData.locations;
  }
  
  // Handle grouped categories
  const categoryGroups: Record<string, string[]> = {
    'food': ['canteen', 'restaurant', 'coffee_shop'],
    'study': ['library', 'dorm'],
    'recreation': ['park', 'student_union'],
    'transport': ['bus_stop']
  };
  
  if (categoryGroups[category]) {
    return boardData.locations.filter(location => 
      categoryGroups[category].includes(location.type)
    );
  }
  
  return boardData.locations.filter(location => location.type === category);
}

// Board utility functions
export function getBoardLocationByPosition(boardData: BoardData, position: number): BoardLocation | undefined {
  return boardData.locations.find(location => location.position === position);
}

export function getBoardLocationById(boardData: BoardData, id: string): BoardLocation | undefined {
  return boardData.locations.find(location => location.id === id);
}

export function calculateMovePath(boardData: BoardData, startPosition: number, steps: number): BoardLocation[] {
  const path: BoardLocation[] = [];
  const totalPositions = boardData.totalPositions;
  
  for (let i = 1; i <= steps; i++) {
    const position = (startPosition + i) % totalPositions;
    const location = getBoardLocationByPosition(boardData, position);
    if (location) {
      path.push(location);
    }
  }
  
  return path;
}

export function getSpecialLocations(boardData: BoardData): BoardLocation[] {
  return boardData.locations.filter(location => location.isSpecial);
}

export function getBoardLocationsByType(boardData: BoardData, type: string): BoardLocation[] {
  return boardData.locations.filter(location => location.type === type);
}

function getFallbackMinigameData(): MinigameData {
  return {
    eyeSpyPSU: [
      {
        id: 'fallback',
        image: '/images/fallback.jpg',
        correctAnswer: { th: 'ห้องสมุด', en: 'Library' },
        options: [
          { th: 'ห้องสมุด', en: 'Library' },
          { th: 'อาคารเรียน', en: 'Academic Building' }
        ],
        correctIndex: 0
      }
    ],
    gourmetGuru: [],
    psuTrivia: [],
    emojiDecoder: [],
    rewards: [
      {
        id: 'fallback_reward',
        type: 'points',
        value: 10,
        name: { th: 'คะแนนพิเศษ', en: 'Bonus Points' },
        description: { th: 'ได้รับคะแนนพิเศษ', en: 'Receive bonus points' }
      }
    ],
    punishments: [
      {
        id: 'fallback_punishment',
        type: 'points',
        value: -5,
        name: { th: 'เสียคะแนน', en: 'Lose Points' },
        description: { th: 'เสียคะแนน', en: 'Lose points' }
      }
    ]
  };
}