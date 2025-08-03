import React, { createContext, useContext, useState, useEffect } from 'react';
import { detectPWA } from '@/utils/pwa';
import type { BannerContextValue, BannerProviderProps } from '@/types';

/**
 * Banner Context - Manages PWA notification banner state and layout coordination
 * 
 * Features:
 * - Tracks banner visibility and height for layout coordination
 * - Manages CSS custom properties for smooth content adjustment
 * - Provides PWA detection state
 * - Handles responsive banner height management
 */

const BannerContext = createContext<BannerContextValue | undefined>(undefined);



export const BannerProvider: React.FC<BannerProviderProps> = ({ children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [height, setHeight] = useState(0);
  const [isPWA] = useState(() => detectPWA());

  // Update CSS custom property when banner height changes
  useEffect(() => {
    const root = document.documentElement;
    if (isVisible && height > 0) {
      root.style.setProperty('--banner-height', `${height}px`);
    } else {
      root.style.setProperty('--banner-height', '0px');
    }
  }, [isVisible, height]);

  // Clean up CSS custom property on unmount
  useEffect(() => {
    return () => {
      document.documentElement.style.removeProperty('--banner-height');
    };
  }, []);

  const setBannerVisibility = (visible: boolean) => {
    setIsVisible(visible);
  };

  const setBannerHeight = (newHeight: number) => {
    setHeight(newHeight);
  };

  const value: BannerContextValue = {
    isVisible,
    height,
    isPWA,
    setBannerVisibility,
    setBannerHeight,
  };

  return (
    <BannerContext.Provider value={value}>
      {children}
    </BannerContext.Provider>
  );
};

/**
 * Hook to consume banner context
 * Throws error if used outside BannerProvider
 */
export const useBanner = (): BannerContextValue => {
  const context = useContext(BannerContext);
  if (context === undefined) {
    throw new Error('useBanner must be used within a BannerProvider');
  }
  return context;
};
