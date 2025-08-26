import React from 'react';
import { motion } from 'framer-motion';

const trendingTopics = [
  { name: 'ReactNative', count: '5.2K posts' },
  { name: 'ExpoSDK49', count: '3.8K posts' },
  { name: 'ReactNavigation', count: '2.7K posts' },
  { name: 'ReduxToolkit', count: '2.1K posts' },
  { name: 'TypeScript', count: '1.9K posts' },
];

const TrendingTopics: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-xl shadow-md p-4 mb-6"
    >
      <h3 className="font-bold text-lg mb-4">Tendances</h3>
      <div className="space-y-3">
        {trendingTopics.map((topic, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ x: 5 }}
            className="cursor-pointer"
          >
            <div className="flex justify-between items-center">
              <div>
                <p className="font-medium text-blue-600">#{topic.name}</p>
                <p className="text-xs text-gray-500">{topic.count}</p>
              </div>
              <motion.div
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                className="h-1.5 w-1.5 rounded-full bg-blue-600"
              />
            </div>
          </motion.div>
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

export default TrendingTopics;
