import React from 'react';

const TestBackground: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative overflow-hidden">
      {/* Animated Background Layers */}
      <div className="fixed inset-0 w-full h-full">
        {/* Base layer - Deep gradient with pulse */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 animate-pulse"></div>
        
        {/* Middle layer - Colorful overlay with slow bounce */}
        <div 
          className="absolute inset-0 bg-gradient-to-tr from-pink-500/30 via-purple-500/30 to-cyan-500/30 animate-bounce" 
          style={{ animationDuration: '3s' }}
        ></div>
        
        {/* Top layer - Warm overlay with fast pulse */}
        <div 
          className="absolute inset-0 bg-gradient-to-bl from-yellow-500/20 via-red-500/20 to-pink-500/20 animate-pulse" 
          style={{ animationDuration: '2s' }}
        ></div>
        
        {/* Additional flowing layer */}
        <div 
          className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 animate-ping" 
          style={{ animationDuration: '4s' }}
        ></div>
      </div>

      {/* Test content to show the background is working */}
      <div className="relative z-10 flex items-center justify-center min-h-screen">
        <div className="text-center p-8 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-2xl">
          <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
            🌊 Background Test
          </h1>
          <p className="text-xl text-white/90 mb-6 drop-shadow-md">
            You should see a beautiful animated background with flowing colors!
          </p>
          <div className="grid grid-cols-2 gap-4 text-white/80 text-sm">
            <div className="bg-white/5 p-3 rounded-lg">
              <strong>Layer 1:</strong> Purple → Blue → Indigo (Pulse)
            </div>
            <div className="bg-white/5 p-3 rounded-lg">
              <strong>Layer 2:</strong> Pink → Purple → Cyan (Bounce 3s)
            </div>
            <div className="bg-white/5 p-3 rounded-lg">
              <strong>Layer 3:</strong> Yellow → Red → Pink (Pulse 2s)
            </div>
            <div className="bg-white/5 p-3 rounded-lg">
              <strong>Layer 4:</strong> Emerald → Teal → Blue (Ping 4s)
            </div>
          </div>
          <div className="mt-6 p-4 bg-green-500/20 rounded-lg border border-green-400/30">
            <p className="text-green-100 font-semibold">
              ✅ If you can see this card with animated colors behind it, the background is working!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestBackground;
