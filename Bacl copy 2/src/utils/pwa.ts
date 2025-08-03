/**
 * PWA Detection Utilities - Centralized PWA detection and support checking
 * 
 * This module provides a single source of truth for PWA detection logic,
 * ensuring consistent behavior across the application and preventing
 * duplicate code.
 */

export interface PWASupport {
  isSupported: boolean;
  isPWA: boolean;
  isSecureContext: boolean;
  hasServiceWorker: boolean;
  hasNotificationAPI: boolean;
}

/**
 * Enhanced PWA detection with comprehensive debug logging
 * Detects standalone mode across different platforms and contexts
 *
 * @returns {boolean} True if running in actual PWA/standalone mode
 */
export const detectPWA = (): boolean => {
  console.group('🔍 PWA Detection Debug');

  // NEVER show in development mode
  if (process.env.NODE_ENV === 'development') {
    console.log('🚫 PWA Detection: Disabled in development mode');
    console.groupEnd();
    return false;
  }

  // Primary PWA detection methods
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
  const isIOSStandalone = (window.navigator as any).standalone === true;
  const isAndroidApp = document.referrer.includes('android-app://');

  // Context verification (mobile OR desktop PWA)
  const hasTouchScreen = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const hasOrientationAPI = 'orientation' in window || ((window as any).screen && 'orientation' in (window as any).screen);
  const isMobileUserAgent = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const isDesktopUserAgent = /Windows|Macintosh|Linux/i.test(navigator.userAgent);

  // Additional checks for PWA environment
  const hasServiceWorker = 'serviceWorker' in navigator;
  const isSecureContext = window.isSecureContext;

  // PWA mode detection
  const isPWAMode = isStandalone || isIOSStandalone || isAndroidApp;
  const isMobileContext = hasTouchScreen || hasOrientationAPI || isMobileUserAgent;
  const isDesktopContext = isDesktopUserAgent && !isMobileUserAgent;

  // Allow both mobile and desktop PWAs - just need to be in standalone mode with basic requirements
  const result = isPWAMode && hasServiceWorker && isSecureContext;

  // Comprehensive debug logging
  console.log('🔍 PWA Detection Results:');
  console.log('  📱 PWA Mode:', isPWAMode, {
    isStandalone,
    isIOSStandalone,
    isAndroidApp
  });
  console.log('  📱 Mobile Context:', isMobileContext, {
    hasTouchScreen,
    hasOrientationAPI,
    isMobileUserAgent
  });
  console.log('  🖥️  Desktop Context:', isDesktopContext, {
    isDesktopUserAgent,
    notMobile: !isMobileUserAgent
  });
  console.log('  🔧 Technical Requirements:', {
    hasServiceWorker,
    isSecureContext
  });
  console.log('  ✅ Final Result:', result);
  console.log('  🎯 Context Type:', isMobileContext ? 'Mobile PWA' : isDesktopContext ? 'Desktop PWA' : 'Unknown');

  console.groupEnd();
  return result;
};

/**
 * Check if PWA features are supported in the current environment
 * 
 * @returns {PWASupport} Object containing detailed support information
 */
export const isPWASupported = (): PWASupport => {
  const hasServiceWorker = 'serviceWorker' in navigator;
  const hasNotificationAPI = 'Notification' in window;
  const isSecureContext = window.isSecureContext;
  const isPWA = detectPWA();

  return {
    isSupported: hasNotificationAPI && hasServiceWorker,
    isPWA,
    isSecureContext,
    hasServiceWorker,
    hasNotificationAPI
  };
};

/**
 * Determine if the notification banner should be shown
 * Combines PWA detection with permission state and dismissal logic
 *
 * @param permission - Current notification permission state
 * @param dismissalData - User dismissal preferences with timestamp
 * @returns {boolean} True if banner should be displayed
 */
export const shouldShowNotificationBanner = (
  permission: NotificationPermission,
  dismissalData: { dismissed: boolean; timestamp: number }
): boolean => {
  console.group('🔔 Notification Banner Decision');

  // NEVER show in development mode
  if (process.env.NODE_ENV === 'development') {
    console.log('🚫 Notification Banner: Disabled in development mode');
    console.groupEnd();
    return false;
  }

  const support = isPWASupported();
  console.log('📊 Support Check:', support);
  console.log('🔐 Permission State:', permission);
  console.log('❌ Dismissal Data:', dismissalData);

  // Don't show if notifications already granted or denied
  if (permission !== 'default') {
    console.log('🚫 Banner blocked: Permission already', permission);
    console.groupEnd();
    return false;
  }

  // Don't show if not supported or not in secure context
  if (!support.isSupported) {
    console.log('🚫 Banner blocked: Notifications not supported');
    console.groupEnd();
    return false;
  }

  if (!support.isSecureContext) {
    console.log('🚫 Banner blocked: Not in secure context');
    console.groupEnd();
    return false;
  }

  // ONLY show in PWA/standalone mode
  if (!support.isPWA) {
    console.log('🚫 Banner blocked: Not in PWA/standalone mode');
    console.groupEnd();
    return false;
  }

  // Check dismissal expiry (7 days)
  const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
  if (dismissalData.dismissed && dismissalData.timestamp > sevenDaysAgo) {
    const daysAgo = Math.floor((Date.now() - dismissalData.timestamp) / (24 * 60 * 60 * 1000));
    console.log(`🚫 Banner blocked: Recently dismissed ${daysAgo} days ago (need 7+ days)`);
    console.groupEnd();
    return false;
  }

  console.log('✅ Banner should show: All conditions met!');
  console.groupEnd();
  return true;
};

/**
 * Get comprehensive PWA environment information for debugging
 * 
 * @returns {object} Detailed PWA environment data
 */
export const getPWAEnvironmentInfo = () => {
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
  const isIOSStandalone = (window.navigator as any).standalone === true;
  const isAndroidApp = document.referrer.includes('android-app://');
  const hasTouchScreen = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  const hasOrientationAPI = 'orientation' in window || ((window as any).screen && 'orientation' in (window as any).screen);
  const isMobileUserAgent = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const hasServiceWorker = 'serviceWorker' in navigator;
  const hasNotificationAPI = 'Notification' in window;
  const isSecureContext = window.isSecureContext;

  return {
    environment: {
      isDevelopment: process.env.NODE_ENV === 'development',
      nodeEnv: process.env.NODE_ENV || 'unknown'
    },
    detection: {
      isStandalone,
      isIOSStandalone,
      isAndroidApp,
      isPWAMode: isStandalone || isIOSStandalone || isAndroidApp
    },
    mobile: {
      hasTouchScreen,
      hasOrientationAPI,
      isMobileUserAgent,
      isMobileContext: hasTouchScreen || hasOrientationAPI || isMobileUserAgent
    },
    apis: {
      hasServiceWorker,
      hasNotificationAPI,
      isSecureContext
    },
    final: {
      isPWA: detectPWA(),
      isSupported: hasNotificationAPI && hasServiceWorker
    }
  };
};
