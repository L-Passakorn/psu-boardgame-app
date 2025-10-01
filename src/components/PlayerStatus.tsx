'use client';

import { motion } from 'motion/react';
import { Player } from '../lib/types';

interface PlayerStatusProps {
  player: Player;
  onContinue: () => void;
}

export default function PlayerStatus({ player, onContinue }: PlayerStatusProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-lg w-full">
        {/* Player Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-3xl shadow-lg"
              style={{ backgroundColor: player.color }}
            >
              {player.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{player.name}</h2>
              <p className="text-gray-600">Ready for your turn!</p>
            </div>
          </div>
          
          {/* Simple Stats Display */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl mb-1">🍽️</div>
                <div className="text-sm text-gray-600">Hunger</div>
                <div className="font-bold">{player.stats.hunger}/5</div>
              </div>
              <div>
                <div className="text-2xl mb-1">😰</div>
                <div className="text-sm text-gray-600">Stress</div>
                <div className="font-bold">{player.stats.stress}/5</div>
              </div>
              <div>
                <div className="text-2xl mb-1">😴</div>
                <div className="text-sm text-gray-600">Sleep</div>
                <div className="font-bold">{player.stats.sleepiness}/5</div>
              </div>
            </div>
          </div>

          {/* Points */}
          <div className="bg-blue-50 rounded-xl p-4 mb-6">
            <div className="text-blue-600 font-semibold">University Life Points</div>
            <div className="text-2xl font-bold text-blue-800">{player.universityLifePoints}</div>
          </div>
        </motion.div>

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center"
        >
          <button
            onClick={onContinue}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-4 rounded-xl font-semibold text-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full"
          >
            Start Turn
          </button>
        </motion.div>
      </div>
    </div>
  );
}