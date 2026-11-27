import React from 'react';
import { RoomData, Language } from '../data/exercises';
import { PixelDoor } from './pixel/PixelDoor';
import { PixelChest } from './pixel/PixelChest';
import { PixelKey } from './pixel/PixelKey';
import { sound } from '../services/soundEffects';
import { TRANSLATIONS } from '../i18n/translations';
import { Sparkles, Trophy, Lock, Play, RotateCcw, Home } from 'lucide-react';

interface RoomMapProps {
  rooms: RoomData[];
  unlockedRooms: number[];
  completedRooms: number[];
  roomScores: Record<number, number>;
  totalScore: number;
  onEnterRoom: (roomId: number) => void;
  onOpenVault: () => void;
  onBackToHome: () => void;
  lang?: Language;
  onToggleLanguage?: () => void;
}

export const RoomMap: React.FC<RoomMapProps> = ({
  rooms,
  unlockedRooms,
  completedRooms,
  roomScores,
  totalScore,
  onEnterRoom,
  onOpenVault,
  onBackToHome,
  lang = 'en',
  onToggleLanguage,
}) => {
  const t = TRANSLATIONS[lang];
  const allCompleted = completedRooms.length >= 3;

  return (
    <div className="relative min-h-screen dungeon-bg text-slate-100 flex flex-col p-4 sm:p-8">
      {/* Top Header Bar */}
      <div className="max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 bg-[#111326] border-2 border-slate-800 p-4 rounded-lg mb-8 shadow-lg">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sound.playClick();
              onBackToHome();
            }}
            className="pixel-btn px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-pixel rounded flex items-center gap-1.5 border border-slate-700 transition"
          >
            <Home className="w-3.5 h-3.5" />
            {t.startMenu}
          </button>

          {onToggleLanguage && (
            <button
              type="button"
              onClick={onToggleLanguage}
              className="px-2.5 py-1.5 rounded bg-[#181c38] border border-slate-700 hover:border-cyan-400 text-slate-200 text-[11px] font-pixel flex items-center gap-1 transition shadow-sm"
              title={lang === 'en' ? 'Switch to German' : 'Zu Englisch wechseln'}
            >
              <span>🌐</span>
              <span className={lang === 'en' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>EN</span>
              <span className="text-slate-600">/</span>
              <span className={lang === 'de' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>DE</span>
            </button>
          )}
        </div>

        {/* Global Score Tracker */}
        <div className="flex items-center gap-4 bg-[#1a1e38] border-2 border-amber-500/50 px-4 py-2 rounded-md shadow-md">
          <PixelKey size="md" />
          <div>
            <div className="font-pixel text-[10px] text-amber-300">{t.totalPoints}</div>
            <div className="font-pixel text-base text-yellow-400 glow-gold">
              {totalScore} / 40 {t.points}
            </div>
          </div>
        </div>

        {/* Status count */}
        <div className="flex items-center gap-2 font-pixel text-xs text-slate-300">
          <span className="w-2.5 h-2.5 rounded-none bg-emerald-400 shadow-[0_0_6px_#34d399]"></span>
          <span>{completedRooms.length} {t.roomsFinishedCount}</span>
        </div>
      </div>

      {/* Title & Lore */}
      <div className="max-w-4xl mx-auto text-center mb-10">
        <h1 className="font-pixel text-lg sm:text-2xl text-cyan-300 glow-cyan mb-2">
          {t.mapTitle}
        </h1>
        <p className="text-sm text-slate-300 max-w-2xl mx-auto">
          {t.mapLore}
        </p>
      </div>

      {/* 3 Chamber Doors Grid */}
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-12">
        {rooms.map((room) => {
          const isUnlocked = unlockedRooms.includes(room.id);
          const isCompleted = completedRooms.includes(room.id);
          const score = roomScores[room.id] || 0;

          const doorStatus: 'locked' | 'unlocked' | 'completed' = isCompleted
            ? 'completed'
            : isUnlocked
            ? 'unlocked'
            : 'locked';

          return (
            <div
              key={room.id}
              className={`relative bg-[#13152a] border-2 rounded-xl p-5 flex flex-col items-center transition-all duration-200 ${
                isCompleted
                  ? 'border-emerald-600/70 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                  : isUnlocked
                  ? 'border-cyan-500/60 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                  : 'border-slate-800 opacity-65'
              }`}
            >
              {/* Status Header Badge */}
              <div className="w-full flex items-center justify-between mb-4">
                <span className="font-pixel text-[10px] text-slate-400">{t.roomPrefix} {room.id}</span>
                {isCompleted ? (
                  <span className="font-pixel text-[10px] px-2 py-0.5 rounded bg-emerald-950 border border-emerald-500 text-emerald-300 flex items-center gap-1">
                    ✓ {t.completed} ({score}/10 {t.points})
                  </span>
                ) : isUnlocked ? (
                  <span className="font-pixel text-[10px] px-2 py-0.5 rounded bg-cyan-950 border border-cyan-400 text-cyan-300 flex items-center gap-1 animate-pulse">
                    {t.ready}
                  </span>
                ) : (
                  <span className="font-pixel text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-slate-500 flex items-center gap-1">
                    <Lock className="w-2.5 h-2.5" /> {t.locked}
                  </span>
                )}
              </div>

              {/* Animated Pixel Door */}
              <div className="my-2">
                <PixelDoor
                  status={doorStatus}
                  roomNumber={room.id}
                  color={room.color}
                  glowColor={room.glowColor}
                  rune={room.rune}
                  isOpen={isCompleted}
                />
              </div>

              {/* Chamber Info */}
              <div className="text-center mt-4 w-full">
                <h3 className="font-sans font-bold text-base sm:text-lg text-white">
                  {room.name}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 h-8">
                  {room.lore}
                </p>

                {/* Enter / Replay Button */}
                <div className="mt-5">
                  {isUnlocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        sound.playDoorOpen();
                        onEnterRoom(room.id);
                      }}
                      className={`pixel-btn w-full py-2.5 px-4 font-pixel text-xs rounded border-2 border-black flex items-center justify-center gap-2 font-bold transition ${
                        isCompleted
                          ? 'bg-[#1e223f] hover:bg-[#282e56] text-slate-200 border-slate-700'
                          : 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_4px_0_0_#0e7490]'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <RotateCcw className="w-3.5 h-3.5" />
                          {t.replayRoom}
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          {t.enterRoom}
                        </>
                      )}
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full py-2.5 px-4 bg-slate-900 border border-slate-800 text-slate-600 font-pixel text-xs rounded cursor-not-allowed flex items-center justify-center gap-2"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      {t.solvePreviousFirst}
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* The Final Pixel Vault Section */}
      <div className="max-w-3xl mx-auto w-full bg-[#111326] border-4 border-black rounded-xl p-6 sm:p-8 flex flex-col items-center text-center shadow-[0_8px_0_0_#090a14] relative overflow-hidden">
        {allCompleted && (
          <div className="absolute inset-0 bg-radial-gradient from-amber-500/10 to-transparent pointer-events-none"></div>
        )}

        <div className="flex items-center gap-2 font-pixel text-xs text-amber-400 mb-2">
          <Sparkles className="w-4 h-4" />
          <span>{t.vaultBonus}</span>
        </div>

        <h2 className="font-pixel text-lg sm:text-2xl text-yellow-300 glow-gold mb-3">
          {t.vaultTitle}
        </h2>

        <p className="text-xs sm:text-sm text-slate-300 max-w-md mb-6">
          {allCompleted ? t.vaultLoreUnlocked : t.vaultLoreLocked}
        </p>

        {/* Pixel Chest */}
        <div className="mb-6">
          <PixelChest isOpen={allCompleted} />
        </div>

        {allCompleted ? (
          <button
            type="button"
            onClick={() => {
              sound.playVictoryFanfare();
              onOpenVault();
            }}
            className="pixel-btn px-8 py-3.5 bg-amber-400 hover:bg-amber-300 text-black font-pixel text-xs sm:text-sm font-bold rounded border-2 border-black flex items-center gap-2 shadow-[0_4px_0_0_#b45309] animate-bounce"
          >
            <Trophy className="w-4 h-4 stroke-[3]" />
            {t.openVaultBtn}
          </button>
        ) : (
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-700 text-slate-500 rounded font-pixel text-xs">
            <Lock className="w-3.5 h-3.5" />
            {3 - completedRooms.length} {t.roomsNeeded}
          </div>
        )}
      </div>
    </div>
  );
};
