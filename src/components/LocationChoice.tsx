'use client';

import React from 'react';
import { motion } from 'motion/react';
import { BoardLocation } from '@/lib/dataLoader';

interface LocationChoiceProps {
  diceRoll: number;
  playerName: string;
  playerColor: string;
  availableLocations: BoardLocation[];
  onCategorySelect: (category: string) => void;
  onNormalPathChoice: () => void;
  language?: 'en' | 'th';
}

export default function LocationChoice({
  diceRoll,
  playerName,
  playerColor,
  availableLocations,
  onCategorySelect,
  onNormalPathChoice,
  language = 'en'
}: LocationChoiceProps) {
  
  const text = {
    en: {
      title: "Choose Your Destination",
      subtitle: "Where would you like to go?",
      normalPath: "Normal Path",
      normalDescription: "Quick and simple pathway"
    },
    th: {
      title: "เลือกจุดหมายปลายทาง",
      subtitle: "คุณต้องการไปที่ไหน?",
      normalPath: "ทางเดินปกติ",
      normalDescription: "ทางเดินที่รวดเร็วและง่าย"
    }
  };

  const t = text[language];

  // Count locations by category
  const getLocationCount = (category: string) => {
    if (category === 'normal') {
      return availableLocations.filter(loc => loc.type === 'normal').length;
    } else if (category === 'food') {
      return availableLocations.filter(loc => 
        ['canteen', 'restaurant', 'coffee_shop', 'market'].includes(loc.type)
      ).length;
    } else if (category === 'bus_stop') {
      return availableLocations.filter(loc => loc.type === 'bus_stop').length;
    } else if (category === 'relax') {
      return availableLocations.filter(loc => 
        ['park', 'student_union'].includes(loc.type)
      ).length;
    } else if (category === 'health') {
      return availableLocations.filter(loc => 
        ['library', 'gym'].includes(loc.type)
      ).length;
    } else {
      return availableLocations.filter(loc => loc.type === category).length;
    }
  };

  const categories = [
    {
      id: 'normal',
      name: { th: 'ทางเดินปกติ', en: 'Normal Path' },
      icon: '🚶',
      color: '#9CA3AF',
      description: { th: 'ทางเดินธรรมดาในมหาวิทยาลัย', en: 'Regular campus pathways' }
    },
    {
      id: 'random_event',
      name: { th: 'เหตุการณ์สุ่ม', en: 'Random Events' },
      icon: '🎲',
      color: '#EF4444',
      description: { th: 'เหตุการณ์ที่ไม่คาดคิด', en: 'Unexpected campus events' }
    },
    {
      id: 'faculty',
      name: { th: 'คณะต่างๆ', en: 'Faculties' },
      icon: '🏛️',
      color: '#3B82F6',
      description: { th: 'คณะต่างๆ ในมหาวิทยาลัย', en: 'University faculties and schools' }
    },
    {
      id: 'food',
      name: { th: 'ร้านอาหาร', en: 'Food & Market' },
      icon: '🍽️',
      color: '#EC4899',
      description: { th: 'โรงอาหาร ร้านอาหาร คาเฟ่ และตลาด', en: 'Canteens, restaurants, cafes, and markets' }
    },
    {
      id: 'dorm',
      name: { th: 'หอพัก', en: 'Dormitories' },
      icon: '🏠',
      color: '#8B5CF6',
      description: { th: 'หอพักนักศึกษา', en: 'Student dormitories' }
    },
    {
      id: 'health',
      name: { th: 'สุขภาพ', en: 'Health & Fitness' },
      icon: '💪',
      color: '#059669',
      description: { th: 'ยิม ศูนย์สุขภาพ และกิจกรรมออกกำลังกาย', en: 'Gyms, health centers, and fitness activities' }
    },
    {
      id: 'relax',
      name: { th: 'พักผ่อน', en: 'Relax & Chill' },
      icon: '🌳',
      color: '#10B981',
      description: { th: 'สวน พื้นที่พักผ่อน และผ่อนคลาย', en: 'Parks, gardens, and relaxation areas' }
    },
    {
      id: 'bus_stop',
      name: { th: 'ป้ายรถเมล์', en: 'Bus Stops' },
      icon: '🚌',
      color: '#6B7280',
      description: { th: 'ป้ายรถเมล์และการขนส่ง', en: 'Bus stops and transportation' }
    },
    {
      id: 'landmark',
      name: { th: 'สถานที่สำคัญ', en: 'Landmarks' },
      icon: '🗼',
      color: '#F59E0B',
      description: { th: 'สถานที่สำคัญในมหาวิทยาลัย', en: 'Important university landmarks' }
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg"
              style={{ backgroundColor: playerColor }}
            >
              {playerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{playerName}'s Turn</h1>
              <p className="text-white/80 text-lg">You rolled a {diceRoll}!</p>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
            <h2 className="text-2xl font-bold text-white mb-2">{t.title}</h2>
            <p className="text-white/80">{t.subtitle}</p>
          </div>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {categories.map((category, index) => {
            const count = getLocationCount(category.id);
            const isNormal = category.id === 'normal';
            
            return (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => isNormal ? onNormalPathChoice() : onCategorySelect(category.id)}
                disabled={count === 0}
                className={`
                  bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-left group
                  ${count === 0 ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                {/* Category Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-md group-hover:shadow-lg transition-shadow"
                    style={{ backgroundColor: category.color + '20', color: category.color }}
                  >
                    {category.icon}
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-xs font-bold px-2 py-1 rounded-full text-white ${count === 0 ? 'bg-gray-400' : ''}`}
                      style={{ backgroundColor: count > 0 ? category.color : undefined }}
                    >
                      {count} places
                    </div>
                  </div>
                </div>

                {/* Category Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {category.name[language]}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {category.description[language]}
                  </p>
                </div>

                {/* Hover Effect */}
                {count > 0 && (
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="flex items-center text-sm font-medium" style={{ color: category.color }}>
                      <span>{isNormal ? 'Move directly' : 'Explore locations'}</span>
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Info Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <span className="text-white text-sm">💡</span>
            </div>
            <h3 className="text-lg font-semibold text-white">
              {language === 'en' ? 'Tip' : 'เคล็ดลับ'}
            </h3>
          </div>
          <p className="text-white/80 text-sm">
            {language === 'en' 
              ? 'Special locations offer unique effects like reducing hunger, stress, or sleepiness. Normal paths are great for quick movement without complications.'
              : 'สถานที่พิเศษให้เอฟเฟกต์พิเศษ เช่น ลดความหิว ความเครียด หรือความง่วง ทางเดินปกติเหมาะสำหรับการเดินทางอย่างรวดเร็วโดยไม่มีภาวะแทรกซ้อน'
            }
          </p>
        </motion.div>
      </div>
    </div>
  );
}