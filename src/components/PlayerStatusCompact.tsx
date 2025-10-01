'use client';

import { Player } from '../lib/types';

interface PlayerStatusCompactProps {
  player: Player;
  isCurrentPlayer?: boolean;
}

export default function PlayerStatusCompact({ player, isCurrentPlayer = false }: PlayerStatusCompactProps) {
  const getStatColor = (value: number, max: number = 5) => {
    const percentage = value / max;
    if (percentage <= 0.4) return 'bg-green-500';
    if (percentage <= 0.7) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getStatIcon = (statName: string) => {
    switch (statName) {
      case 'hunger': return '🍽️';
      case 'stress': return '😰';
      case 'sleepiness': return '😴';
      default: return '📊';
    }
  };

  const StatBar = ({ value, max = 5, icon }: { value: number; max?: number; icon: string }) => (
    <div className="mb-1">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-700 flex items-center gap-1">
          <span>{icon}</span>
        </span>
        <span className="text-xs text-gray-600">
          {value}/{max}
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${getStatColor(value, max)}`}
          style={{ width: `${(value / max) * 100}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className={`bg-white rounded-lg p-3 shadow-md border-2 ${
      isCurrentPlayer ? 'border-primary-500 ring-2 ring-primary-200' : 'border-gray-200'
    }`}>
      <div className="flex items-center gap-2 mb-2">
        <div 
          className="w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-xs"
          style={{ backgroundColor: player.color }}
        >
          {player.name.charAt(0).toUpperCase()}
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-semibold text-gray-800">{player.name}</h4>
          <p className="text-xs text-gray-600">{player.universityLifePoints} pts</p>
        </div>
        {isCurrentPlayer && (
          <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full font-medium">
            Current
          </span>
        )}
      </div>
      
      <div className="space-y-1">
        <StatBar value={player.stats.hunger} icon={getStatIcon('hunger')} />
        <StatBar value={player.stats.stress} icon={getStatIcon('stress')} />
        <StatBar value={player.stats.sleepiness} icon={getStatIcon('sleepiness')} />
      </div>
    </div>
  );
}