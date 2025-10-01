import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  GameState,
  Player,
  PlayerStats,
  Mission,
  Buff,
  Debuff,
  MinigameResult,
  Language,
  GamePhase,
} from "../lib/types";

interface GameStore extends GameState {
  // Actions
  initializeGame: (
    players: Omit<
      Player,
      | "id"
      | "position"
      | "stats"
      | "missions"
      | "buffs"
      | "debuffs"
      | "universityLifePoints"
    >[],
    totalTurns: number
  ) => void;
  nextTurn: () => void;
  rollDice: () => number;
  awardDicePoints: (playerId: string, diceRoll: number) => void;
  movePlayerToLocation: (playerId: string, locationId: string) => void;
  getAvailableLocations: (playerId: string, diceRoll: number) => unknown[];
  applyLocationEffects: (playerId: string, locationId: string) => void;
  updatePlayerStats: (
    playerId: string,
    statChanges: Partial<PlayerStats>
  ) => void;
  applyBuff: (playerId: string, buff: Buff) => void;
  applyDebuff: (playerId: string, debuff: Debuff) => void;
  removeBuff: (playerId: string, buffId: string) => void;
  removeDebuff: (playerId: string, debuffId: string) => void;
  completeMinigame: (playerId: string, result: MinigameResult) => void;
  completeMission: (playerId: string, missionIndex: number) => void;
  setLanguage: (language: Language) => void;
  setGamePhase: (phase: GamePhase) => void;
  resetGame: () => void;

  // Utility getters
  getCurrentPlayer: () => Player | undefined;
  getPlayerById: (playerId: string) => Player | undefined;
  isGameFinished: () => boolean;
  getWinner: () => Player | undefined;
}

const initialGameState: GameState = {
  players: [],
  currentPlayerIndex: 0,
  currentTurn: 1,
  totalTurns: 10,
  gamePhase: "setup",
  language: "en",
};

// Helper function to generate unique player ID
const generatePlayerId = (name: string, index: number): string => {
  return `player_${index}_${name.toLowerCase().replace(/\s+/g, "_")}`;
};

// Helper function to create initial player stats
const createInitialStats = (): PlayerStats => ({
  hunger: 0,
  stress: 0,
  sleepiness: 0,
});

