import { useState, useEffect, useRef } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useNotifications } from '@/hooks/useNotifications';
import { useBanner } from '@/hooks/useBanner';
import { shouldShowNotificationBanner } from '@/utils/pwa';
import { Button } from '@/components/Button';
import type { NotificationBannerProps } from '@/types';

/**
 * NotificationBanner - A non-intrusive top banner for PWA notification permissions
 * 
 * Features:
 * - Appears 2 seconds after app load for supported devices
 * - Respects user dismissal preferences via localStorage
 * - Progressive enhancement - only shows if PWA features are supported
 * - Accessible design with proper ARIA labels
 * - Mobile-first responsive design
 * - Integrates with existing design system
 */
export const NotificationBanner = ({
  onDismiss,
  onRequestPermission,
  className = ''
}: NotificationBannerProps) => {
  // Early return for development mode - fallback safety measure
  if (process.env.NODE_ENV === 'development') {
    console.log('🚫 NotificationBanner: Skipped in development mode');
    return null;
  }

  console.log('🎬 NotificationBanner: Component mounting/rendering');

  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  // Get banner context for layout coordination
  const { setBannerVisibility, setBannerHeight } = useBanner();

  // Persistent dismissal state - expires after 7 days
  const [dismissalData, setDismissalData] = useLocalStorage('lufy-notification-banner-dismissed', {
    dismissed: false,
    timestamp: 0
  });

  const {
    permission,
    isSupported,
    isLoading,
    error,
    requestPermission,
    support
  } = useNotifications();

  // Log initial state
  console.log('📊 NotificationBanner Initial State:', {
    isVisible,
    isAnimating,
    permission,
    isSupported,
    dismissalData,
    support
  });

  // Check if banner should be shown using centralized utility
  const shouldShowBanner = () => {
    const result = shouldShowNotificationBanner(permission, dismissalData);
    console.log('🎯 NotificationBanner shouldShowBanner result:', result);
    return result;
  };

  // Measure banner height and update context
  useEffect(() => {
    if (!bannerRef.current) return;

    const updateHeight = () => {
      if (bannerRef.current) {
        const height = bannerRef.current.offsetHeight;
        setBannerHeight(height);
      }
    };

    // Initial height measurement
    updateHeight();

    // Use ResizeObserver for dynamic height changes
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(bannerRef.current);

    return () => {
      resizeObserver.disconnect();
    };
  }, [isVisible, isAnimating, setBannerHeight]);

  // Update context visibility state
  useEffect(() => {
    setBannerVisibility(isVisible && isAnimating);
  }, [isVisible, isAnimating, setBannerVisibility]);

  // Show banner with delay
  useEffect(() => {
    console.group('⏰ NotificationBanner Timer Effect');
    console.log('🔍 Current state:', {
      permission,
      isSupported,
      isSecureContext: support.isSecureContext,
      isPWA: support.isPWA,
      dismissalData
    });

    const shouldShow = shouldShowBanner();
    console.log('🎯 Should show banner:', shouldShow);

    if (!shouldShow) {
      console.log('❌ Not showing banner - conditions not met');
      console.groupEnd();
      return;
    }

    console.log('⏱️  Setting 2-second timer for banner display...');
    const timer = setTimeout(() => {
      console.log('🎉 Timer fired! Showing banner now...');
      setIsVisible(true);
      setIsAnimating(true);
    }, 2000); // 2 second delay as specified

    console.groupEnd();
    return () => {
      console.log('🧹 Cleaning up banner timer');
      clearTimeout(timer);
    };
  }, [permission, isSupported, support.isSecureContext, support.isPWA, dismissalData]);

  // Handle dismiss action
  const handleDismiss = () => {
    setIsAnimating(false);
    
    // Wait for animation to complete before hiding
    setTimeout(() => {
      setIsVisible(false);
      setDismissalData({
        dismissed: true,
        timestamp: Date.now()
      });
      onDismiss?.();
    }, 300);
  };

  // Handle permission request
  const handleRequestPermission = async () => {
    try {
      await requestPermission();
      onRequestPermission?.();
      
      // Hide banner after successful permission request
      handleDismiss();
    } catch (err) {
      console.error('Failed to request notification permission:', err);
      // Keep banner visible on error so user can try again
    }
  };

  // Don't render if not visible
  if (!isVisible) return null;

  return (
    <div
      ref={bannerRef}
      role="banner"
      aria-label="Notification permission request"
      className={`
        fixed top-0 left-0 right-0 z-50
        bg-gradient-to-r from-primary-600 to-primary-700
        text-white shadow-lg border-b border-primary-800
        transform transition-all duration-300 ease-in-out
        ${isAnimating ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}
        ${className}
      `}
    >
      <div className="container mx-auto px-3 sm:px-4 py-2.5 sm:py-3">
        {/* Desktop Layout */}
        <div className="hidden sm:flex items-center justify-between gap-4">
          {/* Icon and Message */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Bell Icon */}
            <div className="flex-shrink-0">
              <svg
                className="w-5 h-5 text-primary-100"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
            </div>

            {/* Message Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white">
                Stay updated with Lufy Platform
              </p>
              <p className="text-xs text-primary-100 mt-0.5">
                Enable notifications to get updates about your activity and new features
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRequestPermission}
              loading={isLoading}
              disabled={isLoading}
              className="
                bg-white/10 hover:bg-white/20 text-white border-white/20
                focus:ring-white/50 text-xs px-3 py-1.5
                transition-colors duration-200
              "
              aria-label="Enable notifications"
            >
              {isLoading ? 'Enabling...' : 'Enable'}
            </Button>

            <button
              onClick={handleDismiss}
              className="
                p-1.5 rounded-md text-primary-100 hover:text-white
                hover:bg-white/10 transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-white/50
              "
              aria-label="Dismiss notification banner"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="sm:hidden">
          {/* Top row with icon, text, and dismiss button */}
          <div className="flex items-start gap-2 mb-2">
            {/* Bell Icon */}
            <div className="flex-shrink-0 mt-0.5">
              <svg
                className="w-4 h-4 text-primary-100"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
            </div>

            {/* Message Content */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white leading-tight">
                Stay updated with Lufy Platform
              </p>
              <p className="text-xs text-primary-100 mt-0.5 leading-tight">
                Get updates about your activity
              </p>
            </div>

            {/* Dismiss Button */}
            <button
              onClick={handleDismiss}
              className="
                p-1 rounded-md text-primary-100 hover:text-white
                hover:bg-white/10 transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-white/50
                flex-shrink-0
              "
              aria-label="Dismiss notification banner"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Bottom row with enable button */}
          <div className="flex justify-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRequestPermission}
              loading={isLoading}
              disabled={isLoading}
              className="
                bg-white/10 hover:bg-white/20 text-white border-white/20
                focus:ring-white/50 text-xs px-4 py-1.5
                transition-colors duration-200 w-full max-w-[200px]
              "
              aria-label="Enable notifications"
            >
              {isLoading ? 'Enabling...' : 'Enable Notifications'}
            </Button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mt-2 text-xs text-red-200 bg-red-900/20 rounded px-2 py-1">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};
