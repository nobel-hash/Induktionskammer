import React from 'react';

interface PixelDoorProps {
  status: 'locked' | 'unlocked' | 'completed';
  isOpen?: boolean;
  color?: string;
  glowColor?: string;
  rune?: string;
  roomNumber?: number;
  className?: string;
}

export const PixelDoor: React.FC<PixelDoorProps> = ({
  status,
  isOpen = false,
  color = '#38bdf8',
  glowColor = 'rgba(56, 189, 248, 0.4)',
  rune = 'Ψ',
  roomNumber = 1,
  className = '',
}) => {
  const isLocked = status === 'locked';
  const isCompleted = status === 'completed';

  return (
    <div className={`relative flex flex-col items-center select-none ${className}`}>
      {/* Stone Archway */}
      <div className="relative w-44 sm:w-52 h-64 sm:h-72 bg-[#1a1c36] border-4 border-black rounded-t-3xl overflow-hidden shadow-[0_8px_0_0_#090a14]">
        {/* Arch Keystone & Runes */}
        <div className="absolute top-0 inset-x-0 h-10 bg-[#252849] border-b-4 border-black flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-amber-400 border border-black inline-block"></span>
          <span
            className="font-pixel text-xs px-2 py-0.5 rounded bg-black/50 tracking-widest"
            style={{ color, textShadow: `0 0 8px ${glowColor}` }}
          >
            KAMMER {roomNumber}
          </span>
          <span className="w-2 h-2 bg-amber-400 border border-black inline-block"></span>
        </div>

        {/* Stone texture lines */}
        <div className="absolute top-10 inset-x-0 bottom-0 bg-[#16182e] p-3 flex">
          {/* Left Door Leaf */}
          <div
            className={`w-1/2 h-full bg-[#272b4d] border-r-2 border-black flex flex-col justify-between p-2 transition-transform duration-700 ease-in-out origin-left ${
              isOpen || isCompleted ? '-rotate-y-80 opacity-40' : ''
            }`}
            style={{
              boxShadow: 'inset 4px 4px 0 0 #3b4170, inset -4px -4px 0 0 #131526',
            }}
          >
            {/* Top iron band */}
            <div className="w-full h-4 bg-[#111322] border border-black flex items-center justify-around">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
            </div>

            {/* Glowing Rune Core */}
            <div className="self-center w-12 h-12 bg-[#0d0f1f] border-2 border-black rounded-none flex items-center justify-center">
              <span
                className="font-pixel text-lg font-bold"
                style={{
                  color: isLocked ? '#64748b' : color,
                  textShadow: isLocked ? 'none' : `0 0 10px ${glowColor}`,
                }}
              >
                {rune}
              </span>
            </div>

            {/* Bottom iron band */}
            <div className="w-full h-4 bg-[#111322] border border-black flex items-center justify-around">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
            </div>
          </div>

          {/* Right Door Leaf */}
          <div
            className={`w-1/2 h-full bg-[#272b4d] border-l-2 border-black flex flex-col justify-between p-2 transition-transform duration-700 ease-in-out origin-right ${
              isOpen || isCompleted ? 'rotate-y-80 opacity-40' : ''
            }`}
            style={{
              boxShadow: 'inset 4px 4px 0 0 #3b4170, inset -4px -4px 0 0 #131526',
            }}
          >
            {/* Top iron band */}
            <div className="w-full h-4 bg-[#111322] border border-black flex items-center justify-around">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
            </div>

            {/* Door Handle & Keyhole */}
            <div className="self-center flex flex-col items-center">
              {isLocked ? (
                <div className="w-8 h-10 bg-amber-600 border-2 border-black rounded-t-md flex flex-col items-center justify-center shadow-md">
                  <div className="w-3 h-3 border-2 border-black rounded-full bg-slate-300"></div>
                  <div className="w-1 h-3 bg-black mt-0.5"></div>
                </div>
              ) : isCompleted ? (
                <div className="w-8 h-8 bg-emerald-500 border-2 border-black flex items-center justify-center text-black font-black text-xs font-pixel shadow-[0_0_10px_#10b981]">
                  ✓
                </div>
              ) : (
                <div className="w-8 h-8 bg-amber-400 border-2 border-black flex items-center justify-center animate-pulse">
                  <div className="w-2 h-3 bg-black"></div>
                </div>
              )}
            </div>

            {/* Bottom iron band */}
            <div className="w-full h-4 bg-[#111322] border border-black flex items-center justify-around">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-none"></span>
            </div>
          </div>
        </div>

        {/* Interior Chamber Reveal when open */}
        {(isOpen || isCompleted) && (
          <div className="absolute inset-x-4 top-14 bottom-4 -z-10 flex flex-col items-center justify-center bg-gradient-to-b from-[#1e1b4b] to-[#0f172a] border border-cyan-500/30">
            <div className="w-12 h-12 rounded-full blur-md" style={{ backgroundColor: glowColor }}></div>
            <span className="font-pixel text-[10px] text-amber-300 mt-2">ENTSIEGELT</span>
          </div>
        )}
      </div>

      {/* Stone Pedestal */}
      <div className="w-52 sm:w-60 h-4 bg-[#121324] border-2 border-black mt-[-2px] flex items-center justify-between px-2">
        <span className="w-3 h-1.5 bg-[#252849]"></span>
        <span className="w-3 h-1.5 bg-[#252849]"></span>
      </div>
    </div>
  );
};