// Helper function to assign missions to a player with sequential unlocking
const assignMissions = (playerId: string, playerIndex: number): Mission[] => {
  const faculties = [
    "engineering",
    "science",
    "liberal_arts",
    "management",
    "medicine",
  ];
  const landmarks = ["clock_tower", "main_auditorium", "sports_complex"];

  const ownFaculty = faculties[playerIndex % faculties.length];
  const differentFaculty = faculties[(playerIndex + 2) % faculties.length]; // Skip one to ensure different
  const landmark = landmarks[playerIndex % landmarks.length];

  return [
    {
      locationId: ownFaculty,
      completed: false,
      type: "own_faculty",
      unlocked: true, // First mission is always unlocked
      order: 1,
    },
    {
      locationId: differentFaculty,
      completed: false,
      type: "different_faculty",
      unlocked: false, // Unlocked after first mission
      order: 2,
    },
    {
      locationId: landmark,
      completed: false,
      type: "landmark",
      unlocked: false, // Unlocked after second mission
      order: 3,
    },
  ];
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      ...initialGameState,

      initializeGame: (playerData, totalTurns) => {
        const players: Player[] = playerData.map((data, index) => ({
          id: generatePlayerId(data.name, index),
          name: data.name,
          color: data.color,
          position: 0, // Starting position (Main Gate)
          stats: createInitialStats(),
          missions: assignMissions(data.name, index),
          buffs: [],
          debuffs: [],
          universityLifePoints: 0,
        }));

        // Randomly select starting player
        const startingPlayerIndex = Math.floor(Math.random() * players.length);

        set({
          players,
          currentPlayerIndex: startingPlayerIndex,
          currentTurn: 1,
          totalTurns,
          gamePhase: "playing",
        });
      },

      nextTurn: () => {
        const state = get();
        const nextPlayerIndex =
          (state.currentPlayerIndex + 1) % state.players.length;
        const isNewRound = nextPlayerIndex === 0;
        const newTurn = isNewRound ? state.currentTurn + 1 : state.currentTurn;

        // Apply turn-based effects
        const updatedPlayers = state.players.map((player, index) => {
          if (index === nextPlayerIndex) {
            // Increase hunger at start of turn
            const newStats = {
              ...player.stats,
              hunger: Math.min(player.stats.hunger + 1, 5), // Max hunger is 5
            };

            // Process buff/debuff durations
            const updatedBuffs = player.buffs
              .map((buff) => ({
                ...buff,
                turnsRemaining: buff.turnsRemaining - 1,
              }))
              .filter((buff) => buff.turnsRemaining > 0);

            const updatedDebuffs = player.debuffs
              .map((debuff) => ({
                ...debuff,
                turnsRemaining: debuff.turnsRemaining - 1,
              }))
              .filter((debuff) => debuff.turnsRemaining > 0);

            return {
              ...player,
              stats: newStats,
              buffs: updatedBuffs,
              debuffs: updatedDebuffs,
            };
          }
          return player;
        });

        set({
          players: updatedPlayers,
          currentPlayerIndex: nextPlayerIndex,
          currentTurn: newTurn,
          gamePhase: newTurn > state.totalTurns ? "finished" : "playing",
        });
      },

      rollDice: () => {
        const state = get();
        const currentPlayer = state.players[state.currentPlayerIndex];

        if (!currentPlayer) return 1;

        // Base dice roll (1-6)
        let diceRoll = Math.floor(Math.random() * 6) + 1;

        // Apply hunger debuff (halve dice roll if hunger is at max)
        if (currentPlayer.stats.hunger >= 5) {
          diceRoll = Math.ceil(diceRoll / 2);
        }

        // Apply double dice buff
        const hasDoubleDice = currentPlayer.buffs.some(
          (buff) => buff.effect === "double_dice"
        );
        if (hasDoubleDice) {
          diceRoll *= 2;
          // Remove the double dice buff after use
          const updatedBuffs = currentPlayer.buffs.filter(
            (buff) => buff.effect !== "double_dice"
          );
          const updatedPlayers = state.players.map((player) =>
            player.id === currentPlayer.id
              ? { ...player, buffs: updatedBuffs }
              : player
          );
          set({ players: updatedPlayers });
        }

        return diceRoll;
      },

      awardDicePoints: (playerId, diceRoll) => {
        const state = get();
        const updatedPlayers = state.players.map((player) => {
          if (player.id === playerId) {
            // Award 10 points per dice roll number (e.g., roll 6 = 60 points)
            const dicePoints = diceRoll * 10;
            return {
              ...player,
              universityLifePoints: player.universityLifePoints + dicePoints,
            };
          }
          return player;
        });

        set({ players: updatedPlayers });
      },

      movePlayerToLocation: (playerId, locationId) => {
        const state = get();
        const updatedPlayers = state.players.map((player) => {
          if (player.id === playerId) {
            // Handle normal path - no position change, just award points
            if (locationId === "normal_path") {
              const locationPoints = 400;
              return {
                ...player,
                universityLifePoints:
                  player.universityLifePoints + locationPoints,
              };
            }

            // Find the location position from the locations data
            // For now, we'll use a simple mapping
            const locationPositions: { [key: string]: number } = {
              main_gate: 0,
              engineering: 5,
              science: 27,
              liberal_arts: 20,
              management: 30,
              medicine: 33,
              central_canteen: 10,
              library: 22,
              engineering_canteen: 4,
              sports_complex: 7,
              main_student_union: 9,
              science_gate: 12,
              dorm_1: 2,
              dorm_2: 14,
              dorm_3: 36,
              botanical_garden: 15,
              clock_tower: 17,
              central_park: 18,
              library_cafe: 21,
              main_library: 22,
              student_cafe: 24,
              main_auditorium: 25,
              science_library: 28,
              campus_restaurant: 31,
              engineering_gate: 35,
              back_gate: 37,
            };

            const newPosition =
              locationPositions[locationId] || player.position;

            // Award points for landing on location (400 points base)
            const locationPoints = 400;

            return {
              ...player,
              position: newPosition,
              universityLifePoints:
                player.universityLifePoints + locationPoints,
            };
          }
          return player;
        });

        set({ players: updatedPlayers });

        // Apply location effects (skip for normal path)
        if (locationId !== "normal_path") {
          get().applyLocationEffects(playerId, locationId);
        }
      },

      getAvailableLocations: (playerId, diceRoll) => {
        // Return all locations - let user manually choose without position restrictions
        const allLocations = [
          {
            id: "main_gate",
            name: { en: "Main Gate", th: "ประตูหลัก" },
            position: 0,
            type: "bus_stop",
            effects: ["bus_pass_buff"],
            isSpecial: true,
          },
          {
            id: "dorm_1",
            name: { en: "Student Dormitory 1", th: "หอพักนักศึกษา 1" },
            position: 2,
            type: "dorm",
            effects: ["reduce_sleepiness", "double_dice_next_turn"],
            isSpecial: true,
          },
          {
            id: "engineering_canteen",
            name: { en: "Engineering Canteen", th: "โรงอาหารวิศวกรรม" },
            position: 4,
            type: "canteen",
            effects: ["reduce_hunger"],
            isSpecial: true,
          },
          {
            id: "engineering",
            name: { en: "Faculty of Engineering", th: "คณะวิศวกรรมศาสตร์" },
            position: 5,
            type: "faculty",
            effects: ["minigame_trigger"],
            isSpecial: true,
          },
          {
            id: "sports_complex",
            name: { en: "Sports Complex", th: "อาคารกีฬา" },
            position: 7,
            type: "landmark",
            effects: ["reduce_stress"],
            isSpecial: true,
          },
          {
            id: "main_student_union",
            name: { en: "Student Union Building", th: "อาคารกิจกรรมนักศึกษา" },
            position: 9,
            type: "student_union",
            effects: ["reduce_stress"],
            isSpecial: true,
          },
          {
            id: "central_canteen",
            name: { en: "Central Canteen", th: "โรงอาหารกลาง" },
            position: 10,
            type: "canteen",
            effects: ["reduce_hunger"],
            isSpecial: true,
          },
          {
            id: "science_gate",
            name: { en: "Science Gate", th: "ประตูวิทยาศาสตร์" },
            position: 12,
            type: "bus_stop",
            effects: ["bus_pass_buff"],
            isSpecial: true,
          },
          {
            id: "dorm_2",
            name: { en: "Student Dormitory 2", th: "หอพักนักศึกษา 2" },
            position: 14,
            type: "dorm",
            effects: ["reduce_sleepiness", "double_dice_next_turn"],
            isSpecial: true,
          },
          {
            id: "botanical_garden",
            name: { en: "Botanical Garden", th: "สวนพฤกษศาสตร์" },
            position: 15,
            type: "park",
            effects: ["reduce_stress"],
            isSpecial: true,
          },
          {
            id: "clock_tower",
            name: { en: "Clock Tower", th: "หอนาฬิกา" },
            position: 17,
            type: "landmark",
            effects: ["minigame_trigger"],
            isSpecial: true,
          },
          {
            id: "central_park",
            name: { en: "Central Park", th: "สวนกลาง" },
            position: 18,
            type: "park",
            effects: ["reduce_stress"],
            isSpecial: true,
          },
          {
            id: "liberal_arts",
            name: { en: "Faculty of Liberal Arts", th: "คณะศิลปศาสตร์" },
            position: 20,
            type: "faculty",
            effects: ["minigame_trigger"],
            isSpecial: true,
          },
          {
            id: "library_cafe",
            name: { en: "Library Cafe", th: "คาเฟ่ห้องสมุด" },
            position: 21,
            type: "coffee_shop",
            effects: ["reduce_hunger"],
            isSpecial: true,
          },
          {
            id: "main_library",
            name: { en: "Main Library", th: "ห้องสมุดกลาง" },
            position: 22,
            type: "library",
            effects: ["reduce_sleepiness", "double_dice_next_turn"],
            isSpecial: true,
          },
          {
            id: "student_cafe",
            name: { en: "Student Cafe", th: "คาเฟ่นักศึกษา" },
            position: 24,
            type: "coffee_shop",
            effects: ["reduce_hunger"],
            isSpecial: true,
          },
          {
            id: "main_auditorium",
            name: { en: "Main Auditorium", th: "หอประชุมใหญ่" },
            position: 25,
            type: "landmark",
            effects: ["minigame_trigger"],
            isSpecial: true,
          },
          {
            id: "science",
            name: { en: "Faculty of Science", th: "คณะวิทยาศาสตร์" },
            position: 27,
            type: "faculty",
            effects: ["minigame_trigger"],
            isSpecial: true,
          },
          {
            id: "science_library",
            name: { en: "Science Library", th: "ห้องสมุดวิทยาศาสตร์" },
            position: 28,
            type: "library",
            effects: ["reduce_sleepiness", "double_dice_next_turn"],
            isSpecial: true,
          },
          {
            id: "management",
            name: { en: "Faculty of Management Sciences", th: "คณะการจัดการ" },
            position: 30,
            type: "faculty",
            effects: ["minigame_trigger"],
            isSpecial: true,
          },
          {
            id: "campus_restaurant",
            name: { en: "Campus Restaurant", th: "ร้านอาหารในมหาวิทยาลัย" },
            position: 31,
            type: "restaurant",
            effects: ["reduce_hunger"],
            isSpecial: true,
          },
          {
            id: "medicine",
            name: { en: "Faculty of Medicine", th: "คณะแพทยศาสตร์" },
            position: 33,
            type: "faculty",
            effects: ["minigame_trigger"],
            isSpecial: true,
          },
          {
            id: "engineering_gate",
            name: { en: "Engineering Gate", th: "ประตูวิศวกรรม" },
            position: 35,
            type: "bus_stop",
            effects: ["bus_pass_buff"],
            isSpecial: true,
          },
          {
            id: "dorm_3",
            name: { en: "Student Dormitory 3", th: "หอพักนักศึกษา 3" },
            position: 36,
            type: "dorm",
            effects: ["reduce_sleepiness", "double_dice_next_turn"],
            isSpecial: true,
          },
          {
            id: "back_gate",
            name: { en: "Back Gate", th: "ประตูหลัง" },
            position: 37,
            type: "bus_stop",
            effects: ["bus_pass_buff"],
            isSpecial: true,
          },
        ];

        // Return all locations - no position filtering
        return allLocations;
      },

      applyLocationEffects: (playerId, locationId) => {
        const state = get();
        const player = state.players.find((p) => p.id === playerId);
        if (!player) return;

        // Apply effects based on location type
        const updatedPlayers = state.players.map((p) => {
          if (p.id === playerId) {
            const updatedPlayer = { ...p };

            // Example effects based on location
            switch (locationId) {
              case "central_canteen":
              case "engineering_canteen":
                updatedPlayer.stats.hunger = Math.max(
                  0,
                  updatedPlayer.stats.hunger - 2
                );
                updatedPlayer.universityLifePoints += 10;
                break;
              case "library_cafe":
              case "student_cafe":
                updatedPlayer.stats.hunger = Math.max(
                  0,
                  updatedPlayer.stats.hunger - 1
                );
                updatedPlayer.universityLifePoints += 5;
                break;
              case "campus_restaurant":
                updatedPlayer.stats.hunger = Math.max(
                  0,
                  updatedPlayer.stats.hunger - 3
                );
                updatedPlayer.universityLifePoints += 15;
                break;
              case "main_library":
              case "science_library":
              case "dorm_1":
              case "dorm_2":
              case "dorm_3":
                updatedPlayer.stats.sleepiness = Math.max(
                  0,
                  updatedPlayer.stats.sleepiness - 1
                );
                updatedPlayer.universityLifePoints += 15;
                // Add double dice buff
                updatedPlayer.buffs.push({
                  id: `double_dice_${Date.now()}`,
                  name: { en: "Double Dice", th: "ลูกเต๋าคู่" },
                  effect: "double_dice",
                  turnsRemaining: 1,
                  description: {
                    en: "Roll dice twice next turn",
                    th: "ทอยลูกเต๋าสองครั้งในเทิร์นถัดไป",
                  },
                });
                break;
              case "sports_complex":
              case "main_student_union":
              case "botanical_garden":
              case "central_park":
                updatedPlayer.stats.stress = Math.max(
                  0,
                  updatedPlayer.stats.stress - 2
                );
                updatedPlayer.universityLifePoints += 10;
                break;
              case "main_gate":
              case "science_gate":
              case "engineering_gate":
              case "back_gate":
                // Add bus pass buff
                updatedPlayer.buffs.push({
                  id: `bus_pass_${Date.now()}`,
                  name: { en: "Bus Pass", th: "บัตรรถเมล์" },
                  effect: "bus_pass",
                  turnsRemaining: 1,
                  description: {
                    en: "Can move to any bus stop next turn",
                    th: "สามารถไปป้ายรถเมล์ใดก็ได้ในเทิร์นถัดไป",
                  },
                });
                updatedPlayer.universityLifePoints += 5;
                break;
              case "gym":
              case "fitness_center":
              case "health_center":
                // Gym reduces stress but increases hunger
                updatedPlayer.stats.stress = Math.max(
                  0,
                  updatedPlayer.stats.stress - 2
                );
                updatedPlayer.stats.hunger = Math.min(
                  5,
                  updatedPlayer.stats.hunger + 1
                );
                updatedPlayer.universityLifePoints += 15;
                break;
              case "engineering":
              case "science":
              case "liberal_arts":
              case "management":
              case "medicine":
              case "clock_tower":
                // Faculty locations and landmarks trigger minigames
                updatedPlayer.universityLifePoints += 20;
                break;
              default:
                updatedPlayer.universityLifePoints += 5;
            }

            return updatedPlayer;
          }
          return p;
        });

        set({ players: updatedPlayers });
      },

      updatePlayerStats: (playerId, statChanges) => {
        const state = get();
        const updatedPlayers = state.players.map((player) => {
          if (player.id === playerId) {
            const newStats = { ...player.stats };

            // Apply stat changes with bounds checking
            if (statChanges.hunger !== undefined) {
              newStats.hunger = Math.max(
                0,
                Math.min(5, newStats.hunger + statChanges.hunger)
              );
            }
            if (statChanges.stress !== undefined) {
              newStats.stress = Math.max(
                0,
                Math.min(5, newStats.stress + statChanges.stress)
              );
            }
            if (statChanges.sleepiness !== undefined) {
              newStats.sleepiness = Math.max(
                0,
                Math.min(5, newStats.sleepiness + statChanges.sleepiness)
              );
            }

            return { ...player, stats: newStats };
          }
          return player;
        });
        set({ players: updatedPlayers });
      },

      applyBuff: (playerId, buff) => {
        const state = get();
        const updatedPlayers = state.players.map((player) =>
          player.id === playerId
            ? { ...player, buffs: [...player.buffs, buff] }
            : player
        );
        set({ players: updatedPlayers });
      },

      applyDebuff: (playerId, debuff) => {
        const state = get();
        const updatedPlayers = state.players.map((player) =>
          player.id === playerId
            ? { ...player, debuffs: [...player.debuffs, debuff] }
            : player
        );
        set({ players: updatedPlayers });
      },

      removeBuff: (playerId, buffId) => {
        const state = get();
        const updatedPlayers = state.players.map((player) =>
          player.id === playerId
            ? {
                ...player,
                buffs: player.buffs.filter((buff) => buff.id !== buffId),
              }
            : player
        );
        set({ players: updatedPlayers });
      },

      removeDebuff: (playerId, debuffId) => {
        const state = get();
        const updatedPlayers = state.players.map((player) =>
          player.id === playerId
            ? {
                ...player,
                debuffs: player.debuffs.filter(
                  (debuff) => debuff.id !== debuffId
                ),
              }
            : player
        );
        set({ players: updatedPlayers });
      },

      completeMinigame: (playerId, result) => {
        const state = get();
        const player = state.players.find((p) => p.id === playerId);

        if (!player) return;

        // Calculate final score with stress debuff
        let finalScore = result.score;
        const stressLevel = player.stats.stress;
        if (stressLevel > 0) {
          const reduction = Math.min(0.5, stressLevel * 0.1); // Up to 50% reduction
          finalScore = Math.floor(finalScore * (1 - reduction));
        }

        // Update university life points
        const pointsGained = result.success
          ? finalScore
          : Math.floor(finalScore / 2);
        const updatedPlayers = state.players.map((p) =>
          p.id === playerId
            ? {
                ...p,
                universityLifePoints: p.universityLifePoints + pointsGained,
              }
            : p
        );

        set({ players: updatedPlayers });

        // Apply rewards or punishments
        if (result.reward) {
          // Handle reward application based on type
          if (
            result.reward.type === "buff" &&
            typeof result.reward.value === "object"
          ) {
            get().applyBuff(playerId, result.reward.value as Buff);
          } else if (
            result.reward.type === "points" &&
            typeof result.reward.value === "number"
          ) {
            const bonusPoints = result.reward.value;
            const finalUpdatedPlayers = get().players.map((p) =>
              p.id === playerId
                ? {
                    ...p,
                    universityLifePoints: p.universityLifePoints + bonusPoints,
                  }
                : p
            );
            set({ players: finalUpdatedPlayers });
          }
        }

        if (result.punishment) {
          // Handle punishment application based on type
          if (
            result.punishment.type === "debuff" &&
            typeof result.punishment.value === "object"
          ) {
            get().applyDebuff(playerId, result.punishment.value as Debuff);
          } else if (
            result.punishment.type === "point_loss" &&
            typeof result.punishment.value === "number"
          ) {
            const pointsLost = result.punishment.value;
            const finalUpdatedPlayers = get().players.map((p) =>
              p.id === playerId
                ? {
                    ...p,
                    universityLifePoints: Math.max(
                      0,
                      p.universityLifePoints - pointsLost
                    ),
                  }
                : p
            );
            set({ players: finalUpdatedPlayers });
          }
        }
      },

      completeMission: (playerId, missionIndex) => {
        const state = get();
        const updatedPlayers = state.players.map((player) => {
          if (player.id === playerId && player.missions[missionIndex]) {
            const updatedMissions = [...player.missions];
            if (
              !updatedMissions[missionIndex].completed &&
              updatedMissions[missionIndex].unlocked
            ) {
              // Complete the current mission
              updatedMissions[missionIndex] = {
                ...updatedMissions[missionIndex],
                completed: true,
              };

              // Unlock the next mission if it exists
              const nextMissionIndex = updatedMissions.findIndex(
                (mission) =>
                  mission.order === updatedMissions[missionIndex].order + 1
              );
              if (nextMissionIndex !== -1) {
                updatedMissions[nextMissionIndex] = {
                  ...updatedMissions[nextMissionIndex],
                  unlocked: true,
                };
              }

              // Award bonus points for mission completion
              let missionPoints = 1000; // Base mission completion points

              // Check if all missions are now completed for bonus
              const allCompleted = updatedMissions.every(
                (mission) => mission.completed
              );
              if (allCompleted) {
                missionPoints += 5000; // Bonus for completing all missions
              }

              return {
                ...player,
                missions: updatedMissions,
                universityLifePoints:
                  player.universityLifePoints + missionPoints,
              };
            }
          }
          return player;
        });
        set({ players: updatedPlayers });
      },

      setLanguage: (language) => {
        set({ language });
      },

      setGamePhase: (phase) => {
        set({ gamePhase: phase });
      },

      resetGame: () => {
        // Clear localStorage to remove any corrupted data
        localStorage.removeItem("campus-chaos-game-storage");
        set(initialGameState);
      },

      // Utility getters
      getCurrentPlayer: () => {
        const state = get();
        return state.players[state.currentPlayerIndex];
      },

      getPlayerById: (playerId) => {
        const state = get();
        return state.players.find((player) => player.id === playerId);
      },

      isGameFinished: () => {
        const state = get();
        return (
          state.gamePhase === "finished" || state.currentTurn > state.totalTurns
        );
      },

      getWinner: () => {
        const state = get();
        if (!get().isGameFinished()) return undefined;

        return state.players.reduce((winner, player) =>
          player.universityLifePoints > (winner?.universityLifePoints || 0)
            ? player
            : winner
        );
      },
    }),
    {
      name: "campus-chaos-game-storage",
      partialize: (state) => ({
        players: state.players,
        currentPlayerIndex: state.currentPlayerIndex,
        currentTurn: state.currentTurn,
        totalTurns: state.totalTurns,
        gamePhase: state.gamePhase,
        language: state.language,
      }),
    }
  )
);
