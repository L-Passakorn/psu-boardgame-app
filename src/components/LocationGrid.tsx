'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { getLocationImageUrl, handleImageError } from '../lib/imageUtils';

interface Location {
  id: string;
  name: { th: string; en: string };
  type: string;
  position: number;
  effects: string[];
  isSpecial: boolean;
  description: { th: string; en: string };
  image: string;
}

interface LocationGridProps {
  category: string;
  locations: Location[];
  playerName: string;
  playerColor: string;
  onLocationSelect: (locationId: string) => void;
  onBack: () => void;
}

export default function LocationGrid({
  category,
  locations,
  playerName,
  playerColor,
  onLocationSelect,
  onBack,
}: LocationGridProps) {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);

  const getCategoryInfo = (category: string) => {
    const categoryMap: { [key: string]: { name: string; icon: string; color: string } } = {
      faculty: { name: 'Faculties', icon: '🏛️', color: '#3B82F6' },
      food: { name: 'Food Places', icon: '🍽️', color: '#EC4899' },
      dorm: { name: 'Dormitories', icon: '🏠', color: '#8B5CF6' },
      library: { name: 'Libraries', icon: '📚', color: '#059669' },
      landmark: { name: 'Landmarks', icon: '🗼', color: '#F59E0B' },
      park: { name: 'Parks & Recreation', icon: '🌳', color: '#10B981' },
      gate: { name: 'Campus Gates', icon: '🚌', color: '#6B7280' },
      random_event: { name: 'Random Events', icon: '🎲', color: '#EF4444' },
    };
    return categoryMap[category] || { name: 'Locations', icon: '📍', color: '#6B7280' };
  };

  const categoryInfo = getCategoryInfo(category);

  const getEffectDescription = (effects: string[]) => {
    const effectMap: { [key: string]: string } = {
      minigame_trigger: '🎮 Triggers minigame',
      reduce_hunger: '🍽️ Reduces hunger',
      reduce_stress: '😌 Reduces stress',
      reduce_sleepiness: '😴 Reduces sleepiness',
      double_dice_next_turn: '🎲 Double dice next turn',
      bus_pass_buff: '🚌 Provides bus pass',
      random_event_trigger: '🎲 Random event',
    };
    return effects.map(effect => effectMap[effect] || effect).join(', ');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-3xl">{categoryInfo.icon}</span>
                <h1 className="text-3xl font-bold text-white">{categoryInfo.name}</h1>
              </div>
              <p className="text-white/80">Choose a location to visit</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: playerColor }}
            >
              {playerName.charAt(0).toUpperCase()}
            </div>
            <span className="text-white font-medium">{playerName}</span>
          </div>
        </motion.div>

        {/* Location Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group"
              onClick={() => setSelectedLocation(location)}
            >
              {/* Location Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getLocationImageUrl(location.image, location.name.en)}
                  alt={location.name.en}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => handleImageError(e, location.name.en)}
                />
                {location.isSpecial && (
                  <div className="absolute top-3 right-3 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                    ⭐ Special
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-white font-bold text-lg mb-1">{location.name.en}</h3>
                  <p className="text-white/80 text-sm">{location.description.en}</p>
                </div>
              </div>

              {/* Location Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-gray-600">Position {location.position}</span>
                  <div
                    className="px-2 py-1 rounded-full text-xs font-bold text-white"
                    style={{ backgroundColor: categoryInfo.color }}
                  >
                    {location.type.replace('_', ' ')}
                  </div>
                </div>

                {/* Effects */}
                {location.effects.length > 0 && (
                  <div className="mb-3">
                    <p className="text-xs text-gray-500 mb-1">Effects:</p>
                    <p className="text-sm text-gray-700">{getEffectDescription(location.effects)}</p>
                  </div>
                )}

                {/* Select Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onLocationSelect(location.id);
                  }}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors"
                >
                  Visit Location
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Location Detail Modal */}
        {selectedLocation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedLocation(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-2xl max-w-md w-full overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-64">
                <img
                  src={getLocationImageUrl(selectedLocation.image, selectedLocation.name.en)}
                  alt={selectedLocation.name.en}
                  className="w-full h-full object-cover"
                  onError={(e) => handleImageError(e, selectedLocation.name.en)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h2 className="text-white font-bold text-2xl mb-2">{selectedLocation.name.en}</h2>
                  <p className="text-white/90">{selectedLocation.description.en}</p>
                </div>
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Location Effects:</h3>
                  <p className="text-gray-600">{getEffectDescription(selectedLocation.effects)}</p>
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedLocation(null)}
                    className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => {
                      onLocationSelect(selectedLocation.id);
                      setSelectedLocation(null);
                    }}
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-colors"
                  >
                    Visit Location
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}