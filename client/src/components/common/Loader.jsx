/**
 * Loading Spinner Component - Enhanced with minimum display time
 * @module components/common/Loader
 */

import React, { useState, useEffect } from 'react';
import { GiLotus } from 'react-icons/gi';

const Loader = ({ size = 'md', fullScreen = false, minDisplayTime = 800 }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Ensure loader shows for at least minDisplayTime
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, minDisplayTime);

    return () => clearTimeout(timer);
  }, [minDisplayTime]);

  // If not visible, don't render anything
  if (!isVisible && fullScreen) {
    return null;
  }

  const sizeClasses = {
    sm: 'w-6 h-6 border-2',
    md: 'w-12 h-12 border-4',
    lg: 'w-16 h-16 border-4',
  };

  const textSize = {
    sm: 'text-sm',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  const containerClasses = fullScreen
    ? 'fixed inset-0 z-50 flex items-center justify-center bg-bodhi-cream transition-opacity duration-500'
    : 'flex items-center justify-center py-8';

  return (
    <div className={containerClasses}>
      <div className="text-center">
        {/* Animated Lotus Icon */}
        <div className="relative inline-block">
          <div className={`${sizeClasses[size]} border-bodhi-gold border-t-transparent rounded-full animate-spin mx-auto`} />
          <GiLotus className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-bodhi-gold ${size === 'lg' ? 'text-2xl' : 'text-lg'}`} />
        </div>
        
        {fullScreen && (
          <>
            <p className={`mt-6 text-bodhi-navy-deep font-serif ${textSize[size]} font-semibold`}>
              Loading Bodhi Trail...
            </p>
            <div className="flex items-center justify-center gap-2 mt-2">
              <span className="w-2 h-2 bg-bodhi-gold rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <span className="w-2 h-2 bg-bodhi-gold rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
              <span className="w-2 h-2 bg-bodhi-gold rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
            </div>
            <p className="text-sm text-gray-400 mt-3">Every step tells a story</p>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-300">
              <span className="animate-pulse">🙏</span>
              <span>Preparing your pilgrimage...</span>
              <span className="animate-pulse">🙏</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Loader;