import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ConfirmDelete } from '../components/ConfirmDelete';
import { useDeletePost } from '../hooks/use-delete-post';
import { usePost } from '../hooks/use-post';
import { useUpdatePost } from '../hooks/use-update-post';

export const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const postId = Number(id);

  const { data: post, isLoading, error } = usePost(postId);
  const {
    mutate: updatePost,
    isPending: isUpdating,
    error: updateError,
  } = useUpdatePost(postId);
  const { mutate: deletePost, isPending: isDeleting } = useDeletePost();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [location, setLocation] = useState('');
  const [like, setLike] = useState(0);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const startEditing = () => {
    if (!post) return;
    setTitle(post.title);
    setDescription(post.description);
    setUrl(post.url);
    setLocation(post.location ?? '');
    setLike(post.like);
    setIsEditing(true);
  };

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    updatePost(
      { title, description, url, location: location || null, like },
      { onSuccess: () => setIsEditing(false) },
    );
  };

  const handleDelete = () => {
    deletePost(postId, { onSuccess: () => navigate('/') });
  };

  if (isLoading) return <div className="p-8">Loading...</div>;
  if (error)
    return <div className="p-8 text-red-500">Error: {error.message}</div>;
  if (!post) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <ConfirmDelete
        show={showDeleteConfirm}
        onConfirm={handleDelete}
        onCancel={() => {
          setShowDeleteConfirm(false);
        }}
      />
      <div className="max-w-2xl mx-auto">
        {!isEditing ? (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <img
              src={post.url}
              alt={post.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {post.title}
              </h1>
              <p className="text-gray-400 text-sm mb-4">
                {post.location && (
                  <span className="mr-4">Location: {post.location}</span>
                )}
                {post.createdDate.toLocaleDateString()}
              </p>
              <p className="text-gray-600 mb-4">{post.description}</p>
              <p className="text-gray-500 text-sm mb-6">{post.like} likes</p>

              <div className="flex gap-3">
                <button
                  onClick={startEditing}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors"
                >
                  Update
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition-colors disabled:opacity-60"
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">
              Update Post
            </h1>
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">
              {updateError && (
                <p className="text-red-500 text-sm">{updateError.message}</p>
              )}

              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">Title</label>
                <input
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">Description</label>
                <textarea
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">URL</label>
                <input
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  required
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">
                  Location{' '}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-medium text-gray-700">Likes</label>
                <input
                  type="number"
                  min={0}
                  className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                  value={like}
                  onChange={(e) => setLike(Number(e.target.value))}
                />
              </div>

              <div className="flex gap-3 mt-2">
                <button
                  type="submit"
                  disabled={isUpdating}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors disabled:opacity-60"
                >
                  {isUpdating ? 'Saving...' : 'Save'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 rounded-lg transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
