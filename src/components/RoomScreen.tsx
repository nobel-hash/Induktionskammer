import React, { useState } from 'react';
import { RoomData, Language } from '../data/exercises';
import { ProofBuilder } from './ProofBuilder';
import { MathFormula } from './MathFormula';
import { PixelTorch } from './pixel/PixelTorch';
import { RoomSuccessModal } from './RoomSuccessModal';
import { sound } from '../services/soundEffects';
import { TRANSLATIONS } from '../i18n/translations';
import { ArrowLeft, Award, HelpCircle } from 'lucide-react';

interface RoomScreenProps {
  room: RoomData;
  onBackToMap: () => void;
  onRoomComplete: (roomId: number, earnedScore: number) => void;
  onGoToNextRoom?: (nextRoomId: number) => void;
  onGoToVault?: () => void;
  initialScore?: number;
  totalScore: number;
  isAlreadyCompleted?: boolean;
  lang?: Language;
  onToggleLanguage?: () => void;
}

export const RoomScreen: React.FC<RoomScreenProps> = ({
  room,
  onBackToMap,
  onRoomComplete,
  onGoToNextRoom,
  onGoToVault,
  initialScore = 0,
  totalScore,
  isAlreadyCompleted = false,
  lang = 'en',
  onToggleLanguage,
}) => {
  const t = TRANSLATIONS[lang];
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [roomScore, setRoomScore] = useState<number>(initialScore);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [showClaimInfo, setShowClaimInfo] = useState<boolean>(false);

  const activeStep = room.steps[currentStepIndex];
  const isLastStep = currentStepIndex === room.steps.length - 1;
  const isStepFinished = completedSteps.includes(currentStepIndex);

  const handleStepComplete = (points: number) => {
    if (!completedSteps.includes(currentStepIndex)) {
      setCompletedSteps((prev) => [...prev, currentStepIndex]);
      const newScore = Math.min(10, roomScore + points);
      setRoomScore(newScore);

      if (isLastStep) {
        sound.playVictoryFanfare();
        onRoomComplete(room.id, newScore);
        setShowSuccessModal(true);
      }
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < room.steps.length - 1) {
      sound.playClick();
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setShowSuccessModal(true);
    }
  };

  return (
    <div className="relative min-h-screen dungeon-bg text-slate-100 flex flex-col p-3 sm:p-6">
      {/* Top Navigation & Status Bar */}
      <div className="max-w-4xl mx-auto w-full flex items-center justify-between gap-3 bg-[#111326] border-2 border-slate-800 p-3 rounded-lg mb-4 shadow-lg">
        <button
          type="button"
          onClick={() => {
            sound.playClick();
            onBackToMap();
          }}
          className="pixel-btn px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-pixel rounded flex items-center gap-1.5 border border-slate-700 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {t.backToMap}
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Toggle Button */}
          {onToggleLanguage && (
            <button
              type="button"
              onClick={onToggleLanguage}
              className="px-2.5 py-1.5 rounded bg-[#121429] border border-slate-700 hover:border-cyan-400 text-slate-200 text-[11px] font-pixel flex items-center gap-1 transition"
              title={lang === 'en' ? 'Switch to German' : 'Zu Englisch wechseln'}
            >
              <span>🌐</span>
              <span className={lang === 'en' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>EN</span>
              <span className="text-slate-600">/</span>
              <span className={lang === 'de' ? 'text-cyan-300 font-bold' : 'text-slate-400'}>DE</span>
            </button>
          )}

          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 px-3 py-1 rounded text-xs font-pixel text-amber-300">
            <Award className="w-3.5 h-3.5" />
            <span>{roomScore} / 10 {t.points}</span>
          </div>

          {isAlreadyCompleted && (
            <span className="font-pixel text-[10px] px-2 py-0.5 rounded bg-emerald-900/60 border border-emerald-500 text-emerald-300 hidden sm:inline">
              {t.completed}
            </span>
          )}
        </div>
      </div>

      {/* Main Chamber Container */}
      <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
        {/* Chamber Banner with Torches */}
        <div className="relative bg-[#161830] border-4 border-black rounded-lg p-5 mb-5 shadow-[0_6px_0_0_#090a14]">
          <div className="absolute left-3 top-4 hidden sm:block">
            <PixelTorch />
          </div>
          <div className="absolute right-3 top-4 hidden sm:block">
            <PixelTorch />
          </div>

          <div className="text-center px-4">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span
                className="font-pixel text-lg font-bold"
                style={{ color: room.color, textShadow: `0 0 10px ${room.glowColor}` }}
              >
                {room.rune}
              </span>
              <span className="font-pixel text-xs tracking-wider text-slate-400">
                {t.roomPrefix} {room.id}
              </span>
            </div>
            <h1 className="text-lg sm:text-2xl font-bold font-sans text-white tracking-tight">
              {room.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">{room.lore}</p>

            {/* Prominent Math Claim Banner */}
            <div className="mt-4 p-3 bg-[#0d0f20] border-2 border-cyan-500/40 rounded-lg shadow-inner flex flex-col items-center w-full">
              <div className="flex items-center gap-2 text-xs font-pixel text-cyan-300 mb-1">
                <span>{t.claim}</span>
                <button
                  type="button"
                  onClick={() => setShowClaimInfo(!showClaimInfo)}
                  className="hover:text-cyan-100 transition"
                  title="Details"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="text-base sm:text-lg text-amber-300 font-semibold overflow-x-auto py-1 max-w-full">
                <MathFormula math={room.claimLatex} block />
              </div>
              {showClaimInfo && (
                <div className="text-xs text-slate-300 border-t border-slate-800 pt-2 mt-2 max-w-xl text-center">
                  {room.claimText}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Step Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          {room.steps.map((st, index) => {
            const isCompleted = completedSteps.includes(index);
            const isCurrent = currentStepIndex === index;

            return (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  sound.playClick();
                  setCurrentStepIndex(index);
                }}
                className={`p-2.5 rounded border-2 font-pixel text-[11px] text-left transition flex items-center justify-between ${
                  isCurrent
                    ? 'border-cyan-400 bg-cyan-950/60 text-cyan-200 shadow-[0_0_8px_rgba(34,211,238,0.3)]'
                    : isCompleted
                    ? 'border-emerald-600/70 bg-emerald-950/30 text-emerald-300'
                    : 'border-slate-800 bg-[#121426] text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="truncate">
                  <div className="text-[9px] opacity-75">
                    {st.id.toUpperCase()}
                  </div>
                  <div className="truncate font-sans font-semibold text-xs mt-0.5">
                    {st.title.split('. ')[1] || st.title}
                  </div>
                </div>
                {isCompleted && (
                  <span className="w-4 h-4 rounded-full bg-emerald-500 text-black flex items-center justify-center text-[10px] font-bold flex-shrink-0 ml-1">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Interactive Proof Step Content */}
        <div className="bg-[#121429] border-2 border-slate-800 rounded-lg p-4 sm:p-6 shadow-xl mb-6 w-full">
          <ProofBuilder
            key={`${room.id}_${activeStep.id}_${lang}`}
            step={activeStep}
            stepIndex={currentStepIndex}
            totalSteps={room.steps.length}
            onStepComplete={handleStepComplete}
            onNextStep={isLastStep ? () => setShowSuccessModal(true) : handleNextStep}
            isStepFinished={isStepFinished}
            lang={lang}
          />
        </div>
      </div>

      {/* Success Modal when room completed */}
      {showSuccessModal && (
        <RoomSuccessModal
          room={room}
          roomScore={roomScore}
          totalScore={totalScore}
          isFinalRoom={room.id === 3}
          lang={lang}
          onProceed={() => {
            setShowSuccessModal(false);
            if (room.id < 3) {
              if (onGoToNextRoom) {
                onGoToNextRoom(room.id + 1);
              } else {
                onBackToMap();
              }
            } else {
              if (onGoToVault) {
                onGoToVault();
              } else {
                onBackToMap();
              }
            }
          }}
          onToMap={() => {
            setShowSuccessModal(false);
            onBackToMap();
          }}
        />
      )}
    </div>
  );
};
