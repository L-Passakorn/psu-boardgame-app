"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { useGame } from "../../hooks/useGame";
import LocationSelector from "../../components/LocationSelector";
import TurnAnimation from "../../components/game/TurnAnimation";

type GameUIPhase = "starting" | "turn-animation" | "gameplay" | "game-over";

export default function GamePage() {
  const router = useRouter();
  const {
    players,
    currentPlayer,
    gamePhase,
    currentTurn,
    totalTurns,
    nextTurn,
    isGameFinished,
    getWinner,
  } = useGame();

  const [uiPhase, setUIPhase] = useState<GameUIPhase>("starting");
  const [showStartingPlayer, setShowStartingPlayer] = useState(true);

  useEffect(() => {
    // If no players are set up, redirect to setup
    if (players.length === 0) {
      router.push("/setup");
      return;
    }

    // Check if game is finished
    if (isGameFinished()) {
      setUIPhase("game-over");
      return;
    }

    // Start with starting player animation only on first turn
    if (currentTurn === 1 && showStartingPlayer) {
      setUIPhase("starting");
    } else {
      setUIPhase("turn-animation");
    }
  }, [players.length, router, currentTurn, isGameFinished, showStartingPlayer]);

  const handleStartFirstTurn = () => {
    setShowStartingPlayer(false);
    setUIPhase("turn-animation");
  };

  const handleTurnAnimationComplete = () => {
    setUIPhase("gameplay");
  };

  const handleLocationSelected = (locationId: string) => {
    console.log(`Player selected location: ${locationId}`);
    // Location effects are already applied in the store
  };

  const handleTurnComplete = () => {
    // Move to next turn
    nextTurn();

    // Check if game is finished
    if (isGameFinished()) {
      setUIPhase("game-over");
    } else {
      setUIPhase("turn-animation");
    }
  };

  if (players.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-primary-800">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center text-white"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-16 h-16 border-4 border-white border-t-transparent rounded-full mx-auto mb-4"
          />
          <p className="text-xl">Loading game...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      {/* Starting Player Animation */}
      {uiPhase === "starting" && (
        <motion.div
          key="starting"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen bg-gradient-to-br from-primary-600 to-primary-800 flex items-center justify-center p-4"
        >
          <div className="text-center max-w-md w-full px-6">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="mb-8"
            >
              <h1 className="text-5xl font-black text-white mb-6 drop-shadow-lg">
                🎮 Game Start!
              </h1>

              <div className="relative">
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    boxShadow: [
                      "0 0 20px rgba(255,255,255,0.3)",
                      "0 0 40px rgba(255,255,255,0.6)",
                      "0 0 20px rgba(255,255,255,0.3)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-32 h-32 rounded-full mx-auto flex items-center justify-center text-white font-bold text-4xl shadow-2xl"
                  style={{ backgroundColor: currentPlayer?.color || "#3b82f6" }}
                >
                  {currentPlayer?.name.charAt(0).toUpperCase()}
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-6"
                >
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {currentPlayer?.name}
                  </h2>
                  <p className="text-xl text-white/80 mb-6">You go first! 🚀</p>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-4"
            >
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <p className="text-white/80 text-sm mb-2">Game Settings</p>
                <div className="flex justify-between text-white font-medium">
                  <span>👥 {players.length} Players</span>
                  <span>🎯 {totalTurns} Turns</span>
                </div>
              </div>

              <motion.button
                onClick={handleStartFirstTurn}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-primary-700 w-full py-4 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
              >
                🎲 Start Adventure
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Turn Animation */}
      {uiPhase === "turn-animation" && (
        <motion.div
          key="turn-animation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <TurnAnimation
            turnNumber={currentTurn}
            onComplete={handleTurnAnimationComplete}
            duration={3000}
          />
        </motion.div>
      )}

      {/* Main Gameplay */}
      {uiPhase === "gameplay" && (
        <motion.div
          key="gameplay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <LocationSelector
            onLocationSelected={handleLocationSelected}
            onTurnComplete={handleTurnComplete}
          />
        </motion.div>
      )}

      {/* Game Over */}
      {uiPhase === "game-over" && (
        <motion.div
          key="game-over"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 flex items-center justify-center p-4"
        >
          <div className="text-center max-w-2xl mx-auto px-6">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="mb-8"
            >
              <h1 className="text-6xl font-black text-white mb-6 drop-shadow-lg">
                🏆 Game Over!
              </h1>

              {getWinner() && (
                <div className="bg-white/20 backdrop-blur-lg rounded-3xl p-8 border border-white/30">
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-24 h-24 rounded-full mx-auto flex items-center justify-center text-white font-bold text-3xl shadow-2xl mb-4"
                    style={{ backgroundColor: getWinner()?.color }}
                  >
                    👑
                  </motion.div>
                  <h2 className="text-4xl font-bold text-white mb-2">
                    {getWinner()?.name} Wins!
                  </h2>
                  <p className="text-2xl text-white/80 mb-4">
                    {getWinner()?.universityLifePoints} University Life Points
                  </p>

                  {/* Final Leaderboard */}
                  <div className="bg-white/10 rounded-2xl p-4 mt-6">
                    <h3 className="text-white font-bold mb-3">
                      Final Rankings
                    </h3>
                    <div className="space-y-2">
                      {[...players]
                        .sort(
                          (a, b) =>
                            b.universityLifePoints - a.universityLifePoints
                        )
                        .map((player, index) => (
                          <div
                            key={player.id}
                            className="flex items-center gap-3 p-2 bg-white/10 rounded-lg"
                          >
                            <span className="text-white font-bold w-8">
                              #{index + 1}
                            </span>
                            <div
                              className="w-6 h-6 rounded-full"
                              style={{ backgroundColor: player.color }}
                            />
                            <span className="flex-1 text-white font-medium text-left">
                              {player.name}
                            </span>
                            <span className="text-white font-bold">
                              {player.universityLifePoints} pts
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="space-y-4"
            >
              <motion.button
                onClick={() => router.push("/")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-purple-700 px-8 py-4 rounded-2xl text-xl font-bold shadow-2xl hover:shadow-3xl transition-all duration-300"
              >
                🏠 Back to Menu
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
