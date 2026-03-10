import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { boardsApi } from '../services/boardsApi';

export const BOARDS_QUERY_KEY = 'boards';
export const CATEGORIES_QUERY_KEY = 'categories';

export function useBoards(params: { category?: string; page?: number; limit?: number } = {}) {
  return useQuery({
    queryKey: [BOARDS_QUERY_KEY, params],
    queryFn: () => boardsApi.getBoards(params),
  });
}

export function useBoard(id: string) {
  return useQuery({
    queryKey: [BOARDS_QUERY_KEY, id],
    queryFn: () => boardsApi.getBoard(id),
    enabled: Boolean(id),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: [CATEGORIES_QUERY_KEY],
    queryFn: boardsApi.getCategories,
  });
}

export function useCreateCustomBoard() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: boardsApi.createCustomBoard,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BOARDS_QUERY_KEY] });
    },
  });
}
