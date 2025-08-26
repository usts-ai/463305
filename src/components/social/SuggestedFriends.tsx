import React from 'react';
import { motion } from 'framer-motion';
import { User } from '../../types';
import { users } from '../../data/mockData';

const SuggestedFriends: React.FC = () => {
  // Prendre les 3 premiers utilisateurs comme suggestions
  const suggestedUsers = users.slice(1, 4);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-4 mb-6"
    >
      <h3 className="font-bold text-lg mb-4">Suggestions</h3>
      <div className="space-y-4">
        {suggestedUsers.map((user, index) => (
          <SuggestedFriendItem key={user.id} user={user} delay={index * 0.1} />
        ))}
      </div>
      <motion.button
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="text-blue-600 text-sm font-medium mt-4 hover:underline focus:outline-none"
      >
        Voir plus
      </motion.button>
    </motion.div>
  );
};

interface SuggestedFriendItemProps {
  user: User;
  delay: number;
}

const SuggestedFriendItem: React.FC<SuggestedFriendItemProps> = ({ user, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay }}
      className="flex items-center justify-between"
    >
      <div className="flex items-center">
        <motion.img
          whileHover={{ scale: 1.1 }}
          src={user.avatar}
          alt={user.name}
          className="w-10 h-10 rounded-full object-cover mr-3 cursor-pointer"
        />
        <div>
          <p className="font-medium text-sm">{user.name}</p>
          <p className="text-xs text-gray-500">@{user.username}</p>
        </div>
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-blue-600 hover:bg-blue-700 text-white text-xs py-1.5 px-3 rounded-full focus:outline-none transition-colors"
      >
        Suivre
      </motion.button>
    </motion.div>
  );
};

export default SuggestedFriends;
