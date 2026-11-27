import React from 'react';
import { RoomData, Language } from '../data/exercises';
import { PixelDoor } from './pixel/PixelDoor';
import { PixelKey } from './pixel/PixelKey';
import { MathFormula } from './MathFormula';
import { sound } from '../services/soundEffects';
import { TRANSLATIONS } from '../i18n/translations';
import { Check, ArrowRight, Map } from 'lucide-react';

interface RoomSuccessModalProps {
  room: RoomData;
  roomScore: number;
  totalScore: number;
  isFinalRoom: boolean;
  onProceed: () => void;
  onToMap: () => void;
  lang?: Language;
}

export const RoomSuccessModal: React.FC<RoomSuccessModalProps> = ({
  room,
  roomScore,
  totalScore,
  isFinalRoom,
  onProceed,
  onToMap,
  lang = 'en',
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl bg-[#13162b] border-4 border-black rounded-lg p-6 shadow-[0_0_30px_rgba(56,189,248,0.3)] flex flex-col items-center max-h-[92vh] overflow-y-auto">
        {/* Stone corner decorations */}
        <div className="absolute top-2 left-2 w-3 h-3 bg-cyan-400"></div>
        <div className="absolute top-2 right-2 w-3 h-3 bg-cyan-400"></div>
        <div className="absolute bottom-2 left-2 w-3 h-3 bg-cyan-400"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 bg-cyan-400"></div>

        {/* Animated Open Door & Key */}
        <div className="my-2">
          <PixelDoor
            status="completed"
            isOpen={true}
            roomNumber={room.id}
            color={room.color}
            glowColor={room.glowColor}
            rune={room.rune}
          />
        </div>

        {/* Victory Header */}
        <div className="text-center mt-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-emerald-950 border border-emerald-500 text-emerald-300 font-pixel text-xs mb-2">
            <Check className="w-4 h-4 stroke-[3]" />
            {t.sealBroken}
          </div>
          <h2 className="font-pixel text-lg sm:text-xl text-yellow-300 glow-gold">
            {room.name} {t.roomUnlocked}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">{room.summaryText}</p>
        </div>

        {/* Score Award Badge */}
        <div className="my-4 flex items-center justify-center gap-6 bg-[#1e2340] border-2 border-slate-700 px-6 py-3 rounded-lg w-full">
          <div className="flex items-center gap-2">
            <PixelKey size="md" />
            <div>
              <div className="font-pixel text-[10px] text-slate-400">{t.roomPoints}</div>
              <div className="font-pixel text-sm text-amber-300">+{roomScore} / 10 {t.points}</div>
            </div>
          </div>
          <div className="w-[1px] h-8 bg-slate-700"></div>
          <div>
            <div className="font-pixel text-[10px] text-slate-400">{t.totalPoints}</div>
            <div className="font-pixel text-sm text-cyan-300">{totalScore} / 40 {t.points}</div>
          </div>
        </div>

        {/* Complete Proof Display */}
        <div className="w-full bg-[#0a0c1a] border border-cyan-500/30 rounded p-4 text-xs overflow-x-auto text-slate-200">
          <div className="font-pixel text-[10px] text-cyan-400 mb-2 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400"></span>
            {t.completeProofHeader}
          </div>
          <MathFormula math={room.completeProofLatex} block />
        </div>

        {/* Navigation Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4 w-full">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onToMap();
            }}
            className="pixel-btn px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-pixel text-xs rounded border-2 border-black flex items-center gap-2"
          >
            <Map className="w-4 h-4" />
            {t.backToMap}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playDoorOpen();
              onProceed();
            }}
            className="pixel-btn px-6 py-2.5 bg-cyan-500 hover:bg-cyan-400 text-black font-pixel text-xs font-bold rounded border-2 border-black flex items-center gap-2 shadow-[0_4px_0_0_#0e7490]"
          >
            {isFinalRoom ? t.toPixelVault : t.nextChamber}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
