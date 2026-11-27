import React from 'react';

interface PixelTorchProps {
  className?: string;
}

export const PixelTorch: React.FC<PixelTorchProps> = ({ className = '' }) => {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {/* Flame Glow */}
      <div className="absolute -top-3 w-8 h-8 bg-amber-500/25 rounded-full blur-md animate-pulse"></div>

      {/* Pixel Flame */}
      <div className="relative w-4 h-6 flex flex-col items-center">
        {/* Flame Top */}
        <span className="w-1.5 h-1.5 bg-yellow-200 animate-ping"></span>
        {/* Flame Core */}
        <span className="w-3 h-3 bg-yellow-400 border border-orange-600 rounded-t-sm shadow-[0_0_6px_#f59e0b]"></span>
        <span className="w-2.5 h-2 bg-orange-600 rounded-b-sm"></span>
      </div>

      {/* Sconce & Torch Wood */}
      <div className="w-2.5 h-7 bg-[#78350f] border-x border-black"></div>
      {/* Iron Bracket */}
      <div className="w-5 h-2 bg-[#1e293b] border border-black -mt-4"></div>
    </div>
  );
};
