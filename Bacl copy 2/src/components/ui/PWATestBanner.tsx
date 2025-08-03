import { useState } from 'react';
import { useBanner } from '@/hooks/useBanner';

/**
 * PWATestBanner - Development component to test banner functionality
 * This component allows testing the banner behavior without being in PWA mode
 */
export const PWATestBanner = () => {
  const [showTestBanner, setShowTestBanner] = useState(false);
  const { isVisible, height, isPWA } = useBanner();

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-w-sm">
      <h3 className="text-sm font-semibold mb-2">PWA Banner Test Panel</h3>
      <div className="space-y-2 text-xs">
        <div>
          <strong>PWA Detected:</strong> {isPWA ? '✅ Yes' : '❌ No'}
        </div>
        <div>
          <strong>Banner Visible:</strong> {isVisible ? '✅ Yes' : '❌ No'}
        </div>
        <div>
          <strong>Banner Height:</strong> {height}px
        </div>
        <div>
          <strong>CSS Variable:</strong> {getComputedStyle(document.documentElement).getPropertyValue('--banner-height')}
        </div>
      </div>
      
      <div className="mt-3 space-y-2">
        <button
          onClick={() => setShowTestBanner(!showTestBanner)}
          className="w-full text-xs bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
        >
          {showTestBanner ? 'Hide' : 'Show'} Test Banner
        </button>
        
        {showTestBanner && (
          <div className="text-xs text-gray-600">
            <p><strong>Note:</strong> The real banner only shows in PWA mode with proper mobile detection.</p>
            <p><strong>To test:</strong> Install as PWA or use mobile device.</p>
          </div>
        )}
      </div>
    </div>
  );
};
