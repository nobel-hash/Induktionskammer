/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { getRooms, RoomData, Language } from './data/exercises';
import { scormService, GameState, INITIAL_GAME_STATE } from './services/scorm12';
import { sound } from './services/soundEffects';
import { StartScreen } from './components/StartScreen';
import { RoomMap } from './components/RoomMap';
import { RoomScreen } from './components/RoomScreen';
import { CompletionScreen } from './components/CompletionScreen';
import { InstructionModal } from './components/InstructionModal';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'start' | 'map' | 'room' | 'vault'>('start');
  const [activeRoomId, setActiveRoomId] = useState<number>(1);
  const [gameState, setGameState] = useState<GameState>(INITIAL_GAME_STATE);
  const [, setIsScormConnected] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(sound.getIsMuted());

  // Language state: Default MUST be English ('en')
  const [lang, setLang] = useState<Language>(() => {
    try {
      const savedLang = localStorage.getItem('induktion_lang') as Language;
      if (savedLang === 'en' || savedLang === 'de') return savedLang;
    } catch {
      // Ignore
    }
    return 'en';
  });

  // Modal states
  const [showInstructions, setShowInstructions] = useState<boolean>(false);

  const isInitializedRef = useRef<boolean>(false);

  // Initialize SCORM and load state once on mount
  useEffect(() => {
    if (isInitializedRef.current) return;
    isInitializedRef.current = true;

    scormService.init();
    setIsScormConnected(scormService.isConnectedToScorm());

    const saved = scormService.loadGameState();
    if (saved && (saved.completedRooms.length > 0 || saved.totalScore > 0)) {
      setGameState(saved);
      if (saved.currentRoom) {
        setActiveRoomId(saved.currentRoom);
      }
    }

    const handleBeforeUnload = () => {
      scormService.finish();
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handleBeforeUnload);
    };
  }, []);

  const handleToggleMute = () => {
    const muted = sound.toggleMute();
    setIsMuted(muted);
  };

  const handleToggleLanguage = () => {
    sound.playClick();
    setLang((prev) => {
      const next = prev === 'en' ? 'de' : 'en';
      try {
        localStorage.setItem('induktion_lang', next);
      } catch {
        // Ignore
      }
      return next;
    });
  };

  const handleStartNewGame = () => {
    scormService.resetProgress();
    const freshState: GameState = {
      ...INITIAL_GAME_STATE,
      unlockedRooms: [1],
      lastUpdated: new Date().toISOString(),
    };
    setGameState(freshState);
    scormService.saveGameState(freshState);
    setCurrentScreen('map');
  };

  const handleResumeGame = () => {
    if (gameState.completedRooms.length >= 3) {
      setCurrentScreen('vault');
    } else {
      setCurrentScreen('map');
    }
  };

  const handleEnterRoom = (roomId: number) => {
    setActiveRoomId(roomId);
    setCurrentScreen('room');
  };

  const handleBackToMap = () => {
    setCurrentScreen('map');
  };

  const handleBackToHome = () => {
    setCurrentScreen('start');
  };

  const handleOpenVault = () => {
    setGameState((prev) => {
      const roomSum = Object.values(prev.roomScores).reduce((a, b) => a + b, 0);
      const newTotal = roomSum + 10;
      const updatedState: GameState = {
        ...prev,
        vaultBonusAwarded: true,
        totalScore: newTotal,
        lastUpdated: new Date().toISOString(),
      };
      scormService.saveGameState(updatedState);
      return updatedState;
    });
    setCurrentScreen('vault');
  };

  // Called when a room is completed
  const handleRoomComplete = (roomId: number, earnedRoomScore: number) => {
    setGameState((prev) => {
      const completedRooms = prev.completedRooms.includes(roomId)
        ? prev.completedRooms
        : [...prev.completedRooms, roomId];

      // Unlock next room
      const nextRoomId = roomId + 1;
      const unlockedRooms = [...prev.unlockedRooms];
      if (nextRoomId <= 3 && !unlockedRooms.includes(nextRoomId)) {
        unlockedRooms.push(nextRoomId);
      }

      const updatedScores = {
        ...prev.roomScores,
        [roomId]: Math.max(prev.roomScores[roomId] || 0, earnedRoomScore),
      };

      const roomSum = Object.values(updatedScores).reduce((a, b) => a + b, 0);
      const bonus = prev.vaultBonusAwarded ? 10 : 0;
      const newTotalScore = roomSum + bonus;

      const updatedState: GameState = {
        ...prev,
        completedRooms,
        unlockedRooms,
        roomScores: updatedScores,
        totalScore: newTotalScore,
        currentRoom: roomId,
        lastUpdated: new Date().toISOString(),
      };

      // Persist to SCORM and localStorage
      scormService.saveGameState(updatedState);

      return updatedState;
    });
  };

  const handleRestartAll = () => {
    scormService.resetProgress();
    setGameState(INITIAL_GAME_STATE);
    setCurrentScreen('start');
  };

  const currentRooms = getRooms(lang);
  const activeRoomData: RoomData =
    currentRooms.find((r) => r.id === activeRoomId) || currentRooms[0];

  const hasSaveGame = gameState.completedRooms.length > 0 || gameState.totalScore > 0;

  return (
    <div className="min-h-screen bg-[#0b0c1b] text-slate-100 flex flex-col font-sans select-none relative">
      {/* Subtle CRT Scanline overlay */}
      <div className="scanlines fixed inset-0 z-40 pointer-events-none opacity-20"></div>

      {/* Screen Router */}
      {currentScreen === 'start' && (
        <StartScreen
          hasSaveGame={hasSaveGame}
          totalScore={gameState.totalScore}
          completedRoomsCount={gameState.completedRooms.length}
          onStartNew={handleStartNewGame}
          onResume={handleResumeGame}
          onOpenInstructions={() => setShowInstructions(true)}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
        />
      )}

      {currentScreen === 'map' && (
        <RoomMap
          rooms={currentRooms}
          unlockedRooms={gameState.unlockedRooms}
          completedRooms={gameState.completedRooms}
          roomScores={gameState.roomScores}
          totalScore={gameState.totalScore}
          onEnterRoom={handleEnterRoom}
          onOpenVault={handleOpenVault}
          onBackToHome={handleBackToHome}
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
        />
      )}

      {currentScreen === 'room' && (
        <RoomScreen
          key={`${activeRoomData.id}_${lang}`}
          room={activeRoomData}
          onBackToMap={handleBackToMap}
          onRoomComplete={handleRoomComplete}
          onGoToNextRoom={(nextId) => {
            setActiveRoomId(nextId);
            setCurrentScreen('room');
          }}
          onGoToVault={handleOpenVault}
          initialScore={gameState.roomScores[activeRoomData.id] || 0}
          totalScore={gameState.totalScore}
          isAlreadyCompleted={gameState.completedRooms.includes(activeRoomData.id)}
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
        />
      )}

      {currentScreen === 'vault' && (
        <CompletionScreen
          rooms={currentRooms}
          totalScore={gameState.totalScore}
          roomScores={gameState.roomScores}
          completedRooms={gameState.completedRooms}
          onBackToMap={handleBackToMap}
          onRestartAll={handleRestartAll}
          lang={lang}
          onToggleLanguage={handleToggleLanguage}
        />
      )}

      {/* Modals */}
      <InstructionModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
        lang={lang}
      />
    </div>
  );
}
