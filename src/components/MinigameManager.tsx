'use client';

import React, { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import MinigameGacha from '@/components/MinigameGacha';
import EyeSpyPSU from '@/components/minigames/EyeSpyPSU';
import { useGameStore } from '@/stores/gameStore';

interface MinigameManagerProps {
  facultyType: string;
  onComplete: (score: number, success: boolean) => void;
  onClose: () => void;
}

interface MinigameItem {
  id: string;
  name: string;
  description: string;
  faculty: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  icon: string;
  color: string;
}

export default function MinigameManager({ facultyType, onComplete, onClose }: MinigameManagerProps) {
  const [currentPhase, setCurrentPhase] = useState<'gacha' | 'minigame' | 'completed'>('gacha');
  const [selectedMinigame, setSelectedMinigame] = useState<MinigameItem | null>(null);
  const { currentPlayer } = useGameStore();

  // Handle gacha selection
  const handleMinigameSelected = (minigame: MinigameItem) => {
    setSelectedMinigame(minigame);
    setCurrentPhase('minigame');
  };

  // Handle minigame completion
  const handleMinigameComplete = (score: number, success: boolean) => {
    setCurrentPhase('completed');
    
    // Apply stress debuff to score if player has high stress
    let finalScore = score;
    if (currentPlayer && currentPlayer.stats.stress > 7) {
      finalScore = Math.floor(score * 0.5); // 50% reduction for high stress
    } else if (currentPlayer && currentPlayer.stats.stress > 4) {
      finalScore = Math.floor(score * 0.75); // 25% reduction for medium stress
    }
    
    // Pass the result back to the parent component
    setTimeout(() => {
      onComplete(finalScore, success);
    }, 2000);
  };

  // Handle closing/exiting
  const handleClose = () => {
    if (currentPhase === 'minigame') {
      // If exiting during minigame, count as failure
      onComplete(0, false);
    } else {
      onClose();
    }
  };

  // Render the appropriate minigame component
  const renderMinigame = () => {
    if (!selectedMinigame) return null;

    switch (selectedMinigame.id) {
      case 'eye-spy-psu':
      case 'circuit-builder':
      case 'lab-experiment':
      case 'word-puzzle':
      case 'business-strategy':
      case 'anatomy-quiz':
        // For now, all minigames use the Eye Spy PSU component
        // In a full implementation, each would have its own component
        return (
          <EyeSpyPSU
            onComplete={handleMinigameComplete}
            onExit={handleClose}
          />
        );
      default:
        return (
          <EyeSpyPSU
            onComplete={handleMinigameComplete}
            onExit={handleClose}
          />
        );
    }
  };

  return (
    <AnimatePresence mode="wait">
      {currentPhase === 'gacha' && (
        <MinigameGacha
          key="gacha"
          facultyType={facultyType}
          onMinigameSelected={handleMinigameSelected}
          onClose={onClose}
        />
      )}
      
      {currentPhase === 'minigame' && selectedMinigame && (
        <div key="minigame">
          {renderMinigame()}
        </div>
      )}
      
      {currentPhase === 'completed' && (
        <div key="completed">
          {/* Completion screen is handled by the parent component */}
        </div>
      )}
    </AnimatePresence>
  );
}