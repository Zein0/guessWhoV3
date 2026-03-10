import { api } from './api';

export interface GameHistory {
  id: string;
  boardId: string;
  boardName: string;
  winner: 'me' | 'opponent';
  opponentName: string;
  turnsPlayed: number;
  questionsAsked: number;
  playedAt: string;
}

export interface GameStats {
  totalGames: number;
  wins: number;
  losses: number;
  winRate: number;
  avgTurns: number;
  avgQuestions: number;
}

export const gameApi = {
  getHistory: async (playerId: string, page = 1, limit = 20): Promise<GameHistory[]> => {
    const response = await api.get<GameHistory[]>('/api/games/history', {
      params: { playerId, page, limit },
    });
    return response.data;
  },

  getStats: async (playerId: string): Promise<GameStats> => {
    const response = await api.get<GameStats>('/api/games/stats', {
      params: { playerId },
    });
    return response.data;
  },

  registerNotificationToken: async (token: string, playerId: string): Promise<void> => {
    await api.post('/notifications/register', { token, playerId });
  },
};
