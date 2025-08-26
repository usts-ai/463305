import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Post } from '../../types';
import { FiHeart, FiMessageSquare, FiShare2, FiBookmark } from 'react-icons/fi';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  // Formater la date en français
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('fr-FR', {
      hour: '2-digit',
      minute: '2-digit',
      day: 'numeric',
      month: 'long',
    }).format(date);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md overflow-hidden mb-6"
    >
      {/* Header */}
      <div className="p-4 flex items-center">
        <motion.img
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          src={post.user.avatar}
          alt={post.user.name}
          className="w-10 h-10 rounded-full object-cover mr-3 cursor-pointer"
        />
        <div>
          <p className="font-semibold text-sm">
            {post.user.name}
            <span className="font-normal text-gray-500 ml-1">@{post.user.username}</span>
          </p>
          <p className="text-xs text-gray-500">{formatDate(post.createdAt)}</p>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 pb-2">
        <p className="text-sm mb-3">{post.content}</p>
        {post.image && (
          <motion.div
            whileHover={{ scale: 1.01 }}
            className="rounded-lg overflow-hidden mb-3"
          >
            <img
              src={post.image}
              alt="Post content"
              className="w-full h-auto object-cover"
            />
          </motion.div>
        )}
      </div>

      {/* Actions */}
      <div className="px-4 py-2 border-t border-gray-100 flex justify-between">
        <div className="flex space-x-6">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleLike}
            className={`flex items-center text-sm focus:outline-none ${
              isLiked ? 'text-red-500' : 'text-gray-600'
            }`}
          >
            <FiHeart
              className={`mr-1 ${isLiked ? 'fill-current' : ''}`}
              size={18}
            />
            <span>{likes}</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center text-sm text-gray-600 focus:outline-none"
          >
            <FiMessageSquare className="mr-1" size={18} />
            <span>{post.comments}</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex items-center text-sm text-gray-600 focus:outline-none"
          >
            <FiShare2 size={18} />
          </motion.button>
        </div>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-gray-600 focus:outline-none"
        >
          <FiBookmark size={18} />
        </motion.button>
      </div>
    </motion.div>
  );
};

export default PostCard;
