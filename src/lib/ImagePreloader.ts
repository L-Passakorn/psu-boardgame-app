/**
 * ImagePreloader service for preloading critical game images
 */

import ImageLoader from './ImageLoader';
import { getLocationImageUrl } from './imageUtils';

interface LocationData {
  id: string;
  name: { en: string; th: string };
  type: string;
}

class ImagePreloaderService {
  private preloadedCategories: Set<string> = new Set();
  private isPreloading = false;

  /**
   * Preload images for a specific category
   */
  async preloadCategoryImages(
    category: string, 
    locations: LocationData[]
  ): Promise<void> {
    if (this.preloadedCategories.has(category) || this.isPreloading) {
      return;
    }

    this.isPreloading = true;

    try {
      // Filter locations by category
      const categoryLocations = this.filterLocationsByCategory(category, locations);
      
      // Generate image URLs
      const imageData = categoryLocations.map(location => ({
        src: getLocationImageUrl(location.id, location.name, location.type),
        key: `${location.id}_${location.type}`
      }));

      // Preload in batches of 3 to avoid overwhelming the browser
      await ImageLoader.preloadImages(imageData, 3);
      
      this.preloadedCategories.add(category);
      console.log(`Preloaded ${imageData.length} images for category: ${category}`);
    } catch (error) {
      console.warn(`Failed to preload images for category: ${category}`, error);
    } finally {
      this.isPreloading = false;
    }
  }

  /**
   * Preload essential game images (faculties, landmarks, etc.)
   */
  async preloadEssentialImages(locations: LocationData[]): Promise<void> {
    const essentialTypes = ['faculty', 'landmark', 'canteen', 'library'];
    const essentialLocations = locations.filter(loc => 
      essentialTypes.includes(loc.type)
    );

    const imageData = essentialLocations.map(location => ({
      src: getLocationImageUrl(location.id, location.name, location.type),
      key: `essential_${location.id}`
    }));

    try {
      await ImageLoader.preloadImages(imageData, 2);
      console.log(`Preloaded ${imageData.length} essential images`);
    } catch (error) {
      console.warn('Failed to preload essential images', error);
    }
  }

  /**
   * Preload images for upcoming turn (predictive loading)
   */
  async preloadUpcomingImages(
    playerPosition: number,
    diceRange: number,
    locations: LocationData[]
  ): Promise<void> {
    // Calculate likely destinations based on position and dice range
    const likelyDestinations = locations.filter(location => {
      // Simple distance calculation - in a real game you'd use actual board positions
      const distance = Math.abs(location.id.length - playerPosition); // Simplified
      return distance <= diceRange + 2; // Add buffer for likely moves
    });

    const imageData = likelyDestinations.slice(0, 8).map(location => ({
      src: getLocationImageUrl(location.id, location.name, location.type),
      key: `upcoming_${location.id}`
    }));

    try {
      await ImageLoader.preloadImages(imageData, 4);
      console.log(`Preloaded ${imageData.length} upcoming location images`);
    } catch (error) {
      console.warn('Failed to preload upcoming images', error);
    }
  }

  /**
   * Filter locations by category
   */
  private filterLocationsByCategory(category: string, locations: LocationData[]): LocationData[] {
    switch (category) {
      case 'faculty':
        return locations.filter(loc => loc.type === 'faculty');
      case 'food':
        return locations.filter(loc => 
          ['canteen', 'restaurant', 'coffee_shop'].includes(loc.type)
        );
      case 'dorm':
        return locations.filter(loc => loc.type === 'dorm');
      case 'park':
        return locations.filter(loc => 
          ['park', 'student_union'].includes(loc.type)
        );
      case 'landmark':
        return locations.filter(loc => loc.type === 'landmark');
      case 'bus_stop':
        return locations.filter(loc => loc.type === 'bus_stop');
      default:
        return locations.filter(loc => loc.type === category);
    }
  }

  /**
   * Clear preload cache
   */
  clearPreloadCache(): void {
    this.preloadedCategories.clear();
    ImageLoader.clearCache();
  }

  /**
   * Get preload statistics
   */
  getPreloadStats(): {
    preloadedCategories: string[];
    cacheStats: ReturnType<typeof ImageLoader.getCacheStats>;
  } {
    return {
      preloadedCategories: Array.from(this.preloadedCategories),
      cacheStats: ImageLoader.getCacheStats()
    };
  }

  /**
   * Check if category is preloaded
   */
  isCategoryPreloaded(category: string): boolean {
    return this.preloadedCategories.has(category);
  }
}

// Export singleton instance
export const ImagePreloader = new ImagePreloaderService();

export default ImagePreloader;