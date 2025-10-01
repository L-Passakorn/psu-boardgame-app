# Design Document

## Overview

Campus Chaos: The Semester Survival is a hybrid board game web application built with Next.js as a Progressive Web App (PWA). The application serves as a digital game master that manages game state, handles player interactions, and provides an engaging mobile-first experience. The architecture emphasizes real-time state management, smooth animations, and configurable content delivery.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    A[Mobile Web Browser] --> B[Next.js PWA Frontend]
    B --> C[State Management Layer]
    C --> D[Game Engine Core]
    D --> E[Configuration Data Layer]
    E --> F[Static JSON Files]
    
    B --> G[UI Components]
    G --> H[Animation System]
    G --> I[Minigame Components]
    
    D --> J[Game Logic Modules]
    J --> K[Turn Management]
    J --> L[Stat Tracking]
    J --> M[Event System]
```

### Technology Stack

- **Frontend Framework**: Next.js 14+ with App Router
- **State Management**: Zustand (lightweight, TypeScript-friendly)
- **Styling**: Tailwind CSS with custom animations
- **PWA**: next-pwa plugin for service worker and offline capabilities
- **Internationalization**: next-intl for Thai/English support
- **Build Tool**: Built-in Next.js bundling with TypeScript
- **Deployment**: Static export for easy hosting

## Location Selection System

### Movement Mechanics

The game uses a flexible movement system where players can choose their destination within their dice roll range, rather than following a strict path:

1. **Dice Roll**: Player rolls dice to determine maximum movement range
2. **Location Discovery**: System calculates all locations within the dice roll distance
3. **Search & Filter**: Player can search and filter available locations by name or type
4. **Selection**: Player chooses their preferred destination from available options
5. **Movement**: Player is moved to selected location and location effects are applied

### Location Selection Interface Design

```mermaid
graph TD
    A[Dice Roll Complete] --> B[Calculate Available Locations]
    B --> C[Display Location Selector]
    C --> D[Search Bar]
    C --> E[Category Filters]
    C --> F[Location List]
    F --> G[Location Card]
    G --> H[Player Selects Location]
    H --> I[Move Player & Apply Effects]
```

### Search and Filter System

- **Text Search**: Search by location name in both Thai and English
- **Category Filters**: Filter by location type with visual icons
- **Distance Display**: Show distance from current position for each location
- **Availability Indicators**: Clear visual feedback for selectable vs. out-of-range locations
- **No Results Handling**: Helpful messages when search yields no results

## Components and Interfaces

### Core Components Structure

```
src/
├── app/
│   ├── [locale]/
│   │   ├── page.tsx (Main Menu)
│   │   ├── setup/
│   │   │   └── page.tsx (Game Setup)
│   │   ├── game/
│   │   │   └── page.tsx (Main Game)
│   │   └── layout.tsx
├── components/
│   ├── game/
│   │   ├── PlayerStatus.tsx
│   │   ├── DiceRoller.tsx
│   │   ├── TurnAnimation.tsx
│   │   ├── LocationSelector.tsx
│   │   ├── LocationSearch.tsx
│   │   └── LocationList.tsx
│   ├── minigames/
│   │   ├── EyeSpyPSU.tsx
│   │   ├── GourmetGuru.tsx
│   │   ├── PSUTrivia.tsx
│   │   └── EmojiDecoder.tsx
│   ├── ui/
│   │   ├── SpinWheel.tsx
│   │   ├── StatusBar.tsx
│   │   └── AnimatedButton.tsx
├── stores/
│   └── gameStore.ts (Zustand store)
├── data/
│   ├── locations.json
│   ├── minigames.json
│   └── translations/
└── lib/
    ├── gameEngine.ts
    └── utils.ts
```

### Location Selection Components

**LocationSelector.tsx**
- Main container component that orchestrates the location selection process
- Manages dice roll state and available locations
- Handles player selection and movement

**LocationSearch.tsx**
- Search input component with real-time filtering
- Supports both Thai and English text search
- Provides search suggestions and autocomplete

**LocationList.tsx**
- Displays filtered and categorized locations
- Shows location cards with icons, names, descriptions, and distance
- Handles selection interactions and visual feedback

### Key Interfaces

```typescript
interface Player {
  id: string;
  name: string;
  color: string;
  position: string;
  stats: PlayerStats;
  missions: Mission[];
  buffs: Buff[];
  debuffs: Debuff[];
  universityLifePoints: number;
}

interface PlayerStats {
  hunger: number;
  stress: number;
  sleepiness: number;
}

interface GameState {
  players: Player[];
  currentPlayerIndex: number;
  currentTurn: number;
  totalTurns: number;
  gamePhase: 'setup' | 'playing' | 'finished';
  language: 'th' | 'en';
}

interface Location {
  id: string;
  name: { th: string; en: string };
  type: 'faculty' | 'canteen' | 'restaurant' | 'coffee_shop' | 'park' | 'student_union' | 'dorm' | 'library' | 'bus_stop' | 'landmark' | 'minigame' | 'random_event' | 'normal';
  position: number;
  description?: { th: string; en: string };
  effects: LocationEffect[];
  isSpecial?: boolean;
}

interface LocationSearchState {
  searchTerm: string;
  selectedCategory: string;
  availableLocations: Location[];
  filteredLocations: Location[];
}

