/**
 * Hook for monitoring image loading performance
 */

import { useState, useEffect, useCallback } from 'react';
import ImageLoader from '@/lib/ImageLoader';
import ImagePreloader from '@/lib/ImagePreloader';

interface ImagePerformanceStats {
  totalImages: number;
  loadedImages: number;
  errorImages: number;
  loadingProgress: number;
  averageLoadTime: number;
  preloadedCategories: string[];
}

interface ImageLoadEvent {
  src: string;
  loadTime: number;
  success: boolean;
  timestamp: number;
}

export function useImagePerformance() {
  const [stats, setStats] = useState<ImagePerformanceStats>({
    totalImages: 0,
    loadedImages: 0,
    errorImages: 0,
    loadingProgress: 0,
    averageLoadTime: 0,
    preloadedCategories: []
  });

  const [loadEvents, setLoadEvents] = useState<ImageLoadEvent[]>([]);

  // Update stats from ImageLoader cache
  const updateStats = useCallback(() => {
    const cacheStats = ImageLoader.getCacheStats();
    const preloadStats = ImagePreloader.getPreloadStats();
    
    const totalImages = cacheStats.totalEntries;
    const loadedImages = cacheStats.loadedEntries;
    const errorImages = cacheStats.errorEntries;
    const loadingProgress = totalImages > 0 ? (loadedImages / totalImages) * 100 : 0;
    
    // Calculate average load time from recent events
    const recentEvents = loadEvents.slice(-20); // Last 20 events
    const successfulEvents = recentEvents.filter(e => e.success);
    const averageLoadTime = successfulEvents.length > 0
      ? successfulEvents.reduce((sum, e) => sum + e.loadTime, 0) / successfulEvents.length
      : 0;

    setStats({
      totalImages,
      loadedImages,
      errorImages,
      loadingProgress,
      averageLoadTime,
      preloadedCategories: preloadStats.preloadedCategories
    });
  }, [loadEvents]);

  // Record image load event
  const recordLoadEvent = useCallback((src: string, loadTime: number, success: boolean) => {
    const event: ImageLoadEvent = {
      src,
      loadTime,
      success,
      timestamp: Date.now()
    };
    
    setLoadEvents(prev => [...prev.slice(-49), event]); // Keep last 50 events
  }, []);

  // Auto-update stats periodically
  useEffect(() => {
    const interval = setInterval(updateStats, 2000);
    return () => clearInterval(interval);
  }, [updateStats]);

  // Initial stats update
  useEffect(() => {
    updateStats();
  }, [updateStats]);

  // Performance optimization recommendations
  const getRecommendations = useCallback((): string[] => {
    const recommendations: string[] = [];
    
    if (stats.errorImages > stats.totalImages * 0.1) {
      recommendations.push('High error rate detected. Consider checking image URLs or network connection.');
    }
    
    if (stats.averageLoadTime > 2000) {
      recommendations.push('Slow image loading detected. Consider image optimization or CDN usage.');
    }
    
    if (stats.preloadedCategories.length < 3) {
      recommendations.push('Consider preloading more image categories for better user experience.');
    }
    
    if (stats.loadingProgress < 50 && stats.totalImages > 10) {
      recommendations.push('Many images still loading. Consider lazy loading or progressive enhancement.');
    }
    
    return recommendations;
  }, [stats]);

  // Clear performance data
  const clearPerformanceData = useCallback(() => {
    setLoadEvents([]);
    ImageLoader.clearCache();
    ImagePreloader.clearPreloadCache();
    updateStats();
  }, [updateStats]);

  // Get detailed performance report
  const getPerformanceReport = useCallback(() => {
    const successfulLoads = loadEvents.filter(e => e.success);
    const failedLoads = loadEvents.filter(e => !e.success);
    
    return {
      summary: stats,
      loadTimes: {
        fastest: successfulLoads.length > 0 ? Math.min(...successfulLoads.map(e => e.loadTime)) : 0,
        slowest: successfulLoads.length > 0 ? Math.max(...successfulLoads.map(e => e.loadTime)) : 0,
        median: successfulLoads.length > 0 
          ? successfulLoads.sort((a, b) => a.loadTime - b.loadTime)[Math.floor(successfulLoads.length / 2)]?.loadTime || 0
          : 0
      },
      errors: failedLoads.map(e => ({ src: e.src, timestamp: e.timestamp })),
      recommendations: getRecommendations()
    };
  }, [stats, loadEvents, getRecommendations]);

  return {
    stats,
    recordLoadEvent,
    updateStats,
    clearPerformanceData,
    getPerformanceReport,
    getRecommendations
  };
}