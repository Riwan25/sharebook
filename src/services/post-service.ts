import { apiClient } from '../libs/api-client';
import { Post$, type CreatePost, type Post, type UpdatePost } from '../schemas';

export class PostService {
  static async getPosts(): Promise<Post[]> {
    const response = await apiClient.get('/posts');
    return Post$.array().parse(response.data);
  }

  static async getPost(id: number): Promise<Post> {
    const response = await apiClient.get(`/posts/${id}`);
    return Post$.parse(response.data);
  }

  static async createPost(postData: CreatePost): Promise<Post> {
    const response = await apiClient.post('/posts', postData);
    return Post$.parse(response.data);
  }

  static async deletePost(postId: number): Promise<void> {
    await apiClient.delete(`/posts/${postId}`);
  }

  static async updatePost(postId: number, postData: UpdatePost): Promise<Post> {
    const response = await apiClient.put(`/posts/${postId}`, postData);
    return Post$.parse(response.data);
  }
}
