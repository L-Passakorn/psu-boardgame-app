'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
// Simple location interface that matches what gameStore returns
interface SimpleLocation {
  id: string;
  name: { en: string; th: string };
  position: number;
  type: string;
  effects: string[];
  isSpecial: boolean;
}
import SimpleLocationCard from '@/components/SimpleLocationCard';
import { ArrowLeft, Search } from 'lucide-react';

interface CategoryLocationListProps {
  category: string;
  locations: SimpleLocation[];
  onLocationSelect: (location: SimpleLocation) => void;
  onBack: () => void;
  language?: 'en' | 'th';
}

export default function CategoryLocationList({ 
  category, 
  locations, 
  onLocationSelect, 
  onBack,
  language = 'en'
}: CategoryLocationListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<SimpleLocation | null>(null);

  const categoryNames = {
    en: {
      faculty: 'Faculty Buildings',
      food: 'Food & Market',
      dorm: 'Dormitories',
      gym: 'Gym & Health',
      park: 'Relax & Chill',
      landmark: 'Landmarks',
      bus_stop: 'Bus Stops',
      random_event: 'Random Events',
      normal: 'Normal Paths'
    },
    th: {
      faculty: 'อาคารคณะ',
      food: 'อาหารและตลาด',
      dorm: 'หอพักนักศึกษา',
      gym: 'ยิมและสุขภาพ',
      park: 'พักผ่อนและผ่อนคลาย',
      landmark: 'สถานที่สำคัญ',
      bus_stop: 'ป้ายรถเมล์',
      random_event: 'เหตุการณ์สุ่ม',
      normal: 'ทางเดินปกติ'
    }
  };

  // Filter locations by category and search term
  const filteredLocations = useMemo(() => {
    // First, exclude normal paths since they're handled separately
    let categoryLocations = locations.filter(loc => loc.type !== 'normal');
    
    // Filter by category
    if (category === 'food') {
      categoryLocations = categoryLocations.filter(loc => 
        ['canteen', 'restaurant', 'coffee_shop', 'market'].includes(loc.type)
      );
    } else if (category === 'bus_stop') {
      categoryLocations = categoryLocations.filter(loc => loc.type === 'bus_stop');
    } else if (category === 'park') {
      categoryLocations = categoryLocations.filter(loc => 
        ['park', 'student_union'].includes(loc.type)
      );
    } else if (category === 'gym') {
      categoryLocations = categoryLocations.filter(loc => 
        ['gym', 'fitness_center', 'health_center'].includes(loc.type)
      );
    } else if (category === 'normal') {
      categoryLocations = categoryLocations.filter(loc => loc.type === 'normal');
    } else {
      categoryLocations = categoryLocations.filter(loc => loc.type === category);
    }
    
    // Filter by search term
    if (searchTerm) {
      categoryLocations = categoryLocations.filter(loc => {
        const name = loc.name[language];
        return name.toLowerCase().includes(searchTerm.toLowerCase());
      });
    }
    
    return categoryLocations;
  }, [locations, category, searchTerm]);

  const handleLocationClick = (location: SimpleLocation) => {
    setSelectedLocation(location);
  };

  const handleConfirmSelection = () => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {language === 'en' ? 'Back to Categories' : 'กลับไปยังหมวดหมู่'}
          </motion.button>
          
          <div className="text-center">
            <h2 className="text-3xl font-bold text-white mb-2">
              {categoryNames[language][category as keyof typeof categoryNames[typeof language]] || category}
            </h2>
            <span className="bg-white/20 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm">
              {filteredLocations.length} {language === 'en' ? 'locations available' : 'สถานที่ที่มีให้เลือก'}
            </span>
          </div>
          
          <div className="w-32" /> {/* Spacer for centering */}
        </div>

        {/* Search */}
        <div className="relative mb-6 max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder={language === 'en' ? 'Search locations...' : 'ค้นหาสถานที่...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/90 backdrop-blur-sm rounded-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
          />
        </div>

        {/* Locations Grid */}
        {filteredLocations.length === 0 ? (
          <div className="text-center py-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <p className="text-white text-lg">
                {language === 'en' ? 'No locations found in this category' : 'ไม่พบสถานที่ในหมวดหมู่นี้'}
              </p>
            </div>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredLocations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <SimpleLocationCard
                  location={location}
                  onClick={() => handleLocationClick(location)}
                  isSelected={selectedLocation?.id === location.id}
                  language={language}
                />
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Selection Confirmation */}
        {selectedLocation && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-gray-200 p-4 shadow-lg"
          >
            <div className="max-w-4xl mx-auto flex items-center justify-between">
              <div>
                <p className="font-semibold text-lg text-gray-800">
                  {selectedLocation.name[language]}
                </p>
                <p className="text-sm text-gray-600">
                  {language === 'en' ? 'University location' : 'สถานที่ในมหาวิทยาลัย'}
                </p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleConfirmSelection}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
              >
                {language === 'en' ? 'Select Location' : 'เลือกสถานที่'}
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}