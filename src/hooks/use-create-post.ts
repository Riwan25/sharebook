import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PostService } from '../services/post-service';
import type { CreatePost } from '../schemas';

export function useCreatePost() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePost) => PostService.createPost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}
