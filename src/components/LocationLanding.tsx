'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BoardLocation } from '../lib/dataLoader';

interface LocationLandingProps {
  diceRoll: number;
  playerName: string;
  playerColor: string;
  onContinue: () => void;
}

export default function LocationLanding({ 
  diceRoll, 
  playerName, 
  playerColor, 
  onContinue 
}: LocationLandingProps) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Show content after a brief delay for dramatic effect
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-green-500 via-blue-600 to-purple-700 flex items-center justify-center z-50 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            ]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Floating Particles */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-white/30 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, -100],
            opacity: [0.3, 0, 0.3],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <AnimatePresence>
          {showContent && (
            <>
              {/* Player Info */}
              <motion.div
                initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-8"
              >
                <div className="flex items-center justify-center gap-4 mb-4">
                  <motion.div 
                    className="w-8 h-8 rounded-full border-3 border-white shadow-lg"
                    style={{ backgroundColor: playerColor }}
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <h1 className="text-5xl font-black text-white drop-shadow-lg">
                    {playerName}
                  </h1>
                </div>
              </motion.div>

              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 100 }}
                className="mb-12"
              >
                <motion.div
                  className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 border border-white/20 shadow-2xl"
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                    className="mb-8"
                  >
                    <h2 className="text-4xl font-bold text-white mb-4">
                      🎲 You Rolled
                    </h2>
                    <motion.div
                      className="text-9xl font-black text-white mb-6"
                      animate={{ 
                        textShadow: [
                          '0 0 20px rgba(255,255,255,0.5)',
                          '0 0 40px rgba(255,255,255,0.8)',
                          '0 0 20px rgba(255,255,255,0.5)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {diceRoll}
                    </motion.div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="space-y-4"
                  >
                    <h3 className="text-3xl font-bold text-white">
                      🗺️ Choose Your Destination
                    </h3>
                    <p className="text-xl text-white/90 leading-relaxed">
                      You can move up to <span className="font-bold text-yellow-300">{diceRoll} spaces</span> from your current location.
                      <br />
                      Pick any location within your range!
                    </p>
                  </motion.div>

                  {/* Fun Facts */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-8 grid grid-cols-3 gap-4"
                  >
                    <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                      <div className="text-3xl mb-2">🏛️</div>
                      <div className="text-sm text-white/80">Faculties</div>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                      <div className="text-3xl mb-2">🍽️</div>
                      <div className="text-sm text-white/80">Food Places</div>
                    </div>
                    <div className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                      <div className="text-3xl mb-2">🎮</div>
                      <div className="text-sm text-white/80">Fun Activities</div>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>

              {/* Continue Button */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.6 }}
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
                    y: [0, -5, 0],
                  }}
                  transition={{
                    y: {
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }
                  }}
                >
                  🚀 Choose Location
                </motion.button>
              </motion.div>

              {/* Hint Text */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                className="mt-6 text-white/60 text-lg"
              >
                Tip: Different locations offer different benefits! 🌟
              </motion.p>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Corner Decorations */}
      <motion.div
        className="absolute top-10 left-10 text-6xl opacity-30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        🎯
      </motion.div>
      <motion.div
        className="absolute top-20 right-16 text-4xl opacity-30"
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        ✨
      </motion.div>
      <motion.div
        className="absolute bottom-20 left-20 text-5xl opacity-30"
        animate={{ rotate: [-10, 10, -10] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        🎮
      </motion.div>
      <motion.div
        className="absolute bottom-16 right-10 text-3xl opacity-30"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        🌟
      </motion.div>
    </div>
  );
}