"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import {
  getLocationImageUrl,
  getLocationFallbackUrl,
  handleImageError,
} from "@/lib/imageUtils";
import LazyImage from "@/components/LazyImage";

interface LocationImageProps {
  locationId: string;
  locationName: { en: string; th: string };
  locationType: string;
  className?: string;
  alt?: string;
  language?: "en" | "th";
  showOverlay?: boolean;
  overlayContent?: React.ReactNode;
}

export default function LocationImage({
  locationId,
  locationName,
  locationType,
  className = "",
  alt,
  language = "en",
  showOverlay = false,
  overlayContent,
}: LocationImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const imageUrl = getLocationImageUrl(locationId, locationName, locationType);
  const displayName = locationName[language];
  const altText = alt || `${displayName} - PSU Hat Yai Campus`;

  const handleLoad = () => {
    setImageLoaded(true);
  };

  const handleError = (error: Error) => {
    console.warn(`Failed to load image for ${locationId}:`, error);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Optimized Lazy Image */}
      <LazyImage
        src={imageUrl}
        alt={altText}
        className="w-full h-full"
        fallbackSrc={getLocationFallbackUrl(locationName, locationType)}
        cacheKey={`${locationId}_${locationType}`}
        onLoad={handleLoad}
        onError={handleError}
        placeholder={
          <div className="bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-gray-400 border-t-transparent rounded-full"
            />
          </div>
        }
      />

      {/* Overlay */}
      {showOverlay && (
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-4"
        >
          {overlayContent || (
            <div className="text-white">
              <h3 className="font-bold text-lg mb-1">{displayName}</h3>
              <p className="text-sm opacity-90">PSU Hat Yai Campus</p>
            </div>
          )}
        </motion.div>
      )}

      {/* Type Badge */}
      <div className="absolute top-2 right-2">
        <span className="bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-medium">
          {locationType.replace("_", " ").toUpperCase()}
        </span>
      </div>
    </div>
  );
}
