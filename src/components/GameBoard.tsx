"use client";

import { useGame } from "../hooks/useGame";
import { useEffect, useState } from "react";
import { BoardData, loadBoardData, BoardLocation } from "../lib/dataLoader";

interface GameBoardProps {
  onLocationSelect?: (position: number) => void;
  availablePositions?: number[];
  highlightPath?: number[];
  animatingPlayer?: string | null;
  animationPath?: number[];
}

export default function GameBoard({
  onLocationSelect,
  availablePositions = [],
  highlightPath = [],
  animatingPlayer = null,
  animationPath = [],
}: GameBoardProps) {
  const { players } = useGame();
  const [boardData, setBoardData] = useState<BoardData | null>(null);
  const [animatingPosition, setAnimatingPosition] = useState<number | null>(
    null
  );

  useEffect(() => {
    loadBoardData().then(setBoardData);
  }, []);

  // Handle player movement animation
  useEffect(() => {
    if (animatingPlayer && animationPath.length > 0) {
      let currentStep = 0;
      const animateStep = () => {
        if (currentStep < animationPath.length) {
          setAnimatingPosition(animationPath[currentStep]);
          currentStep++;
          setTimeout(animateStep, 500); // 500ms per tile
        } else {
          setAnimatingPosition(null);
        }
      };
      animateStep();
    }
  }, [animatingPlayer, animationPath]);

  if (!boardData) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Campus Map</h3>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-2 text-gray-600">Loading campus map...</span>
        </div>
      </div>
    );
  }

  const tileSize = 60;
  const boardWidth = 11; // 11 tiles wide
  const boardHeight = 11; // 11 tiles tall

  // Monopoly-style board layout: tiles around the perimeter
  const getTilePosition = (position: number) => {
    if (position <= 10) {
      // Bottom row (right to left)
      return { x: (10 - position) * tileSize, y: 10 * tileSize };
    } else if (position <= 20) {
      // Left side (bottom to top)
      return { x: 0, y: (20 - position) * tileSize };
    } else if (position <= 30) {
      // Top row (left to right)
      return { x: (position - 20) * tileSize, y: 0 };
    } else {
      // Right side (top to bottom)
      return { x: 10 * tileSize, y: (position - 30) * tileSize };
    }
  };

  const getLocationColor = (location: BoardLocation) => {
    switch (location.type) {
      case "faculty":
        return "bg-blue-500";
      case "canteen":
      case "restaurant":
      case "coffee_shop":
        return "bg-pink-500";
      case "park":
      case "student_union":
        return "bg-green-500";
      case "dorm":
      case "library":
        return "bg-purple-500";
      case "bus_stop":
        return "bg-gray-500";
      case "landmark":
        return "bg-yellow-500";
      default:
        return "bg-gray-300";
    }
  };

  const handleTileClick = (position: number) => {
    if (availablePositions.includes(position) && onLocationSelect) {
      onLocationSelect(position);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Campus Map</h3>

      <div
        className="relative bg-green-100 rounded-lg mx-auto border-4 border-gray-800"
        style={{
          width: boardWidth * tileSize,
          height: boardHeight * tileSize,
        }}
      >
        {/* Center area - University logo */}
        <div
          className="absolute bg-green-200 border-2 border-gray-600 rounded-lg flex flex-col items-center justify-center"
          style={{
            left: tileSize * 2,
            top: tileSize * 2,
            width: tileSize * 6,
            height: tileSize * 6,
          }}
        >
          <div className="text-2xl font-bold text-gray-700">PSU</div>
          <div className="text-sm text-gray-600">Hat Yai Campus</div>
          <div className="text-xs text-gray-500 mt-2">🏛️ 🌳 📚</div>
        </div>

        {/* Board tiles */}
        {boardData.locations.map((location) => {
          const tilePos = getTilePosition(location.position);
          const isAvailable = availablePositions.includes(location.position);
          const isInPath = highlightPath.includes(location.position);
          const isAnimating = animatingPosition === location.position;

          return (
            <div
              key={location.id}
              className={`absolute border-2 border-gray-700 cursor-pointer transition-all duration-300 ${getLocationColor(
                location
              )} ${isAvailable ? "ring-4 ring-yellow-400 animate-pulse" : ""} ${
                isInPath ? "ring-2 ring-blue-400 bg-blue-100" : ""
              } ${isAnimating ? "ring-4 ring-green-400 animate-bounce" : ""} ${
                location.isSpecial ? "border-4 border-white shadow-lg" : ""
              }`}
              style={{
                left: tilePos.x,
                top: tilePos.y,
                width: tileSize,
                height: tileSize,
              }}
              onClick={() => handleTileClick(location.position)}
              title={`${location.name.en} (Position ${location.position})`}
            >
              {/* Tile content */}
              <div className="w-full h-full flex flex-col items-center justify-center text-white text-xs p-1">
                <div className="font-bold text-xs">{location.position}</div>
                {location.isSpecial && (
                  <div className="text-xs text-center leading-tight mt-1">
                    {location.name.en.split(" ").slice(0, 2).join(" ")}
                  </div>
                )}
              </div>

              {/* Corner positions get special styling */}
              {[0, 10, 20, 30].includes(location.position) && (
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 to-orange-500 opacity-20 rounded"></div>
              )}
            </div>
          );
        })}

        {/* Player pieces */}
        {players.map((player) => {
          const playersAtSamePosition = players.filter(
            (p) => p.position === player.position
          );
          const indexAtPosition = playersAtSamePosition.findIndex(
            (p) => p.id === player.id
          );

          // Arrange multiple players in a grid within the tile
          const playersPerRow = 2;
          const playerRow = Math.floor(indexAtPosition / playersPerRow);
          const playerCol = indexAtPosition % playersPerRow;
          const playerSize = 16;
          const offsetX = playerCol * (playerSize + 2) + 8;
          const offsetY = playerRow * (playerSize + 2) + 8;

          // Check if this player is currently animating
          const isPlayerAnimating =
            animatingPlayer === player.id && animatingPosition !== null;
          const displayPosition = isPlayerAnimating
            ? animatingPosition
            : player.position;
          const displayTilePos = getTilePosition(displayPosition!);

          return (
            <div
              key={player.id}
              className={`absolute rounded-full border-2 border-white shadow-lg transition-all duration-500 z-20 ${
                isPlayerAnimating ? "animate-pulse" : ""
              }`}
              style={{
                left: displayTilePos.x + offsetX,
                top: displayTilePos.y + offsetY,
                width: playerSize,
                height: playerSize,
                backgroundColor: player.color,
              }}
              title={`${player.name} (Position ${displayPosition})`}
            >
              <div className="w-full h-full rounded-full flex items-center justify-center text-white text-xs font-bold">
                {player.name.charAt(0).toUpperCase()}
              </div>
            </div>
          );
        })}

        {/* Path highlighting arrows */}
        {highlightPath.length > 1 && (
          <svg
            className="absolute inset-0 pointer-events-none"
            style={{ width: "100%", height: "100%" }}
          >
            {highlightPath.slice(0, -1).map((position, index) => {
              const currentTile = getTilePosition(position);
              const nextTile = getTilePosition(highlightPath[index + 1]);
              const centerX1 = currentTile.x + tileSize / 2;
              const centerY1 = currentTile.y + tileSize / 2;
              const centerX2 = nextTile.x + tileSize / 2;
              const centerY2 = nextTile.y + tileSize / 2;

              return (
                <line
                  key={`arrow-${position}-${highlightPath[index + 1]}`}
                  x1={centerX1}
                  y1={centerY1}
                  x2={centerX2}
                  y2={centerY2}
                  stroke="#3b82f6"
                  strokeWidth="3"
                  strokeDasharray="5,5"
                  className="animate-pulse"
                  markerEnd="url(#arrowhead)"
                />
              );
            })}
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="7"
                refX="9"
                refY="3.5"
                orient="auto"
              >
                <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
              </marker>
            </defs>
          </svg>
        )}
      </div>

      {/* Legend */}
      <div className="mt-4 text-xs text-gray-600">
        <p className="mb-2">
          <strong>Legend:</strong>
        </p>
        <div className="grid grid-cols-3 gap-1">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded"></div>
            <span>Faculties</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-500 rounded"></div>
            <span>Landmarks</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-pink-500 rounded"></div>
            <span>Food</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-purple-500 rounded"></div>
            <span>Study</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded"></div>
            <span>Recreation</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gray-500 rounded"></div>
            <span>Transport</span>
          </div>
        </div>
        {highlightPath.length > 0 && (
          <p className="mt-2 text-blue-600 text-xs">
            <span className="inline-block w-2 h-2 bg-blue-400 rounded mr-1"></span>
            Blue path shows movement route
          </p>
        )}
        {animatingPlayer && (
          <p className="mt-1 text-green-600 text-xs">
            <span className="inline-block w-2 h-2 bg-green-400 rounded mr-1 animate-pulse"></span>
            Player is moving...
          </p>
        )}
      </div>
    </div>
  );
}
