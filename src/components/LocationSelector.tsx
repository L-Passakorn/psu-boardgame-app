'use client';

import React, { useState, useEffect } from 'react';
import { useGame } from '@/hooks/useGame';
import CategorySelection from '@/components/CategorySelection';
import CategoryLocationList from '@/components/CategoryLocationList';
import PlayerStatus from '@/components/PlayerStatus';
import DiceRoller from '@/components/DiceRoller';
import TurnSummary from '@/components/TurnSummary';

// Simple location interface that matches what gameStore returns
interface SimpleLocation {
  id: string;
  name: { en: string; th: string };
  position: number;
  type: string;
  effects: string[];
  isSpecial: boolean;
}

interface LocationSelectorProps {
  onLocationSelected: (locationId: string) => void;
  onTurnComplete: () => void;
}

export default function LocationSelector({ onLocationSelected, onTurnComplete }: LocationSelectorProps) {
  const { currentPlayer, getAvailableLocations, movePlayerToLocation, awardDicePoints } = useGame();
  const [allLocations, setAllLocations] = useState<SimpleLocation[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [diceResult, setDiceResult] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [phase, setPhase] = useState<'status' | 'dice' | 'category' | 'location' | 'summary'>('status');
  const [pointsEarned, setPointsEarned] = useState(0);
  const [locationVisited, setLocationVisited] = useState<string>('');
  const [visitedLocationId, setVisitedLocationId] = useState<string>('');
  const [visitedLocationType, setVisitedLocationType] = useState<string>('');

  useEffect(() => {
    // Load all locations when component mounts
    if (currentPlayer) {
      const locations = getAvailableLocations(currentPlayer.id, 6); // Get all locations
      setAllLocations(locations);
    }
  }, [currentPlayer, getAvailableLocations]);

  const handleStatusContinue = () => {
    setPhase('dice');
  };

  const handleStartRoll = () => {
    setIsRolling(true);
  };

  const handleDiceRollComplete = (result: number) => {
    setDiceResult(result);
    setIsRolling(false);
    
    // Award dice points to current player and track them
    if (currentPlayer) {
      const dicePoints = result * 10;
      awardDicePoints(currentPlayer.id, result);
      setPointsEarned(dicePoints); // Start tracking points from dice roll
    }
    
    setPhase('category');
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    
    // If normal path is selected, skip directly to summary
    if (category === 'normal') {
      handleNormalPathSelection();
    } else {
      setPhase('location');
    }
  };

  const handleNormalPathSelection = () => {
    if (currentPlayer) {
      // Move player to normal path (this will award the points in the game store)
      movePlayerToLocation(currentPlayer.id, 'normal_path');
      onLocationSelected('normal_path');
      
      // Track points for display (400 points from normal path)
      const normalPathPoints = 400;
      setPointsEarned(prev => prev + normalPathPoints);
      setLocationVisited('Normal Campus Path - No special effects');
      setVisitedLocationId('normal_path');
      setVisitedLocationType('normal');
      
      setPhase('summary');
    }
  };

  const handleLocationSelect = (location: SimpleLocation) => {
    if (currentPlayer) {
      movePlayerToLocation(currentPlayer.id, location.id);
      onLocationSelected(location.id);
      
      // Add location points to existing dice points
      const locationPoints = 400; // Base location points
      setPointsEarned(prev => prev + locationPoints);
      setLocationVisited(location.name.en);
      setVisitedLocationId(location.id);
      setVisitedLocationType(location.type);
      
      // Go to summary instead of completing turn immediately
      setPhase('summary');
    }
  };

  const handleSummaryContinue = () => {
    onTurnComplete();
  };

  const handleBackToCategories = () => {
    setSelectedCategory(null);
    setPhase('category');
  };

  if (!currentPlayer) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Loading player data...
        </p>
      </div>
    );
  }

  return (
    <div>
      {phase === 'status' && (
        <PlayerStatus
          player={currentPlayer}
          onContinue={handleStatusContinue}
        />
      )}

      {phase === 'dice' && (
        <DiceRoller
          onRollComplete={handleDiceRollComplete}
          playerName={currentPlayer.name}
          playerColor={currentPlayer.color}
          isRolling={isRolling}
          onStartRoll={handleStartRoll}
        />
      )}

      {phase === 'category' && (
        <CategorySelection
          diceRoll={diceResult || 1}
          playerName={currentPlayer.name}
          playerColor={currentPlayer.color}
          onCategorySelect={handleCategorySelect}
        />
      )}

      {phase === 'location' && selectedCategory && (
        <CategoryLocationList
          category={selectedCategory}
          locations={allLocations}
          onLocationSelect={handleLocationSelect}
          onBack={handleBackToCategories}
          language="en"
        />
      )}

      {phase === 'summary' && (
        <TurnSummary
          player={currentPlayer}
          onContinue={handleSummaryContinue}
          pointsEarned={pointsEarned}
          locationVisited={locationVisited}
          locationId={visitedLocationId}
          locationType={visitedLocationType}
        />
      )}
    </div>
  );
}