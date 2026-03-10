import { create } from 'zustand';
import { Board } from '../types/board';

interface UserState {
  playerName: string;
  isPremium: boolean;
  customBoards: Board[];
  pushToken: string | null;

  setPlayerName: (name: string) => void;
  setPremium: (value: boolean) => void;
  addCustomBoard: (board: Board) => void;
  removeCustomBoard: (id: string) => void;
  setPushToken: (token: string) => void;
}

export const useUserStore = create<UserState>((set) => ({
  playerName: '',
  isPremium: false,
  customBoards: [],
  pushToken: null,

  setPlayerName: (name: string) => set({ playerName: name }),
  setPremium: (value: boolean) => set({ isPremium: value }),
  addCustomBoard: (board: Board) =>
    set((state) => ({ customBoards: [...state.customBoards, board] })),
  removeCustomBoard: (id: string) =>
    set((state) => ({ customBoards: state.customBoards.filter((b) => b.id !== id) })),
  setPushToken: (token: string) => set({ pushToken: token }),
}));
