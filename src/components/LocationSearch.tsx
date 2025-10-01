'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BoardLocation } from '../lib/dataLoader';

interface LocationSearchProps {
  availableLocations: BoardLocation[];
  diceRoll: number;
  playerName: string;
  playerColor: string;
  currentPosition: number;
  onLocationSelect: (locationId: string) => void;
  onShowRules: () => void;
}

interface LocationTypeInfo {
  icon: string;
  color: string;
  description: { th: string; en: string };
}

const locationTypes: Record<string, LocationTypeInfo> = {
  faculty: { icon: '🏛️', color: '#3B82F6', description: { th: 'คณะต่างๆ', en: 'Faculties' } },
  canteen: { icon: '🍽️', color: '#EC4899', description: { th: 'โรงอาหาร', en: 'Canteens' } },
  restaurant: { icon: '🍽️', color: '#EC4899', description: { th: 'ร้านอาหาร', en: 'Restaurants' } },
  coffee_shop: { icon: '☕', color: '#EC4899', description: { th: 'คาเฟ่', en: 'Coffee Shops' } },
  park: { icon: '🌳', color: '#10B981', description: { th: 'สวนสาธารณะ', en: 'Parks' } },
  student_union: { icon: '🏢', color: '#10B981', description: { th: 'อาคารกิจกรรมนักศึกษา', en: 'Student Union' } },
  dorm: { icon: '🏠', color: '#8B5CF6', description: { th: 'หอพัก', en: 'Dormitories' } },
  library: { icon: '📚', color: '#8B5CF6', description: { th: 'ห้องสมุด', en: 'Libraries' } },
  bus_stop: { icon: '🚌', color: '#6B7280', description: { th: 'ป้ายรถเมล์', en: 'Bus Stops' } },
  landmark: { icon: '🗼', color: '#F59E0B', description: { th: 'สถานที่สำคัญ', en: 'Landmarks' } },
  minigame: { icon: '🎮', color: '#F97316', description: { th: 'เกมส์', en: 'Minigames' } },
  random_event: { icon: '🎲', color: '#EF4444', description: { th: 'เหตุการณ์สุ่ม', en: 'Random Events' } },
  normal: { icon: '📍', color: '#9CA3AF', description: { th: 'ทางเดินธรรมดา', en: 'Normal Path' } }
};

const categories = [
  { value: 'all', label: 'All Locations', icon: '🗺️' },
  { value: 'faculty', label: 'Faculties', icon: '🏛️' },
  { value: 'food', label: 'Food & Drink', icon: '🍽️' },
  { value: 'study', label: 'Study Areas', icon: '📚' },
  { value: 'recreation', label: 'Recreation', icon: '🌳' },
  { value: 'transport', label: 'Transport', icon: '🚌' },
  { value: 'minigame', label: 'Minigames', icon: '🎮' },
  { value: 'event', label: 'Events', icon: '🎲' }
];

