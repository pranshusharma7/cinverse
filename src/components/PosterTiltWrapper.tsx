'use client';

import React from 'react';

interface PosterTiltWrapperProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  maxTilt?: number;
  hoverScale?: number;
  hoverY?: number;
}

/**
 * Clean, understated Netflix/Hotstar-style poster container
 * with smooth hover border & shadow transition (no 3D tilt or cursor glare).
 */
export const PosterTiltWrapper: React.FC<PosterTiltWrapperProps> = ({
  children,
  className = '',
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      className={`poster-card transition-all duration-200 ease-out ${className}`}
    >
      {children}
    </div>
  );
};
