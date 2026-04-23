import { useQuery } from '@tanstack/react-query';
import { PostService } from '../services/post-service';

const POSTS_QUERY_KEY = 'posts';

export function usePosts() {
  return useQuery({
    queryKey: [POSTS_QUERY_KEY],
    queryFn: () => PostService.getPosts(),
  });
}
