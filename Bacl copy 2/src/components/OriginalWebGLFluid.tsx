import React, { useEffect, useRef } from 'react';

// Original WebGL Fluid Simulation Component
const OriginalWebGLFluid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || scriptLoadedRef.current) return;

    console.log('🌊 Loading original WebGL Fluid Simulation...');

    // Set up the canvas as the first canvas element (as expected by the original script)
    canvas.id = 'fluid-canvas';
    
    // Load the original script
    const loadScript = async () => {
      try {
        // Load dat.gui first
        const datGuiScript = document.createElement('script');
        datGuiScript.src = '/WebGL-Fluid-Simulation/dat.gui.min.js';
        datGuiScript.onload = () => {
          console.log('✅ dat.gui loaded');
          
          // Then load the main fluid script
          const fluidScript = document.createElement('script');
          fluidScript.src = '/WebGL-Fluid-Simulation/script.js';
          fluidScript.onload = () => {
            console.log('✅ Original WebGL Fluid script loaded');
            scriptLoadedRef.current = true;
          };
          fluidScript.onerror = () => {
            console.error('❌ Failed to load WebGL Fluid script');
          };
          document.head.appendChild(fluidScript);
        };
        datGuiScript.onerror = () => {
          console.error('❌ Failed to load dat.gui');
        };
        document.head.appendChild(datGuiScript);
        
      } catch (error) {
        console.error('Error loading WebGL Fluid scripts:', error);
      }
    };

    loadScript();

    // Cleanup function
    return () => {
      // Remove scripts if they exist
      const scripts = document.querySelectorAll('script[src*="WebGL-Fluid-Simulation"]');
      scripts.forEach(script => {
        if (script.parentNode) {
          script.parentNode.removeChild(script);
        }
      });
      scriptLoadedRef.current = false;
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full"
      style={{ 
        zIndex: -1,
        width: '100%',
        height: '100%',
        position: 'fixed',
        top: 0,
        left: 0
      }}
    />
  );
};

export default OriginalWebGLFluid;