export default function LocationSearch({
  availableLocations,
  diceRoll,
  playerName,
  playerColor,
  currentPosition,
  onLocationSelect,
  onShowRules
}: LocationSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedCard, setExpandedCard] = useState<string | null>(null);
  const [filteredLocations, setFilteredLocations] = useState(availableLocations);

  useEffect(() => {
    let filtered = availableLocations;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(location =>
        location.name.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        location.name.th.includes(searchTerm)
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      const categoryGroups: Record<string, string[]> = {
        'food': ['canteen', 'restaurant', 'coffee_shop'],
        'study': ['library', 'dorm'],
        'recreation': ['park', 'student_union'],
        'transport': ['bus_stop']
      };

      if (categoryGroups[selectedCategory]) {
        filtered = filtered.filter(location =>
          categoryGroups[selectedCategory].includes(location.type)
        );
      } else {
        filtered = filtered.filter(location => location.type === selectedCategory);
      }
    }

    setFilteredLocations(filtered);
  }, [availableLocations, searchTerm, selectedCategory]);

  const getDistance = (location: BoardLocation) => {
    const distance = Math.abs(location.position - currentPosition);
    return Math.min(distance, 40 - distance);
  };

  const getEffectDescription = (effect: string) => {
    const effects: Record<string, string> = {
      'reduce_hunger': '🍽️ Reduces hunger',
      'reduce_stress': '😌 Reduces stress',
      'reduce_sleepiness': '😴 Reduces sleepiness',
      'minigame_trigger': '🎮 Triggers minigame',
      'bus_pass_buff': '🚌 Grants bus pass',
      'double_dice_next_turn': '🎲 Double dice next turn',
      'random_event_trigger': '🎲 Random event'
    };
    return effects[effect] || effect;
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 100%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 0%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
              'radial-gradient(circle at 0% 100%, rgba(99, 102, 241, 0.3) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-white/10 backdrop-blur-lg border-b border-white/20"
        >
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div className="flex items-center gap-4">
              <div 
                className="w-6 h-6 rounded-full border-2 border-white"
                style={{ backgroundColor: playerColor }}
              />
              <div>
                <h1 className="text-2xl font-bold text-white">{playerName}</h1>
                <p className="text-white/70">Choose your destination (Range: {diceRoll})</p>
              </div>
            </div>
            <motion.button
              onClick={onShowRules}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full backdrop-blur-sm border border-white/30 transition-all duration-200"
            >
              📋 Rules
            </motion.button>
          </div>
        </motion.div>

        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-6 bg-white/5 backdrop-blur-sm border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <motion.input
                type="text"
                placeholder="🔍 Search locations... (English or Thai)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent text-lg"
                whileFocus={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 text-xl">
                🔍
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <motion.button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 backdrop-blur-sm border ${
                    selectedCategory === category.value
                      ? 'bg-white text-gray-800 border-white'
                      : 'bg-white/10 text-white border-white/30 hover:bg-white/20'
                  }`}
                >
                  {category.icon} {category.label}
                </motion.button>
              ))}
            </div>

            {/* Results Count */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-white/70 text-sm"
            >
              Found {filteredLocations.length} location{filteredLocations.length !== 1 ? 's' : ''} within range
            </motion.p>
          </div>
        </motion.div>

        {/* Locations Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto">
            {filteredLocations.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold text-white mb-2">No locations found</h3>
                <p className="text-white/70">Try adjusting your search or category filter</p>
              </motion.div>
            ) : (
              <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <AnimatePresence>
                  {filteredLocations.map((location, index) => {
                    const distance = getDistance(location);
                    const typeInfo = locationTypes[location.type];
                    const isExpanded = expandedCard === location.id;

                    return (
                      <motion.div
                        key={location.id}
                        layout
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -50 }}
                        transition={{ delay: index * 0.1 }}
                        className={`bg-white/10 backdrop-blur-lg rounded-2xl border border-white/20 overflow-hidden cursor-pointer transition-all duration-300 ${
                          isExpanded ? 'col-span-full' : ''
                        }`}
                        whileHover={{ scale: 1.02, y: -5 }}
                        onClick={() => setExpandedCard(isExpanded ? null : location.id)}
                      >
                        <div className="p-6">
                          {/* Header */}
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl text-white"
                                style={{ backgroundColor: typeInfo?.color }}
                              >
                                {typeInfo?.icon}
                              </div>
                              <div>
                                <h3 className="text-xl font-bold text-white">{location.name.en}</h3>
                                <p className="text-white/70 text-sm">{location.name.th}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm font-medium mb-2">
                                ✓ In Range
                              </div>
                              <p className="text-white/60 text-xs">Distance: {distance}</p>
                            </div>
                          </div>

                          {/* Type Badge */}
                          <div className="flex items-center gap-2 mb-4">
                            <span
                              className="px-3 py-1 rounded-full text-white text-sm font-medium"
                              style={{ backgroundColor: typeInfo?.color }}
                            >
                              {location.type.replace('_', ' ').toUpperCase()}
                            </span>
                            {location.isSpecial && (
                              <span className="bg-yellow-500/20 text-yellow-300 px-3 py-1 rounded-full text-sm font-medium">
                                ⭐ Special
                              </span>
                            )}
                          </div>

                          {/* Description */}
                          {location.description && (
                            <p className="text-white/80 text-sm mb-4 leading-relaxed">
                              {location.description.en}
                            </p>
                          )}

                          {/* Effects */}
                          {location.effects && location.effects.length > 0 && (
                            <div className="mb-4">
                              <h4 className="text-white font-medium text-sm mb-2">Effects:</h4>
                              <div className="flex flex-wrap gap-2">
                                {location.effects.map((effect, idx) => (
                                  <span
                                    key={idx}
                                    className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded text-xs"
                                  >
                                    {getEffectDescription(effect)}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Expanded Content */}
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="border-t border-white/20 pt-4 mt-4"
                              >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                  <div>
                                    <h4 className="text-white font-bold mb-3">📍 Location Details</h4>
                                    <div className="space-y-2 text-sm">
                                      <div className="flex justify-between">
                                        <span className="text-white/70">Position:</span>
                                        <span className="text-white">#{location.position}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-white/70">Type:</span>
                                        <span className="text-white">{typeInfo?.description.en}</span>
                                      </div>
                                      <div className="flex justify-between">
                                        <span className="text-white/70">Distance:</span>
                                        <span className="text-white">{distance} spaces</span>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <h4 className="text-white font-bold mb-3">🎯 What You'll Get</h4>
                                    <div className="space-y-2 text-sm text-white/80">
                                      {location.effects?.includes('reduce_hunger') && (
                                        <div>• Restore hunger levels</div>
                                      )}
                                      {location.effects?.includes('reduce_stress') && (
                                        <div>• Reduce stress and relax</div>
                                      )}
                                      {location.effects?.includes('reduce_sleepiness') && (
                                        <div>• Get some rest</div>
                                      )}
                                      {location.effects?.includes('minigame_trigger') && (
                                        <div>• Play fun minigames</div>
                                      )}
                                      {location.effects?.includes('bus_pass_buff') && (
                                        <div>• Get bus pass for next turn</div>
                                      )}
                                      <div>• Earn University Life Points</div>
                                    </div>
                                  </div>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          {/* Action Button */}
                          <motion.button
                            onClick={(e) => {
                              e.stopPropagation();
                              onLocationSelect(location.id);
                            }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full mt-4 bg-white text-gray-800 py-3 rounded-xl font-bold hover:bg-white/90 transition-all duration-200"
                          >
                            🚀 Go Here
                          </motion.button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}