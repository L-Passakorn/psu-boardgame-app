/**
 * Utility functions for handling images with placeholders
 */

export const getLocationImageUrl = (locationId: string, locationName: string | { en: string; th: string }, locationType: string): string => {
  // First try to use actual image from public/images/locations/
  const imagePath = `/images/locations/${locationType}/${locationId}.jpg`;
  
  // For development, we'll try the real image first, then fallback to placeholder
  // In production, you might want to check if the image exists before returning it
  
  // Return the actual image path - the LazyImage component will handle fallbacks
  return imagePath;
};

export const getLocationFallbackUrl = (locationName: string | { en: string; th: string }, locationType: string): string => {
  // Create enhanced SVG placeholder as fallback
  const name = typeof locationName === 'string' ? locationName : locationName.en;
  return createLocationPlaceholder(name, locationType);
};

export const createLocationPlaceholder = (locationName: string, locationType: string): string => {
  const typeColors = {
    faculty: { primary: '#3B82F6', secondary: '#1E40AF', icon: '🏛️' },
    canteen: { primary: '#EC4899', secondary: '#BE185D', icon: '🍽️' },
    restaurant: { primary: '#EC4899', secondary: '#BE185D', icon: '🍽️' },
    coffee_shop: { primary: '#F59E0B', secondary: '#D97706', icon: '☕' },
    dorm: { primary: '#8B5CF6', secondary: '#7C3AED', icon: '🏠' },
    library: { primary: '#6366F1', secondary: '#4F46E5', icon: '📚' },
    park: { primary: '#10B981', secondary: '#059669', icon: '🌳' },
    student_union: { primary: '#10B981', secondary: '#059669', icon: '🏢' },
    bus_stop: { primary: '#6B7280', secondary: '#4B5563', icon: '🚌' },
    landmark: { primary: '#F59E0B', secondary: '#D97706', icon: '🗼' },
    gym: { primary: '#059669', secondary: '#047857', icon: '💪' },
    fitness_center: { primary: '#059669', secondary: '#047857', icon: '🏋️' },
    health_center: { primary: '#DC2626', secondary: '#B91C1C', icon: '🏥' },
    normal: { primary: '#9CA3AF', secondary: '#6B7280', icon: '🚶' },
    random_event: { primary: '#EF4444', secondary: '#DC2626', icon: '🎲' }
  };

  const colors = typeColors[locationType as keyof typeof typeColors] || typeColors.normal;
  
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg width="400" height="300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${colors.primary};stop-opacity:1" />
          <stop offset="100%" style="stop-color:${colors.secondary};stop-opacity:1" />
        </linearGradient>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="2" stdDeviation="3" flood-color="rgba(0,0,0,0.3)"/>
        </filter>
      </defs>
      
      <!-- Background -->
      <rect width="400" height="300" fill="url(#bgGrad)" />
      
      <!-- Building silhouette based on type -->
      ${getLocationSilhouette(locationType, colors.secondary)}
      
      <!-- Icon -->
      <circle cx="200" cy="100" r="30" fill="rgba(255,255,255,0.2)" filter="url(#shadow)"/>
      <text x="200" y="110" font-family="Arial, sans-serif" font-size="32" text-anchor="middle" dominant-baseline="middle">${colors.icon}</text>
      
      <!-- Location name -->
      <rect x="20" y="220" width="360" height="60" fill="rgba(0,0,0,0.7)" rx="8"/>
      <text x="200" y="245" font-family="Arial, sans-serif" font-size="16" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">${locationName}</text>
      <text x="200" y="265" font-family="Arial, sans-serif" font-size="12" fill="rgba(255,255,255,0.8)" text-anchor="middle" dominant-baseline="middle">PSU Hat Yai Campus</text>
    </svg>
  `);
};

const getLocationSilhouette = (locationType: string, color: string): string => {
  switch (locationType) {
    case 'faculty':
      return `
        <rect x="50" y="150" width="80" height="100" fill="rgba(255,255,255,0.1)"/>
        <rect x="150" y="120" width="100" height="130" fill="rgba(255,255,255,0.15)"/>
        <rect x="270" y="140" width="80" height="110" fill="rgba(255,255,255,0.1)"/>
        <polygon points="50,150 90,120 130,150" fill="rgba(255,255,255,0.2)"/>
        <polygon points="150,120 200,90 250,120" fill="rgba(255,255,255,0.2)"/>
        <polygon points="270,140 310,110 350,140" fill="rgba(255,255,255,0.2)"/>
      `;
    case 'dorm':
      return `
        <rect x="80" y="160" width="60" height="90" fill="rgba(255,255,255,0.1)"/>
        <rect x="160" y="160" width="60" height="90" fill="rgba(255,255,255,0.1)"/>
        <rect x="240" y="160" width="60" height="90" fill="rgba(255,255,255,0.1)"/>
        <rect x="80" y="160" width="60" height="20" fill="rgba(255,255,255,0.2)"/>
        <rect x="160" y="160" width="60" height="20" fill="rgba(255,255,255,0.2)"/>
        <rect x="240" y="160" width="60" height="20" fill="rgba(255,255,255,0.2)"/>
      `;
    case 'park':
      return `
        <ellipse cx="120" cy="200" rx="40" ry="30" fill="rgba(255,255,255,0.1)"/>
        <ellipse cx="200" cy="180" rx="50" ry="40" fill="rgba(255,255,255,0.15)"/>
        <ellipse cx="280" cy="210" rx="35" ry="25" fill="rgba(255,255,255,0.1)"/>
        <path d="M 100 220 Q 120 200 140 220" stroke="rgba(255,255,255,0.2)" stroke-width="3" fill="none"/>
        <path d="M 180 200 Q 200 180 220 200" stroke="rgba(255,255,255,0.2)" stroke-width="3" fill="none"/>
      `;
    default:
      return `
        <rect x="100" y="160" width="200" height="90" fill="rgba(255,255,255,0.1)"/>
        <rect x="120" y="140" width="160" height="20" fill="rgba(255,255,255,0.15)"/>
        <rect x="140" y="180" width="30" height="50" fill="rgba(255,255,255,0.2)"/>
        <rect x="230" y="180" width="30" height="50" fill="rgba(255,255,255,0.2)"/>
      `;
  }
};

export const getCategoryIconUrl = (categoryType: string): string => {
  // Return placeholder icons for categories using a more reliable service
  const iconMap: { [key: string]: string } = {
    faculty: '🏛️',
    food: '🍽️',
    dorm: '🏠',
    landmark: '🗼',
    library: '📚',
    park: '🌳',
    gate: '🚌',
    random_event: '🎲',
    normal: '📍',
    minigame: '🎮',
    student_union: '🏢',
    canteen: '🍽️',
    restaurant: '🍽️',
    coffee_shop: '☕',
    bus_stop: '🚌'
  };

  const emoji = iconMap[categoryType] || '📍';
  return `https://placehold.co/512x512/6B7280/FFFFFF?text=${emoji}`;
};

export const handleImageError = (event: React.SyntheticEvent<HTMLImageElement>, fallbackText: string | { en: string; th: string }) => {
  const img = event.currentTarget;
  const text = typeof fallbackText === 'string' ? fallbackText : fallbackText.en;
  
  // Use SVG data URL for fallback to avoid external service issues
  img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
    <svg width="1200" height="800" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="800" fill="#9CA3AF" />
      <text x="600" y="400" font-family="Arial, sans-serif" font-size="48" font-weight="bold" fill="white" text-anchor="middle" dominant-baseline="middle">${text}</text>
    </svg>
  `);
};

export const preloadImage = (src: string): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
};