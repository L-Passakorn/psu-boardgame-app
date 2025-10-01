'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import LocationImage from '@/components/LocationImage';

interface ImageGalleryProps {
  locations: Array<{
    id: string;
    name: { en: string; th: string };
    type: string;
  }>;
  language?: 'en' | 'th';
  className?: string;
}

export default function ImageGallery({ 
  locations, 
  language = 'en', 
  className = '' 
}: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleImageClick = (index: number) => {
    setSelectedIndex(index);
    setIsModalOpen(true);
  };

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % locations.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + locations.length) % locations.length);
  };

  return (
    <div className={className}>
      {/* Gallery Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {locations.map((location, index) => (
          <motion.div
            key={location.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="aspect-square cursor-pointer rounded-xl overflow-hidden shadow-lg"
            onClick={() => handleImageClick(index)}
          >
            <LocationImage
              locationId={location.id}
              locationName={location.name}
              locationType={location.type}
              className="w-full h-full"
              language={language}
              showOverlay={true}
              overlayContent={
                <div className="text-white p-2">
                  <p className="text-sm font-medium truncate">
                    {location.name[language]}
                  </p>
                </div>
              }
            />
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              {/* Navigation Buttons */}
              {locations.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              {/* Main Image */}
              <div className="aspect-video w-full max-w-4xl rounded-xl overflow-hidden">
                <LocationImage
                  locationId={locations[selectedIndex].id}
                  locationName={locations[selectedIndex].name}
                  locationType={locations[selectedIndex].type}
                  className="w-full h-full"
                  language={language}
                  showOverlay={true}
                  overlayContent={
                    <div className="text-white p-6">
                      <h2 className="text-2xl font-bold mb-2">
                        {locations[selectedIndex].name[language]}
                      </h2>
                      <p className="text-lg opacity-90">
                        PSU Hat Yai Campus
                      </p>
                      <p className="text-sm opacity-75 mt-2">
                        {selectedIndex + 1} of {locations.length}
                      </p>
                    </div>
                  }
                />
              </div>

              {/* Thumbnails */}
              {locations.length > 1 && (
                <div className="flex justify-center mt-4 gap-2 max-w-full overflow-x-auto pb-2">
                  {locations.map((location, index) => (
                    <motion.div
                      key={location.id}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-16 h-16 rounded-lg overflow-hidden cursor-pointer border-2 transition-colors ${
                        index === selectedIndex ? 'border-white' : 'border-transparent'
                      }`}
                      onClick={() => setSelectedIndex(index)}
                    >
                      <LocationImage
                        locationId={location.id}
                        locationName={location.name}
                        locationType={location.type}
                        className="w-full h-full"
                        language={language}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}