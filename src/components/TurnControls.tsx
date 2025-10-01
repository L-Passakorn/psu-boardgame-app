'use client';

import { useState } from 'react';
import { useGame } from '../hooks/useGame';

interface TurnControlsProps {
  onDiceRoll?: (result: number) => void;
  onEndTurn?: () => void;
  onStartAnimation?: (playerId: string, path: number[]) => void;
}

type TurnPhase = 'roll' | 'move' | 'location' | 'end';

export default function TurnControls({ onDiceRoll, onEndTurn, onStartAnimation }: TurnControlsProps) {
  const { currentPlayer, rollDice, nextTurn, isGameFinished, movePlayer } = useGame();
  const [turnPhase, setTurnPhase] = useState<TurnPhase>('roll');
  const [diceResult, setDiceResult] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [movePath, setMovePath] = useState<number[]>([]);

  if (isGameFinished) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">🏆 Game Finished!</h3>
        <p className="text-gray-600 mb-4">Check the final scores to see who won!</p>
        <button
          type="button"
          onClick={() => window.location.href = '/'}
          className="btn-primary px-6 py-3"
        >
          Return to Main Menu
        </button>
      </div>
    );
  }

  if (!currentPlayer) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <p className="text-gray-600">Loading current player...</p>
      </div>
    );
  }

  const handleDiceRoll = async () => {
    if (!currentPlayer) return;
    
    setIsRolling(true);
    
    // Simulate dice rolling animation
    const rollAnimation = setInterval(() => {
      setDiceResult(Math.floor(Math.random() * 6) + 1);
    }, 100);

    setTimeout(() => {
      clearInterval(rollAnimation);
      const result = rollDice();
      setDiceResult(result);
      setIsRolling(false);
      
      // Calculate movement path
      const path = [];
      for (let i = 1; i <= result; i++) {
        const position = (currentPlayer.position + i) % 40; // 40 positions on board
        path.push(position);
      }
      setMovePath(path);
      setTurnPhase('move');
      
      if (onDiceRoll) {
        onDiceRoll(result);
      }
    }, 1500);
  };

  const handleMovement = () => {
    if (!currentPlayer || !diceResult) return;
    
    setTurnPhase('location');
    
    // Start tile-by-tile animation
    if (onStartAnimation) {
      onStartAnimation(currentPlayer.id, movePath);
    }
    
    // Move player after animation completes
    const animationDuration = movePath.length * 500; // 500ms per tile
    setTimeout(() => {
      movePlayer(currentPlayer.id, diceResult);
      setTurnPhase('end');
    }, animationDuration);
  };

  const handleEndTurn = () => {
    nextTurn();
    setTurnPhase('roll');
    setDiceResult(null);
    setMovePath([]);
    
    if (onEndTurn) {
      onEndTurn();
    }
  };

  const getDiceDisplay = () => {
    if (diceResult === null) return '🎲';
    
    const diceEmojis = ['⚀', '⚁', '⚂', '⚃', '⚄', '⚅'];
    return diceEmojis[diceResult - 1] || '🎲';
  };

  const getPhaseDescription = () => {
    switch (turnPhase) {
      case 'roll':
        return 'Roll the dice to see how far you can move';
      case 'move':
        return `You rolled ${diceResult}! Select a location to move to`;
      case 'location':
        return 'Experiencing location effects...';
      case 'end':
        return 'Turn complete! End your turn to continue';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {currentPlayer.name}&apos;s Turn
        </h3>
        <p className="text-gray-600">{getPhaseDescription()}</p>
      </div>

      {/* Dice Rolling Phase */}
      {turnPhase === 'roll' && (
        <div className="text-center">
          <div className="mb-6">
            <div className="text-6xl mb-4">
              {getDiceDisplay()}
            </div>
            {diceResult !== null && !isRolling && (
              <p className="text-2xl font-bold text-primary-600">You rolled {diceResult}!</p>
            )}
          </div>
          
          <button
            type="button"
            onClick={handleDiceRoll}
            disabled={isRolling}
            className={`btn-primary px-8 py-4 text-lg font-semibold ${
              isRolling ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isRolling ? '🎲 Rolling...' : '🎲 Roll Dice'}
          </button>

          {/* Show stat effects */}
          <div className="mt-4 text-sm text-gray-600">
            {currentPlayer.stats.hunger >= 5 && (
              <p className="text-red-600">⚠️ High hunger: Dice rolls are halved!</p>
            )}
            {currentPlayer.buffs.some(b => b.effect === 'double_dice') && (
              <p className="text-green-600">✨ Double dice buff active!</p>
            )}
          </div>
        </div>
      )}

      {/* Movement Phase */}
      {turnPhase === 'move' && (
        <div className="text-center">
          <div className="mb-6">
            <p className="text-lg font-semibold text-gray-800 mb-4">
              You rolled {diceResult}! Move {diceResult} spaces forward
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <p className="text-blue-800 text-sm">
                🎯 You will move from position {currentPlayer?.position} to position {movePath[movePath.length - 1]}
              </p>
              <p className="text-blue-600 text-xs mt-1">
                Path: {currentPlayer?.position} → {movePath.join(' → ')}
              </p>
            </div>
            <button
              type="button"
              onClick={handleMovement}
              className="btn-primary px-6 py-3 text-lg font-semibold"
            >
              🚶 Move Forward
            </button>
          </div>
        </div>
      )}

      {/* Location Interaction Phase */}
      {turnPhase === 'location' && (
        <div className="text-center">
          <div className="mb-6">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Processing location effects...</p>
          </div>
        </div>
      )}

      {/* End Turn Phase */}
      {turnPhase === 'end' && (
        <div className="text-center">
          <div className="mb-6">
            <p className="text-lg font-semibold text-gray-800 mb-4">
              Turn completed successfully!
            </p>
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
              <p className="text-green-800">✅ Location visited</p>
              <p className="text-green-800">✅ Effects applied</p>
              <p className="text-green-800">✅ Stats updated</p>
            </div>
          </div>
          
          <button
            type="button"
            onClick={handleEndTurn}
            className="btn-primary px-8 py-4 text-lg font-semibold"
          >
            ➡️ End Turn
          </button>
        </div>
      )}

      {/* Turn Info */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Current Position: <span className="font-medium">#{currentPlayer.position}</span></span>
          <span>Points: {currentPlayer.universityLifePoints}</span>
        </div>
      </div>
    </div>
  );
}