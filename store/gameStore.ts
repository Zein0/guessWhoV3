import { create } from 'zustand';
import { Character } from '../types/board';
import {
  GameMode,
  GameStatus,
  TurnPhase,
  ServerEvent,
  GameStats,
} from '../types/game';

interface GameState {
  // Room
  gameCode: string | null;
  mode: GameMode;
  playerId: string | null;

  // Players
  myName: string;
  opponentName: string;
  myCharacter: Character | null;
  opponentCharacter: Character | null;

  // Board
  board: Character[];
  eliminatedIds: string[];

  // Turn
  currentTurn: 'me' | 'opponent';
  turnPhase: TurnPhase;
  lastQuestion: string | null;
  lastAnswer: 'YES' | 'NO' | null;

  // Status
  status: GameStatus;
  winner: 'me' | 'opponent' | null;

  // Stats
  stats: GameStats;

  // Actions
  handleServerEvent: (event: ServerEvent) => void;
  eliminateCharacter: (id: string) => void;
  undoEliminate: (id: string) => void;
  setMyCharacter: (char: Character) => void;
  setMyName: (name: string) => void;
  setOpponentName: (name: string) => void;
  setGameCode: (code: string) => void;
  setPlayerId: (id: string) => void;
  setBoard: (board: Character[]) => void;
  setMode: (mode: GameMode) => void;
  setStatus: (status: GameStatus) => void;
  setTurnPhase: (phase: TurnPhase) => void;
  setCurrentTurn: (turn: 'me' | 'opponent') => void;
  resetGame: () => void;
  incrementQuestion: () => void;
  incrementTurn: () => void;
}

const initialState = {
  gameCode: null,
  mode: 'offline' as GameMode,
  playerId: null,
  myName: '',
  opponentName: '',
  myCharacter: null,
  opponentCharacter: null,
  board: [] as Character[],
  eliminatedIds: [] as string[],
  currentTurn: 'me' as 'me' | 'opponent',
  turnPhase: 'idle' as TurnPhase,
  lastQuestion: null,
  lastAnswer: null,
  status: 'selecting' as GameStatus,
  winner: null,
  stats: {
    turnsPlayed: 0,
    questionsAsked: 0,
    startedAt: 0,
  },
};

export const useGameStore = create<GameState>((set, get) => ({
  ...initialState,

  handleServerEvent: (event: ServerEvent) => {
    switch (event.type) {
      case 'GAME_CREATED':
        set({ gameCode: event.gameCode, playerId: event.playerId, status: 'waiting' });
        break;
      case 'OPPONENT_JOINED':
        set({ opponentName: event.opponentName });
        break;
      case 'GAME_STATE':
        set({
          gameCode: event.state.gameCode,
          board: event.state.board,
          currentTurn: event.state.currentTurn,
          turnPhase: event.state.turnPhase,
          eliminatedIds: event.state.eliminatedIds,
          lastQuestion: event.state.lastQuestion,
          lastAnswer: event.state.lastAnswer,
          status: event.state.status,
          opponentName: event.state.opponentName,
        });
        break;
      case 'BOTH_READY':
        set({
          board: event.characters,
          status: 'playing',
          stats: { turnsPlayed: 0, questionsAsked: 0, startedAt: Date.now() },
        });
        break;
      case 'QUESTION_ASKED':
        set({ lastQuestion: event.question, turnPhase: 'answering' });
        break;
      case 'ANSWER_GIVEN':
        set({ lastAnswer: event.answer, turnPhase: 'idle' });
        break;
      case 'GUESS_MADE':
        if (event.correct) {
          set({ status: 'finished', winner: 'me' });
        } else {
          set({ status: 'finished', winner: 'opponent' });
        }
        break;
      case 'TURN_CHANGED':
        set({
          currentTurn: event.turn === 'YOU' ? 'me' : 'opponent',
          turnPhase: 'idle',
          lastQuestion: null,
          lastAnswer: null,
        });
        get().incrementTurn();
        break;
      case 'GAME_OVER': {
        const isWinner = event.winner === 'YOU';
        const opponentChar = get().board.find((c) => c.id === event.characterId) ?? null;
        set({
          status: 'finished',
          winner: isWinner ? 'me' : 'opponent',
          opponentCharacter: opponentChar,
        });
        break;
      }
      case 'OPPONENT_DISCONNECTED':
        set({ status: 'reconnecting' });
        break;
      case 'OPPONENT_RECONNECTED':
        set({ status: 'playing' });
        break;
      case 'REMATCH_ACCEPTED':
        set({
          ...initialState,
          gameCode: event.newGameCode,
          mode: 'online',
          status: 'selecting',
        });
        break;
    }
  },

  eliminateCharacter: (id: string) => {
    set((state) => ({
      eliminatedIds: state.eliminatedIds.includes(id)
        ? state.eliminatedIds
        : [...state.eliminatedIds, id],
    }));
  },

  undoEliminate: (id: string) => {
    set((state) => ({
      eliminatedIds: state.eliminatedIds.filter((eid) => eid !== id),
    }));
  },

  setMyCharacter: (char: Character) => set({ myCharacter: char }),
  setMyName: (name: string) => set({ myName: name }),
  setOpponentName: (name: string) => set({ opponentName: name }),
  setGameCode: (code: string) => set({ gameCode: code }),
  setPlayerId: (id: string) => set({ playerId: id }),
  setBoard: (board: Character[]) => set({ board }),
  setMode: (mode: GameMode) => set({ mode }),
  setStatus: (status: GameStatus) => set({ status }),
  setTurnPhase: (phase: TurnPhase) => set({ turnPhase: phase }),
  setCurrentTurn: (turn: 'me' | 'opponent') => set({ currentTurn: turn }),

  incrementQuestion: () =>
    set((state) => ({
      stats: { ...state.stats, questionsAsked: state.stats.questionsAsked + 1 },
    })),

  incrementTurn: () =>
    set((state) => ({
      stats: { ...state.stats, turnsPlayed: state.stats.turnsPlayed + 1 },
    })),

  resetGame: () => set(initialState),
}));
