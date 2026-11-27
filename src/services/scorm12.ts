/**
 * SCORM 1.2 API Adapter & State Persistence Service
 * Supports standard Moodle SCORM 1.2 runtime with seamless fallback to localStorage.
 * 10 points per room (3 rooms = 30 points) + 10 points vault bonus = 40 points total.
 */

export interface GameState {
  currentRoom: number | null; // 1, 2, 3 or null (map/start)
  completedRooms: number[]; // [1, 2, 3]
  roomScores: Record<number, number>; // { 1: 10, 2: 10, 3: 10 }
  vaultBonusAwarded: boolean; // 10 points bonus when vault opened
  totalScore: number; // 0 to 40
  unlockedRooms: number[]; // [1, 2, 3]
  roomAttempts: Record<number, number>; // { 1: 1, ... }
  lastUpdated: string;
}

export const INITIAL_GAME_STATE: GameState = {
  currentRoom: null,
  completedRooms: [],
  roomScores: { 1: 0, 2: 0, 3: 0 },
  vaultBonusAwarded: false,
  totalScore: 0,
  unlockedRooms: [1],
  roomAttempts: { 1: 0, 2: 0, 3: 0 },
  lastUpdated: new Date().toISOString(),
};

interface ScormAPI {
  LMSInitialize(param: string): string;
  LMSFinish(param: string): string;
  LMSGetValue(element: string): string;
  LMSSetValue(element: string, value: string): string;
  LMSCommit(param: string): string;
  LMSGetLastError(): string;
  LMSGetErrorString(errorCode: string): string;
  LMSGetDiagnostic(errorCode: string): string;
}

const LOCAL_STORAGE_KEY = 'induktionskammer_save_v2';

class ScormService {
  private api: ScormAPI | null = null;
  private isInitialized = false;
  private isTerminated = false;
  private isMoodleScorm = false;
  private studentName = '';

  constructor() {
    this.findAPI();
  }

  /**
   * Searches for the SCORM 1.2 API object in current window, parent frames, and openers.
   */
  private findAPI(): ScormAPI | null {
    if (this.api) return this.api;

    let win: any = window;
    let attempts = 0;
    const maxAttempts = 15;

    // Search window and parents
    while (win && attempts < maxAttempts) {
      try {
        if (win.API && typeof win.API.LMSInitialize === 'function') {
          this.api = win.API;
          this.isMoodleScorm = true;
          return this.api;
        }
      } catch (e) {
        // Cross-origin access blocked
        break;
      }

      if (win === win.parent) break;
      win = win.parent;
      attempts++;
    }

    // Search window opener if opened in a popup
    try {
      if (!this.api && window.opener) {
        let openerWin: any = window.opener;
        attempts = 0;
        while (openerWin && attempts < maxAttempts) {
          if (openerWin.API && typeof openerWin.API.LMSInitialize === 'function') {
            this.api = openerWin.API;
            this.isMoodleScorm = true;
            return this.api;
          }
          if (openerWin === openerWin.parent) break;
          openerWin = openerWin.parent;
          attempts++;
        }
      }
    } catch (e) {
      // Ignored
    }

    return null;
  }

  public init(): boolean {
    if (this.isInitialized) return true;

    this.findAPI();

    if (this.api) {
      try {
        const result = this.api.LMSInitialize('');
        if (result === 'true' || result === '1') {
          this.isInitialized = true;
          this.isTerminated = false;

          // Initialize defaults if not set
          const status = this.api.LMSGetValue('cmi.core.lesson_status');
          if (!status || status === 'not attempted' || status === '') {
            this.api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
          }
          this.api.LMSSetValue('cmi.core.score.min', '0');
          this.api.LMSSetValue('cmi.core.score.max', '40');

          const name = this.api.LMSGetValue('cmi.core.student_name');
          if (name) this.studentName = name;

          this.api.LMSCommit('');
          return true;
        }
      } catch (err) {
        console.warn('SCORM LMSInitialize call error:', err);
      }
    }

    // Offline / Local development fallback
    this.isInitialized = true;
    return false;
  }

