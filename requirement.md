\# Campus Chaos: The Semester Survival – Requirement Document



\## 1. General Information



\- \*\*Game Title:\*\* Campus Chaos: The Semester Survival

\- \*\*Game Type:\*\* Hybrid Board Game (Physical Board + Web Application)

\- \*\*Target Platform:\*\* Mobile-first Web Application (Responsive Design)

\- \*\*Language Support:\*\* Thai and English (selectable)

\- \*\*Technology Stack:\*\*  

&nbsp; - \*\*Next.js\*\* for the frontend, with a focus on performant, server-side rendering  

&nbsp; - For state management, \*\*Zustand\*\* or \*\*Redux Toolkit\*\* is recommended  

&nbsp; - \*\*Tailwind CSS\*\* for rapid and clean UI development  

&nbsp; - The game should be a \*\*Progressive Web App (PWA)\*\* to allow installation on home screens for a native-like experience  



---



\## 2. Core Game Rules \& Flow



The game is played on a physical board representing the Prince of Songkla University (PSU), Hat Yai Campus.  

The web app serves as the game master, dice roller, stat tracker, and event manager.  

The objective is to accumulate the most \*\*University Life Points\*\* by the end of a specified number of turns.



\### 2.1. Game Setup



\- \*\*Initial Screen:\*\* A main page with a game logo, a "New Game" button, and a "How to Play" section.  

\- \*\*Player Registration:\*\* Upon pressing "New Game," the app prompts players to enter their names and select a unique color. The game supports 2–4 players.  

\- \*\*Turn Configuration:\*\* The app allows the host to set the total number of turns for the game.  

\- \*\*Initial Mission Assignment:\*\* After player setup, the app assigns \*\*3 unique mission locations\*\* to each player. This information should be displayed clearly on a dedicated mission screen before the first turn. The missions are:  

&nbsp; 1. Their own faculty building  

&nbsp; 2. A random, different faculty building  

&nbsp; 3. A specific "unique landmark" on campus  

&nbsp; \*Completing these missions for the first time grants a significant bonus in University Life Points.\*  

\- \*\*First Player Selection:\*\* The app presents a visually appealing animation to randomly determine the starting player.  



---



\## 3. Game Flow \& Mechanics



The game proceeds in turns, with the app guiding players through each step.



\### 3.1. Turn Start \& Status Check



\- \*\*Turn Animation:\*\* Before each new turn, a full-screen animation with a stable duration (5–7 seconds) should display the current turn number.  

\- \*\*Status Summary Screen:\*\* The app shows the current player's profile. An animation should clearly display the \*\*+1 Hunger\*\* stat increase. Any active buffs or debuffs (e.g., a "Hunger" icon on the dice) should also be displayed. A button prompts the player to proceed to the dice roll.  



\### 3.2. Dice Roll \& Movement



\- \*\*Dice Roller:\*\* The player presses a button to roll a digital die. The app displays a rolling animation before settling on a final number.  

\- \*\*Movement Choice:\*\* After the roll, the player must physically move their piece on the board. Simultaneously, the app prompts the player to select their destination from a dropdown or clickable list. The list should include all possible locations within their roll range.  

\- \*\*Bus Stops:\*\* If a player lands on a Bus Stop, they are granted the \*\*"Bus Pass" buff\*\*. This allows them to start their next turn from any other Bus Stop on the map, effectively acting as a shortcut.  



\### 3.3. Events \& Interactions



When a player lands on a specific location type, a corresponding event or interaction is triggered.



\- \*\*Minigames:\*\* The app presents a timer-based minigame.  

&nbsp; - \*\*"Eye Spy PSU":\*\* The app shows a close-up image of a location. Players race to guess the location.  

&nbsp; - \*\*"Gourmet Guru":\*\* The app shows a cropped image of a menu item. Players guess the name of the campus eatery.  

&nbsp; - \*\*"PSU Trivia":\*\* A quick multiple-choice quiz about PSU history or facts.  

&nbsp; - \*\*"Emoji Decoder":\*\* Players decipher a series of emojis representing a location or event.  

\- \*\*Hunger Refill:\*\* Landing on a canteen, restaurant, or coffee shop. This reduces the \*\*Hunger\*\* stat.  

\- \*\*Stress Relief:\*\* Landing on a park or student union building. This reduces the \*\*Stress\*\* stat.  

\- \*\*Sleep:\*\* Landing on a dorm or library. This reduces the \*\*Sleepiness\*\* stat and grants a "double dice roll" on the next turn.  



---



\## 4. Player Status \& Effects



The game uses a unified score (\*\*University Life Points\*\*) and three core statuses that impact gameplay.



\### 4.1. Statuses \& Debuffs



\- \*\*Hunger:\*\* Increases by +1 each turn. When full, a \*\*Debuff\*\* is applied: the player's dice roll is halved (rounded up), until they refill their hunger.  

\- \*\*Stress:\*\* Increases from challenging events or failing minigames. A \*\*Debuff\*\* is applied: minigame scores are reduced by a percentage (up to 50%) based on the stress level.  

\- \*\*Sleepiness:\*\* Increases when the player doesn't get enough "rest" (from specific locations or items). When full, the player \*\*loses their next two turns\*\* and the Sleepiness stat resets to zero.  



\### 4.2. Spin Wheels (Buffs \& Debuffs)



A crucial element of the game. After winning or losing a minigame, a spin wheel animation appears to determine the outcome.



\- \*\*Reward Wheel:\*\*  

&nbsp; - \*\*Buffs:\*\* Grant bonus points, special items (e.g., "Instant Coffee" to reduce Sleepiness), or an extra dice roll.  

\- \*\*Punishment Wheel:\*\*  

&nbsp; - \*\*Debuffs:\*\* Cause a loss of points, skip a turn, or immediately trigger a negative status effect (e.g., increased Stress).  



---



\## 5. Technical Requirements \& Structure



\- \*\*Localization:\*\* The entire UI and all game text must be available in both \*\*Thai\*\* and \*\*English\*\*. The app should have a language toggle.  

\- \*\*Data Structure:\*\* All location-based data (faculty names, unique landmarks, food places, bus stops) and minigame content (quiz questions, emoji puzzles, images) must be stored in a separate, easily configurable \*\*JSON or JavaScript file\*\*. This makes adding new content simple without requiring code changes.  

\- \*\*UI/UX:\*\* The app should be \*\*mobile-first\*\* and fully responsive. The design should be clean, intuitive, and visually appealing, with smooth transitions and animations to enhance the gaming experience.  

\- \*\*Accessibility:\*\* Ensure the app is accessible, with clear text, high-contrast colors, and consideration for users with visual impairments.  



---



