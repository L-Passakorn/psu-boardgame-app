'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mission } from '../lib/types';

interface MissionDisplayProps {
  missions: Mission[];
  playerName: string;
  playerColor: string;
  onContinue: () => void;
}

export default function MissionDisplay({ 
  missions, 
  playerName, 
  playerColor, 
  onContinue 
}: MissionDisplayProps) {
  const [expandedMission, setExpandedMission] = useState<number | null>(null);

  const getMissionIcon = (type: string) => {
    switch (type) {
      case 'own_faculty': return '🏛️';
      case 'different_faculty': return '🎓';
      case 'landmark': return '🗼';
      default: return '🎯';
    }
  };

  const getMissionTitle = (type: string) => {
    switch (type) {
      case 'own_faculty': return 'Visit Your Faculty';
      case 'different_faculty': return 'Explore Another Faculty';
      case 'landmark': return 'Discover a Landmark';
      default: return 'Complete Mission';
    }
  };

  const getMissionDescription = (type: string) => {
    switch (type) {
      case 'own_faculty': return 'Visit your assigned faculty building to learn about your field of study and earn bonus points.';
      case 'different_faculty': return 'Explore a different faculty to broaden your horizons and gain new perspectives.';
      case 'landmark': return 'Discover an iconic campus landmark and learn about university history and culture.';
      default: return 'Complete this special mission for bonus rewards.';
    }
  };

  const completedCount = missions.filter(m => m.completed).length;
  const totalMissions = missions.length;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 flex items-center justify-center z-50 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              'radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.4) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.4) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(34, 197, 94, 0.4) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.4) 0%, transparent 50%)',
            ]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Floating Elements */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-3 h-3 bg-white/20 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, -200],
            opacity: [0.2, 0, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <motion.div 
              className="w-8 h-8 rounded-full border-3 border-white shadow-lg"
              style={{ backgroundColor: playerColor }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <h1 className="text-5xl font-black text-white drop-shadow-lg">
              {playerName}'s Missions
            </h1>
          </div>
          
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
            className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 border border-white/30 inline-block"
          >
            <div className="flex items-center gap-4">
              <div className="text-4xl">🎯</div>
              <div className="text-left">
                <h2 className="text-2xl font-bold text-white">Mission Progress</h2>
                <p className="text-white/80 text-lg">
                  {completedCount} of {totalMissions} completed
                </p>
              </div>
              <div className="ml-6">
                <div className="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center relative">
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-white"
                    style={{
                      clipPath: `polygon(50% 50%, 50% 0%, ${50 + (completedCount / totalMissions) * 50}% 0%, 100% 100%, 0% 100%)`
                    }}
                    initial={{ rotate: -90 }}
                    animate={{ rotate: -90 + (completedCount / totalMissions) * 360 }}
                    transition={{ duration: 1, delay: 0.5 }}
                  />
                  <span className="text-white font-bold text-lg z-10">
                    {Math.round((completedCount / totalMissions) * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Missions Grid */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {missions.map((mission, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.2 }}
              className={`relative cursor-pointer ${
                expandedMission === index ? 'md:col-span-3' : ''
              }`}
              onClick={() => setExpandedMission(expandedMission === index ? null : index)}
            >
              <motion.div
                layout
                className={`bg-white/15 backdrop-blur-lg rounded-2xl border border-white/30 p-6 transition-all duration-300 ${
                  mission.completed 
                    ? 'bg-green-500/20 border-green-400/50' 
                    : 'hover:bg-white/20'
                }`}
                whileHover={{ scale: 1.02, y: -5 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Mission Status Badge */}
                <div className="absolute -top-3 -right-3">
                  <motion.div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-lg ${
                      mission.completed 
                        ? 'bg-green-500 text-white' 
                        : 'bg-white/20 text-white/60'
                    }`}
                    animate={mission.completed ? { scale: [1, 1.2, 1] } : {}}
                    transition={{ duration: 0.5 }}
                  >
                    {mission.completed ? '✓' : index + 1}
                  </motion.div>
                </div>

                {/* Mission Icon */}
                <div className="text-6xl mb-4">
                  {getMissionIcon(mission.type)}
                </div>

                {/* Mission Title */}
                <h3 className="text-xl font-bold text-white mb-2">
                  {getMissionTitle(mission.type)}
                </h3>

                {/* Mission Target */}
                <div className="bg-white/10 rounded-lg p-3 mb-4">
                  <p className="text-white/80 text-sm font-medium">Target Location:</p>
                  <p className="text-white font-bold">{mission.locationId}</p>
                </div>

                {/* Status */}
                <div className={`text-center py-2 px-4 rounded-full text-sm font-medium ${
                  mission.completed 
                    ? 'bg-green-500/30 text-green-200' 
                    : 'bg-yellow-500/30 text-yellow-200'
                }`}>
                  {mission.completed ? '✅ Completed!' : '⏳ In Progress'}
                </div>

                {/* Expanded Content */}
                <AnimatePresence>
                  {expandedMission === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 pt-6 border-t border-white/20"
                    >
                      <div className="text-left space-y-4">
                        <div>
                          <h4 className="text-white font-bold mb-2">📝 Mission Description</h4>
                          <p className="text-white/80 leading-relaxed">
                            {getMissionDescription(mission.type)}
                          </p>
                        </div>
                        
                        <div>
                          <h4 className="text-white font-bold mb-2">🎁 Rewards</h4>
                          <div className="grid grid-cols-2 gap-3">
                            <div className="bg-white/10 rounded-lg p-3">
                              <div className="text-2xl mb-1">⭐</div>
                              <div className="text-white/80 text-sm">50 Bonus Points</div>
                            </div>
                            <div className="bg-white/10 rounded-lg p-3">
                              <div className="text-2xl mb-1">🏆</div>
                              <div className="text-white/80 text-sm">Achievement Badge</div>
                            </div>
                          </div>
                        </div>

                        {!mission.completed && (
                          <div>
                            <h4 className="text-white font-bold mb-2">💡 Tips</h4>
                            <div className="bg-blue-500/20 border border-blue-400/30 rounded-lg p-3">
                              <p className="text-blue-200 text-sm">
                                {mission.type === 'own_faculty' && "This is your home faculty - you'll get extra benefits here!"}
                                {mission.type === 'different_faculty' && "Exploring other faculties gives you diverse experiences and knowledge."}
                                {mission.type === 'landmark' && "Landmarks often have special minigames and unique rewards."}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bonus Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/30 mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="text-3xl">💎</div>
            <h3 className="text-2xl font-bold text-white">Mission Rewards</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-4xl mb-2">🎯</div>
              <div className="text-white font-bold">First Completion</div>
              <div className="text-white/70 text-sm">50 bonus points each</div>
            </div>
            <div>
              <div className="text-4xl mb-2">🏆</div>
              <div className="text-white font-bold">All Completed</div>
              <div className="text-white/70 text-sm">100 bonus points</div>
            </div>
            <div>
              <div className="text-4xl mb-2">⚡</div>
              <div className="text-white font-bold">Special Buffs</div>
              <div className="text-white/70 text-sm">Unique abilities</div>
            </div>
          </div>
        </motion.div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0 }}
        >
          <motion.button
            onClick={onContinue}
            className="bg-white text-gray-800 px-12 py-4 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              y: {
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            🚀 Start Your Adventure
          </motion.button>
        </motion.div>

        {/* Hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-6 text-white/60 text-lg"
        >
          Complete missions in any order - strategic choices lead to victory! 🌟
        </motion.p>
      </div>

      {/* Corner Decorations */}
      <motion.div
        className="absolute top-10 left-10 text-6xl opacity-20"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        🎯
      </motion.div>
      <motion.div
        className="absolute top-20 right-16 text-4xl opacity-20"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        ⭐
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-20 text-5xl opacity-20"
        animate={{ rotate: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        🏆
      </motion.div>
      <motion.div
        className="absolute bottom-16 right-10 text-3xl opacity-20"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        💎
      </motion.div>
    </div>
  );
}