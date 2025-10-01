'use client';

import { useEffect, useState } from 'react';

interface TurnAnimationProps {
  turnNumber: number;
  onComplete: () => void;
  duration?: number; // Duration in milliseconds
}

export default function TurnAnimation({ 
  turnNumber, 
  onComplete, 
  duration = 6000 
}: TurnAnimationProps) {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + (100 / (duration / 100));
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            onComplete();
          }, 200);
          return 100;
        }
        return newProgress;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [duration, onComplete]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary-600 to-blue-700 flex items-center justify-center z-50">
      <div className="text-center text-white">
        {/* Main Turn Display */}
        <div className="mb-8">
          <div className="animate-pulse">
            <h1 className="text-8xl font-bold mb-4 drop-shadow-lg">
              Turn {turnNumber}
            </h1>
          </div>
          <div className="text-2xl font-medium opacity-90">
            Get ready for the next round!
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-80 mx-auto">
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-white h-full rounded-full transition-all duration-100 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="text-sm mt-2 opacity-75">
            Loading next turn...
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 animate-bounce delay-100">
          <div className="w-4 h-4 bg-white/30 rounded-full"></div>
        </div>
        <div className="absolute top-20 right-16 animate-bounce delay-300">
          <div className="w-3 h-3 bg-white/40 rounded-full"></div>
        </div>
        <div className="absolute bottom-16 left-20 animate-bounce delay-500">
          <div className="w-5 h-5 bg-white/25 rounded-full"></div>
        </div>
        <div className="absolute bottom-10 right-10 animate-bounce delay-700">
          <div className="w-4 h-4 bg-white/35 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}