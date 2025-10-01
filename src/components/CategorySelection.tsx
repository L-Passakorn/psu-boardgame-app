'use client';

import { motion } from 'motion/react';
import { getCategoryIconUrl } from '../lib/imageUtils';
import { useEffect } from 'react';
import ImagePreloader from '@/lib/ImagePreloader';

interface CategorySelectionProps {
  diceRoll: number;
  playerName: string;
  playerColor: string;
  onCategorySelect: (category: string) => void;
  onBack?: () => void;
}

interface CategoryInfo {
  id: string;
  name: { th: string; en: string };
  icon: string;
  color: string;
  description: { th: string; en: string };
  count: number;
}

export default function CategorySelection({
  diceRoll,
  playerName,
  playerColor,
  onCategorySelect,
  onBack,
}: CategorySelectionProps) {
  
  // Preload essential images when component mounts
  useEffect(() => {
    const preloadEssentials = async () => {
      // Mock location data for preloading - in real app this would come from props or context
      const essentialLocations = [
        { id: 'engineering', name: { en: 'Faculty of Engineering', th: 'คณะวิศวกรรมศาสตร์' }, type: 'faculty' },
        { id: 'central_canteen', name: { en: 'Central Canteen', th: 'โรงอาหารกลาง' }, type: 'canteen' },
        { id: 'clock_tower', name: { en: 'Clock Tower', th: 'หอนาฬิกา' }, type: 'landmark' },
        { id: 'main_library', name: { en: 'Main Library', th: 'ห้องสมุดกลาง' }, type: 'library' }
      ];
      
      await ImagePreloader.preloadEssentialImages(essentialLocations);
    };
    
    preloadEssentials();
  }, []);
  
  const categories: CategoryInfo[] = [
    {
      id: 'normal',
      name: { th: 'ทางเดินปกติ', en: 'Normal Path' },
      icon: '🚶‍♂️',
      color: '#9CA3AF',
      description: { th: 'เดินทางธรรมดา ไม่มีเอฟเฟกต์พิเศษ แต่ได้คะแนนพื้นฐาน', en: 'Simple campus walk - no special effects but earn base points' },
      count: 0
    },
    {
      id: 'faculty',
      name: { th: 'คณะต่างๆ', en: 'Academic Buildings' },
      icon: '🏛️',
      color: '#3B82F6',
      description: { th: 'คณะต่างๆ ในมหาวิทยาลัย - เล่นมินิเกมและทำภารกิจ', en: 'University faculties - play minigames and complete missions' },
      count: 5
    },
    {
      id: 'food',
      name: { th: 'ร้านอาหาร', en: 'Food & Dining' },
      icon: '🍽️',
      color: '#EC4899',
      description: { th: 'โรงอาหาร ร้านอาหาร และคาเฟ่ - ลดความหิว', en: 'Canteens, restaurants, and cafes - reduce hunger' },
      count: 6
    },
    {
      id: 'dorm',
      name: { th: 'หอพัก', en: 'Student Housing' },
      icon: '🏠',
      color: '#8B5CF6',
      description: { th: 'หอพักนักศึกษา - พักผ่อนและได้บัฟพิเศษ', en: 'Student dormitories - rest and gain special buffs' },
      count: 3
    },
    {
      id: 'park',
      name: { th: 'พื้นที่พักผ่อน', en: 'Recreation Areas' },
      icon: '🌳',
      color: '#10B981',
      description: { th: 'สวน พื้นที่พักผ่อน - ลดความเครียด', en: 'Parks and relaxation areas - reduce stress' },
      count: 4
    },
    {
      id: 'bus_stop',
      name: { th: 'ป้ายรถเมล์', en: 'Transportation' },
      icon: '🚌',
      color: '#6B7280',
      description: { th: 'ป้ายรถเมล์ - ได้บัตรรถเมล์สำหรับเดินทางเร็ว', en: 'Bus stops - get bus pass for fast travel' },
      count: 4
    },
    {
      id: 'landmark',
      name: { th: 'สถานที่สำคัญ', en: 'Campus Landmarks' },
      icon: '🗼',
      color: '#F59E0B',
      description: { th: 'สถานที่สำคัญในมหาวิทยาลัย - มินิเกมพิเศษ', en: 'Important university landmarks - special minigames' },
      count: 3
    },
    {
      id: 'random_event',
      name: { th: 'เหตุการณ์สุ่ม', en: 'Random Events' },
      icon: '🎲',
      color: '#EF4444',
      description: { th: 'เหตุการณ์ที่ไม่คาดคิด - ผลลัพธ์แปรปรวน', en: 'Unexpected campus events - variable outcomes' },
      count: 4
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-700 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        {onBack && (
          <motion.button
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBack}
            className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors mb-6"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Choices
          </motion.button>
        )}

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg"
              style={{ backgroundColor: playerColor }}
            >
              {playerName.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">{playerName}'s Turn</h1>
              <p className="text-white/80">You rolled a {diceRoll}! Choose where to go:</p>
            </div>
          </div>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -8 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                // Preload category images when selected
                onCategorySelect(category.id);
              }}
              className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-left group relative overflow-hidden"
            >
              {/* Background Gradient */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ background: `linear-gradient(135deg, ${category.color}20, ${category.color}40)` }}
              />
              
              {/* Category Icon */}
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div
                  className="w-18 h-18 rounded-3xl flex items-center justify-center text-4xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110"
                  style={{ backgroundColor: category.color + '15', color: category.color, border: `2px solid ${category.color}30` }}
                >
                  {category.icon}
                </div>
                {category.count > 0 && (
                  <div className="text-right">
                    <div
                      className="text-sm font-bold px-3 py-1.5 rounded-full text-white shadow-md"
                      style={{ backgroundColor: category.color }}
                    >
                      {category.count} places
                    </div>
                  </div>
                )}
              </div>

              {/* Category Info */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-gray-900 transition-colors">
                  {category.name.en}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-4 group-hover:text-gray-700 transition-colors">
                  {category.description.en}
                </p>
              </div>

              {/* Hover Effect */}
              <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 relative z-10">
                <div className="flex items-center text-sm font-semibold" style={{ color: category.color }}>
                  <span>Explore locations</span>
                  <motion.svg 
                    className="w-4 h-4 ml-2" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </motion.svg>
                </div>
              </div>

              {/* Special indicator for Normal Path */}
              {category.id === 'normal' && (
                <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-semibold">
                  Quick Skip
                </div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Enhanced Info Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-white/15 backdrop-blur-md rounded-3xl p-8 border border-white/30 shadow-xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
              <span className="text-white text-xl">💡</span>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Campus Navigation Guide</h3>
              <p className="text-white/70 text-sm">Learn about PSU Hat Yai Campus locations</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
            <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🎯</span>
                <span className="font-semibold text-white">Strategy Tips</span>
              </div>
              <ul className="space-y-1 text-white/80">
                <li>• Choose categories based on your needs</li>
                <li>• Plan your route for maximum points</li>
                <li>• Balance stats and mission progress</li>
              </ul>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🏛️</span>
                <span className="font-semibold text-white">Academic Areas</span>
              </div>
              <ul className="space-y-1 text-white/80">
                <li>• Faculties offer minigames</li>
                <li>• Complete missions for big bonuses</li>
                <li>• Learn about PSU departments</li>
              </ul>
            </div>
            
            <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">🎮</span>
                <span className="font-semibold text-white">Campus Life</span>
              </div>
              <ul className="space-y-1 text-white/80">
                <li>• Food areas reduce hunger</li>
                <li>• Dorms provide rest and buffs</li>
                <li>• Parks help manage stress</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-white/20">
            <p className="text-center text-white/60 text-xs">
              🎓 Explore Prince of Songkla University Hat Yai Campus through gameplay
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}