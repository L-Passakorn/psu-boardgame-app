'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import ImageLoader from '@/lib/ImageLoader';

interface LazyImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  placeholder?: React.ReactNode;
  onLoad?: () => void;
  onError?: (error: Error) => void;
  threshold?: number;
  rootMargin?: string;
  cacheKey?: string;
}

export default function LazyImage({
  src,
  alt,
  className = '',
  fallbackSrc,
  placeholder,
  onLoad,
  onError,
  threshold = 0.1,
  rootMargin = '50px',
  cacheKey
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState<string>('');
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for lazy loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      {
        threshold,
        rootMargin
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  // Load image when in view
  useEffect(() => {
    if (!isInView) return;

    const loadImage = async () => {
      try {
        // Check cache first
        const cached = ImageLoader.getCachedImage(cacheKey || src);
        if (cached) {
          setImageSrc(cached);
          setIsLoaded(true);
          onLoad?.();
          return;
        }

        // Preload image
        const loadedSrc = await ImageLoader.preloadImage(src, cacheKey);
        setImageSrc(loadedSrc);
        setIsLoaded(true);
        onLoad?.();
      } catch (error) {
        console.warn(`Failed to load image: ${src}`, error);
        setHasError(true);
        
        if (fallbackSrc) {
          try {
            const fallbackLoaded = await ImageLoader.preloadImage(fallbackSrc, `${cacheKey || src}_fallback`);
            setImageSrc(fallbackLoaded);
            setIsLoaded(true);
          } catch (fallbackError) {
            onError?.(error as Error);
          }
        } else {
          onError?.(error as Error);
        }
      }
    };

    loadImage();
  }, [isInView, src, fallbackSrc, cacheKey, onLoad, onError]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* Placeholder */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          {placeholder || (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-gray-300 border-t-blue-500 rounded-full"
            />
          )}
        </div>
      )}

      {/* Main Image */}
      {isInView && (
        <motion.img
          ref={imgRef}
          src={imageSrc}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ 
            opacity: isLoaded ? 1 : 0,
            scale: isLoaded ? 1 : 1.1
          }}
          transition={{ duration: 0.5 }}
          onLoad={() => {
            setIsLoaded(true);
            onLoad?.();
          }}
          onError={(e) => {
            setHasError(true);
            onError?.(new Error(`Image load error: ${src}`));
          }}
        />
      )}

      {/* Error State */}
      {hasError && !fallbackSrc && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-500">
          <div className="text-center">
            <div className="text-2xl mb-2">📷</div>
            <div className="text-sm">Image unavailable</div>
          </div>
        </div>
      )}
    </div>
  );
}