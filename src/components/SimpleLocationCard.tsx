'use client';

import React from 'react';
import { motion } from 'motion/react';
import LocationImage from '@/components/LocationImage';

// Simple location interface that matches what gameStore returns
interface SimpleLocation {
  id: string;
  name: { en: string; th: string };
  position: number;
  type: string;
  effects: string[];
  isSpecial: boolean;
}

interface SimpleLocationCardProps {
  location: SimpleLocation;
  onClick?: () => void;
  isSelected?: boolean;
  language?: 'en' | 'th';
}

export default function SimpleLocationCard({ 
  location, 
  onClick, 
  isSelected = false,
  language = 'en'
}: SimpleLocationCardProps) {
  
  const getTypeColor = (type: string) => {
    const colors = {
      faculty: 'bg-blue-500',
      canteen: 'bg-pink-500',
      restaurant: 'bg-pink-500',
      coffee_shop: 'bg-pink-500',
      market: 'bg-pink-600',
      park: 'bg-green-500',
      student_union: 'bg-green-500',
      dorm: 'bg-purple-500',
      library: 'bg-purple-500',
      gym: 'bg-emerald-500',
      fitness_center: 'bg-emerald-500',
      health_center: 'bg-emerald-500',
      bus_stop: 'bg-gray-500',
      landmark: 'bg-yellow-500',
      minigame: 'bg-orange-500',
      random_event: 'bg-red-500',
      normal: 'bg-gray-400'
    };
    
    return colors[type as keyof typeof colors] || 'bg-gray-400';
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      faculty: '🏛️',
      canteen: '🍽️',
      restaurant: '🍽️',
      coffee_shop: '☕',
      market: '🛒',
      park: '🌳',
      student_union: '🏢',
      dorm: '🏠',
      library: '📚',
      gym: '💪',
      fitness_center: '🏋️',
      health_center: '🏥',
      bus_stop: '🚌',
      landmark: '🗼',
      minigame: '🎮',
      random_event: '🎲',
      normal: '🚶'
    };
    
    return icons[type as keyof typeof icons] || '📍';
  };

  const getTypeText = (type: string) => {
    const types = {
      en: {
        faculty: 'Faculty',
        canteen: 'Canteen',
        restaurant: 'Restaurant',
        coffee_shop: 'Coffee Shop',
        market: 'Market',
        park: 'Park',
        student_union: 'Student Union',
        dorm: 'Dormitory',
        library: 'Library',
        gym: 'Gym',
        fitness_center: 'Fitness Center',
        health_center: 'Health Center',
        bus_stop: 'Bus Stop',
        landmark: 'Landmark',
        minigame: 'Game Center',
        random_event: 'Random Event',
        normal: 'Path'
      },
      th: {
        faculty: 'คณะ',
        canteen: 'โรงอาหาร',
        restaurant: 'ร้านอาหาร',
        coffee_shop: 'คาเฟ่',
        market: 'ตลาด',
        park: 'สวน',
        student_union: 'อาคารกิจกรรม',
        dorm: 'หอพัก',
        library: 'ห้องสมุด',
        gym: 'ยิม',
        fitness_center: 'ศูนย์ฟิตเนส',
        health_center: 'ศูนย์สุขภาพ',
        bus_stop: 'ป้ายรถเมล์',
        landmark: 'สถานที่สำคัญ',
        minigame: 'ศูนย์เกม',
        random_event: 'เหตุการณ์สุ่ม',
        normal: 'ทางเดิน'
      }
    };
    
    return types[language][type as keyof typeof types[typeof language]] || type;
  };

  const getEffectText = (effect: string) => {
    const effects = {
      en: {
        reduce_hunger: 'Reduces Hunger',
        reduce_stress: 'Reduces Stress',
        reduce_sleepiness: 'Reduces Sleepiness',
        double_dice_next_turn: 'Double Dice Next Turn',
        bus_pass_buff: 'Bus Pass Available',
        minigame_trigger: 'Minigame Available'
      },
      th: {
        reduce_hunger: 'ลดความหิว',
        reduce_stress: 'ลดความเครียด',
        reduce_sleepiness: 'ลดความง่วง',
        double_dice_next_turn: 'ทอยลูกเต๋าคู่เทิร์นถัดไป',
        bus_pass_buff: 'มีบัตรรถเมล์',
        minigame_trigger: 'มีมินิเกม'
      }
    };
    
    return effects[language][effect as keyof typeof effects[typeof language]] || effect;
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      whileTap={{ scale: 0.97 }}
      className={`bg-white rounded-2xl shadow-lg cursor-pointer transition-all duration-300 border-2 relative overflow-hidden ${
        isSelected 
          ? 'border-blue-500 shadow-2xl ring-4 ring-blue-100' 
          : 'border-transparent hover:shadow-2xl hover:border-gray-200'
      }`}
      onClick={onClick}
    >
      {/* Location Image */}
      <div className="h-48 w-full">
        <LocationImage
          locationId={location.id}
          locationName={location.name}
          locationType={location.type}
          className="w-full h-full rounded-t-2xl"
          language={language}
          showOverlay={true}
          overlayContent={
            <div className="text-white">
              <h3 className="font-bold text-lg mb-1">{location.name[language]}</h3>
              <p className="text-sm opacity-90">{getTypeText(location.type)}</p>
            </div>
          }
        />
      </div>
      
      {/* Content */}
      <div className="p-6">
        {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3 flex-1">
              <motion.div 
                className={`w-12 h-12 rounded-xl ${getTypeColor(location.type)} flex items-center justify-center text-white text-xl shadow-md`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {getTypeIcon(location.type)}
              </motion.div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-800 leading-tight mb-1">
                  {location.name[language]}
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500">
                    Position {location.position}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col items-end gap-2">
              {location.isSpecial && (
                <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-md">
                  ⭐ {language === 'en' ? 'Special' : 'พิเศษ'}
                </div>
              )}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center"
                >
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </motion.div>
              )}
            </div>
          </div>

        {/* Effects */}
        {location.effects.length > 0 && (
          <div className="space-y-3 mb-4">
            <p className="text-xs font-semibold text-gray-700 flex items-center gap-1">
              <span>✨</span>
              {language === 'en' ? 'Benefits:' : 'ประโยชน์:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {location.effects.slice(0, 3).map((effect, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-medium border border-blue-200"
                >
                  {getEffectText(effect)}
                </motion.span>
              ))}
              {location.effects.length > 3 && (
                <span className="bg-gray-50 text-gray-600 px-3 py-1.5 rounded-full text-xs font-medium border border-gray-200">
                  +{location.effects.length - 3} {language === 'en' ? 'more' : 'เพิ่มเติม'}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Action Hint */}
        <div className="mt-4 pt-3 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">
              {language === 'en' ? 'Campus Location' : 'สถานที่ในมหาวิทยาลัย'}
            </p>
            <motion.div
              className="flex items-center text-xs font-medium text-blue-600"
              whileHover={{ x: 2 }}
            >
              <span>{language === 'en' ? 'Select' : 'เลือก'}</span>
              <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}