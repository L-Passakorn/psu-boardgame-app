'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import MinigameBase from '@/components/MinigameBase';

interface EyeSpyPSUProps {
  onComplete: (score: number, success: boolean) => void;
  onExit: () => void;
}

interface LocationClue {
  id: string;
  name: string;
  image: string;
  hints: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
}

export default function EyeSpyPSU({ onComplete, onExit }: EyeSpyPSUProps) {
  const [currentClue, setCurrentClue] = useState<LocationClue | null>(null);
  const [userGuess, setUserGuess] = useState('');
  const [score, setScore] = useState(0);
  const [currentRound, setCurrentRound] = useState(1);
  const [totalRounds] = useState(5);
  const [showHint, setShowHint] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [usedClues, setUsedClues] = useState<Set<string>>(new Set());

  // Sample location clues (in real implementation, these would come from data)
  const locationClues: LocationClue[] = [
    {
      id: 'library',
      name: 'Central Library',
      image: '/images/locations/library-detail.jpg',
      hints: [
        'Students come here to study and borrow books',
        'It has multiple floors with quiet study areas',
        'You can find computers and research materials here'
      ],
      difficulty: 'easy',
      points: 10
    },
    {
      id: 'engineering',
      name: 'Engineering Building',
      image: '/images/locations/engineering-detail.jpg',
      hints: [
        'This building houses laboratories and workshops',
        'Students learn about circuits and programming here',
        'You might hear the sound of machinery and computers'
      ],
      difficulty: 'medium',
      points: 15
    },
    {
      id: 'canteen',
      name: 'Student Canteen',
      image: '/images/locations/canteen-detail.jpg',
      hints: [
        'The aroma of food fills this place',
        'Students gather here during lunch breaks',
        'You can buy affordable meals and snacks here'
      ],
      difficulty: 'easy',
      points: 10
    },
    {
      id: 'science_lab',
      name: 'Science Laboratory',
      image: '/images/locations/science-lab-detail.jpg',
      hints: [
        'Experiments and research happen here',
        'You might see microscopes and chemical equipment',
        'Safety goggles are required in this area'
      ],
      difficulty: 'hard',
      points: 20
    },
    {
      id: 'student_union',
      name: 'Student Union Building',
      image: '/images/locations/student-union-detail.jpg',
      hints: [
        'Student activities and events are organized here',
        'You can find club meeting rooms and recreational areas',
        'It serves as a social hub for campus life'
      ],
      difficulty: 'medium',
      points: 15
    }
  ];

  // Initialize first clue
  useEffect(() => {
    selectRandomClue();
  }, [selectRandomClue]);

  // Select a random unused clue
  const selectRandomClue = () => {
    const availableClues = locationClues.filter(clue => !usedClues.has(clue.id));
    if (availableClues.length === 0) {
      // Game completed
      handleGameComplete();
      return;
    }
    
    const randomClue = availableClues[Math.floor(Math.random() * availableClues.length)];
    setCurrentClue(randomClue);
    setUserGuess('');
    setShowHint(false);
    setHintIndex(0);
    setFeedback(null);
  };

  // Handle guess submission
  const handleGuess = () => {
    if (!currentClue || !userGuess.trim()) return;

    const isCorrect = userGuess.toLowerCase().includes(currentClue.name.toLowerCase()) ||
                     currentClue.name.toLowerCase().includes(userGuess.toLowerCase());

    if (isCorrect) {
      const points = currentClue.points - (hintIndex * 2); // Reduce points for using hints
      setScore(prev => prev + Math.max(points, 5)); // Minimum 5 points
      setFeedback('correct');
    } else {
      setFeedback('incorrect');
    }

    // Move to next round after feedback
    setTimeout(() => {
      if (currentRound >= totalRounds) {
        handleGameComplete();
      } else {
        setCurrentRound(prev => prev + 1);
        setUsedClues(prev => new Set([...prev, currentClue.id]));
        selectRandomClue();
      }
    }, 2000);
  };

  // Show next hint
  const showNextHint = () => {
    if (!currentClue || hintIndex >= currentClue.hints.length - 1) return;
    setHintIndex(prev => prev + 1);
    setShowHint(true);
  };

  // Handle game completion
  const handleGameComplete = () => {
    const success = score >= 30; // Need at least 30 points to succeed
    onComplete(score, success);
  };

  // Handle key press for guess input
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleGuess();
    }
  };

  return (
    <MinigameBase
      title="Eye Spy PSU"
      description="Identify PSU locations from close-up images and hints!"
      timeLimit={180} // 3 minutes
      onComplete={onComplete}
      onExit={onExit}
      icon="👁️"
    >
      <div className="space-y-6">
        {/* Round Progress */}
        <div className="flex justify-between items-center">
          <div className="text-white">
            <span className="text-lg font-bold">Round {currentRound}/{totalRounds}</span>
          </div>
          <div className="text-right">
            <div className="text-yellow-400 text-lg font-bold">Score: {score}</div>
            <div className="text-gray-400 text-sm">Target: 30 points</div>
          </div>
        </div>

        {currentClue && (
          <>
            {/* Location Image */}
            <motion.div
              className="relative bg-gray-800 rounded-2xl overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <div className="aspect-video bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                {/* Placeholder for location image */}
                <div className="text-center text-gray-400">
                  <div className="text-6xl mb-4">🏛️</div>
                  <p className="text-lg">Location Image</p>
                  <p className="text-sm">(Close-up view)</p>
                </div>
              </div>
              
              {/* Difficulty Badge */}
              <div className="absolute top-4 right-4">
                <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                  currentClue.difficulty === 'easy' ? 'bg-green-500/20 text-green-400' :
                  currentClue.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                  'bg-red-500/20 text-red-400'
                }`}>
                  {currentClue.difficulty.toUpperCase()} • {currentClue.points}pts
                </span>
              </div>
            </motion.div>

            {/* Hints Section */}
            <div className="bg-gray-800/50 rounded-2xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-white text-lg font-bold">💡 Hints</h3>
                <motion.button
                  onClick={showNextHint}
                  disabled={hintIndex >= currentClue.hints.length - 1}
                  className="bg-blue-500/20 hover:bg-blue-500/30 disabled:bg-gray-500/20 text-blue-400 disabled:text-gray-500 px-4 py-2 rounded-xl transition-colors text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {hintIndex >= currentClue.hints.length - 1 ? 'All hints used' : 'Show hint (-2pts)'}
                </motion.button>
              </div>
              
              <div className="space-y-2">
                {currentClue.hints.slice(0, showHint ? hintIndex + 1 : 0).map((hint, index) => (
                  <motion.div
                    key={index}
                    className="text-gray-300 bg-gray-700/50 p-3 rounded-lg"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <span className="text-blue-400 font-bold">Hint {index + 1}:</span> {hint}
                  </motion.div>
                ))}
                
                {!showHint && (
                  <div className="text-gray-500 text-center py-4">
                    Click "Show hint" to get a clue about this location
                  </div>
                )}
              </div>
            </div>

            {/* Guess Input */}
            <div className="space-y-4">
              <div>
                <label className="block text-white text-sm font-bold mb-2">
                  🎯 Your Guess:
                </label>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={userGuess}
                    onChange={(e) => setUserGuess(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Enter the location name..."
                    className="flex-1 bg-gray-700 text-white px-4 py-3 rounded-xl border border-gray-600 focus:border-blue-500 focus:outline-none transition-colors"
                    disabled={feedback !== null}
                  />
                  <motion.button
                    onClick={handleGuess}
                    disabled={!userGuess.trim() || feedback !== null}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 disabled:from-gray-500 disabled:to-gray-600 text-white font-bold px-6 py-3 rounded-xl hover:from-green-600 hover:to-emerald-600 disabled:hover:from-gray-500 disabled:hover:to-gray-600 transition-all duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Submit
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Feedback */}
            <AnimatePresence>
              {feedback && (
                <motion.div
                  className={`text-center py-6 rounded-2xl ${
                    feedback === 'correct' 
                      ? 'bg-green-500/20 border border-green-500/30' 
                      : 'bg-red-500/20 border border-red-500/30'
                  }`}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  <motion.div
                    className="text-6xl mb-4"
                    animate={{
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ duration: 0.8 }}
                  >
                    {feedback === 'correct' ? '🎉' : '❌'}
                  </motion.div>
                  
                  <h3 className={`text-2xl font-bold mb-2 ${
                    feedback === 'correct' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {feedback === 'correct' ? 'Correct!' : 'Incorrect!'}
                  </h3>
                  
                  <p className="text-gray-300">
                    {feedback === 'correct' 
                      ? `Great job! The answer was &quot;${currentClue.name}&quot;`
                      : `The correct answer was &quot;${currentClue.name}&quot;`
                    }
                  </p>
                  
                  {feedback === 'correct' && (
                    <p className="text-yellow-400 font-bold mt-2">
                      +{Math.max(currentClue.points - (hintIndex * 2), 5)} points!
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </MinigameBase>
  );
}