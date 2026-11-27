import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { RoomData, Language } from '../data/exercises';
import { PixelChest } from './pixel/PixelChest';
import { MathFormula } from './MathFormula';
import { sound } from '../services/soundEffects';
import { TRANSLATIONS } from '../i18n/translations';
import { Trophy, CheckCircle, RotateCcw, Map, BookOpen, Award } from 'lucide-react';

interface CompletionScreenProps {
  rooms: RoomData[];
  totalScore: number;
  roomScores: Record<number, number>;
  completedRooms: number[];
  onBackToMap: () => void;
  onRestartAll: () => void;
  lang?: Language;
  onToggleLanguage?: () => void;
}

export const CompletionScreen: React.FC<CompletionScreenProps> = ({
  rooms,
  totalScore,
  roomScores,
  completedRooms,
  onBackToMap,
  onRestartAll,
  lang = 'en',
  onToggleLanguage,
}) => {
  const t = TRANSLATIONS[lang];
  const [activeReviewRoom, setActiveReviewRoom] = useState<number | null>(null);

  useEffect(() => {
    // Launch celebratory confetti
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#f59e0b', '#a855f7', '#10b981'],
      });
      setTimeout(() => {
        confetti({
          particleCount: 50,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
        });
        confetti({
          particleCount: 50,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
        });
      }, 400);
    } catch (e) {
      // Ignored
    }
  }, []);

  return (
    <div className="relative min-h-screen dungeon-bg text-slate-100 flex flex-col p-4 sm:p-8">
      {/* Top Bar with Language Switcher */}
      {onToggleLanguage && (
        <div className="max-w-4xl mx-auto w-full flex justify-end mb-4">
          <button
            type="button"
            onClick={onToggleLanguage}
            className="px-2.5 py-1.5 rounded bg-[#121429] border border-slate-700 hover:border-cyan-400 text-slate-200 text-[11px] font-pixel flex items-center gap-1 transition shadow-sm"
            title={lang === 'en' ? 'Switch to German' : 'Zu Englisch wechseln'}
          >
            <span>🌐</span>
            <span className={lang === 'en' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>EN</span>
            <span className="text-slate-600">/</span>
            <span className={lang === 'de' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>DE</span>
          </button>
        </div>
      )}

      <div className="max-w-4xl mx-auto w-full flex flex-col items-center">
        {/* Animated Vault Chest */}
        <div className="mt-2 mb-6">
          <PixelChest isOpen={true} />
        </div>

        {/* Victory Title */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950 border border-amber-500 text-amber-300 font-pixel text-xs mb-3 shadow-[0_0_12px_rgba(245,158,11,0.4)]">
            <Trophy className="w-4 h-4" />
            {t.escapeSuccess}
          </div>
          <h1 className="font-pixel text-xl sm:text-3xl text-yellow-300 glow-gold">
            {t.vaultOpened}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-xl mx-auto">
            {t.vaultVictoryLore}
          </p>
        </div>

        {/* Grand Score Display */}
        <div className="w-full bg-[#13162c] border-4 border-black rounded-xl p-6 mb-8 shadow-[0_8px_0_0_#090a14] flex flex-col sm:flex-row items-center justify-around gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-lg bg-amber-500/10 border-2 border-amber-400 flex items-center justify-center">
              <Award className="w-9 h-9 text-amber-400" />
            </div>
            <div>
              <div className="font-pixel text-xs text-amber-300">{t.totalPoints}</div>
              <div className="font-pixel text-2xl sm:text-3xl text-yellow-300 glow-gold">
                {totalScore} / 40 {t.points}
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                {totalScore >= 30 ? t.passedStatus : t.inProgressStatus}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1 text-xs text-slate-300 border-l border-slate-700/60 pl-6 sm:pl-8">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{t.allRoomsSolved}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{t.vaultBonusActivated}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>{t.passedAllSeals}</span>
            </div>
          </div>
        </div>

        {/* Breakdown of 3 Rooms + Tresor Bonus */}
        <div className="w-full mb-8">
          <h2 className="font-pixel text-xs text-cyan-300 mb-3 flex items-center gap-2">
            <span className="w-2 h-2 bg-cyan-400"></span>
            {t.scoreOverview}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {rooms.map((room) => {
              const score = roomScores[room.id] || 0;

              return (
                <div
                  key={room.id}
                  className="bg-[#121427] border-2 border-slate-800 rounded-lg p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-pixel text-[10px] text-slate-400">{t.roomPrefix} {room.id}</span>
                      <span className="font-pixel text-[10px] text-amber-300">{score} / 10 {t.points}</span>
                    </div>
                    <h3 className="font-bold text-white text-sm">{room.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{room.claimText}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playClick();
                      setActiveReviewRoom(activeReviewRoom === room.id ? null : room.id);
                    }}
                    className="mt-4 pixel-btn w-full py-1.5 px-2 bg-slate-800 hover:bg-slate-700 text-cyan-300 font-pixel text-[10px] rounded border border-slate-700 flex items-center justify-center gap-1.5 transition"
                  >
                    <BookOpen className="w-3 h-3" />
                    {activeReviewRoom === room.id ? t.closeProof : t.viewProof}
                  </button>
                </div>
              );
            })}

            {/* Tresor Bonus Card */}
            <div className="bg-[#1b1935] border-2 border-amber-500/60 rounded-lg p-4 flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-pixel text-[10px] text-amber-400">{t.vaultBonus}</span>
                  <span className="font-pixel text-[10px] text-amber-300">+10 / 10 {t.points}</span>
                </div>
                <h3 className="font-bold text-yellow-300 text-sm">{t.vaultBonusCardTitle}</h3>
                <p className="text-xs text-slate-300 mt-1">
                  {t.vaultBonusCardDesc}
                </p>
              </div>

              <div className="mt-4 py-1.5 px-2 bg-amber-950/60 border border-amber-500/50 rounded text-center font-pixel text-[10px] text-amber-300">
                {t.redeemed}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Room Full Proof Display */}
        {activeReviewRoom && (
          <div className="w-full bg-[#0d0f20] border-2 border-cyan-500/50 rounded-xl p-5 mb-8 shadow-xl animate-fade-in">
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <span className="font-pixel text-xs text-cyan-300">
                {rooms.find((r) => r.id === activeReviewRoom)?.name}
              </span>
              <button
                type="button"
                onClick={() => setActiveReviewRoom(null)}
                className="text-xs text-slate-400 hover:text-white"
              >
                ✕ {t.closeProof}
              </button>
            </div>
            <div className="overflow-x-auto text-slate-200 py-2">
              <MathFormula
                math={rooms.find((r) => r.id === activeReviewRoom)?.completeProofLatex || ''}
                block
              />
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onBackToMap();
            }}
            className="pixel-btn px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-black font-pixel text-xs font-bold rounded border-2 border-black flex items-center gap-2 shadow-[0_4px_0_0_#0e7490]"
          >
            <Map className="w-4 h-4" />
            {t.backToMap}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              if (window.confirm(t.restartConfirm)) {
                onRestartAll();
              }
            }}
            className="pixel-btn px-4 py-3 bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 font-pixel text-xs rounded border border-rose-800/80 flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            {t.restartGame}
          </button>
        </div>
      </div>
    </div>
  );
};
