# Implementation Plan

- [x] 1. Set up project foundation and core structure

  - Initialize Next.js 14+ project with TypeScript and App Router
  - Configure Tailwind CSS, next-pwa, and next-intl packages
  - Set up basic folder structure for components, stores, data, and lib
  - Create initial TypeScript interfaces for Player, GameState, Location, and MinigameResult
  - _Requirements: 8.5, 6.1, 7.1_

- [x] 2. Implement core data configuration system

  - Create locations.json with comprehensive location data including all types (faculty, canteen, restaurant, coffee_shop, park, student_union, dorm, library, bus_stop, landmark, minigame, random_event, normal)
  - Add position-based location system with distance calculations for movement range
  - Include location descriptions, effects, and special status flags in data structure
  - Create minigames.json with content for Eye Spy PSU, Gourmet Guru, PSU Trivia, and Emoji Decoder
  - Implement data loading utilities with TypeScript validation
  - Create translation files for Thai and English text content
  - _Requirements: 7.1, 7.2, 7.3, 6.2_

- [x] 3. Build state management with Zustand store

  - Implement GameStore with game state, players array, and current turn tracking
  - Create actions for initializeGame, nextTurn, rollDice, and updatePlayerStats
  - Implement getAvailableLocations function that calculates locations within dice roll range
  - Create movePlayerToLocation action that moves player to specific location by ID
  - Add applyLocationEffects function that processes location-specific effects
  - Add methods for applying buffs/debuffs and managing player missions
  - Implement state persistence to localStorage for game recovery
  - Write unit tests for all store actions and state transitions
  - _Requirements: 1.4, 1.5, 2.1, 4.1, 4.2, 4.3, 4.4_

- [ ] 4. Enhanced game setup flow with mission system

- [ ] 4.1 Create comprehensive mission setup system

  - Build MissionSummary page showing all players' assigned missions after registration
  - Display mission reward information (50 points per mission completion)
  - Show mission progression system (sequential unlocking 1→2→3)
  - Add mission gacha animation for randomizing locations after first/second mission completion
  - Create visual mission cards with location images and descriptions
  - _Requirements: 1.4, 1.5, 3.5_

- [ ] 4.2 Build enhanced player status system

  - Create PlayerStatus page replacing current mission display at turn start
  - Show comprehensive player data: stats, current buffs/debuffs, mission progress
  - Add visual indicators for stat levels and active effects
  - Include mission progress tracking with unlock status
  - Display University Life Points and current position
  - _Requirements: 2.1, 2.2, 2.3, 4.1, 4.2_

- [ ] 4.3 Implement mission completion celebration flow

  - Create MissionProgress page after landing on mission location
  - Show mission completion animation and point rewards
  - Display progress toward next mission unlock
  - Add congratulation page after completing all missions
  - Include massive buff gacha spin after full mission completion
  - _Requirements: 3.5, 4.5_

## Priority Tasks (Complete These First)

- [x] P1. Fix mission system and game flow issues

  - Remove mission display from every turn start
  - Create proper mission summary page during setup (after player registration, before game start)
  - Replace current mission display with player status page showing stats, buffs/debuffs, mission progress
  - Implement sequential mission unlocking (1→2→3) instead of all missions available
  - Add mission gacha animation for randomizing mission locations after completing first/second mission
  - _Requirements: 1.4, 1.5, 2.1, 3.5_

- [ ] P2. Redesign location selection UX with category-based approach

  - Replace complex search page with category selection after dice roll
  - Create category buttons: Normal Tile, Faculty, Food Places, Dorms, Random Events, etc.

  - Build separate selection pages for each category (no mixed category searching)
  - Focus on visual selection with location cards rather than text-based search
  - Ensure better UX for understanding university places
  - _Requirements: 2.8, 8.1, 8.2_

- [ ] P3. Add comprehensive image system for educational purpose

  - Create organized image directory structure for all location types
  - Add location photos to all selection cards and pages
  - Replace floating emojis with floating image cards
  - Implement image-rich displays throughout the game for university education
  - Ensure students can visually learn about campus locations
  - _Requirements: 6.1, 6.2, 8.1_

- [ ] P4. Implement image integration and optimization system

  - Create ImageLoader utility for optimized image loading
  - Implement lazy loading for location images

  - Add image fallbacks and error handling
  - Create responsive image components for different screen sizes
  - Optimize image formats and sizes for web performance
  - Add image preloading for smooth user experience
  - _Requirements: 8.1, 8.5_

- [ ] 5. Implement turn management and status display

  - Create TurnAnimation component with 5-7 second full-screen turn number display
  - Build PlayerStatus component showing current player profile and stats
  - Implement animated +1 Hunger stat increase visualization
  - Create status display for active buffs/debuffs with appropriate icons
  - Add proceed button to advance from status to dice roll
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 6. Build dice rolling and flexible movement system

