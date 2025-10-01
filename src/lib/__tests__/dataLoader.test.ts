import { 
  getLocationsByType, 
  getLocationsWithinRange, 
  searchLocations, 
  filterLocationsByCategory,
  BoardData 
} from '../dataLoader';

// Mock board data for testing
const mockBoardData: BoardData = {
  locations: [
    {
      id: 'engineering',
      name: { th: 'คณะวิศวกรรมศาสตร์', en: 'Faculty of Engineering' },
      type: 'faculty',
      position: 5,
      effects: ['minigame_trigger'],
      isSpecial: true,
      description: { th: 'คณะวิศวกรรมศาสตร์', en: 'Faculty of Engineering' }
    },
    {
      id: 'clock_tower',
      name: { th: 'หอนาฬิกา', en: 'Clock Tower' },
      type: 'landmark',
      position: 17,
      effects: ['minigame_trigger'],
      isSpecial: true,
      description: { th: 'หอนาฬิกา', en: 'Clock Tower' }
    },
    {
      id: 'central_canteen',
      name: { th: 'โรงอาหารกลาง', en: 'Central Canteen' },
      type: 'canteen',
      position: 10,
      effects: ['reduce_hunger'],
      isSpecial: true,
      description: { th: 'โรงอาหารกลาง', en: 'Central Canteen' }
    }
  ],
  totalPositions: 40,
  boardInfo: {
    description: { th: 'แผนที่มหาวิทยาลัย', en: 'University Map' },
    startPosition: 0,
    isCircular: true
  },
  locationTypes: {
    'faculty': {
      icon: '🏛️',
      color: '#3B82F6',
      description: { th: 'คณะต่างๆ', en: 'Faculties' }
    },
    'landmark': {
      icon: '🗼',
      color: '#F59E0B',
      description: { th: 'สถานที่สำคัญ', en: 'Landmarks' }
    },
    'canteen': {
      icon: '🍽️',
      color: '#EC4899',
      description: { th: 'โรงอาหาร', en: 'Canteens' }
    }
  }
};

describe('Data Loader Utilities', () => {
  test('getLocationsByType returns locations of specified type', () => {
    const faculties = getLocationsByType(mockBoardData, 'faculty');
    expect(faculties).toHaveLength(1);
    expect(faculties[0].id).toBe('engineering');

    const landmarks = getLocationsByType(mockBoardData, 'landmark');
    expect(landmarks).toHaveLength(1);
    expect(landmarks[0].id).toBe('clock_tower');

    const canteens = getLocationsByType(mockBoardData, 'canteen');
    expect(canteens).toHaveLength(1);
    expect(canteens[0].id).toBe('central_canteen');
  });

  test('getLocationsWithinRange returns locations within specified range', () => {
    // From position 0, within range 10
    const locationsInRange = getLocationsWithinRange(mockBoardData, 0, 10);
    
    // Should include engineering (position 5) and central_canteen (position 10)
    expect(locationsInRange).toHaveLength(2);
    expect(locationsInRange.some(loc => loc.id === 'engineering')).toBe(true);
    expect(locationsInRange.some(loc => loc.id === 'central_canteen')).toBe(true);
    
    // Should not include clock_tower (position 17)
    expect(locationsInRange.some(loc => loc.id === 'clock_tower')).toBe(false);
  });

  test('getLocationsWithinRange handles circular board correctly', () => {
    // From position 35, within range 10 (should wrap around)
    const locationsInRange = getLocationsWithinRange(mockBoardData, 35, 10);
    
    // Should include engineering (position 5, distance 10 via wrap-around)
    expect(locationsInRange.some(loc => loc.id === 'engineering')).toBe(true);
  });

  test('searchLocations finds locations by name', () => {
    // Search in English
    const engineeringResults = searchLocations(mockBoardData, 'Engineering', 'en');
    expect(engineeringResults).toHaveLength(1);
    expect(engineeringResults[0].id).toBe('engineering');

    // Search in Thai
    const thaiResults = searchLocations(mockBoardData, 'หอนาฬิกา', 'th');
    expect(thaiResults).toHaveLength(1);
    expect(thaiResults[0].id).toBe('clock_tower');

    // Case insensitive search
    const caseInsensitiveResults = searchLocations(mockBoardData, 'tower', 'en');
    expect(caseInsensitiveResults).toHaveLength(1);
    expect(caseInsensitiveResults[0].id).toBe('clock_tower');
  });

  test('filterLocationsByCategory filters locations correctly', () => {
    // Test 'all' category
    const allLocations = filterLocationsByCategory(mockBoardData, 'all');
    expect(allLocations).toHaveLength(3);

    // Test specific category
    const faculties = filterLocationsByCategory(mockBoardData, 'faculty');
    expect(faculties).toHaveLength(1);
    expect(faculties[0].id).toBe('engineering');

    // Test grouped category
    const foodLocations = filterLocationsByCategory(mockBoardData, 'food');
    expect(foodLocations).toHaveLength(1);
    expect(foodLocations[0].id).toBe('central_canteen');
  });
});