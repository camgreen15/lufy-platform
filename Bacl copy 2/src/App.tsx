import React, { useState } from 'react'
import { BannerProvider } from '@/contexts/BannerContext'
import { NotificationBanner } from '@/components/ui/NotificationBanner'
import { PWATestBanner } from '@/components/ui/PWATestBanner'
import SuperDesignerHomepage from '@/components/SuperDesignerHomepage'
import SuperAdmin from '@/components/SuperAdmin'
import './App.css'

// Import PWA verification in development
if (process.env.NODE_ENV === 'development') {
  import('@/utils/pwa-verification');
}

// Original WebGL Fluid Background Component
const WebGLFluidBackground = () => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const scriptLoadedRef = React.useRef(false);
  const iframeRef = React.useRef<HTMLIFrameElement | null>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || scriptLoadedRef.current) return;

    console.log('🌊 Loading original WebGL Fluid Simulation...');

    // Create an iframe to load the original fluid simulation
    const iframe = document.createElement('iframe');
    iframe.src = '/WebGL-Fluid-Simulation/index.html';
    iframe.style.position = 'fixed';
    iframe.style.top = '0';
    iframe.style.left = '0';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = 'none';
    iframe.style.zIndex = '-1';
    iframe.style.pointerEvents = 'auto';

    // Store iframe reference
    iframeRef.current = iframe;

    // Hide the canvas and show the iframe
    canvas.style.display = 'none';
    document.body.appendChild(iframe);

    // Wait for iframe to load, then set up scroll forwarding
    iframe.onload = () => {
      console.log('✅ Original WebGL Fluid iframe loaded');

      // Set up scroll event forwarding to iframe
      let lastScrollY = window.scrollY;
      let scrollTicking = false;

      const getContentBoxPositions = () => {
        const contentBoxes = document.querySelectorAll('.content-box');
        const positions = Array.from(contentBoxes).map(box => {
          const rect = box.getBoundingClientRect();
          return {
            left: rect.left,
            top: rect.top,
            right: rect.right,
            bottom: rect.bottom,
            width: rect.width,
            height: rect.height
          };
        });
        return positions;
      };

      const forwardScrollWithBoxes = () => {
        if (!iframeRef.current?.contentWindow) return;

        const currentScrollY = window.scrollY;
        const deltaY = currentScrollY - lastScrollY;
        const scrollVelocity = Math.abs(deltaY);

        const boxPositions = getContentBoxPositions();

        try {
          iframeRef.current.contentWindow.postMessage({
            type: 'SCROLL_EVENT',
            scrollY: currentScrollY,
            deltaY: deltaY,
            velocity: scrollVelocity
          }, '*');

          iframeRef.current.contentWindow.postMessage({
            type: 'CONTENT_BOX_POSITIONS',
            positions: boxPositions
          }, '*');
        } catch (error) {
          console.log('Could not forward data to iframe:', error);
        }

        lastScrollY = currentScrollY;
      };

      const handleScroll = () => {
        if (!scrollTicking) {
          requestAnimationFrame(() => {
            forwardScrollWithBoxes();
            scrollTicking = false;
          });
          scrollTicking = true;
        }
      };

      const handleMessage = (event) => {
        if (event.data && event.data.type === 'GET_CONTENT_BOXES') {
          const boxPositions = getContentBoxPositions();
          if (iframeRef.current?.contentWindow) {
            try {
              iframeRef.current.contentWindow.postMessage({
                type: 'CONTENT_BOX_POSITIONS',
                positions: boxPositions
              }, '*');
            } catch (error) {
              console.log('Could not send box positions to iframe:', error);
            }
          }
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('message', handleMessage);

      iframe.scrollCleanup = () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('message', handleMessage);
      };
    };

    scriptLoadedRef.current = true;

    // Cleanup function
    return () => {
      if (iframeRef.current && iframeRef.current.scrollCleanup) {
        iframeRef.current.scrollCleanup();
      }
      if (iframeRef.current && iframeRef.current.parentNode) {
        iframeRef.current.parentNode.removeChild(iframeRef.current);
      }
      iframeRef.current = null;
      scriptLoadedRef.current = false;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-auto"
      style={{ zIndex: -1 }}
    />
  );
};

function App() {
  const [showDemo, setShowDemo] = useState(false);
  const [currentPage, setCurrentPage] = useState(() => {
    // Check URL hash for initial page
    const hash = window.location.hash.slice(1);
    if (hash === 'superadmin') return 'superadmin';
    if (hash === 'demo') return 'demo';
    return 'home';
  });

  // Listen for hash changes
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1);
      if (hash === 'superadmin') setCurrentPage('superadmin');
      else if (hash === 'demo') setCurrentPage('demo');
      else setCurrentPage('home');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <BannerProvider>
      {/* WebGL Fluid Background */}
      <WebGLFluidBackground />

      {/* PWA Notification Banner */}
      <NotificationBanner />

      {/* Main Content with NO overlays - positioned absolutely to not block background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ paddingTop: 'var(--banner-height, 0px)', zIndex: 10 }}
      >
        {currentPage === 'demo' ? (
          // Demo mode - show the original counter demo
          <div className="container mx-auto px-4 py-16">
            <div className="text-center">
              <button
                onClick={() => setCurrentPage('home')}
                className="mb-8 px-4 py-2 bg-blue-500/80 text-white rounded hover:bg-blue-600/80 transition-colors backdrop-blur-sm"
              >
                ← Back to Homepage
              </button>

              <h1 className="text-4xl font-bold text-white mb-4 drop-shadow-lg">
                🌊 WebGL Fluid Simulation Demo
              </h1>
              <p className="text-xl text-white/90 mb-8 drop-shadow-md">
                Move your mouse or touch the screen to interact with the fluid!
              </p>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20">
                  <h3 className="text-lg font-semibold mb-2 text-white">🌊 Fluid Simulation</h3>
                  <p className="text-white/80">Real-time WebGL fluid dynamics with mouse interaction</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20">
                  <h3 className="text-lg font-semibold mb-2 text-white">🎨 Dynamic Colors</h3>
                  <p className="text-white/80">Beautiful flowing colors that respond to movement</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20">
                  <h3 className="text-lg font-semibold mb-2 text-white">📱 Touch Support</h3>
                  <p className="text-white/80">Works on both desktop and mobile devices</p>
                </div>
              </div>
            </div>
          </div>
        ) : currentPage === 'superadmin' ? (
          // SuperAdmin page
          <SuperAdmin />
        ) : (
          // Homepage mode - show the SuperDesigner Lufy homepage
          <SuperDesignerHomepage onDemoClick={() => setCurrentPage('demo')} />
        )}
      </div>

      {/* Development Test Panel */}
      <PWATestBanner />
    </BannerProvider>
  )
}

export default App
