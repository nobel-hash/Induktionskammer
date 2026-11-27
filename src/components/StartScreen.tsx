import React from 'react';
import { PixelDoor } from './pixel/PixelDoor';
import { PixelTorch } from './pixel/PixelTorch';
import { PixelKey } from './pixel/PixelKey';
import { sound } from '../services/soundEffects';
import { TRANSLATIONS } from '../i18n/translations';
import { Language } from '../data/exercises';
import { Play, RotateCcw, BookOpen, Volume2, VolumeX, Sparkles } from 'lucide-react';

interface StartScreenProps {
  hasSaveGame: boolean;
  totalScore: number;
  completedRoomsCount: number;
  onStartNew: () => void;
  onResume: () => void;
  onOpenInstructions: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
  lang?: Language;
  onToggleLanguage: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  hasSaveGame,
  totalScore,
  completedRoomsCount,
  onStartNew,
  onResume,
  onOpenInstructions,
  isMuted,
  onToggleMute,
  lang = 'en',
  onToggleLanguage,
}) => {
  const t = TRANSLATIONS[lang];

  return (
    <div className="relative min-h-screen dungeon-bg text-slate-100 flex flex-col justify-between p-4 sm:p-8">
      {/* Top Utility Bar */}
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-3 z-10">
        <div className="text-[11px] font-pixel text-slate-400">
          {t.status}: <span className="text-cyan-400">{t.ready}</span>
        </div>

        {/* Audio & Language Toggle Buttons */}
        <div className="flex items-center gap-2">
          {/* Language Toggle Button */}
          <button
            type="button"
            onClick={onToggleLanguage}
            className="px-2.5 py-1.5 rounded bg-[#121429] border border-slate-700 hover:border-cyan-400 text-slate-200 text-[11px] font-pixel flex items-center gap-1.5 transition shadow-sm"
            title={lang === 'en' ? 'Switch to German' : 'Zu Englisch wechseln'}
          >
            <span className="text-xs">🌐</span>
            <span className={lang === 'en' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>EN</span>
            <span className="text-slate-600">/</span>
            <span className={lang === 'de' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>DE</span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="p-2 rounded bg-[#121429] border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white transition flex items-center gap-1.5"
            title={isMuted ? 'Unmute audio' : 'Mute audio'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
            <span className="text-[10px] font-pixel text-slate-400 hidden sm:inline">
              {isMuted ? t.muted : t.audio}
            </span>
          </button>
        </div>
      </div>

      {/* Hero Content */}
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center my-auto py-8">
        {/* Ambient Dungeon Torches & Animated Door */}
        <div className="relative flex items-center justify-center gap-8 sm:gap-14 my-4">
          <div className="hidden sm:block">
            <PixelTorch />
          </div>

          <div className="transform hover:scale-105 transition-transform duration-300">
            <PixelDoor
              status="unlocked"
              isOpen={false}
              roomNumber={1}
              color="#38bdf8"
              glowColor="rgba(56, 189, 248, 0.4)"
              rune="Ψ"
            />
          </div>

          <div className="hidden sm:block">
            <PixelTorch />
          </div>
        </div>

        {/* Game Title */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-cyan-950/80 border border-cyan-400/50 text-cyan-300 font-pixel text-xs mb-3 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
          <Sparkles className="w-3.5 h-3.5" />
          {t.mathematicalEscapeGame}
        </div>

        <h1 className="font-pixel text-xl sm:text-3xl md:text-4xl text-yellow-300 glow-gold leading-tight tracking-tight mb-2">
          {t.appTitle}
        </h1>

        <div className="font-pixel text-xs sm:text-base text-cyan-300 glow-cyan mb-6">
          {t.appSubtitle}
        </div>

        {/* Story Intro */}
        <div className="bg-[#121429]/90 border-2 border-slate-800 rounded-xl p-5 max-w-xl text-left shadow-2xl mb-8">
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
            {t.storyText}
          </p>
          <div className="mt-3 flex items-center gap-2 text-[11px] font-pixel text-amber-300 border-t border-slate-800 pt-3">
            <PixelKey size="sm" />
            <span>{t.threeRoomsCount}</span>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
          {hasSaveGame && (
            <button
              type="button"
              onClick={() => {
                sound.playDoorOpen();
                onResume();
              }}
              className="pixel-btn w-full sm:w-auto px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-black font-pixel text-xs font-bold rounded border-2 border-black flex items-center justify-center gap-2 shadow-[0_4px_0_0_#065f46]"
            >
              <RotateCcw className="w-4 h-4" />
              {t.resumeGame} ({totalScore} {t.points})
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              sound.playDoorOpen();
              onStartNew();
            }}
            className="pixel-btn w-full sm:w-auto px-8 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-black font-pixel text-xs sm:text-sm font-bold rounded border-2 border-black flex items-center justify-center gap-2 shadow-[0_4px_0_0_#0e7490]"
          >
            <Play className="w-4 h-4" />
            {hasSaveGame ? t.newGame : t.startGame}
          </button>

          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onOpenInstructions();
            }}
            className="pixel-btn w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-pixel text-xs rounded border-2 border-black flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4" />
            {t.instructions}
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="max-w-5xl mx-auto w-full text-center text-xs text-slate-500 border-t border-slate-800/80 pt-3">
        {t.footerInfo}
      </div>
    </div>
  );
};
