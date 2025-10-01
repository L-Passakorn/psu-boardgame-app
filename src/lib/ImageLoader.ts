/**
 * ImageLoader utility for optimized image loading with caching and lazy loading
 */

interface ImageCache {
  [key: string]: {
    url: string;
    loaded: boolean;
    error: boolean;
    timestamp: number;
  };
}

class ImageLoaderClass {
  private cache: ImageCache = {};
  private loadingPromises: Map<string, Promise<string>> = new Map();
  private readonly CACHE_DURATION = 1000 * 60 * 30; // 30 minutes

  /**
   * Preload an image and cache it
   */
  async preloadImage(src: string, key?: string): Promise<string> {
    const cacheKey = key || src;
    
    // Check if already loading
    if (this.loadingPromises.has(cacheKey)) {
      return this.loadingPromises.get(cacheKey)!;
    }

    // Check cache first
    const cached = this.cache[cacheKey];
    if (cached && !this.isCacheExpired(cached)) {
      if (cached.loaded && !cached.error) {
        return cached.url;
      }
      if (cached.error) {
        throw new Error(`Image failed to load: ${src}`);
      }
    }

    // Create loading promise
    const loadingPromise = new Promise<string>((resolve, reject) => {
      const img = new Image();
      
      img.onload = () => {
        this.cache[cacheKey] = {
          url: src,
          loaded: true,
          error: false,
          timestamp: Date.now()
        };
        this.loadingPromises.delete(cacheKey);
        resolve(src);
      };

      img.onerror = () => {
        this.cache[cacheKey] = {
          url: src,
          loaded: false,
          error: true,
          timestamp: Date.now()
        };
        this.loadingPromises.delete(cacheKey);
        reject(new Error(`Failed to load image: ${src}`));
      };

      img.src = src;
    });

    this.loadingPromises.set(cacheKey, loadingPromise);
    return loadingPromise;
  }

  /**
   * Preload multiple images in batches
   */
  async preloadImages(
    images: Array<{ src: string; key?: string }>,
    batchSize: number = 3
  ): Promise<string[]> {
    const results: string[] = [];
    
    for (let i = 0; i < images.length; i += batchSize) {
      const batch = images.slice(i, i + batchSize);
      const batchPromises = batch.map(img => 
        this.preloadImage(img.src, img.key).catch(err => {
          console.warn(`Failed to preload image: ${img.src}`, err);
          return img.src; // Return original src even if failed
        })
      );
      
      const batchResults = await Promise.all(batchPromises);
      results.push(...batchResults);
      
      // Small delay between batches to avoid overwhelming the browser
      if (i + batchSize < images.length) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    
    return results;
  }

  /**
   * Get image from cache or return fallback
   */
  getCachedImage(key: string, fallback?: string): string | null {
    const cached = this.cache[key];
    if (cached && cached.loaded && !cached.error && !this.isCacheExpired(cached)) {
      return cached.url;
    }
    return fallback || null;
  }

  /**
   * Check if cache entry is expired
   */
  private isCacheExpired(cacheEntry: ImageCache[string]): boolean {
    return Date.now() - cacheEntry.timestamp > this.CACHE_DURATION;
  }

  /**
   * Clear expired cache entries
   */
  clearExpiredCache(): void {
    const now = Date.now();
    Object.keys(this.cache).forEach(key => {
      if (this.isCacheExpired(this.cache[key])) {
        delete this.cache[key];
      }
    });
  }

  /**
   * Clear all cache
   */
  clearCache(): void {
    this.cache = {};
    this.loadingPromises.clear();
  }

  /**
   * Get cache statistics
   */
  getCacheStats(): {
    totalEntries: number;
    loadedEntries: number;
    errorEntries: number;
    expiredEntries: number;
  } {
    const entries = Object.values(this.cache);
    return {
      totalEntries: entries.length,
      loadedEntries: entries.filter(e => e.loaded && !e.error).length,
      errorEntries: entries.filter(e => e.error).length,
      expiredEntries: entries.filter(e => this.isCacheExpired(e)).length
    };
  }
}

// Export singleton instance
export const ImageLoader = new ImageLoaderClass();

// Auto-cleanup expired cache every 10 minutes
if (typeof window !== 'undefined') {
  setInterval(() => {
    ImageLoader.clearExpiredCache();
  }, 1000 * 60 * 10);
}

export default ImageLoader;