interface MinigameResult {
  success: boolean;
  score: number;
  reward?: Reward;
  punishment?: Punishment;
}
```

## Data Models

### Game Configuration Data Structure

**locations.json**
```json
{
  "locations": [
    {
      "id": "engineering",
      "name": { "th": "คณะวิศวกรรมศาสตร์", "en": "Faculty of Engineering" },
      "type": "faculty",
      "position": 5,
      "description": { "th": "คณะวิศวกรรมศาสตร์ มหาวิทยาลัยสงขลานครินทร์", "en": "Faculty of Engineering, Prince of Songkla University" },
      "effects": ["minigame_trigger"],
      "isSpecial": true
    },
    {
      "id": "central_canteen",
      "name": { "th": "โรงอาหารกลาง", "en": "Central Canteen" },
      "type": "canteen",
      "position": 10,
      "description": { "th": "โรงอาหารกลางของมหาวิทยาลัย", "en": "University's main dining hall" },
      "effects": ["reduce_hunger"]
    },
    {
      "id": "clock_tower",
      "name": { "th": "หอนาฬิกา", "en": "Clock Tower" },
      "type": "landmark",
      "position": 17,
      "description": { "th": "สัญลักษณ์ของมหาวิทยาลัย", "en": "University's iconic landmark" },
      "effects": ["minigame_trigger"],
      "isSpecial": true
    },
    {
      "id": "main_gate_bus",
      "name": { "th": "ป้ายรถเมล์ประตูหลัก", "en": "Main Gate Bus Stop" },
      "type": "bus_stop",
      "position": 0,
      "description": { "th": "ป้ายรถเมล์หน้าประตูหลัก", "en": "Bus stop at the main entrance" },
      "effects": ["bus_pass_buff"]
    }
  ]
}
```

**minigames.json**
```json
{
  "eyeSpyPSU": [
    {
      "id": "library_entrance",
      "image": "/images/minigames/library_crop.jpg",
      "correctAnswer": { "th": "ห้องสมุด", "en": "Library" },
      "options": [
        { "th": "ห้องสมุด", "en": "Library" },
        { "th": "อาคารเรียน", "en": "Academic Building" }
      ]
    }
  ],
  "psuTrivia": [
    {
      "id": "founding_year",
      "question": { "th": "มหาวิทยาลัยสงขลานครินทร์ก่อตั้งเมื่อปีใด", "en": "When was Prince of Songkla University founded?" },
      "options": [
        { "th": "2510", "en": "1967" },
        { "th": "2511", "en": "1968" }
      ],
      "correctIndex": 1
    }
  ]
}
```

### State Management Design

Using Zustand for centralized state management:

```typescript
interface GameStore {
  // State
  gameState: GameState;
  
  // Actions
  initializeGame: (players: Player[], totalTurns: number) => void;
  nextTurn: () => void;
  rollDice: () => number;
  getAvailableLocations: (playerId: string, diceRoll: number) => Location[];
  movePlayerToLocation: (playerId: string, locationId: string) => void;
  applyLocationEffects: (playerId: string, locationId: string) => void;
  updatePlayerStats: (playerId: string, statChanges: Partial<PlayerStats>) => void;
  applyBuff: (playerId: string, buff: Buff) => void;
  applyDebuff: (playerId: string, debuff: Debuff) => void;
  completeMinigame: (playerId: string, result: MinigameResult) => void;
  setLanguage: (language: 'th' | 'en') => void;
}
```

## Error Handling

### Client-Side Error Boundaries

- **Game State Errors**: Implement error boundaries around game components to handle state corruption
- **Minigame Failures**: Graceful fallbacks when minigame assets fail to load
- **Network Issues**: Offline-first approach with service worker caching
- **Data Validation**: Runtime validation of configuration data with fallbacks

### Error Recovery Strategies

1. **State Recovery**: Implement game state persistence in localStorage with recovery mechanisms
2. **Asset Fallbacks**: Provide default images and text when localized content is missing
3. **Graceful Degradation**: Core gameplay continues even if animations or advanced features fail
4. **User Feedback**: Clear error messages in the user's selected language

## Testing Strategy

### Unit Testing
- **Game Logic**: Test stat calculations, turn progression, and rule enforcement
- **State Management**: Test Zustand store actions and state transitions
- **Utility Functions**: Test dice rolling, scoring algorithms, and data validation
- **Component Logic**: Test individual component behavior and prop handling

### Integration Testing
- **Game Flow**: Test complete turn cycles from dice roll to stat updates
- **Minigame Integration**: Test minigame triggering and result processing
- **Language Switching**: Test UI updates when changing languages
- **PWA Features**: Test offline functionality and installation prompts

### End-to-End Testing
- **Complete Game Sessions**: Simulate full games from setup to completion
- **Multi-Player Scenarios**: Test different player counts and interactions
- **Mobile Responsiveness**: Test on various screen sizes and orientations
- **Performance**: Test animation smoothness and loading times

### Testing Tools
- **Jest + React Testing Library**: Unit and integration tests
- **Playwright**: End-to-end testing across browsers
- **Lighthouse CI**: Performance and PWA compliance testing
- **Accessibility Testing**: axe-core integration for WCAG compliance

### Performance Considerations

1. **Code Splitting**: Lazy load minigame components and heavy assets
2. **Image Optimization**: Use Next.js Image component with proper sizing
3. **Animation Performance**: Use CSS transforms and will-change properties
4. **Bundle Size**: Tree-shake unused translations and optimize dependencies
5. **Caching Strategy**: Implement proper cache headers and service worker strategies

### Accessibility Features

1. **Screen Reader Support**: Proper ARIA labels and semantic HTML
2. **Keyboard Navigation**: Full keyboard accessibility for all interactions
3. **High Contrast Mode**: Support for system-level contrast preferences
4. **Text Scaling**: Responsive text sizing that works with browser zoom
5. **Motion Preferences**: Respect prefers-reduced-motion for animations