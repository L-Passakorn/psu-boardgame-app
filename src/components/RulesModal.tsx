'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

interface RulesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const rulesSections = [
  {
    id: 'movement',
    title: '🎲 Movement Rules',
    icon: '🎲',
    content: [
      'Roll the dice to determine your movement range',
      'You can choose ANY location within your dice roll range',
      'No need to follow a specific path - pick your destination freely!',
      'Distance is calculated as the shortest path around the circular campus'
    ]
  },
  {
    id: 'locations',
    title: '📍 Location Types',
    icon: '📍',
    content: [
      '🏛️ Faculties: Trigger minigames and earn bonus points',
      '🍽️ Canteens & Restaurants: Reduce hunger and restore energy',
      '☕ Coffee Shops: Light hunger reduction and social boost',
      '📚 Libraries & Dorms: Reduce sleepiness and get study bonuses',
      '🌳 Parks & Student Union: Reduce stress and relax',
      '🚌 Bus Stops: Get bus pass to travel to any other bus stop',
      '🗼 Landmarks: Special locations with unique rewards',
      '🎮 Minigame Areas: Fun activities with great rewards',
      '🎲 Random Events: Surprise encounters with various outcomes'
    ]
  },
  {
    id: 'stats',
    title: '📊 Player Stats',
    icon: '📊',
    content: [
      '🍽️ Hunger: Increases each turn. High hunger reduces dice rolls',
      '😰 Stress: Affects minigame performance. Reduce at parks/student union',
      '😴 Sleepiness: At maximum, you lose 2 turns. Rest at dorms/libraries',
      '⭐ University Life Points: Your main score. Earn by visiting locations',
      '🎯 Missions: Complete assigned locations for bonus points'
    ]
  },
  {
    id: 'buffs',
    title: '✨ Buffs & Effects',
    icon: '✨',
    content: [
      '🎲 Double Dice: Roll twice next turn (from libraries/dorms)',
      '🚌 Bus Pass: Move to any bus stop next turn',
      '⚡ Energy Boost: Temporary stat improvements',
      '🛡️ Stress Shield: Protection from stress-inducing events',
      '🍀 Lucky Charm: Better minigame outcomes'
    ]
  },
  {
    id: 'winning',
    title: '🏆 How to Win',
    icon: '🏆',
    content: [
      'Accumulate the most University Life Points by the end of the game',
      'Complete your assigned missions for big bonus points',
      'Balance your stats - don\'t let hunger, stress, or sleepiness get too high',
      'Strategic location choices matter more than lucky dice rolls',
      'Play minigames well to earn extra rewards'
    ]
  }
];

export default function RulesModal({ isOpen, onClose }: RulesModalProps) {
  const [activeSection, setActiveSection] = useState('movement');

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 p-6 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-2xl">
                    📋
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">Game Rules</h2>
                    <p className="text-white/80">Everything you need to know to play</p>
                  </div>
                </div>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-xl hover:bg-white/30 transition-colors"
                >
                  ✕
                </motion.button>
              </div>
            </div>

            <div className="flex h-[calc(90vh-120px)]">
              {/* Sidebar */}
              <div className="w-64 bg-gray-50 border-r border-gray-200 p-4 overflow-y-auto">
                <nav className="space-y-2">
                  {rulesSections.map((section) => (
                    <motion.button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full text-left p-3 rounded-xl transition-all duration-200 ${
                        activeSection === section.id
                          ? 'bg-primary-100 text-primary-700 border-2 border-primary-200'
                          : 'hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{section.icon}</span>
                        <span className="font-medium text-sm">{section.title}</span>
                      </div>
                    </motion.button>
                  ))}
                </nav>
              </div>

              {/* Content */}
              <div className="flex-1 p-6 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {rulesSections.map((section) => (
                    activeSection === section.id && (
                      <motion.div
                        key={section.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="mb-6">
                          <div className="flex items-center gap-3 mb-4">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-2xl">
                              {section.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800">{section.title}</h3>
                          </div>
                        </div>

                        <div className="space-y-4">
                          {section.content.map((item, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow"
                            >
                              <p className="text-gray-700 leading-relaxed">{item}</p>
                            </motion.div>
                          ))}
                        </div>

                        {/* Special Tips for Movement Section */}
                        {section.id === 'movement' && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4"
                          >
                            <div className="flex items-start gap-3">
                              <div className="text-2xl">💡</div>
                              <div>
                                <h4 className="font-bold text-blue-800 mb-2">Pro Tip!</h4>
                                <p className="text-blue-700 text-sm leading-relaxed">
                                  Unlike traditional board games, you have complete freedom to choose where to go within your range. 
                                  Think strategically about what you need - hungry? Go to a canteen. Stressed? Visit a park. 
                                  Need points? Try a faculty for minigames!
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* Special Tips for Stats Section */}
                        {section.id === 'stats' && (
                          <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4"
                          >
                            <div className="flex items-start gap-3">
                              <div className="text-2xl">⚠️</div>
                              <div>
                                <h4 className="font-bold text-amber-800 mb-2">Important!</h4>
                                <p className="text-amber-700 text-sm leading-relaxed">
                                  Keep an eye on your stats! High hunger will reduce your dice rolls, high stress affects minigame performance, 
                                  and maximum sleepiness will make you lose turns. Balance is key to success!
                                </p>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </motion.div>
                    )
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            <div className="bg-gray-50 border-t border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  🎮 Have fun and play strategically!
                </p>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary-600 text-white px-6 py-2 rounded-xl font-medium hover:bg-primary-700 transition-colors"
                >
                  Got it! 🚀
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}