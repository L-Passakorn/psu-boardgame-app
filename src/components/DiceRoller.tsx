"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface DiceRollerProps {
  onRollComplete: (result: number) => void;
  playerName: string;
  playerColor: string;
  isRolling: boolean;
  onStartRoll: () => void;
}

export default function DiceRoller({
  onRollComplete,
  playerName,
  playerColor,
  isRolling,
  onStartRoll,
}: DiceRollerProps) {
  // Debug log to see what playerName is being passed
  console.log('DiceRoller received playerName:', playerName);
  
  // Sanitize player name to handle corrupted data
  const displayName = playerName && playerName.trim() && playerName !== 'undefined' 
    ? playerName 
    : 'Player';
  const [currentNumber, setCurrentNumber] = useState(1);
  const [finalResult, setFinalResult] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (isRolling) {
      setFinalResult(null);
      setShowResult(false);

      // Animate dice rolling with random numbers
      const rollInterval = setInterval(() => {
        setCurrentNumber(Math.floor(Math.random() * 6) + 1);
      }, 100);

      // Stop rolling after 2 seconds and show final result
      setTimeout(() => {
        clearInterval(rollInterval);
        const result = Math.floor(Math.random() * 6) + 1;
        setCurrentNumber(result);
        setFinalResult(result);

        // Show result after a brief pause
        setTimeout(() => {
          setShowResult(true);
          setTimeout(() => {
            onRollComplete(result);
          }, 1500);
        }, 500);
      }, 2000);

      return () => clearInterval(rollInterval);
    }
  }, [isRolling, onRollComplete]);

  const getDiceFace = (number: number) => {
    const positions = [
      [], // 0 (not used)
      [[50, 50]], // 1
      [
        [25, 25],
        [75, 75],
      ], // 2
      [
        [25, 25],
        [50, 50],
        [75, 75],
      ], // 3
      [
        [25, 25],
        [75, 25],
        [25, 75],
        [75, 75],
      ], // 4
      [
        [25, 25],
        [75, 25],
        [50, 50],
        [25, 75],
        [75, 75],
      ], // 5
      [
        [25, 25],
        [75, 25],
        [25, 50],
        [75, 50],
        [25, 75],
        [75, 75],
      ], // 6
    ];

    return (
      <>
        {positions[number]?.map((pos, index) => (
          <div
            key={index}
            className="absolute w-3 h-3 bg-gray-800 rounded-full"
            style={{
              left: `${pos[0]}%`,
              top: `${pos[1]}%`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </>
    );
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 flex items-center justify-center z-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="relative z-10 text-center">
        {/* Player Info */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div
              className="w-6 h-6 rounded-full border-2 border-white"
              style={{ backgroundColor: playerColor }}
            />
            <h1 className="text-4xl font-bold text-white">
              {displayName}&apos;s Turn
            </h1>
          </div>
          <p className="text-xl text-white/80">Ready to roll the dice?</p>
        </motion.div>

        {/* Dice Container */}
        <div className="relative mb-8">
          <motion.div
            className="relative mx-auto"
            animate={
              isRolling
                ? {
                    rotateX: [0, 360, 720, 1080],
                    rotateY: [0, 180, 360, 540],
                    scale: [1, 1.1, 1, 1.1, 1],
                  }
                : {}
            }
            transition={{
              duration: 2,
              ease: "easeInOut",
            }}
          >
            {/* 3D Dice */}
            <div className="relative w-32 h-32 mx-auto perspective-1000">
              <motion.div
                className="relative w-full h-full transform-style-preserve-3d"
                animate={
                  isRolling
                    ? {
                        rotateX: 360 * 4,
                        rotateY: 360 * 3,
                      }
                    : {}
                }
                transition={{
                  duration: 2,
                  ease: "easeOut",
                }}
              >
                {/* Dice Face */}
                <div className="absolute inset-0 bg-white rounded-2xl shadow-2xl border-4 border-gray-200 flex items-center justify-center">
                  <div className="relative w-full h-full">
                    {getDiceFace(currentNumber)}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Glow Effect */}
          {isRolling && (
            <motion.div
              className="absolute inset-0 rounded-full bg-white/20 blur-xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
        </div>

        {/* Roll Button or Result */}
        <AnimatePresence mode="wait">
          {!isRolling && !showResult && (
            <motion.button
              key="roll-button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onStartRoll}
              className="bg-white text-primary-700 px-12 py-4 rounded-full text-2xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
            >
              🎲 Roll Dice
            </motion.button>
          )}

          {isRolling && (
            <motion.div
              key="rolling"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-white"
            >
              <div className="flex items-center justify-center gap-2 mb-4">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 border-2 border-white border-t-transparent rounded-full"
                />
                <span className="text-xl font-semibold">Rolling...</span>
              </div>
              <p className="text-white/70">The dice is spinning!</p>
            </motion.div>
          )}

          {showResult && finalResult && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.5, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: -50 }}
              className="text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="bg-white/20 backdrop-blur-sm rounded-3xl p-8 mb-6 border border-white/30"
              >
                <h2 className="text-3xl font-bold text-white mb-2">
                  You Rolled
                </h2>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                  className="text-8xl font-black text-white mb-4"
                >
                  {finalResult}
                </motion.div>
                <p className="text-xl text-white/80">
                  {displayName} can move up to {finalResult} steps!
                </p>
                <p className="text-lg text-white/60 mt-2">
                  Movement Points: +{finalResult * 10}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center justify-center gap-2 text-white/70"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  ⚡
                </motion.div>
                <span>Preparing location selection...</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 text-6xl opacity-20 animate-bounce">
          🎯
        </div>
        <div className="absolute top-20 right-16 text-4xl opacity-20 animate-pulse">
          ✨
        </div>
        <div className="absolute bottom-20 left-20 text-5xl opacity-20 animate-bounce delay-1000">
          🎮
        </div>
        <div className="absolute bottom-16 right-10 text-3xl opacity-20 animate-pulse delay-500">
          🌟
        </div>
      </div>
    </div>
  );
}
