import React from 'react';

interface PixelKeyProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const PixelKey: React.FC<PixelKeyProps> = ({ size = 'md', className = '' }) => {
  const dims = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-10 h-10' : 'w-7 h-7';

  return (
    <svg
      className={`${dims} inline-block ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated' }}
    >
      {/* Key Bow */}
      <rect x="2" y="5" width="8" height="8" fill="#F59E0B" stroke="#000" strokeWidth="1.5" />
      <rect x="4" y="7" width="4" height="4" fill="#0B0C1B" stroke="#000" strokeWidth="1" />
      {/* Key Shaft */}
      <rect x="10" y="8" width="10" height="2" fill="#FBBF24" stroke="#000" strokeWidth="1" />
      {/* Key Bits */}
      <rect x="16" y="10" width="2" height="3" fill="#F59E0B" stroke="#000" strokeWidth="1" />
      <rect x="19" y="10" width="2" height="4" fill="#F59E0B" stroke="#000" strokeWidth="1" />
      {/* Highlights */}
      <rect x="3" y="6" width="2" height="2" fill="#FEF08A" />
      <rect x="11" y="8" width="5" height="1" fill="#FEF08A" />
    </svg>
  );
};
