'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface MinigameBaseProps {
  title: string;
  description: string;
  timeLimit: number; // in seconds
  onComplete: (score: number, success: boolean) => void;
  onExit: () => void;
  children: React.ReactNode;
  icon?: string;
}

export default function MinigameBase({
  title,
  description,
  timeLimit,
  onComplete,
  onExit,
  children,
  icon = '🎮'
}: MinigameBaseProps) {
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [isActive, setIsActive] = useState(false);
  const [showInstructions, setShowInstructions] = useState(true);
  const [gameEnded, setGameEnded] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (!isActive || gameEnded) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameEnded(true);
          onComplete(0, false); // Time up, no score
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, gameEnded, onComplete]);

  // Start the minigame
  const startGame = () => {
    setShowInstructions(false);
    setIsActive(true);
  };

  // Format time display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Get timer color based on remaining time
  const getTimerColor = () => {
    const percentage = timeLeft / timeLimit;
    if (percentage > 0.5) return 'text-green-400';
    if (percentage > 0.25) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <motion.div
        className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-6 max-w-4xl w-full mx-4 border border-gray-700 max-h-[90vh] overflow-y-auto"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{icon}</span>
            <div>
              <h2 className="text-2xl font-bold text-white">{title}</h2>
              <p className="text-gray-400 text-sm">{description}</p>
            </div>
          </div>
          
          {/* Timer and Exit */}
          <div className="flex items-center gap-4">
            {isActive && !gameEnded && (
              <motion.div
                className={`text-2xl font-bold ${getTimerColor()}`}
                animate={timeLeft <= 10 ? {
                  scale: [1, 1.1, 1],
                  color: ['#EF4444', '#FEF3C7', '#EF4444']
                } : {}}
                transition={{ duration: 0.5, repeat: timeLeft <= 10 ? Infinity : 0 }}
              >
                ⏰ {formatTime(timeLeft)}
              </motion.div>
            )}
            
            <motion.button
              onClick={onExit}
              className="bg-red-500/20 hover:bg-red-500/30 text-red-400 p-2 rounded-xl transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ❌
            </motion.button>
          </div>
        </div>

        {/* Instructions Screen */}
        <AnimatePresence>
          {showInstructions && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <motion.div
                className="text-6xl mb-6"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {icon}
              </motion.div>
              
              <h3 className="text-3xl font-bold text-white mb-4">Get Ready!</h3>
              <p className="text-gray-300 text-lg mb-2">
                You have <span className="text-yellow-400 font-bold">{formatTime(timeLimit)}</span> to complete this challenge
              </p>
              <p className="text-gray-400 mb-8">
                {description}
              </p>
              
              <motion.button
                onClick={startGame}
                className="bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-4 px-8 rounded-2xl text-xl hover:from-green-600 hover:to-emerald-600 transition-all duration-200 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(16, 185, 129, 0.3)',
                    '0 0 30px rgba(16, 185, 129, 0.5)',
                    '0 0 20px rgba(16, 185, 129, 0.3)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🚀 Start Game!
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game Content */}
        <AnimatePresence>
          {isActive && !gameEnded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${
                      timeLeft / timeLimit > 0.5 
                        ? 'bg-gradient-to-r from-green-400 to-emerald-400'
                        : timeLeft / timeLimit > 0.25
                        ? 'bg-gradient-to-r from-yellow-400 to-orange-400'
                        : 'bg-gradient-to-r from-red-400 to-red-600'
                    }`}
                    initial={{ width: '100%' }}
                    animate={{ width: `${(timeLeft / timeLimit) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
              
              {/* Game Content */}
              <div className="min-h-[400px]">
                {children}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Game Over Screen */}
        <AnimatePresence>
          {gameEnded && (
            <motion.div
              className="text-center py-12"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", damping: 15 }}
            >
              <motion.div
                className="text-6xl mb-6"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 1 }}
              >
                ⏰
              </motion.div>
              
              <h3 className="text-3xl font-bold text-red-400 mb-4">Time&apos;s Up!</h3>
              <p className="text-gray-300 text-lg mb-8">
                The minigame has ended. Better luck next time!
              </p>
              
              <motion.button
                onClick={onExit}
                className="bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold py-3 px-6 rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-200 shadow-lg"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🏠 Return to Game
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}