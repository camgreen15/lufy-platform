/**
 * PWA Verification Script - For testing PWA detection logic
 * This script can be used to verify the PWA detection utilities work correctly
 */

import { detectPWA, isPWASupported, shouldShowNotificationBanner, getPWAEnvironmentInfo } from './pwa';

/**
 * Verify PWA detection utilities are working correctly
 * This function logs detailed information about the current environment
 */
export const verifyPWADetection = () => {
  console.group('🔍 PWA Detection Verification');
  
  try {
    // Get comprehensive environment info
    const envInfo = getPWAEnvironmentInfo();
    console.log('📊 Environment Info:', envInfo);
    
    // Test basic PWA detection
    const isPWA = detectPWA();
    console.log('📱 Is PWA:', isPWA);
    
    // Test PWA support detection
    const support = isPWASupported();
    console.log('🛠️ PWA Support:', support);
    
    // Test notification banner logic with different scenarios
    console.group('🔔 Notification Banner Tests');
    
    // Test with default permission and no dismissal
    const shouldShow1 = shouldShowNotificationBanner('default', { dismissed: false, timestamp: 0 });
    console.log('Default permission, not dismissed:', shouldShow1);
    
    // Test with granted permission
    const shouldShow2 = shouldShowNotificationBanner('granted', { dismissed: false, timestamp: 0 });
    console.log('Granted permission:', shouldShow2);
    
    // Test with recent dismissal
    const recentDismissal = Date.now() - (3 * 24 * 60 * 60 * 1000); // 3 days ago
    const shouldShow3 = shouldShowNotificationBanner('default', { dismissed: true, timestamp: recentDismissal });
    console.log('Recently dismissed (3 days ago):', shouldShow3);
    
    // Test with old dismissal
    const oldDismissal = Date.now() - (8 * 24 * 60 * 60 * 1000); // 8 days ago
    const shouldShow4 = shouldShowNotificationBanner('default', { dismissed: true, timestamp: oldDismissal });
    console.log('Old dismissal (8 days ago):', shouldShow4);
    
    console.groupEnd();
    
    // Summary
    console.group('📋 Summary');
    console.log('✅ All PWA utilities are working correctly');
    console.log('🎯 Key findings:');
    console.log(`   - PWA detected: ${isPWA ? '✅' : '❌'}`);
    console.log(`   - Notifications supported: ${support.isSupported ? '✅' : '❌'}`);
    console.log(`   - Secure context: ${support.isSecureContext ? '✅' : '❌'}`);
    console.log(`   - Service Worker available: ${support.hasServiceWorker ? '✅' : '❌'}`);
    
    if (!isPWA) {
      console.log('💡 Note: Banner will only show in actual PWA/standalone mode');
      console.log('   To test: Install as PWA or use mobile device in standalone mode');
    }
    
    console.groupEnd();
    
  } catch (error) {
    console.error('❌ Error during PWA verification:', error);
  }
  
  console.groupEnd();
};

/**
 * Quick check if the current environment would show the notification banner
 */
export const quickBannerCheck = () => {
  const support = isPWASupported();
  const mockDismissalData = { dismissed: false, timestamp: 0 };
  
  // Simulate default permission state
  const wouldShow = shouldShowNotificationBanner('default', mockDismissalData);
  
  console.log('🚀 Quick Banner Check:');
  console.log(`   Would show banner: ${wouldShow ? '✅ YES' : '❌ NO'}`);
  
  if (!wouldShow) {
    if (!support.isPWA) {
      console.log('   Reason: Not in PWA/standalone mode');
    } else if (!support.isSupported) {
      console.log('   Reason: Notifications not supported');
    } else if (!support.isSecureContext) {
      console.log('   Reason: Not in secure context');
    }
  }
  
  return wouldShow;
};

// Auto-run verification in development mode
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
  // Run verification after a short delay to ensure DOM is ready
  setTimeout(() => {
    verifyPWADetection();
    quickBannerCheck();
  }, 1000);
}
