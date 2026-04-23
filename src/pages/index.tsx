import { Card } from '../components/Card';
import { usePosts } from '../hooks/use-posts';

export { CreatePost } from './CreatePost';
export { PostDetail } from './PostDetail';

export const Home = () => {
  const { data: posts = [], isLoading: loading, error } = usePosts();

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Card Gallery</h1>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((cardInfo) => (
            <Card key={cardInfo.id} cardInfo={cardInfo} />
          ))}
        </div>
      </div>
    </div>
  );
};
