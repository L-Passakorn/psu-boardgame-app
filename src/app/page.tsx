"use client";

import Link from "next/link";
import { useGame } from "../hooks/useGame";

export default function Home() {
  const { resetGame } = useGame();

  const handleNewGame = () => {
    resetGame();
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-primary-50 to-blue-100">
      <div className="text-center max-w-md w-full">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-primary-700 mb-2 tracking-wide">
            Campus Chaos
          </h1>
          <p className="text-xl font-medium text-gray-600 mb-2">
            The Semester Survival
          </p>
          <p className="text-sm font-light text-gray-500">
            Prince of Songkla University, Hat Yai Campus
          </p>
        </div>

        <div className="space-y-4">
          <Link href="/setup" onClick={handleNewGame}>
            <button
              type="button"
              className="btn-primary w-full text-lg py-4 font-medium"
            >
              🎮 New Game
            </button>
          </Link>
          <Link href="/how-to-play">
            <button
              type="button"
              className="btn-secondary w-full text-lg py-4 font-medium"
            >
              📖 How to Play
            </button>
          </Link>
        </div>

        <div className="mt-8 text-xs text-gray-400 font-light">
          <p>A hybrid board game experience</p>
          <p>Mobile-first web application</p>
        </div>
      </div>
    </main>
  );
}
