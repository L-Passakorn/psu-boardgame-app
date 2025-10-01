'use client';

import React from 'react';
import { motion } from 'motion/react';
import { BoardLocation } from '@/lib/dataLoader';
import { getLocationImageUrl, handleImageError } from '@/lib/imageUtils';

interface LocationCardProps {
  location: BoardLocation;
  onClick?: () => void;
  isSelected?: boolean;
  showEffects?: boolean;
  language?: 'en' | 'th';
}

export default function LocationCard({ 
  location, 
  onClick, 
  isSelected = false,
  showEffects = true,
  language = 'en'
}: LocationCardProps) {
  const getEffectText = (effect: string) => {
    const effects = {
      en: {
        reduce_hunger: 'Reduces Hunger',
        reduce_stress: 'Reduces Stress',
        reduce_sleepiness: 'Reduces Sleepiness',
        double_dice_next_turn: 'Double Dice Next Turn',
        bus_pass_buff: 'Bus Pass Available',
        minigame_trigger: 'Minigame Available',
        random_event_trigger: 'Random Event'
      },
      th: {
        reduce_hunger: 'ลดความหิว',
        reduce_stress: 'ลดความเครียด',
        reduce_sleepiness: 'ลดความง่วง',
        double_dice_next_turn: 'ทอยลูกเต๋าคู่เทิร์นถัดไป',
        bus_pass_buff: 'มีบัตรรถเมล์',
        minigame_trigger: 'มีมินิเกม',
        random_event_trigger: 'เหตุการณ์สุ่ม'
      }
    };
    
    return effects[language][effect as keyof typeof effects[typeof language]] || effect;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      faculty: 'bg-blue-100 text-blue-800 border-blue-200',
      canteen: 'bg-pink-100 text-pink-800 border-pink-200',
      restaurant: 'bg-pink-100 text-pink-800 border-pink-200',
      coffee_shop: 'bg-pink-100 text-pink-800 border-pink-200',
      park: 'bg-green-100 text-green-800 border-green-200',
      student_union: 'bg-green-100 text-green-800 border-green-200',
      dorm: 'bg-purple-100 text-purple-800 border-purple-200',
      library: 'bg-purple-100 text-purple-800 border-purple-200',
      bus_stop: 'bg-gray-100 text-gray-800 border-gray-200',
      landmark: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      minigame: 'bg-orange-100 text-orange-800 border-orange-200',
      random_event: 'bg-red-100 text-red-800 border-red-200',
      normal: 'bg-gray-100 text-gray-600 border-gray-200'
    };
    
    return colors[type] || 'bg-gray-100 text-gray-600 border-gray-200';
  };

  const getTypeText = (type: string) => {
    const types = {
      en: {
        faculty: 'Faculty',
        canteen: 'Canteen',
        restaurant: 'Restaurant',
        coffee_shop: 'Coffee Shop',
        park: 'Park',
        student_union: 'Student Union',
        dorm: 'Dormitory',
        library: 'Library',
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
        park: 'สวน',
        student_union: 'อาคารกิจกรรม',
        dorm: 'หอพัก',
        library: 'ห้องสมุด',
        bus_stop: 'ป้ายรถเมล์',
        landmark: 'สถานที่สำคัญ',
        minigame: 'ศูนย์เกม',
        random_event: 'เหตุการณ์สุ่ม',
        normal: 'ทางเดิน'
      }
    };
    
    return types[language][type as keyof typeof types[typeof language]] || type;
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`
        cursor-pointer transition-all duration-200 
        bg-white rounded-xl shadow-lg overflow-hidden border-2
        ${isSelected ? 'ring-4 ring-blue-500 border-blue-300 shadow-xl' : 'border-gray-200 hover:shadow-xl'}
        ${onClick ? 'hover:border-blue-300' : ''}
      `}
      onClick={onClick}
    >
      <div className="relative">
        {/* Location Image */}
        <div className="aspect-[3/2] overflow-hidden">
          <img
            src={getLocationImageUrl(location.image || '', location.type, location.name)}
            alt={location.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={(e) => handleImageError(e, location.type, location.name)}
          />
        </div>
        
        {/* Special Badge */}
        {location.isSpecial && (
          <div className="absolute top-2 right-2">
            <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              {language === 'en' ? 'Special' : 'พิเศษ'}
            </span>
          </div>
        )}
        
        {/* Type Badge */}
        <div className="absolute top-2 left-2">
          <span className={`px-2 py-1 rounded-full text-xs font-semibold border ${getTypeColor(location.type)}`}>
            {getTypeText(location.type)}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        {/* Location Name */}
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 text-gray-800">
          {typeof location.name === 'string' ? location.name : location.name[language]}
        </h3>
        
        {/* Description */}
        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
          {location.description 
            ? (typeof location.description === 'string' ? location.description : location.description[language])
            : (language === 'en' ? 'No description available' : 'ไม่มีคำอธิบาย')
          }
        </p>
        
        {/* Effects */}
        {showEffects && location.effects && location.effects.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-medium text-gray-500">
              {language === 'en' ? 'Effects:' : 'เอฟเฟกต์:'}
            </p>
            <div className="flex flex-wrap gap-1">
              {location.effects.slice(0, 2).map((effect, index) => (
                <span key={index} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded border border-blue-200">
                  {getEffectText(effect)}
                </span>
              ))}
              {location.effects.length > 2 && (
                <span className="text-xs bg-gray-50 text-gray-700 px-2 py-1 rounded border border-gray-200">
                  +{location.effects.length - 2} {language === 'en' ? 'more' : 'เพิ่มเติม'}
                </span>
              )}
            </div>
          </div>
        )}
        
        {/* Position Info */}
        <div className="mt-3 pt-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            {language === 'en' ? 'Position' : 'ตำแหน่ง'}: {location.position}
          </p>
        </div>
      </div>
    </motion.div>
  );
}