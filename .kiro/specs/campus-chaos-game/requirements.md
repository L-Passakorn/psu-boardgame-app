# Requirements Document

## Introduction

Campus Chaos: The Semester Survival is a hybrid board game that combines a physical board representing Prince of Songkla University (PSU) Hat Yai Campus with a mobile-first web application. The web app serves as the game master, handling dice rolls, stat tracking, event management, and minigames. Players compete to accumulate the most University Life Points while managing their Hunger, Stress, and Sleepiness stats throughout the semester.

## Requirements

### Requirement 1

**User Story:** As a game host, I want to set up a new game session with 2-4 players, so that we can start playing Campus Chaos together.

#### Acceptance Criteria

1. WHEN the user opens the application THEN the system SHALL display a main page with game logo, "New Game" button, and "How to Play" section
2. WHEN the user clicks "New Game" THEN the system SHALL prompt for player registration
3. WHEN registering players THEN the system SHALL allow entry of player names and unique color selection for 2-8 players
4. WHEN all players are registered THEN the system SHALL allow the host to set the total number of turns for the game
5. WHEN game setup is complete THEN the system SHALL assign 3 unique mission locations to each player (own faculty, random different faculty, unique landmark)
6. WHEN missions are assigned THEN the system SHALL display mission information clearly on a dedicated screen before the first turn
7. WHEN setup is finalized THEN the system SHALL present a visually appealing animation to randomly determine the starting player

### Requirement 2

**User Story:** As a player, I want to take my turn with guided gameplay mechanics, so that I can progress through the game systematically.

#### Acceptance Criteria

1. WHEN a new turn begins THEN the system SHALL display a full-screen animation showing the current turn number for 5-7 seconds
2. WHEN the turn animation completes THEN the system SHALL show the current player's status summary screen
3. WHEN displaying status THEN the system SHALL animate the +1 Hunger stat increase
4. WHEN showing status THEN the system SHALL display any active buffs or debuffs with appropriate icons
5. WHEN status is displayed THEN the system SHALL provide a button to proceed to dice roll
6. WHEN the player clicks the dice button THEN the system SHALL display a rolling animation before settling on a final number
7. WHEN the dice roll completes THEN the system SHALL display all available locations within the dice roll range for player selection
8. WHEN showing available locations THEN the system SHALL provide a search function to filter locations by name or type
9. WHEN showing available locations THEN the system SHALL categorize locations by type (faculty, canteen, minigame, random event, normal, etc.) with visual indicators
10. WHEN a player selects a destination THEN the system SHALL move the player to that location and trigger appropriate location effects

### Requirement 3

**User Story:** As a player, I want to interact with different location types on the campus, so that I can trigger events and manage my character stats.

#### Acceptance Criteria

1. WHEN a player lands on a Bus Stop THEN the system SHALL grant the "Bus Pass" buff allowing next turn to start from any other Bus Stop
2. WHEN a player lands on a canteen, restaurant, or coffee shop THEN the system SHALL reduce the Hunger stat
3. WHEN a player lands on a park or student union building THEN the system SHALL reduce the Stress stat
4. WHEN a player lands on a dorm or library THEN the system SHALL reduce the Sleepiness stat and grant a "double dice roll" for the next turn
5. WHEN a player lands on specific location types THEN the system SHALL trigger corresponding minigames
6. WHEN a minigame is triggered THEN the system SHALL present one of: "Eye Spy PSU", "Gourmet Guru", "PSU Trivia", or "Emoji Decoder"

### Requirement 4

**User Story:** As a player, I want my character stats to affect gameplay mechanics, so that strategic location choices matter.

#### Acceptance Criteria

1. WHEN each turn starts THEN the system SHALL increase Hunger by +1
2. WHEN Hunger reaches maximum THEN the system SHALL apply a debuff halving dice rolls (rounded up) until hunger is refilled
3. WHEN Stress increases from events or failed minigames THEN the system SHALL reduce minigame scores by up to 50% based on stress level
4. WHEN Sleepiness reaches maximum THEN the system SHALL cause the player to lose their next two turns and reset Sleepiness to zero
5. WHEN a player completes their assigned missions for the first time THEN the system SHALL grant significant bonus University Life Points

### Requirement 5

**User Story:** As a player, I want to experience minigames with reward/punishment outcomes, so that gameplay remains engaging and unpredictable.

#### Acceptance Criteria

1. WHEN "Eye Spy PSU" minigame is triggered THEN the system SHALL show a close-up image of a location for players to guess
2. WHEN "Gourmet Guru" minigame is triggered THEN the system SHALL show a cropped menu item image for players to guess the campus eatery
3. WHEN "PSU Trivia" minigame is triggered THEN the system SHALL present a multiple-choice quiz about PSU history or facts
4. WHEN "Emoji Decoder" minigame is triggered THEN the system SHALL display emojis representing a location or event for deciphering
5. WHEN a minigame is won THEN the system SHALL display a reward wheel animation to determine buffs, bonus points, or special items
6. WHEN a minigame is lost THEN the system SHALL display a punishment wheel animation to determine debuffs, point loss, or negative status effects

### Requirement 6

**User Story:** As a user, I want the application to support both Thai and English languages, so that players can use their preferred language.

#### Acceptance Criteria

1. WHEN the application loads THEN the system SHALL provide a language toggle for Thai and English
2. WHEN a language is selected THEN the system SHALL display all UI elements and game text in the chosen language
3. WHEN switching languages THEN the system SHALL maintain the current game state and progress
4. WHEN displaying location names, minigame content, and instructions THEN the system SHALL use the selected language

### Requirement 7

**User Story:** As a developer, I want the game content to be easily configurable, so that new locations and minigame content can be added without code changes.

#### Acceptance Criteria

1. WHEN storing location data THEN the system SHALL use a separate JSON or JavaScript configuration file
2. WHEN storing minigame content THEN the system SHALL use configurable data files for quiz questions, images, and emoji puzzles
3. WHEN adding new faculty buildings or landmarks THEN the system SHALL allow updates through configuration files only
4. WHEN modifying game content THEN the system SHALL not require code compilation or deployment

### Requirement 8

**User Story:** As a player, I want an intuitive location selection interface with search capabilities, so that I can easily choose my destination from the many available campus locations.

#### Acceptance Criteria

1. WHEN selecting a destination THEN the system SHALL display a searchable list of all locations within dice roll range
2. WHEN using the search function THEN the system SHALL allow filtering by location name in both Thai and English
3. WHEN browsing locations THEN the system SHALL provide category filters (faculty, canteen, restaurant, coffee shop, park, student union, dorm, library, bus stop, landmark, minigame, random event, normal)
4. WHEN displaying locations THEN the system SHALL show location type icons, names in both languages, and distance from current position
5. WHEN a location is within range THEN the system SHALL highlight it as selectable with clear visual indicators
6. WHEN a location is selected THEN the system SHALL confirm the choice and immediately move the player to that location
7. WHEN no search results are found THEN the system SHALL display a helpful "no results" message with suggestions

### Requirement 9

**User Story:** As a mobile user, I want a responsive and accessible web application, so that I can play comfortably on any device.

#### Acceptance Criteria

1. WHEN accessing the application on mobile devices THEN the system SHALL provide a mobile-first responsive design
2. WHEN using the application THEN the system SHALL function as a Progressive Web App (PWA) allowing home screen installation
3. WHEN interacting with the UI THEN the system SHALL provide smooth transitions and animations
4. WHEN using accessibility features THEN the system SHALL provide clear text, high-contrast colors, and visual impairment considerations
5. WHEN loading the application THEN the system SHALL use Next.js with server-side rendering for optimal performance