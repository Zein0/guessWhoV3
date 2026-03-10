import { api } from './api';
import { Board, BoardsResponse, Category } from '../types/board';

export const boardsApi = {
  getBoards: async (params: {
    category?: string;
    page?: number;
    limit?: number;
  }): Promise<BoardsResponse> => {
    const response = await api.get<BoardsResponse>('/api/boards', { params });
    return response.data;
  },

  getBoard: async (id: string): Promise<Board> => {
    const response = await api.get<Board>(`/api/boards/${id}`);
    return response.data;
  },

  getCategories: async (): Promise<Category[]> => {
    const response = await api.get<Category[]>('/api/categories');
    return response.data;
  },

  createCustomBoard: async (data: {
    name: string;
    description?: string;
    category: string;
    size: number;
    characters: Array<{ name: string; imageUrl: string }>;
    playerId: string;
  }): Promise<Board> => {
    const response = await api.post<Board>('/api/boards', data);
    return response.data;
  },

  getPresignedUrl: async (fileName: string): Promise<{ uploadUrl: string; fileUrl: string }> => {
    const response = await api.post<{ uploadUrl: string; fileUrl: string }>(
      '/api/storage/presign',
      { fileName },
    );
    return response.data;
  },

  uploadImage: async (uploadUrl: string, imageBlob: Blob): Promise<void> => {
    await fetch(uploadUrl, {
      method: 'PUT',
      body: imageBlob,
      headers: { 'Content-Type': 'image/jpeg' },
    });
  },
};
