'use client';

import Link from 'next/link';

export default function HowToPlay() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-700 mb-2">
            How to Play Campus Chaos
          </h1>
          <p className="text-gray-600">
            Learn the rules and mechanics of the game
          </p>
        </div>

        {/* Game Overview */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🎯 Game Overview
          </h2>
          <p className="text-gray-700 mb-4">
            Campus Chaos is a hybrid board game where you navigate Prince of Songkla University&apos;s Hat Yai Campus 
            while managing your student life. Compete with friends to earn the most University Life Points by 
            completing missions, playing minigames, and managing your Hunger, Stress, and Sleepiness stats.
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl mb-2">🎲</div>
              <h3 className="font-semibold text-blue-700">Roll & Move</h3>
              <p className="text-sm text-blue-600">Roll dice to move around campus</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl mb-2">🎮</div>
              <h3 className="font-semibold text-green-700">Play Minigames</h3>
              <p className="text-sm text-green-600">Earn points through campus challenges</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl mb-2">🏆</div>
              <h3 className="font-semibold text-purple-700">Complete Missions</h3>
              <p className="text-sm text-purple-600">Visit assigned locations for bonuses</p>
            </div>
          </div>
        </div>

        {/* Game Flow */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🔄 Turn Sequence
          </h2>
          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm">1</div>
              <div>
                <h3 className="font-semibold text-gray-800">Status Check</h3>
                <p className="text-gray-600">View your current stats and active buffs/debuffs. Hunger increases by +1.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm">2</div>
              <div>
                <h3 className="font-semibold text-gray-800">Roll Dice</h3>
                <p className="text-gray-600">Roll the dice to determine how far you can move (affected by hunger debuff).</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm">3</div>
              <div>
                <h3 className="font-semibold text-gray-800">Choose Destination</h3>
                <p className="text-gray-600">Select where to move within your dice roll range.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
              <div>
                <h3 className="font-semibold text-gray-800">Location Effects</h3>
                <p className="text-gray-600">Experience the effects of your chosen location and play minigames.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats System */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            📊 Student Life Stats
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-red-700 mb-2">🍽️ Hunger (0-5)</h3>
              <p className="text-sm text-gray-600 mb-2">Increases +1 each turn. Reduce by visiting canteens, restaurants, or coffee shops.</p>
              <p className="text-xs text-red-600"><strong>Max Effect:</strong> Dice rolls are halved</p>
            </div>
            <div>
              <h3 className="font-semibold text-orange-700 mb-2">😰 Stress (0-5)</h3>
              <p className="text-sm text-gray-600 mb-2">Increases from failed minigames. Reduce by visiting parks or student union.</p>
              <p className="text-xs text-orange-600"><strong>Effect:</strong> Reduces minigame scores by up to 50%</p>
            </div>
            <div>
              <h3 className="font-semibold text-blue-700 mb-2">😴 Sleepiness (0-5)</h3>
              <p className="text-sm text-gray-600 mb-2">Increases from events. Reduce by visiting dorms or libraries.</p>
              <p className="text-xs text-blue-600"><strong>Max Effect:</strong> Skip next 2 turns</p>
            </div>
          </div>
        </div>

        {/* Locations */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🏛️ Campus Locations
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Stat Recovery Locations</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>🍽️ <strong>Canteens/Restaurants:</strong> Reduce Hunger</li>
                <li>☕ <strong>Coffee Shops:</strong> Reduce Hunger</li>
                <li>🌳 <strong>Parks:</strong> Reduce Stress</li>
                <li>🏢 <strong>Student Union:</strong> Reduce Stress</li>
                <li>🏠 <strong>Dorms:</strong> Reduce Sleepiness + Double Dice</li>
                <li>📚 <strong>Libraries:</strong> Reduce Sleepiness + Double Dice</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">Special Locations</h3>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>🚌 <strong>Bus Stops:</strong> Grant Bus Pass (teleport to any bus stop)</li>
                <li>🏛️ <strong>Faculty Buildings:</strong> Trigger minigames</li>
                <li>🗼 <strong>Landmarks:</strong> Trigger minigames</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Minigames */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🎮 Minigames
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-blue-700 mb-2">👁️ Eye Spy PSU</h3>
              <p className="text-sm text-gray-600">Identify campus locations from close-up photos.</p>
            </div>
            <div>
              <h3 className="font-semibold text-green-700 mb-2">🍜 Gourmet Guru</h3>
              <p className="text-sm text-gray-600">Guess which campus eatery serves the displayed food.</p>
            </div>
            <div>
              <h3 className="font-semibold text-purple-700 mb-2">🧠 PSU Trivia</h3>
              <p className="text-sm text-gray-600">Answer questions about university history and facts.</p>
            </div>
            <div>
              <h3 className="font-semibold text-yellow-700 mb-2">😀 Emoji Decoder</h3>
              <p className="text-sm text-gray-600">Decode emoji sequences to identify locations or events.</p>
            </div>
          </div>
          <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Tip:</strong> High stress levels reduce your minigame scores. Visit parks or student union to manage stress!
            </p>
          </div>
        </div>

        {/* Winning */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            🏆 How to Win
          </h2>
          <p className="text-gray-700 mb-4">
            The player with the most <strong>University Life Points</strong> at the end of the game wins!
          </p>
          <div className="space-y-2 text-sm text-gray-600">
            <p>• Earn points by succeeding in minigames</p>
            <p>• Complete your assigned missions for bonus points (50 points each)</p>
            <p>• Manage your stats to avoid penalties</p>
            <p>• Use buffs strategically to maximize your performance</p>
          </div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link href="/">
            <button type="button" className="btn-primary px-8 py-4 text-lg">
              ← Back to Main Menu
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}