'use client';

interface StatusBarProps {
  currentTurn: number;
  totalTurns: number;
  currentPlayerName: string;
  currentPlayerColor: string;
}

export default function StatusBar({ 
  currentTurn, 
  totalTurns, 
  currentPlayerName, 
  currentPlayerColor 
}: StatusBarProps) {
  const progress = (currentTurn / totalTurns) * 100;

  return (
    <div className="bg-white shadow-md border-b border-gray-200 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
              style={{ backgroundColor: currentPlayerColor }}
            >
              {currentPlayerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-semibold text-gray-800">{currentPlayerName}&apos;s Turn</div>
              <div className="text-sm text-gray-600">Turn {currentTurn} of {totalTurns}</div>
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-sm text-gray-600">Game Progress</div>
            <div className="font-semibold text-gray-800">{Math.round(progress)}%</div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}