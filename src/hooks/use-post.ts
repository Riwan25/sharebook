import { useQuery } from '@tanstack/react-query';
import { PostService } from '../services/post-service';

export function usePost(id: number) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => PostService.getPost(id),
  });
}
