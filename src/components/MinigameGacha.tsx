'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useGameStore } from '@/stores/gameStore';

interface MinigameGachaProps {
  facultyType: string;
  onMinigameSelected: (minigame: MinigameItem) => void;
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

export default function MinigameGacha({ facultyType, onMinigameSelected, onClose }: MinigameGachaProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [selectedMinigame, setSelectedMinigame] = useState<MinigameItem | null>(null);
  const [gachaItems, setGachaItems] = useState<MinigameItem[]>([]);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Faculty-specific minigames with rarity system
  const facultyMinigames: Record<string, MinigameItem[]> = {
    engineering: [
      {
        id: 'circuit-builder',
        name: 'Circuit Builder',
        description: 'Build electrical circuits to solve problems',
        faculty: 'engineering',
        rarity: 'common',
        icon: '⚡',
        color: '#3B82F6'
      },
      {
        id: 'code-debug',
        name: 'Code Debugger',
        description: 'Find and fix programming errors',
        faculty: 'engineering',
        rarity: 'rare',
        icon: '🐛',
        color: '#8B5CF6'
      },
      {
        id: 'robot-control',
        name: 'Robot Controller',
        description: 'Program robots to complete tasks',
        faculty: 'engineering',
        rarity: 'epic',
        icon: '🤖',
        color: '#F59E0B'
      }
    ],
    science: [
      {
        id: 'lab-experiment',
        name: 'Lab Experiment',
        description: 'Conduct virtual chemistry experiments',
        faculty: 'science',
        rarity: 'common',
        icon: '🧪',
        color: '#10B981'
      },
      {
        id: 'dna-sequence',
        name: 'DNA Sequencer',
        description: 'Analyze genetic sequences',
        faculty: 'science',
        rarity: 'rare',
        icon: '🧬',
        color: '#8B5CF6'
      },
      {
        id: 'space-mission',
        name: 'Space Mission',
        description: 'Plan interplanetary missions',
        faculty: 'science',
        rarity: 'legendary',
        icon: '🚀',
        color: '#EF4444'
      }
    ],
    liberal_arts: [
      {
        id: 'word-puzzle',
        name: 'Word Puzzle',
        description: 'Solve linguistic challenges',
        faculty: 'liberal_arts',
        rarity: 'common',
        icon: '📝',
        color: '#3B82F6'
      },
      {
        id: 'cultural-quiz',
        name: 'Cultural Quiz',
        description: 'Test your cultural knowledge',
        faculty: 'liberal_arts',
        rarity: 'rare',
        icon: '🎭',
        color: '#8B5CF6'
      }
    ],
    management: [
      {
        id: 'business-strategy',
        name: 'Business Strategy',
        description: 'Make strategic business decisions',
        faculty: 'management',
        rarity: 'common',
        icon: '📊',
        color: '#10B981'
      },
      {
        id: 'market-analysis',
        name: 'Market Analysis',
        description: 'Analyze market trends and data',
        faculty: 'management',
        rarity: 'epic',
        icon: '📈',
        color: '#F59E0B'
      }
    ],
    medicine: [
      {
        id: 'anatomy-quiz',
        name: 'Anatomy Quiz',
        description: 'Identify body parts and systems',
        faculty: 'medicine',
        rarity: 'common',
        icon: '🫀',
        color: '#EF4444'
      },
      {
        id: 'diagnosis-challenge',
        name: 'Diagnosis Challenge',
        description: 'Diagnose patient symptoms',
        faculty: 'medicine',
        rarity: 'legendary',
        icon: '🩺',
        color: '#EF4444'
      }
    ]
  };

  // Rarity colors and effects
  const rarityConfig = {
    common: { color: '#6B7280', glow: '#6B7280', probability: 0.6 },
    rare: { color: '#3B82F6', glow: '#3B82F6', probability: 0.25 },
    epic: { color: '#8B5CF6', glow: '#8B5CF6', probability: 0.12 },
    legendary: { color: '#F59E0B', glow: '#F59E0B', probability: 0.03 }
  };

  // Initialize gacha items based on faculty
  useEffect(() => {
    const availableMinigames = facultyMinigames[facultyType] || facultyMinigames.engineering;
    
    // Create weighted selection based on rarity
    const weightedItems: MinigameItem[] = [];
    availableMinigames.forEach(minigame => {
      const config = rarityConfig[minigame.rarity];
      const weight = Math.floor(config.probability * 100);
      for (let i = 0; i < weight; i++) {
        weightedItems.push(minigame);
      }
    });
    
    // Generate spinning items (more items for longer animation)
    const spinItems: MinigameItem[] = [];
    for (let i = 0; i < 20; i++) {
      const randomIndex = Math.floor(Math.random() * weightedItems.length);
      spinItems.push(weightedItems[randomIndex]);
    }
    
    setGachaItems(spinItems);
  }, [facultyType]);

  // Start gacha opening animation
  const startGacha = async () => {
    setIsOpening(true);
    
    // Spinning animation
    let currentIndex = 0;
    const spinDuration = 3000; // 3 seconds
    const spinInterval = 100; // Change item every 100ms
    const totalSpins = spinDuration / spinInterval;
    
    const spinTimer = setInterval(() => {
      currentIndex = (currentIndex + 1) % gachaItems.length;
      setCurrentItemIndex(currentIndex);
    }, spinInterval);
    
    // Gradually slow down the spinning
    setTimeout(() => {
      clearInterval(spinTimer);
      
      // Select final result
      const finalMinigame = gachaItems[currentIndex];
      setSelectedMinigame(finalMinigame);
      setShowResult(true);
      setIsOpening(false);
    }, spinDuration);
  };

  // Handle result confirmation
  const handleConfirm = () => {
    if (selectedMinigame) {
      onMinigameSelected(selectedMinigame);
    }
    onClose();
  };

  if (gachaItems.length === 0) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 max-w-md w-full mx-4 border border-gray-700"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 20 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.h2
              className="text-2xl font-bold text-white mb-2"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎁 Minigame Gacha
            </motion.h2>
            <p className="text-gray-300 text-sm">
              Faculty: {facultyType.charAt(0).toUpperCase() + facultyType.slice(1)}
            </p>
          </div>

          {/* Gacha Box */}
          <div className="relative mb-8">
            <motion.div
              className="w-48 h-48 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl border-4 border-yellow-300 shadow-2xl relative overflow-hidden"
              animate={isOpening ? {
                rotateY: [0, 360],
                scale: [1, 1.1, 1]
              } : {}}
              transition={{ duration: 0.5, repeat: isOpening ? Infinity : 0 }}
            >
              {/* Box shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"
                animate={isOpening ? {
                  opacity: [0.3, 0.7, 0.3]
                } : {}}
                transition={{ duration: 0.8, repeat: isOpening ? Infinity : 0 }}
              />
              
              {/* Current item display */}
              <div className="absolute inset-0 flex items-center justify-center">
                {!showResult ? (
                  <motion.div
                    key={currentItemIndex}
                    className="text-center"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.1 }}
                  >
                    <div className="text-6xl mb-2">
                      {gachaItems[currentItemIndex]?.icon || '❓'}
                    </div>
                    <div className="text-white text-sm font-medium px-2">
                      {gachaItems[currentItemIndex]?.name || 'Loading...'}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    className="text-center"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", damping: 15 }}
                  >
                    <motion.div
                      className="text-6xl mb-2"
                      animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0]
                      }}
                      transition={{ duration: 0.6, repeat: 2 }}
                    >
                      {selectedMinigame?.icon}
                    </motion.div>
                    <div
                      className="text-white text-sm font-bold px-2"
                      style={{ color: rarityConfig[selectedMinigame?.rarity || 'common'].color }}
                    >
                      {selectedMinigame?.name}
                    </div>
                  </motion.div>
                )}
              </div>
              
              {/* Rarity glow effect */}
              {showResult && selectedMinigame && (
                <motion.div
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    boxShadow: `0 0 30px ${rarityConfig[selectedMinigame.rarity].glow}`,
                    border: `2px solid ${rarityConfig[selectedMinigame.rarity].color}`
                  }}
                  animate={{
                    opacity: [0.5, 1, 0.5]
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
              )}
            </motion.div>
            
            {/* Particles effect */}
            {showResult && (
              <div className="absolute inset-0 pointer-events-none">
                {Array.from({ length: 12 }, (_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                    style={{
                      left: '50%',
                      top: '50%'
                    }}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{
                      scale: [0, 1, 0],
                      x: Math.cos(i * 30 * Math.PI / 180) * 100,
                      y: Math.sin(i * 30 * Math.PI / 180) * 100
                    }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Result Details */}
          {showResult && selectedMinigame && (
            <motion.div
              className="text-center mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div
                className="text-lg font-bold mb-2 capitalize"
                style={{ color: rarityConfig[selectedMinigame.rarity].color }}
              >
                {selectedMinigame.rarity} Minigame!
              </div>
              <p className="text-gray-300 text-sm">
                {selectedMinigame.description}
              </p>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            {!isOpening && !showResult && (
              <motion.button
                onClick={startGacha}
                className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold py-3 px-6 rounded-xl hover:from-yellow-600 hover:to-orange-600 transition-all duration-200 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🎲 Open Gacha!
              </motion.button>
            )}
            
            {showResult && (
              <>
                <motion.button
                  onClick={handleConfirm}
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 px-6 rounded-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  ✨ Play Minigame!
                </motion.button>
                <motion.button
                  onClick={onClose}
                  className="flex-1 bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold py-3 px-6 rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  ❌ Skip
                </motion.button>
              </>
            )}
          </div>
          
          {isOpening && (
            <motion.div
              className="text-center mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-yellow-400 text-sm font-medium">
                🎰 Opening gacha box...
              </div>
              <motion.div
                className="w-full h-1 bg-gray-700 rounded-full mt-2 overflow-hidden"
              >
                <motion.div
                  className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 3 }}
                />
              </motion.div>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}