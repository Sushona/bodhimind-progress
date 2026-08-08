/**
 * Scroll Progress Indicator - Shows pilgrimage progress as user scrolls
 * @module components/common/ScrollProgress
 */

import React, { useState, useEffect } from 'react';

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, progress));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 hidden md:block">
      <div className="bg-bodhi-navy-deep/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-lg border border-bodhi-gold/20">
        <div className="flex items-center gap-3">
          <span className="text-xs text-bodhi-cream/60">Pilgrimage Progress</span>
          <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-linear-to-r from-bodhi-gold to-bodhi-gold-light rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-bodhi-gold font-medium">{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
};

export default ScrollProgress;