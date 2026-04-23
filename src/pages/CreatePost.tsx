import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCreatePost } from '../hooks/use-create-post';

export const CreatePost = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [url, setUrl] = useState('');
  const [location, setLocation] = useState('');

  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    setIsValid(
      title.trim() !== '' && description.trim() !== '' && url.trim() !== '',
    );
  }, [title, description, url]);

  const { mutate, isPending, error } = useCreatePost();

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    mutate(
      { title, description, url, location: location || null },
      { onSuccess: () => navigate('/') },
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          Create Post
        </h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-xl shadow-md p-8 flex flex-col gap-4"
        >
          {error && <p className="text-red-500 text-sm">{error.message}</p>}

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

          <div className="flex gap-3 mt-2">
            <button
              type="submit"
              disabled={isPending || !isValid}
              className={
                'flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-colors disabled:opacity-60 ' +
                (isPending || !isValid ? 'cursor-not-allowed' : '')
              }
            >
              {isPending ? 'Creating...' : 'Create Post'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-2 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
