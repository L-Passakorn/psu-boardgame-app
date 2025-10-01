'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import quizQuestionsData from '@/data/quizQuestions.json';
import foodQuestionsData from '@/data/foodQuestions.json';

interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // Index of correct answer (0-3)
  points: number;
  category: string;
  locationId: string;
}

interface FoodQuestion {
  id: string;
  question: string;
  image: string;
  options: string[];
  correctAnswer: number;
  points: number;
  category: string;
  locationId: string;
}

interface QuizSystemProps {
  locationId: string;
  locationType: string;
  onComplete: (score: number, success: boolean) => void;
  onClose: () => void;
}

export default function QuizSystem({ locationId, locationType, onComplete }: QuizSystemProps) {
  const [phase, setPhase] = useState<'gacha' | 'quiz' | 'result'>('gacha');
  const [selectedQuestion, setSelectedQuestion] = useState<QuizQuestion | null>(null);
  const [selectedFoodQuestion, setSelectedFoodQuestion] = useState<FoodQuestion | null>(null);
  const [quizType, setQuizType] = useState<'academic' | 'food'>('academic');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isRevealing, setIsRevealing] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [isCorrect, setIsCorrect] = useState(false);

  // Get quiz questions from JSON data
  const getQuizQuestions = (): QuizQuestion[] => {
    const allQuestions: QuizQuestion[] = [];
    
    // Convert JSON data to QuizQuestion format
    Object.entries(quizQuestionsData).forEach(([category, questions]) => {
      questions.forEach((q: {
        id: string;
        question: string;
        options: string[];
        correctAnswer: number;
        points: number;
        category: string;
      }) => {
        allQuestions.push({
          ...q,
          locationId: category === 'general' ? 'clock_tower' : category
        });
      });
    });
    
    return allQuestions;
  };

  const quizQuestions = getQuizQuestions();

  // Get food questions from JSON data
  const getFoodQuestionsData = (): FoodQuestion[] => {
    const allFoodQuestions: FoodQuestion[] = [];
    
    // Convert JSON data to FoodQuestion format
    Object.entries(foodQuestionsData).forEach(([locationId, questions]) => {
      questions.forEach((q: {
        id: string;
        question: string;
        image: string;
        options: string[];
        correctAnswer: number;
        points: number;
        category: string;
      }) => {
        allFoodQuestions.push({
          ...q,
          locationId
        });
      });
    });
    
    return allFoodQuestions;
  };

  const foodQuestions = getFoodQuestionsData();

  // Determine quiz type based on location
  useEffect(() => {
    const foodLocations = ['canteen', 'restaurant', 'coffee_shop'];
    if (foodLocations.includes(locationType)) {
      setQuizType('food');
    } else {
      setQuizType('academic');
    }
  }, [locationType]);

  // Get questions for current location
  const getLocationQuestions = (locationId: string): QuizQuestion[] => {
    const locationQuestions = quizQuestions.filter(q => q.locationId === locationId);
    if (locationQuestions.length === 0) {
      // Fallback to general questions
      return quizQuestions.filter(q => q.category === 'general');
    }
    return locationQuestions;
  };

  // Get food questions for current location
  const getFoodQuestions = (locationId: string): FoodQuestion[] => {
    const locationFoodQuestions = foodQuestions.filter(q => q.locationId === locationId);
    if (locationFoodQuestions.length === 0) {
      // Fallback to general food questions
      return foodQuestions.filter(q => q.category === 'food');
    }
    return locationFoodQuestions;
  };

  // Timer countdown
  useEffect(() => {
    if (phase === 'quiz' && timeLeft > 0 && selectedAnswer === null) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && selectedAnswer === null) {
      // Time's up
      handleTimeUp();
    }
  }, [phase, timeLeft, selectedAnswer]);

  // Start gacha animation
  const startGacha = () => {
    setIsRevealing(true);
    
    // Simulate gacha spinning for 3 seconds
    setTimeout(() => {
      if (quizType === 'food') {
        const availableFoodQuestions = getFoodQuestions(locationId);
        const randomFoodQuestion = availableFoodQuestions[Math.floor(Math.random() * availableFoodQuestions.length)];
        setSelectedFoodQuestion(randomFoodQuestion);
      } else {
        const availableQuestions = getLocationQuestions(locationId);
        const randomQuestion = availableQuestions[Math.floor(Math.random() * availableQuestions.length)];
        setSelectedQuestion(randomQuestion);
      }
      setPhase('quiz');
      setIsRevealing(false);
      setTimeLeft(30); // Reset timer
    }, 3000);
  };

  // Handle answer selection
  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return; // Already answered
    
    setSelectedAnswer(answerIndex);
    const currentQuestion = quizType === 'food' ? selectedFoodQuestion : selectedQuestion;
    const correct = answerIndex === currentQuestion?.correctAnswer;
    setIsCorrect(correct);
    
    if (correct) {
      const timeBonus = Math.floor(timeLeft * 2); // 2 points per second remaining
      const totalScore = (currentQuestion?.points || 0) + timeBonus;
      setScore(totalScore);
    } else {
      setScore(0);
    }
    
    // Show result after 2 seconds
    setTimeout(() => {
      setPhase('result');
    }, 2000);
  };

  // Handle time up
  const handleTimeUp = () => {
    setSelectedAnswer(-1); // Mark as time up
    setIsCorrect(false);
    setScore(0);
    setTimeout(() => {
      setPhase('result');
    }, 1000);
  };

  // Handle completion
  const handleComplete = () => {
    onComplete(score, isCorrect);
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center">
      <AnimatePresence mode="wait">
        {/* Gacha Phase */}
        {phase === 'gacha' && (
          <motion.div
            key="gacha"
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 max-w-md w-full mx-4 border border-gray-700"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-4">
                {quizType === 'food' ? '🍽️ Food Challenge' : '🎯 Quiz Challenge'}
              </h2>
              <p className="text-gray-300 mb-8">
                {quizType === 'food' 
                  ? 'Guess which shop sells this delicious food!'
                  : `Test your knowledge about ${locationId.replace('_', ' ')}!`
                }
              </p>
              
              {/* Gacha Box */}
              <motion.div
                className="w-48 h-48 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl border-4 border-blue-300 shadow-2xl relative overflow-hidden mb-8"
                animate={isRevealing ? {
                  rotateY: [0, 360],
                  scale: [1, 1.1, 1]
                } : {}}
                transition={{ duration: 0.5, repeat: isRevealing ? Infinity : 0 }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    className="text-6xl"
                    animate={isRevealing ? {
                      rotate: [0, 360],
                      scale: [1, 1.2, 1]
                    } : {}}
                    transition={{ duration: 1, repeat: isRevealing ? Infinity : 0 }}
                  >
                    {quizType === 'food' ? '🍽️' : '❓'}
                  </motion.div>
                </div>
                
                {/* Shine effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent"
                  animate={isRevealing ? {
                    opacity: [0.3, 0.7, 0.3]
                  } : {}}
                  transition={{ duration: 0.8, repeat: isRevealing ? Infinity : 0 }}
                />
              </motion.div>
              
              {!isRevealing ? (
                <motion.button
                  onClick={startGacha}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-8 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-lg"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {quizType === 'food' ? '🎲 Get Food Challenge!' : '🎲 Get Quiz Question!'}
                </motion.button>
              ) : (
                <div className="text-yellow-400 text-sm font-medium">
                  🎰 Selecting question...
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Quiz Phase */}
        {phase === 'quiz' && (selectedQuestion || selectedFoodQuestion) && (
          <motion.div
            key="quiz"
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 max-w-4xl w-full mx-4 border border-gray-700"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
              <div className="text-white">
                <h2 className="text-2xl font-bold">
                  {quizType === 'food' ? '🍽️ Food Challenge' : '🎯 Quiz Challenge'}
                </h2>
                <p className="text-gray-400">
                  {quizType === 'food' ? 'Identify the correct shop' : 'Choose the correct answer'}
                </p>
              </div>
              
              {/* Timer */}
              <motion.div
                className={`text-3xl font-bold ${
                  timeLeft <= 10 ? 'text-red-400' : timeLeft <= 20 ? 'text-yellow-400' : 'text-green-400'
                }`}
                animate={timeLeft <= 10 ? {
                  scale: [1, 1.1, 1],
                } : {}}
                transition={{ duration: 0.5, repeat: timeLeft <= 10 ? Infinity : 0 }}
              >
                ⏰ {timeLeft}s
              </motion.div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-2 bg-gray-700 rounded-full mb-8 overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${
                  timeLeft <= 10 ? 'bg-red-500' : timeLeft <= 20 ? 'bg-yellow-500' : 'bg-green-500'
                }`}
                initial={{ width: '100%' }}
                animate={{ width: `${(timeLeft / 30) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>

            {/* Question */}
            <motion.div
              className="bg-white/10 rounded-2xl p-6 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {quizType === 'food' && selectedFoodQuestion ? (
                <>
                  {/* Food Image */}
                  <div className="w-full h-48 bg-gray-700 rounded-xl mb-4 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center">
                      <div className="text-center text-white">
                        <div className="text-6xl mb-2">🍽️</div>
                        <p className="text-sm">Food Image</p>
                        <p className="text-xs opacity-75">{selectedFoodQuestion.image}</p>
                      </div>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedFoodQuestion.question}
                  </h3>
                </>
              ) : (
                <h3 className="text-xl font-bold text-white mb-4">
                  {selectedQuestion?.question}
                </h3>
              )}
            </motion.div>

            {/* Answer Options */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(quizType === 'food' ? selectedFoodQuestion?.options : selectedQuestion?.options)?.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const currentQuestion = quizType === 'food' ? selectedFoodQuestion : selectedQuestion;
                const isCorrectAnswer = index === currentQuestion?.correctAnswer;
                const showResult = selectedAnswer !== null;
                
                let buttonClass = 'bg-gray-700 hover:bg-gray-600 text-white';
                
                if (showResult) {
                  if (isSelected && isCorrectAnswer) {
                    buttonClass = 'bg-green-500 text-white';
                  } else if (isSelected && !isCorrectAnswer) {
                    buttonClass = 'bg-red-500 text-white';
                  } else if (isCorrectAnswer) {
                    buttonClass = 'bg-green-500/50 text-white';
                  } else {
                    buttonClass = 'bg-gray-600 text-gray-400';
                  }
                }
                
                return (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={selectedAnswer !== null}
                    className={`${buttonClass} p-4 rounded-xl font-semibold text-left transition-all duration-200 disabled:cursor-not-allowed`}
                    whileHover={selectedAnswer === null ? { scale: 1.02 } : {}}
                    whileTap={selectedAnswer === null ? { scale: 0.98 } : {}}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center font-bold">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span>{option}</span>
                      {showResult && isSelected && (
                        <span className="ml-auto text-xl">
                          {isCorrectAnswer ? '✅' : '❌'}
                        </span>
                      )}
                      {showResult && !isSelected && isCorrectAnswer && (
                        <span className="ml-auto text-xl">✅</span>
                      )}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Result Feedback */}
            {selectedAnswer !== null && (
              <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className={`text-2xl font-bold mb-2 ${
                  isCorrect ? 'text-green-400' : 'text-red-400'
                }`}>
                  {isCorrect ? '🎉 Correct!' : selectedAnswer === -1 ? '⏰ Time\'s Up!' : '❌ Incorrect!'}
                </div>
                <div className="text-white text-lg">
                  Score: {score} points
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* Result Phase */}
        {phase === 'result' && (
          <motion.div
            key="result"
            className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 max-w-md w-full mx-4 border border-gray-700"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div className="text-center">
              <motion.div
                className="text-6xl mb-4"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 1 }}
              >
                {isCorrect ? '🎉' : '😅'}
              </motion.div>
              
              <h2 className={`text-3xl font-bold mb-4 ${
                isCorrect ? 'text-green-400' : 'text-red-400'
              }`}>
                {isCorrect ? 'Well Done!' : 'Good Try!'}
              </h2>
              
              <div className="bg-white/10 rounded-2xl p-4 mb-6">
                <div className="text-white text-lg mb-2">Final Score</div>
                <div className="text-3xl font-bold text-yellow-400">{score} points</div>
              </div>
              
              <motion.button
                onClick={handleComplete}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold py-3 px-8 rounded-xl hover:from-blue-600 hover:to-purple-600 transition-all duration-200 shadow-lg w-full"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Continue Game
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}