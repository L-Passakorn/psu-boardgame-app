import { useGameStore } from '../gameStore';
import { Buff, Debuff } from '../../lib/types';

// Mock localStorage for testing
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock as Storage;

describe('Game Store', () => {
  beforeEach(() => {
    // Reset the store before each test
    useGameStore.getState().resetGame();
    jest.clearAllMocks();
  });

  describe('Game Initialization', () => {
    test('initializeGame creates players with correct initial state', () => {
      const playerData = [
        { name: 'Alice', color: 'red' },
        { name: 'Bob', color: 'blue' }
      ];

      useGameStore.getState().initializeGame(playerData, 15);

      const state = useGameStore.getState();
      expect(state.players).toHaveLength(2);
      expect(state.players[0].name).toBe('Alice');
      expect(state.players[0].color).toBe('red');
      expect(state.players[0].position).toBe(0); // Starting position is now numeric
      expect(state.players[0].stats).toEqual({ hunger: 0, stress: 0, sleepiness: 0 });
      expect(state.players[0].missions).toHaveLength(3);
      expect(state.players[0].universityLifePoints).toBe(0);
      expect(state.totalTurns).toBe(15);
      expect(state.gamePhase).toBe('playing');
    });

    test('initializeGame assigns unique missions to each player', () => {
      const playerData = [
        { name: 'Alice', color: 'red' },
        { name: 'Bob', color: 'blue' }
      ];

      useGameStore.getState().initializeGame(playerData, 10);

      const state = useGameStore.getState();
      const alice = state.players[0];
      const bob = state.players[1];

      expect(alice.missions[0].type).toBe('own_faculty');
      expect(alice.missions[1].type).toBe('different_faculty');
      expect(alice.missions[2].type).toBe('landmark');
      
      expect(bob.missions[0].type).toBe('own_faculty');
      expect(bob.missions[1].type).toBe('different_faculty');
      expect(bob.missions[2].type).toBe('landmark');
      
      // Different players should have different faculty assignments
      expect(alice.missions[0].locationId).not.toBe(bob.missions[0].locationId);
    });
  });

  describe('Turn Management', () => {
    beforeEach(() => {
      const playerData = [
        { name: 'Alice', color: 'red' },
        { name: 'Bob', color: 'blue' }
      ];
      useGameStore.getState().initializeGame(playerData, 5);
    });

    test('nextTurn advances to next player', () => {
      const initialPlayerIndex = useGameStore.getState().currentPlayerIndex;
      
      useGameStore.getState().nextTurn();
      
      const newPlayerIndex = useGameStore.getState().currentPlayerIndex;
      expect(newPlayerIndex).toBe((initialPlayerIndex + 1) % 2);
    });

    test('nextTurn increases hunger for current player', () => {
      const initialState = useGameStore.getState();
      const nextPlayerIndex = (initialState.currentPlayerIndex + 1) % 2;
      const initialHunger = initialState.players[nextPlayerIndex].stats.hunger;
      
      useGameStore.getState().nextTurn();
      
      const newState = useGameStore.getState();
      const newHunger = newState.players[nextPlayerIndex].stats.hunger;
      expect(newHunger).toBe(initialHunger + 1);
    });

    test('nextTurn advances turn number when completing a round', () => {
      const initialTurn = useGameStore.getState().currentTurn;
      
      // Complete one full round (both players take a turn)
      useGameStore.getState().nextTurn();
      useGameStore.getState().nextTurn();
      
      const newTurn = useGameStore.getState().currentTurn;
      expect(newTurn).toBe(initialTurn + 1);
    });

    test('game ends when total turns exceeded', () => {
      // Set up a game with only 1 turn
      useGameStore.getState().resetGame();
      const playerData = [{ name: 'Alice', color: 'red' }];
      useGameStore.getState().initializeGame(playerData, 1);
      
      // Complete the turn
      useGameStore.getState().nextTurn();
      
      const state = useGameStore.getState();
      expect(state.gamePhase).toBe('finished');
      expect(useGameStore.getState().isGameFinished()).toBe(true);
    });
  });

  describe('Dice Rolling', () => {
    beforeEach(() => {
      const playerData = [{ name: 'Alice', color: 'red' }];
      useGameStore.getState().initializeGame(playerData, 10);
    });

    test('rollDice returns number between 1 and 6', () => {
      const results = [];
      for (let i = 0; i < 100; i++) {
        const roll = useGameStore.getState().rollDice();
        results.push(roll);
        expect(roll).toBeGreaterThanOrEqual(1);
        expect(roll).toBeLessThanOrEqual(6);
      }
      
      // Should have some variety in results
      const uniqueResults = new Set(results);
      expect(uniqueResults.size).toBeGreaterThan(1);
    });

    test('rollDice applies hunger debuff when hunger is at max', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      // Set hunger to maximum
      useGameStore.getState().updatePlayerStats(playerId, { hunger: 5 });
      
      // Roll dice multiple times and check that results are halved
      const results = [];
      for (let i = 0; i < 50; i++) {
        const roll = useGameStore.getState().rollDice();
        results.push(roll);
        expect(roll).toBeLessThanOrEqual(3); // Max possible with hunger debuff
      }
    });

    test('rollDice applies double dice buff', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      const doubleDiceBuff: Buff = {
        id: 'double_dice_test',
        name: { th: 'ลูกเต๋าสองเท่า', en: 'Double Dice' },
        description: { th: 'ทอยลูกเต๋าสองเท่า', en: 'Roll dice twice' },
        turnsRemaining: 1,
        effect: 'double_dice'
      };
      
      useGameStore.getState().applyBuff(playerId, doubleDiceBuff);
      
      const roll = useGameStore.getState().rollDice();
      expect(roll).toBeGreaterThanOrEqual(2); // Minimum with double dice
      expect(roll).toBeLessThanOrEqual(12); // Maximum with double dice
      
      // Buff should be removed after use
      const player = useGameStore.getState().players[0];
      expect(player.buffs).toHaveLength(0);
    });
  });

  describe('Player Movement and Stats', () => {
    beforeEach(() => {
      const playerData = [{ name: 'Alice', color: 'red' }];
      useGameStore.getState().initializeGame(playerData, 10);
    });

    test('movePlayerToLocation updates player position', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      // Move player to engineering faculty
      useGameStore.getState().movePlayerToLocation(playerId, 'engineering');
      
      const player = useGameStore.getState().players[0];
      expect(player.position).toBe(5); // Engineering is at position 5
    });

    test('getAvailableLocations returns locations within dice roll range', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      // Get locations within range of 5
      const availableLocations = useGameStore.getState().getAvailableLocations(playerId, 5);
      
      // Should include locations within 5 positions from start (position 0)
      expect(availableLocations.length).toBeGreaterThan(0);
      
      // All returned locations should be within range
      availableLocations.forEach(location => {
        const distance = Math.abs(location.position - 0);
        const circularDistance = Math.min(distance, 40 - distance);
        expect(circularDistance).toBeLessThanOrEqual(5);
      });
    });

    test('applyLocationEffects applies correct effects for canteen', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      // Set initial hunger
      useGameStore.getState().updatePlayerStats(playerId, { hunger: 3 });
      const initialPoints = useGameStore.getState().players[0].universityLifePoints;
      
      // Apply canteen effects
      useGameStore.getState().applyLocationEffects(playerId, 'central_canteen');
      
      const player = useGameStore.getState().players[0];
      expect(player.stats.hunger).toBe(1); // Reduced by 2
      expect(player.universityLifePoints).toBe(initialPoints + 10);
    });

    test('applyLocationEffects applies correct effects for library', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      // Set initial sleepiness
      useGameStore.getState().updatePlayerStats(playerId, { sleepiness: 2 });
      const initialPoints = useGameStore.getState().players[0].universityLifePoints;
      
      // Apply library effects
      useGameStore.getState().applyLocationEffects(playerId, 'main_library');
      
      const player = useGameStore.getState().players[0];
      expect(player.stats.sleepiness).toBe(1); // Reduced by 1
      expect(player.universityLifePoints).toBe(initialPoints + 15);
      
      // Should have double dice buff
      const hasDoubleDice = player.buffs.some(buff => buff.effect === 'double_dice');
      expect(hasDoubleDice).toBe(true);
    });

    test('applyLocationEffects applies correct effects for bus stop', () => {
      const playerId = useGameStore.getState().players[0].id;
      const initialPoints = useGameStore.getState().players[0].universityLifePoints;
      
      // Apply bus stop effects
      useGameStore.getState().applyLocationEffects(playerId, 'main_gate');
      
      const player = useGameStore.getState().players[0];
      expect(player.universityLifePoints).toBe(initialPoints + 5);
      
      // Should have bus pass buff
      const hasBusPass = player.buffs.some(buff => buff.effect === 'bus_pass');
      expect(hasBusPass).toBe(true);
    });

    test('updatePlayerStats modifies stats within bounds', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      // Test normal stat changes
      useGameStore.getState().updatePlayerStats(playerId, { hunger: 2, stress: 1 });
      let player = useGameStore.getState().players[0];
      expect(player.stats.hunger).toBe(2);
      expect(player.stats.stress).toBe(1);
      
      // Test upper bounds
      useGameStore.getState().updatePlayerStats(playerId, { hunger: 5, stress: 5, sleepiness: 5 });
      player = useGameStore.getState().players[0];
      expect(player.stats.hunger).toBe(5);
      expect(player.stats.stress).toBe(5);
      expect(player.stats.sleepiness).toBe(5);
      
      // Test lower bounds
      useGameStore.getState().updatePlayerStats(playerId, { hunger: -10, stress: -10, sleepiness: -10 });
      player = useGameStore.getState().players[0];
      expect(player.stats.hunger).toBe(0);
      expect(player.stats.stress).toBe(0);
      expect(player.stats.sleepiness).toBe(0);
    });
  });

  describe('Buffs and Debuffs', () => {
    beforeEach(() => {
      const playerData = [{ name: 'Alice', color: 'red' }];
      useGameStore.getState().initializeGame(playerData, 10);
    });

    test('applyBuff adds buff to player', () => {
      const playerId = useGameStore.getState().players[0].id;
      const buff: Buff = {
        id: 'test_buff',
        name: { th: 'ทดสอบ', en: 'Test Buff' },
        description: { th: 'ทดสอบ', en: 'Test buff' },
        turnsRemaining: 3,
        effect: 'bus_pass'
      };
      
      useGameStore.getState().applyBuff(playerId, buff);
      
      const player = useGameStore.getState().players[0];
      expect(player.buffs).toHaveLength(1);
      expect(player.buffs[0].id).toBe('test_buff');
    });

    test('applyDebuff adds debuff to player', () => {
      const playerId = useGameStore.getState().players[0].id;
      const debuff: Debuff = {
        id: 'test_debuff',
        name: { th: 'ทดสอบ', en: 'Test Debuff' },
        description: { th: 'ทดสอบ', en: 'Test debuff' },
        turnsRemaining: 2,
        effect: 'half_dice'
      };
      
      useGameStore.getState().applyDebuff(playerId, debuff);
      
      const player = useGameStore.getState().players[0];
      expect(player.debuffs).toHaveLength(1);
      expect(player.debuffs[0].id).toBe('test_debuff');
    });

    test('nextTurn decreases buff and debuff durations', () => {
      const playerId = useGameStore.getState().players[0].id;
      const buff: Buff = {
        id: 'test_buff',
        name: { th: 'ทดสอบ', en: 'Test Buff' },
        description: { th: 'ทดสอบ', en: 'Test buff' },
        turnsRemaining: 2,
        effect: 'bus_pass'
      };
      
      useGameStore.getState().applyBuff(playerId, buff);
      
      // Advance to this player's turn
      if (useGameStore.getState().currentPlayerIndex !== 0) {
        useGameStore.getState().nextTurn();
      }
      
      useGameStore.getState().nextTurn();
      
      const player = useGameStore.getState().players[0];
      expect(player.buffs[0].turnsRemaining).toBe(1);
    });
  });

  describe('Mission Completion', () => {
    beforeEach(() => {
      const playerData = [{ name: 'Alice', color: 'red' }];
      useGameStore.getState().initializeGame(playerData, 10);
    });

    test('completeMission marks mission as completed and awards points', () => {
      const playerId = useGameStore.getState().players[0].id;
      const initialPoints = useGameStore.getState().players[0].universityLifePoints;
      
      useGameStore.getState().completeMission(playerId, 0);
      
      const player = useGameStore.getState().players[0];
      expect(player.missions[0].completed).toBe(true);
      expect(player.universityLifePoints).toBe(initialPoints + 50);
    });

    test('completeMission does not award points for already completed missions', () => {
      const playerId = useGameStore.getState().players[0].id;
      
      // Complete mission first time
      useGameStore.getState().completeMission(playerId, 0);
      const pointsAfterFirst = useGameStore.getState().players[0].universityLifePoints;
      
      // Try to complete same mission again
      useGameStore.getState().completeMission(playerId, 0);
      const pointsAfterSecond = useGameStore.getState().players[0].universityLifePoints;
      
      expect(pointsAfterSecond).toBe(pointsAfterFirst);
    });
  });

  describe('Utility Functions', () => {
    beforeEach(() => {
      const playerData = [
        { name: 'Alice', color: 'red' },
        { name: 'Bob', color: 'blue' }
      ];
      useGameStore.getState().initializeGame(playerData, 10);
    });

    test('getCurrentPlayer returns current player', () => {
      const currentPlayer = useGameStore.getState().getCurrentPlayer();
      const expectedIndex = useGameStore.getState().currentPlayerIndex;
      const expectedPlayer = useGameStore.getState().players[expectedIndex];
      
      expect(currentPlayer).toEqual(expectedPlayer);
    });

    test('getPlayerById returns correct player', () => {
      const playerId = useGameStore.getState().players[0].id;
      const player = useGameStore.getState().getPlayerById(playerId);
      
      expect(player).toEqual(useGameStore.getState().players[0]);
    });

    test('getWinner returns player with highest points when game finished', () => {
      // Set different points for players
      const alice = useGameStore.getState().players[0];
      const bob = useGameStore.getState().players[1];
      
      useGameStore.getState().updatePlayerStats(alice.id, {});
      useGameStore.getState().updatePlayerStats(bob.id, {});
      
      // Give Alice more points
      useGameStore.getState().players[0].universityLifePoints = 100;
      useGameStore.getState().players[1].universityLifePoints = 50;
      
      // End the game
      useGameStore.getState().setGamePhase('finished');
      
      const winner = useGameStore.getState().getWinner();
      expect(winner?.name).toBe('Alice');
    });
  });
});