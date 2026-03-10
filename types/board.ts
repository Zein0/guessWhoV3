import { BoardSize } from '../constants/boardSizes';

export interface Character {
  id: string;
  name: string;
  imageUrl: string;
}

export interface Board {
  id: string;
  name: string;
  description?: string;
  category: string;
  size: BoardSize;
  characters: Character[];
  isPremium: boolean;
  isCustom: boolean;
  creatorId?: string;
  thumbnailUrl?: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  boardCount: number;
}

export interface BoardsResponse {
  boards: Board[];
  total: number;
  page: number;
  limit: number;
}
