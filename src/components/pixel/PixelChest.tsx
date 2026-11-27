import React from 'react';

interface PixelChestProps {
  isOpen: boolean;
  className?: string;
}

export const PixelChest: React.FC<PixelChestProps> = ({ isOpen, className = '' }) => {
  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      {/* Glow when open */}
      {isOpen && (
        <div className="absolute -top-10 w-32 h-32 bg-amber-400/30 rounded-full blur-xl animate-pulse"></div>
      )}

      {/* Vault Lid */}
      <div
        className={`relative z-10 w-28 sm:w-36 h-12 sm:h-14 bg-[#854d0e] border-4 border-black rounded-t-xl transition-all duration-700 ease-out origin-bottom ${
          isOpen ? '-translate-y-8 -rotate-12' : ''
        }`}
        style={{
          boxShadow: 'inset 4px 4px 0 0 #ca8a04, inset -4px -4px 0 0 #451a03',
        }}
      >
        {/* Metal bands */}
        <div className="absolute inset-y-0 left-4 w-3 bg-[#334155] border-x border-black flex flex-col justify-around py-1">
          <span className="w-1 h-1 bg-amber-300 mx-auto"></span>
          <span className="w-1 h-1 bg-amber-300 mx-auto"></span>
        </div>
        <div className="absolute inset-y-0 right-4 w-3 bg-[#334155] border-x border-black flex flex-col justify-around py-1">
          <span className="w-1 h-1 bg-amber-300 mx-auto"></span>
          <span className="w-1 h-1 bg-amber-300 mx-auto"></span>
        </div>

        {/* Center lock plate */}
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-8 h-6 bg-[#eab308] border-2 border-black flex items-center justify-center">
          <div className="w-2 h-2.5 bg-black rounded-none"></div>
        </div>
      </div>

      {/* Vault Base */}
      <div
        className="relative w-28 sm:w-36 h-16 sm:h-20 bg-[#713f12] border-4 border-black rounded-b-sm flex items-center justify-center overflow-hidden"
        style={{
          boxShadow: 'inset 4px 4px 0 0 #a16207, inset -4px -4px 0 0 #2e1065',
        }}
      >
        {/* Metal reinforcement bands */}
        <div className="absolute inset-y-0 left-4 w-3 bg-[#334155] border-x border-black"></div>
        <div className="absolute inset-y-0 right-4 w-3 bg-[#334155] border-x border-black"></div>

        {/* Inside reveal */}
        {isOpen ? (
          <div className="flex flex-col items-center justify-center animate-bounce">
            <span className="font-pixel text-xl text-yellow-300 glow-gold">Q.E.D.</span>
            <span className="font-pixel text-[8px] text-amber-200 mt-1">300 PTS</span>
          </div>
        ) : (
          <div className="font-pixel text-xs text-amber-400/50">VERSCHLOSSEN</div>
        )}
      </div>

      {/* Stone Pedestal */}
      <div className="w-36 sm:w-44 h-3 bg-[#1e293b] border-2 border-black mt-[-1px]"></div>
    </div>
  );
};