  public isConnectedToScorm(): boolean {
    return this.isMoodleScorm && this.api !== null;
  }

  public getStudentName(): string {
    return this.studentName;
  }

  /**
   * Load saved game state from suspend_data or local storage
   */
  public loadGameState(): GameState {
    this.init();

    if (this.api && this.isInitialized) {
      try {
        const suspendData = this.api.LMSGetValue('cmi.suspend_data');
        if (suspendData && suspendData.trim().length > 0) {
          const parsed = JSON.parse(suspendData);
          return {
            ...INITIAL_GAME_STATE,
            ...parsed,
          };
        }
      } catch (e) {
        console.warn('Could not parse SCORM suspend_data, checking localStorage:', e);
      }
    }

    try {
      const local = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (local) {
        return {
          ...INITIAL_GAME_STATE,
          ...JSON.parse(local),
        };
      }
    } catch (e) {
      console.warn('localStorage read error:', e);
    }

    return { ...INITIAL_GAME_STATE };
  }

  /**
   * Persist game state to SCORM and localStorage
   */
  public saveGameState(state: GameState): boolean {
    this.init();

    // 1. Always backup to localStorage
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignored
    }

    // 2. Persist to SCORM if available
    if (this.api && this.isInitialized && !this.isTerminated) {
      try {
        const compactData = JSON.stringify({
          currentRoom: state.currentRoom,
          completedRooms: state.completedRooms,
          roomScores: state.roomScores,
          vaultBonusAwarded: state.vaultBonusAwarded,
          totalScore: state.totalScore,
          unlockedRooms: state.unlockedRooms,
          roomAttempts: state.roomAttempts,
          lastUpdated: new Date().toISOString(),
        });

        // Ensure within 4096 bytes SCORM 1.2 limit
        if (compactData.length < 4000) {
          this.api.LMSSetValue('cmi.suspend_data', compactData);
        }

        this.api.LMSSetValue('cmi.core.score.raw', String(state.totalScore));
        this.api.LMSSetValue('cmi.core.score.min', '0');
        this.api.LMSSetValue('cmi.core.score.max', '40');
        this.api.LMSSetValue(
          'cmi.core.lesson_location',
          state.currentRoom ? `room-${state.currentRoom}` : 'map'
        );

        // Lesson Status: passed if >= 30 points (all 3 rooms completed)
        const allCompleted = state.completedRooms.length >= 3;
        if (allCompleted && state.totalScore >= 30) {
          this.api.LMSSetValue('cmi.core.lesson_status', 'passed');
          this.api.LMSSetValue('cmi.core.exit', '');
        } else if (allCompleted) {
          this.api.LMSSetValue('cmi.core.lesson_status', 'completed');
          this.api.LMSSetValue('cmi.core.exit', '');
        } else {
          this.api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
          this.api.LMSSetValue('cmi.core.exit', 'suspend');
        }

        this.api.LMSCommit('');
        return true;
      } catch (err) {
        console.warn('SCORM LMSSetValue/Commit error:', err);
      }
    }

    return true;
  }

  public resetProgress(): void {
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (e) {
      // Ignored
    }

    if (this.api && this.isInitialized && !this.isTerminated) {
      try {
        this.api.LMSSetValue('cmi.suspend_data', '');
        this.api.LMSSetValue('cmi.core.score.raw', '0');
        this.api.LMSSetValue('cmi.core.lesson_location', 'start');
        this.api.LMSSetValue('cmi.core.lesson_status', 'incomplete');
        this.api.LMSCommit('');
      } catch (e) {
        // Ignored
      }
    }
  }

  public finish(): boolean {
    if (!this.api || !this.isInitialized || this.isTerminated) return true;

    try {
      this.api.LMSCommit('');
      const res = this.api.LMSFinish('');
      this.isTerminated = true;
      return res === 'true' || res === '1';
    } catch (err) {
      console.warn('SCORM LMSFinish error:', err);
      return false;
    }
  }
}

export const scormService = new ScormService();
