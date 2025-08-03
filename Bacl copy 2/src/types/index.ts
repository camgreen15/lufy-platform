// Common types for the Lufy Platform

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type Theme = 'light' | 'dark' | 'system';

export interface AppConfig {
  theme: Theme;
  language: string;
  notifications: boolean;
}

// Notification System Types
export type NotificationPermissionState = 'default' | 'granted' | 'denied';

export interface NotificationSupport {
  isSupported: boolean;
  isPWA: boolean;
  isSecureContext: boolean;
}

export interface UseNotificationsReturn {
  permission: NotificationPermissionState;
  isSupported: boolean;
  isPWA: boolean;
  isLoading: boolean;
  error: string | null;
  requestPermission: () => Promise<NotificationPermissionState>;
  support: NotificationSupport;
}

export interface NotificationBannerProps {
  onDismiss?: () => void;
  onRequestPermission?: () => void;
  className?: string;
}

export interface NotificationBannerState {
  isVisible: boolean;
  isDismissed: boolean;
  lastDismissedAt: number | null;
}

// Banner Context Types
export interface BannerContextValue {
  isVisible: boolean;
  height: number;
  isPWA: boolean;
  setBannerVisibility: (visible: boolean) => void;
  setBannerHeight: (height: number) => void;
}

export interface BannerProviderProps {
  children: React.ReactNode;
}
