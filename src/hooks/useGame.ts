import { useGameStore } from '../stores/gameStore';
import { Player } from '../lib/types';

/**
 * Custom hook that provides convenient access to game state and actions
 */
export const useGame = () => {
  const store = useGameStore();
  
  return {
    // Game state
    players: store.players,
    currentPlayerIndex: store.currentPlayerIndex,
    currentTurn: store.currentTurn,
    totalTurns: store.totalTurns,
    gamePhase: store.gamePhase,
    language: store.language,
    
    // Computed values
    currentPlayer: store.getCurrentPlayer(),
    isGameFinished: store.isGameFinished,
    getWinner: store.getWinner,
    
    // Actions
    initializeGame: store.initializeGame,
    nextTurn: store.nextTurn,
    rollDice: store.rollDice,
    awardDicePoints: store.awardDicePoints,
    movePlayerToLocation: store.movePlayerToLocation,
    getAvailableLocations: store.getAvailableLocations,
    updatePlayerStats: store.updatePlayerStats,
    applyBuff: store.applyBuff,
    applyDebuff: store.applyDebuff,
    removeBuff: store.removeBuff,
    removeDebuff: store.removeDebuff,
    completeMinigame: store.completeMinigame,
    completeMission: store.completeMission,
    setLanguage: store.setLanguage,
    setGamePhase: store.setGamePhase,
    resetGame: store.resetGame,
    
    // Utility functions
    getPlayerById: store.getPlayerById,
  };
};

/**
 * Hook to get a specific player by ID
 */
export const usePlayer = (playerId: string): Player | undefined => {
  return useGameStore(state => state.getPlayerById(playerId));
};

/**
 * Hook to get the current player
 */
export const useCurrentPlayer = (): Player | undefined => {
  return useGameStore(state => state.getCurrentPlayer());
};

/**
 * Hook to check if it's a specific player's turn
 */
export const useIsPlayerTurn = (playerId: string): boolean => {
  return useGameStore(state => {
    const currentPlayer = state.getCurrentPlayer();
    return currentPlayer?.id === playerId;
  });
};

/**
 * Hook to get game statistics
 */
export const useGameStats = () => {
  return useGameStore(state => ({
    totalPlayers: state.players.length,
    turnsRemaining: Math.max(0, state.totalTurns - state.currentTurn + 1),
    leaderboard: [...state.players]
      .sort((a, b) => b.universityLifePoints - a.universityLifePoints)
      .map((player, index) => ({
        rank: index + 1,
        player,
        points: player.universityLifePoints
      }))
  }));
};