- [ ] 6.1 Enhance DiceRoller component with 3D dice animation

  - Replace current 2D dice card with realistic 3D dice rolling animation
  - Implement physics-based dice tumbling with multiple rotations
  - Add realistic dice face changing during roll animation
  - Include sound effects and haptic feedback for mobile devices
  - Create smooth transition from rolling to final result display
  - _Requirements: 2.6_

- [x] 6.2 Implement location calculation system

  - Create getAvailableLocations function that calculates locations within dice roll range
  - Implement distance calculation between current position and all locations
  - Add logic for special movement rules (Bus Pass buff, etc.)
  - _Requirements: 2.7, 3.1_

- [x] 6.3 Build LocationSelector main component

  - Create main container component that orchestrates location selection

  - Implement dice roll state management and available locations display
  - Add loading states and error handling for location data
  - _Requirements: 2.8, 8.1_

- [ ] 6.4 Create category-based location selection system

  - Build CategorySelection component with visual category buttons after dice roll
  - Create separate selection pages for each category (Faculty, Food, Dorms, etc.)
  - Remove complex search functionality in favor of visual category browsing
  - Implement category-specific location cards with images and descriptions
  - Focus on educational value showing university locations with photos
  - _Requirements: 8.2, 8.3, 8.7_

- [ ] 6.5 Implement image-rich location cards system

  - Create LocationCard component with high-quality location photos
  - Add location descriptions, effects, and educational information
  - Implement visual feedback for location selection
  - Replace text-heavy displays with image-focused cards
  - Ensure students can learn about campus visually
  - _Requirements: 8.4, 8.5, 8.6, 6.1, 6.2_

- [x] 6.6 Handle location selection and movement

  - Implement location selection interaction and confirmation
  - Connect selection to movePlayerToLocation store action
  - Add movement animation and visual feedback
  - Apply location effects after successful movement
  - _Requirements: 2.10_

- [ ] 6.7 Create post-location selection flow system

  - Build LocationLanding component for immediate post-selection feedback
  - Create BusStopSelection component for bus stop destination choice
  - Implement TransportationAnimation for bus travel loading screen
  - Add MissionCompletion component with congratulations and point display
  - Create MinigameGacha component with CS2-style box opening animation
  - Build LocationEffects component for stat changes and buff/debuff display
  - _Requirements: 2.10, 3.2, 3.3, 5.1-5.6_

- [ ] 7. Implement enhanced location interactions and visual feedback

- [ ] 7.1 Create bus stop transportation system

  - Build BusStopSelection component showing all available bus stops
  - Implement destination selection with visual bus route map
  - Create TransportationAnimation with loading screen and bus travel animation
  - Add turn restriction system - player cannot act during transportation turn
  - Update game rules to explain bus stop mechanics and turn skipping
  - _Requirements: 3.1, 2.1_

- [ ] 7.2 Build mission completion celebration system

  - Create MissionCompletion component with congratulations animation
  - Implement point calculation display showing mission bonus (50 points)
  - Add confetti or celebration particle effects
  - Create mission progress tracking with visual indicators
  - Update game rules to explain mission system and point rewards
  - _Requirements: 3.5, 4.5_

- [ ] 7.3 Implement location effect display system

  - Create LocationEffects component with animated stat changes
  - Build hunger reduction animations for canteens, restaurants, coffee shops
  - Add stress reduction effects for parks and student union buildings
  - Create sleepiness reduction and buff animations for dorms and libraries
  - Implement eye-catching visual feedback for all stat changes
  - Add sound effects and particle animations for positive effects
  - _Requirements: 3.2, 3.3, 3.4_

- [x] 8. Build enhanced minigame system with gacha mechanics

- [x] 8.1 Create MinigameGacha component with CS2-style animation

  - Build gacha box opening animation similar to CS2 case opening
  - Implement suspenseful reveal animation with spinning items
  - Create faculty-specific minigame selection based on landing location
  - Add rarity system with different animation styles for minigame types
  - Include sound effects and visual feedback for gacha opening
  - _Requirements: 3.6, 5.1-5.4_

- [x] 8.2 Implement faculty-specific minigame routing

  - Create minigame selection logic based on faculty location
  - Engineering faculty → technical/problem-solving minigames
  - Science faculty → research/experiment-based minigames
  - Liberal Arts faculty → cultural/language minigames
  - Management faculty → strategy/business minigames
  - Medicine faculty → health/anatomy minigames
  - Update game rules to explain faculty-minigame relationships
  - _Requirements: 3.6, 5.1-5.4_

