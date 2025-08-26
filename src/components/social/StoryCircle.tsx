import React from 'react';
import { motion } from 'framer-motion';
import { Story } from '../../types';

interface StoryCircleProps {
  story: Story;
}

const StoryCircle: React.FC<StoryCircleProps> = ({ story }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex flex-col items-center mx-2 cursor-pointer"
    >
      <div className={`relative p-[2px] rounded-full ${story.viewed ? 'bg-gray-400' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600'}`}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="w-16 h-16 rounded-full overflow-hidden border-2 border-white"
        >
          <img 
            src={story.user.avatar} 
            alt={story.user.name}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
      <p className="text-xs mt-1 max-w-[70px] truncate text-center">
        {story.user.username}
      </p>
    </motion.div>
  );
};

export default StoryCircle;
