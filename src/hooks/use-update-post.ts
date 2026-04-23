import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostService } from '../services/post-service';
import type { UpdatePost } from '../schemas';

export function useUpdatePost(id: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdatePost) => PostService.updatePost(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts', id] });
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}
