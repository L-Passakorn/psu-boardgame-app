'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGame } from '../../hooks/useGame';

interface PlayerSetup {
  name: string;
  color: string;
}

const AVAILABLE_COLORS = [
  { id: 'red', name: 'Red', class: 'bg-red-500', textClass: 'text-red-700' },
  { id: 'blue', name: 'Blue', class: 'bg-blue-500', textClass: 'text-blue-700' },
  { id: 'green', name: 'Green', class: 'bg-green-500', textClass: 'text-green-700' },
  { id: 'yellow', name: 'Yellow', class: 'bg-yellow-500', textClass: 'text-yellow-700' },
  { id: 'purple', name: 'Purple', class: 'bg-purple-500', textClass: 'text-purple-700' },
  { id: 'pink', name: 'Pink', class: 'bg-pink-500', textClass: 'text-pink-700' },
  { id: 'orange', name: 'Orange', class: 'bg-orange-500', textClass: 'text-orange-700' },
  { id: 'teal', name: 'Teal', class: 'bg-teal-500', textClass: 'text-teal-700' },
];

export default function GameSetup() {
  const router = useRouter();
  const { initializeGame } = useGame();
  
  const [players, setPlayers] = useState<PlayerSetup[]>([
    { name: '', color: 'red' },
    { name: '', color: 'blue' },
    { name: '', color: 'green' },
    { name: '', color: 'yellow' }
  ]);
  const [totalTurns, setTotalTurns] = useState(15);
  const [errors, setErrors] = useState<string[]>([]);

  const addPlayer = () => {
    if (players.length < 8) {
      const usedColors = players.map(p => p.color);
      const availableColor = AVAILABLE_COLORS.find(c => !usedColors.includes(c.id))?.id || 'red';
      
      setPlayers([...players, { name: '', color: availableColor }]);
    }
  };

  const removePlayer = (index: number) => {
    if (players.length > 2) {
      setPlayers(players.filter((_, i) => i !== index));
    }
  };

  const updatePlayer = (index: number, field: keyof PlayerSetup, value: string) => {
    const updatedPlayers = [...players];
    updatedPlayers[index] = { ...updatedPlayers[index], [field]: value };
    setPlayers(updatedPlayers);
  };

  const validateSetup = (): string[] => {
    const validationErrors: string[] = [];

    // Check minimum players
    if (players.length < 2) {
      validationErrors.push('Minimum 2 players required');
    }

    // Check maximum players
    if (players.length > 8) {
      validationErrors.push('Maximum 8 players allowed');
    }

    // Check for empty names
    const emptyNames = players.some(p => !p.name.trim());
    if (emptyNames) {
      validationErrors.push('All players must have names');
    }

    // Check for duplicate names
    const names = players.map(p => p.name.trim().toLowerCase());
    const uniqueNames = new Set(names);
    if (names.length !== uniqueNames.size) {
      validationErrors.push('Player names must be unique');
    }

    // Check for duplicate colors
    const colors = players.map(p => p.color);
    const uniqueColors = new Set(colors);
    if (colors.length !== uniqueColors.size) {
      validationErrors.push('Each player must have a different color');
    }

    // Check turn count
    if (![10, 15, 20].includes(totalTurns)) {
      validationErrors.push('Total turns must be 10, 15, or 20');
    }

    return validationErrors;
  };

  const handleStartGame = () => {
    const validationErrors = validateSetup();
    
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Clear errors and start game
    setErrors([]);
    
    const validPlayers = players.filter(p => p.name.trim());
    initializeGame(validPlayers, totalTurns);
    
    // Navigate to game page
    router.push('/game');
  };

  const getAvailableColors = (currentIndex: number) => {
    const usedColors = players
      .map((p, i) => i !== currentIndex ? p.color : null)
      .filter(Boolean);
    
    return AVAILABLE_COLORS.filter(color => !usedColors.includes(color.id));
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-700 mb-2">
            Game Setup
          </h1>
          <p className="text-gray-600">
            Configure players and game settings (4 players recommended)
          </p>
        </div>

        {/* Error Messages */}
        {errors.length > 0 && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            <ul className="list-disc list-inside">
              {errors.map((error, index) => (
                <li key={index}>{error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Player Setup */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Players ({players.length}/8)
          </h2>
          
          <div className="space-y-4">
            {players.map((player, index) => (
              <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Player {index + 1} Name
                  </label>
                  <input
                    type="text"
                    value={player.name}
                    onChange={(e) => updatePlayer(index, 'name', e.target.value)}
                    placeholder={`Enter player ${index + 1} name`}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    maxLength={20}
                  />
                </div>
                
                <div className="w-32">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Color
                  </label>
                  <select
                    value={player.color}
                    onChange={(e) => updatePlayer(index, 'color', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {getAvailableColors(index).map(color => (
                      <option key={color.id} value={color.id}>
                        {color.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full ${AVAILABLE_COLORS.find(c => c.id === player.color)?.class}`}></div>
                  
                  {players.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removePlayer(index)}
                      className="text-red-600 hover:text-red-800 p-1"
                      title="Remove player"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {players.length < 8 && (
            <button
              type="button"
              onClick={addPlayer}
              className="mt-4 btn-secondary w-full py-3"
            >
              + Add Player
            </button>
          )}
        </div>

        {/* Game Settings */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Game Settings
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Game Length
              </label>
              <select
                value={totalTurns}
                onChange={(e) => setTotalTurns(parseInt(e.target.value))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value={10}>10 turns (Quick)</option>
                <option value={15}>15 turns (Normal)</option>
                <option value={20}>20 turns (Long)</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Choose your preferred game length. Normal (15 turns) is recommended for first-time players.
              </p>
            </div>
          </div>
        </div>

        {/* Campus Preview */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🏛️ Explore PSU Hat Yai Campus
          </h2>
          <p className="text-gray-600 mb-4">
            Get familiar with the campus locations you'll be visiting during the game:
          </p>
          
          {/* Featured Locations Preview */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
            {[
              { id: 'engineering', name: { en: 'Faculty of Engineering', th: 'คณะวิศวกรรมศาสตร์' }, type: 'faculty' },
              { id: 'central_canteen', name: { en: 'Central Canteen', th: 'โรงอาหารกลาง' }, type: 'canteen' },
              { id: 'clock_tower', name: { en: 'Clock Tower', th: 'หอนาฬิกา' }, type: 'landmark' },
              { id: 'main_library', name: { en: 'Main Library', th: 'ห้องสมุดกลาง' }, type: 'library' }
            ].map((location) => (
              <div key={location.id} className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 flex flex-col items-center justify-center text-white text-center p-2">
                  <div className="text-2xl mb-1">
                    {location.type === 'faculty' ? '🏛️' : 
                     location.type === 'canteen' ? '🍽️' : 
                     location.type === 'landmark' ? '🗼' : '📚'}
                  </div>
                  <p className="text-xs font-medium leading-tight">
                    {location.name.en}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-xs text-gray-500 text-center">
            Click on location cards during the game to see detailed campus images
          </p>
        </div>

        {/* Mission Preview */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🎯 Mission Assignment Preview
          </h2>
          <p className="text-gray-600 mb-4">
            Each player will receive 3 unique missions:
          </p>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              Visit your assigned faculty building
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Visit a different faculty building
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
              Visit a campus landmark
            </li>
          </ul>
          <p className="text-xs text-gray-500 mt-3">
            Complete missions to earn bonus University Life Points!
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            type="button"
            onClick={() => router.push('/')}
            className="btn-secondary flex-1 py-4 text-lg"
          >
            ← Back to Menu
          </button>
          <button
            type="button"
            onClick={handleStartGame}
            className="btn-primary flex-1 py-4 text-lg font-semibold"
          >
            🚀 Start Game
          </button>
        </div>
      </div>
    </main>
  );
}