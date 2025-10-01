# Campus Chaos: The Semester Survival

A hybrid board game web application for Prince of Songkla University (PSU) Hat Yai Campus. This mobile-first Progressive Web App serves as a digital game master for the physical board game.

## Features

- 🎮 Digital game master for hybrid board game experience
- 📱 Mobile-first responsive design
- 🌐 Progressive Web App (PWA) with offline capabilities
- 🌍 Bilingual support (Thai/English)
- 🎯 Turn-based gameplay with stat management
- 🎲 Interactive dice rolling and movement system
- 🎪 Four unique minigames (Eye Spy PSU, Gourmet Guru, PSU Trivia, Emoji Decoder)
- 🎡 Reward/punishment wheel system
- 📊 Real-time player statistics tracking

## Technology Stack

- **Framework**: Next.js 15+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **Internationalization**: next-intl
- **PWA**: next-pwa
- **Testing**: Jest + React Testing Library

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # React components
│   ├── game/           # Game-specific components
│   ├── minigames/      # Minigame components
│   └── ui/             # Reusable UI components
├── stores/             # Zustand state management
├── data/               # Game configuration files
├── lib/                # Utility functions and game engine
└── types/              # TypeScript type definitions
```

## Game Rules

Campus Chaos is played on a physical board representing PSU Hat Yai Campus. Players compete to accumulate University Life Points while managing three core stats:

- **Hunger**: Increases each turn, affects dice rolls when maxed
- **Stress**: Affects minigame performance
- **Sleepiness**: Causes turn skipping when maxed

### Location Types

- **Faculties**: Mission locations and minigame triggers
- **Canteens/Restaurants**: Reduce hunger
- **Parks/Student Union**: Reduce stress  
- **Dorms/Libraries**: Reduce sleepiness, grant double dice roll
- **Bus Stops**: Grant movement buffs
- **Landmarks**: Special mission locations

## Development Status

This project is currently in development. See the implementation tasks in `.kiro/specs/campus-chaos-game/tasks.md` for current progress.

## Contributing

This is a private project for PSU Hat Yai Campus. Please follow the established coding standards and test your changes before submitting.

## License

Private project - All rights reserved.