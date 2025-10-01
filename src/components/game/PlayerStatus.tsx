'use client';

import { useState, useEffect } from 'react';
import { Player, Buff, Debuff } from '../../lib/types';
import AnimatedButton from '../ui/AnimatedButton';

interface PlayerStatusProps {
  player: Player;
  showHungerIncrease?: boolean;
  onProceed: () => void;
}

export default function PlayerStatus({ 
  player, 
  showHungerIncrease = false, 
  onProceed 
}: PlayerStatusProps) {
  const [hungerAnimating, setHungerAnimating] = useState(false);

  useEffect(() => {
    if (showHungerIncrease) {
      setHungerAnimating(true);
      const timer = setTimeout(() => setHungerAnimating(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [showHungerIncrease]);

  const getStatColor = (value: number, max: number = 5) => {
    const percentage = value / max;
    if (percentage >= 0.8) return 'text-red-600 bg-red-100';
    if (percentage >= 0.6) return 'text-orange-600 bg-orange-100';
    if (percentage >= 0.4) return 'text-yellow-600 bg-yellow-100';
    return 'text-green-600 bg-green-100';
  };

  const getStatBars = (value: number, max: number = 5) => {
    return Array.from({ length: max }, (_, i) => (
      <div
        key={i}
        className={`w-6 h-2 rounded-full ${
          i < value ? 'bg-current' : 'bg-gray-200'
        }`}
      />
    ));
  };

  const renderBuff = (buff: Buff) => (
    <div key={buff.id} className="flex items-center gap-2 p-2 bg-green-50 rounded-lg border border-green-200">
      <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
        +
      </div>
      <div className="flex-1">
        <div className="font-medium text-green-800">{buff.name.en}</div>
        <div className="text-xs text-green-600">{buff.description.en}</div>
      </div>
      <div className="text-xs text-green-700 font-medium">
        {buff.turnsRemaining} turns
      </div>
    </div>
  );

  const renderDebuff = (debuff: Debuff) => (
    <div key={debuff.id} className="flex items-center gap-2 p-2 bg-red-50 rounded-lg border border-red-200">
      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
        -
      </div>
      <div className="flex-1">
        <div className="font-medium text-red-800">{debuff.name.en}</div>
        <div className="text-xs text-red-600">{debuff.description.en}</div>
      </div>
      <div className="text-xs text-red-700 font-medium">
        {debuff.turnsRemaining} turns
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Player Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg"
              style={{ backgroundColor: player.color }}
            >
              {player.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{player.name}</h1>
              <p className="text-gray-600">Your Turn</p>
            </div>
          </div>
        </div>

        {/* Stats Display */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Student Life Stats
          </h2>
          
          <div className="space-y-4">
            {/* Hunger */}
            <div className={`p-4 rounded-lg transition-all duration-500 ${
              hungerAnimating ? 'bg-red-100 scale-105' : getStatColor(player.stats.hunger).split(' ')[1]
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🍽️</span>
                  <span className={`font-semibold ${getStatColor(player.stats.hunger).split(' ')[0]}`}>
                    Hunger
                  </span>
                  {hungerAnimating && (
                    <span className="text-red-600 font-bold animate-pulse">+1</span>
                  )}
                </div>
                <span className={`font-bold ${getStatColor(player.stats.hunger).split(' ')[0]}`}>
                  {player.stats.hunger}/5
                </span>
              </div>
              <div className="flex gap-1">
                {getStatBars(player.stats.hunger)}
              </div>
              {player.stats.hunger >= 5 && (
                <div className="text-xs text-red-600 mt-1 font-medium">
                  ⚠️ Too hungry! Dice rolls are halved
                </div>
              )}
            </div>

            {/* Stress */}
            <div className={`p-4 rounded-lg ${getStatColor(player.stats.stress)}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">😰</span>
                  <span className="font-semibold">Stress</span>
                </div>
                <span className="font-bold">{player.stats.stress}/5</span>
              </div>
              <div className="flex gap-1">
                {getStatBars(player.stats.stress)}
              </div>
              {player.stats.stress > 0 && (
                <div className="text-xs mt-1 font-medium">
                  Minigame scores reduced by {Math.min(50, player.stats.stress * 10)}%
                </div>
              )}
            </div>

            {/* Sleepiness */}
            <div className={`p-4 rounded-lg ${getStatColor(player.stats.sleepiness)}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">😴</span>
                  <span className="font-semibold">Sleepiness</span>
                </div>
                <span className="font-bold">{player.stats.sleepiness}/5</span>
              </div>
              <div className="flex gap-1">
                {getStatBars(player.stats.sleepiness)}
              </div>
              {player.stats.sleepiness >= 5 && (
                <div className="text-xs text-blue-600 mt-1 font-medium">
                  ⚠️ Too sleepy! Will skip next 2 turns
                </div>
              )}
            </div>
          </div>
        </div>

        {/* University Life Points */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🏆</span>
              <div>
                <h3 className="text-lg font-semibold text-gray-800">University Life Points</h3>
                <p className="text-sm text-gray-600">Your current score</p>
              </div>
            </div>
            <div className="text-3xl font-bold text-primary-600">
              {player.universityLifePoints}
            </div>
          </div>
        </div>

        {/* Active Effects */}
        {(player.buffs.length > 0 || player.debuffs.length > 0) && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Active Effects
            </h2>
            
            <div className="space-y-3">
              {player.buffs.map(renderBuff)}
              {player.debuffs.map(renderDebuff)}
            </div>
          </div>
        )}

        {/* Missions Progress */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Mission Progress
          </h2>
          
          <div className="space-y-3">
            {player.missions.map((mission, index) => (
              <div key={index} className={`p-3 rounded-lg border-2 ${
                mission.completed 
                  ? 'bg-green-50 border-green-200' 
                  : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${
                      mission.type === 'own_faculty' ? 'bg-blue-500' :
                      mission.type === 'different_faculty' ? 'bg-green-500' : 'bg-purple-500'
                    }`}></div>
                    <div>
                      <div className="font-medium text-gray-800">
                        {mission.type === 'own_faculty' && 'Visit Your Faculty'}
                        {mission.type === 'different_faculty' && 'Visit Different Faculty'}
                        {mission.type === 'landmark' && 'Visit Campus Landmark'}
                      </div>
                      <div className="text-sm text-gray-600 capitalize">
                        Target: {mission.locationId.replace('_', ' ')}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {mission.completed ? (
                      <span className="text-green-600 font-bold">✓ Complete</span>
                    ) : (
                      <span className="text-gray-500">Incomplete</span>
                    )}
                    <span className="text-sm font-semibold text-green-600">+50 pts</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Proceed Button */}
        <div className="text-center">
          <AnimatedButton
            onClick={onProceed}
            variant="primary"
            size="lg"
            className="font-semibold"
          >
            🎲 Roll Dice
          </AnimatedButton>
        </div>
      </div>
    </div>
  );
}