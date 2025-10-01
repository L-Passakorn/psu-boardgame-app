'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Player } from '../lib/types';
import LocationImage from '@/components/LocationImage';
import QuizSystem from '@/components/QuizSystem';
import { useGameStore } from '@/stores/gameStore';

interface TurnSummaryProps {
  player: Player;
  onContinue: () => void;
  pointsEarned?: number;
  locationVisited?: string;
  locationId?: string;
  locationType?: string;
}

export default function TurnSummary({ 
  player, 
  onContinue, 
  pointsEarned = 0, 
  locationVisited, 
  locationId = 'normal_path',
  locationType = 'normal'
}: TurnSummaryProps) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizSuccess, setQuizSuccess] = useState(false);
  const { completeMinigame } = useGameStore();

  // Check if this location should trigger a quiz
  useEffect(() => {
    const quizTypes = ['faculty', 'landmark'];
    
    if (quizTypes.includes(locationType)) {
      setShowQuiz(true);
    }
  }, [locationType]);

  // Handle quiz completion
  const handleQuizComplete = (score: number, success: boolean) => {
    setQuizScore(score);
    setQuizSuccess(success);
    setQuizCompleted(true);
    setShowQuiz(false);
    
    // Apply quiz results to player
    completeMinigame(player.id, {
      score,
      success,
      minigameType: locationId,
      reward: success ? {
        type: 'points',
        value: Math.floor(score * 0.5) // Bonus points for success
      } : undefined,
      punishment: !success ? {
        type: 'point_loss',
        value: Math.floor(score * 0.2) // Small penalty for failure
      } : undefined
    });
  };

  // Handle quiz close/skip
  const handleQuizClose = () => {
    setShowQuiz(false);
    setQuizCompleted(true);
    setQuizScore(0);
    setQuizSuccess(false);
  };
  return (
    <>
      {/* Quiz System */}
      <AnimatePresence>
        {showQuiz && (
          <QuizSystem
            locationId={locationId}
            locationType={locationType}
            onComplete={handleQuizComplete}
            onClose={handleQuizClose}
          />
        )}
      </AnimatePresence>

      {/* Turn Summary */}
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-2xl w-full">
        {/* Header */}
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
              <p className="text-gray-600">Turn Summary</p>
            </div>
          </div>
        </motion.div>

        {/* Turn Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-6 mb-8"
        >
          {/* Location Visited */}
          {locationVisited && (
            <div className="bg-blue-50 rounded-xl p-4">
              <h3 className="font-semibold text-blue-800 mb-3">Location Visited</h3>
              
              {/* Location Image and Info */}
              <div className="flex gap-4 items-start">
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                  <LocationImage
                    locationId={locationId}
                    locationName={{ en: locationVisited, th: locationVisited }}
                    locationType={locationType}
                    className="w-full h-full"
                    language="en"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-blue-700 font-medium mb-1">{locationVisited}</p>
                  {locationVisited.includes('Normal Campus Path') ? (
                    <p className="text-blue-600 text-sm">✨ Quick and simple - no special effects applied</p>
                  ) : (
                    <p className="text-blue-600 text-sm">🏛️ PSU Hat Yai Campus location</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Points Earned */}
          <div className="bg-green-50 rounded-xl p-4">
            <h3 className="font-semibold text-green-800 mb-2">Points Earned This Turn</h3>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-700">+{pointsEarned}</div>
              
              {/* Quiz Results */}
              {quizCompleted && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-3 rounded-lg ${
                    quizSuccess 
                      ? 'bg-green-100 border border-green-300' 
                      : 'bg-red-100 border border-red-300'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg">
                      {quizSuccess ? '🎉' : '😅'}
                    </span>
                    <span className={`font-bold ${
                      quizSuccess ? 'text-green-800' : 'text-red-800'
                    }`}>
                      Quiz {quizSuccess ? 'Success!' : 'Attempt'}
                    </span>
                  </div>
                  <div className={`text-sm ${
                    quizSuccess ? 'text-green-700' : 'text-red-700'
                  }`}>
                    Score: {quizScore} points
                    {quizSuccess && (
                      <span className="ml-2 font-medium">
                        (+{Math.floor(quizScore * 0.5)} bonus!)
                      </span>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Current Stats */}
          <div className="bg-gray-50 rounded-xl p-4">
            <h3 className="font-semibold text-gray-800 mb-4">Current Status</h3>
            <div className="grid grid-cols-2 gap-6">
              {/* Stats */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Player Stats</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="text-lg">🍽️</span>
                      <span className="text-sm">Hunger</span>
                    </span>
                    <span className="font-bold">{player.stats.hunger}/5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="text-lg">😰</span>
                      <span className="text-sm">Stress</span>
                    </span>
                    <span className="font-bold">{player.stats.stress}/5</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <span className="text-lg">😴</span>
                      <span className="text-sm">Sleepiness</span>
                    </span>
                    <span className="font-bold">{player.stats.sleepiness}/5</span>
                  </div>
                </div>
              </div>

              {/* Points and Effects */}
              <div>
                <h4 className="font-medium text-gray-700 mb-3">Total Points</h4>
                <div className="text-2xl font-bold text-blue-600 mb-4">
                  {player.universityLifePoints}
                </div>
                
                {/* Active Effects */}
                <div>
                  <h4 className="font-medium text-gray-700 mb-2">Active Effects</h4>
                  {player.buffs.length > 0 || player.debuffs.length > 0 ? (
                    <div className="space-y-1">
                      {player.buffs.map((buff) => (
                        <div key={buff.id} className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                          {buff.name.en} ({buff.turnsRemaining} turns)
                        </div>
                      ))}
                      {player.debuffs.map((debuff) => (
                        <div key={debuff.id} className="text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                          {debuff.name.en} ({debuff.turnsRemaining} turns)
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-gray-500">No active effects</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Mission Progress */}
          <div className="bg-yellow-50 rounded-xl p-4">
            <h3 className="font-semibold text-yellow-800 mb-3">Mission Progress</h3>
            <div className="flex items-center justify-between">
              <span className="text-yellow-700">Completed Missions</span>
              <span className="font-bold text-yellow-800">
                {player.missions.filter(m => m.completed).length}/3
              </span>
            </div>
            {player.missions.filter(m => m.completed).length === 3 && (
              <div className="mt-2 text-sm text-yellow-700 font-medium">
                🎉 All missions completed! Bonus awarded!
              </div>
            )}
          </div>
        </motion.div>

        {/* Quiz Trigger Notice */}
        {(locationType === 'faculty' || locationType === 'landmark') && !quizCompleted && !showQuiz && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl p-4 mb-6 text-center"
          >
            <div className="text-white">
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="font-bold text-lg mb-1">Quiz Challenge Available!</h3>
              <p className="text-sm opacity-90">
                You&apos;ve landed on a {locationType} location. A quiz challenge will start automatically!
              </p>
            </div>
          </motion.div>
        )}

        {/* Continue Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <button
            type="button"
            onClick={onContinue}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-12 py-4 rounded-xl font-semibold text-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 w-full"
          >
            End Turn
          </button>
        </motion.div>
      </div>
    </div>
    </>
  );
}