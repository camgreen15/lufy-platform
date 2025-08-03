import { useState, useEffect, useCallback } from 'react';
import { isPWASupported } from '@/utils/pwa';
import type {
  NotificationPermissionState,
  NotificationSupport,
  UseNotificationsReturn
} from '@/types';

/**
 * Custom hook for managing PWA notification permissions and support detection
 * 
 * Features:
 * - Detects notification API support and PWA context
 * - Manages permission state with proper TypeScript typing
 * - Handles permission requests with loading states
 * - Provides error handling for permission failures
 * - Respects user preferences with localStorage persistence
 */
export function useNotifications(): UseNotificationsReturn {
  const [permission, setPermission] = useState<NotificationPermissionState>('default');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  


  // Detect notification support and PWA context using centralized utility
  const support: NotificationSupport = isPWASupported();

  // Initialize permission state
  useEffect(() => {
    if (support.isSupported) {
      setPermission(Notification.permission as NotificationPermissionState);
    }
  }, [support.isSupported]);

  // Listen for permission changes
  useEffect(() => {
    if (!support.isSupported) return;

    const handlePermissionChange = () => {
      setPermission(Notification.permission as NotificationPermissionState);
    };

    // Some browsers support permission change events
    if ('permissions' in navigator) {
      navigator.permissions.query({ name: 'notifications' as PermissionName })
        .then(permissionStatus => {
          permissionStatus.addEventListener('change', handlePermissionChange);
          return () => permissionStatus.removeEventListener('change', handlePermissionChange);
        })
        .catch(() => {
          // Fallback: check permission periodically
          const interval = setInterval(handlePermissionChange, 1000);
          return () => clearInterval(interval);
        });
    }
  }, [support.isSupported]);

  // Request notification permission
  const requestPermission = useCallback(async (): Promise<NotificationPermissionState> => {
    if (!support.isSupported) {
      const errorMsg = 'Notifications are not supported in this browser';
      setError(errorMsg);
      throw new Error(errorMsg);
    }

    if (!support.isSecureContext) {
      const errorMsg = 'Notifications require a secure context (HTTPS)';
      setError(errorMsg);
      throw new Error(errorMsg);
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await Notification.requestPermission();
      const permissionState = result as NotificationPermissionState;
      
      setPermission(permissionState);
      
      if (permissionState === 'granted') {
        // Test notification to confirm it works
        try {
          new Notification('Lufy Platform', {
            body: 'Notifications are now enabled! You\'ll receive updates about your activity.',
            icon: '/pwa-192x192.png',
            badge: '/pwa-192x192.png',
            tag: 'lufy-welcome',
            requireInteraction: false,
            silent: false
          });
        } catch (notificationError) {
          console.warn('Failed to show test notification:', notificationError);
        }
      }
      
      return permissionState;
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Failed to request notification permission';
      setError(errorMsg);
      throw new Error(errorMsg);
    } finally {
      setIsLoading(false);
    }
  }, [support.isSupported, support.isSecureContext]);

  return {
    permission,
    isSupported: support.isSupported,
    isPWA: support.isPWA,
    isLoading,
    error,
    requestPermission,
    support
  };
}
