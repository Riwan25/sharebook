import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Post } from '../schemas';

export const Card = ({ cardInfo }: { cardInfo: Post }) => {
  const navigate = useNavigate();
  const [likes, setLikes] = useState(cardInfo.like);
  return (
    <div
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 max-w-sm cursor-pointer"
      onClick={() => navigate(`/posts/${cardInfo.id}`)}
    >
      <img
        src={cardInfo.url}
        alt={cardInfo.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          {cardInfo.title}
        </h1>
        <p className="text-gray-600 mb-4">{cardInfo.description}</p>
        <p className="text-sm text-gray-400 mb-4">
          Location: {cardInfo.location || 'Unknown'}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={(e) => { e.stopPropagation(); setLikes(likes + 1); }}
              className="px-3 py-1 bg-green-500 hover:bg-green-600 text-white rounded-md cursor-pointer"
            >
              Like
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setLikes(likes - 1 >= 0 ? likes - 1 : 0); }}
              className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md cursor-pointer"
            >
              Dislike
            </button>
            <span className="text-sm text-gray-600 font-semibold ml-2">
              {likes} likes
            </span>
          </div>
          <p className="text-sm text-gray-400">
            {cardInfo.createdDate.toLocaleDateString()}
          </p>
        </div>
      </div>
    </div>
  );
};