- [x] 8.3 Build base minigame system foundation

  - Create base Minigame component with timer functionality
  - Implement result processing that connects to reward/punishment wheels
  - Add score calculation with stress level debuff application
  - Create transition animations between gacha and actual minigame
  - _Requirements: 3.6, 5.5, 4.3_

- [ ] 9. Implement individual minigame components
- [ ] 9.1 Create Eye Spy PSU minigame

  - Build component that displays close-up location images
  - Implement guess input and answer validation
  - Add timer countdown and scoring mechanism
  - _Requirements: 5.1_

- [ ] 9.2 Create Gourmet Guru minigame

  - Build component showing cropped menu item images
  - Implement campus eatery guessing interface
  - Add answer validation and scoring
  - _Requirements: 5.2_

- [ ] 9.3 Create PSU Trivia minigame

  - Build multiple-choice quiz interface
  - Implement question display and answer selection
  - Add scoring based on correct answers and time
  - _Requirements: 5.3_

- [ ] 9.4 Create Emoji Decoder minigame

  - Build component displaying emoji sequences
  - Implement text input for location/event guessing
  - Add answer validation and hint system
  - _Requirements: 5.4_

- [ ] 10. Build reward and punishment wheel system

  - Create SpinWheel component with smooth spinning animation
  - Implement reward wheel with buffs, bonus points, and special items
  - Create punishment wheel with debuffs, point loss, and negative effects
  - Add wheel result processing that updates player state
  - Connect minigame results to appropriate wheel type
  - _Requirements: 5.5, 5.6_

- [ ] 11. Implement stat management and debuff system

  - Create automatic hunger increase (+1) at turn start
  - Implement hunger debuff that halves dice rolls when at maximum
  - Add stress debuff system that reduces minigame scores by up to 50%
  - Create sleepiness debuff that causes loss of two turns when at maximum
  - Build visual indicators for all active debuffs and their effects
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [ ] 12. Add internationalization and language support

  - Configure next-intl for Thai and English language switching
  - Implement language toggle component in main navigation
  - Create translation keys for all UI text and game content
  - Add language-specific content loading for locations and minigames
  - Ensure game state persists when switching languages
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 13. Implement PWA features and mobile optimization

  - Configure next-pwa with service worker for offline functionality
  - Add PWA manifest with proper icons and theme colors
  - Implement responsive design that works on all mobile screen sizes
  - Add touch-friendly interactions and gesture support
  - Create installation prompt for home screen addition
  - _Requirements: 8.2, 8.1, 8.3_

- [ ] 14. Add accessibility features and compliance

  - Implement proper ARIA labels and semantic HTML structure
  - Add keyboard navigation support for all interactive elements
  - Create high contrast mode support and color accessibility
  - Implement screen reader compatibility for game state announcements
  - Add support for prefers-reduced-motion for animations
  - _Requirements: 8.4_

- [ ] 15. Create comprehensive test suite
- [ ] 15.1 Write unit tests for game logic

  - Test stat calculations, turn progression, and rule enforcement
  - Test Zustand store actions and state transitions
  - Test utility functions for dice rolling and scoring
  - _Requirements: All core game mechanics_

- [ ] 15.2 Write integration tests for game flow

  - Test complete turn cycles from dice roll to stat updates
  - Test minigame triggering and result processing
  - Test language switching and UI updates
  - _Requirements: 2.1-2.7, 3.1-3.6, 6.1-6.4_

- [ ] 15.3 Write end-to-end tests for complete gameplay

  - Test full game sessions from setup to completion
  - Test multi-player scenarios with different player counts
  - Test mobile responsiveness and PWA functionality
  - _Requirements: 1.1-1.7, 8.1-8.5_

- [ ] 16. Update game rules and documentation

- [ ] 16.1 Update game rules and overview documentation

  - Update rules to include sequential mission system (1→2→3 unlocking)
  - Add explanation of category-based location selection system
  - Document mission gacha system for randomizing locations
  - Explain enhanced player status system and turn flow
  - Update rules for bus stop transportation and turn skipping
  - Document faculty-specific minigame system and gacha mechanics
  - Add visual diagrams showing new game flow and mission progression
  - Create comprehensive "How to Play" section with updated mechanics
  - Update game overview to reflect educational focus on university locations
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 16.2 Create in-game tutorial system

  - Build interactive tutorial for first-time players
  - Add contextual help tooltips throughout the game
  - Create animated guides for complex mechanics (bus stops, minigames)
  - Implement skip tutorial option for experienced players
  - _Requirements: 6.1, 6.2, 8.4_

- [ ] 17. Optimize performance and finalize deployment
  - Implement code splitting for minigame components and heavy assets
  - Optimize images using Next.js Image component
  - Add proper caching strategies and service worker optimization
  - Configure static export for easy deployment
  - Run Lighthouse audits and fix performance issues
  - _Requirements: 8.5, 8.1_
