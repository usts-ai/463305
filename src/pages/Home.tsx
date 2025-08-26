import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit, FiImage, FiCamera } from 'react-icons/fi';
import AnimatedElement from '../components/ui/AnimatedElement';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import StoryCircle from '../components/social/StoryCircle';
import PostCard from '../components/social/PostCard';
import NotificationItem from '../components/social/NotificationItem';
import TrendingTopics from '../components/social/TrendingTopics';
import SuggestedFriends from '../components/social/SuggestedFriends';
import { stories, posts, notifications } from '../data/mockData';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'feed' | 'notifications'>('feed');

  // Animation variants pour les onglets
  const tabVariants = {
    active: { 
      borderBottom: '2px solid #2563EB',
      color: '#2563EB',
      fontWeight: 600
    },
    inactive: { 
      borderBottom: '2px solid transparent',
      color: '#6B7280',
      fontWeight: 400
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-6 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Section principale (flux, notifications) */}
          <div className="lg:col-span-8">
            {/* Stories */}
            <AnimatedElement delay={0.1} className="mb-6">
              <div className="bg-white rounded-xl shadow-md p-4">
                <div className="flex items-center overflow-x-auto pb-2 hide-scrollbar">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex flex-col items-center mx-2 cursor-pointer"
                  >
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center border-2 border-white">
                      <FiPlus className="text-blue-600" size={24} />
                    </div>
                    <p className="text-xs mt-1">Votre story</p>
                  </motion.div>
                  
                  {stories.map((story) => (
                    <StoryCircle key={story.id} story={story} />
                  ))}
                </div>
              </div>
            </AnimatedElement>

            {/* Tabs */}
            <AnimatedElement delay={0.2} className="mb-6">
              <div className="bg-white rounded-xl shadow-md">
                <div className="flex border-b">
                  <motion.button
                    variants={tabVariants}
                    animate={activeTab === 'feed' ? 'active' : 'inactive'}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('feed')}
                    className="flex-1 py-3 px-4 focus:outline-none transition-colors"
                  >
                    Fil d'actualités
                  </motion.button>
                  <motion.button
                    variants={tabVariants}
                    animate={activeTab === 'notifications' ? 'active' : 'inactive'}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveTab('notifications')}
                    className="flex-1 py-3 px-4 focus:outline-none transition-colors relative"
                  >
                    Notifications
                    <motion.span 
                      className="absolute top-2 right-2 bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center rounded-full"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 15 }}
                    >
                      2
                    </motion.span>
                  </motion.button>
                </div>

                {/* Nouvelle publication */}
                {activeTab === 'feed' && (
                  <div className="p-4 border-b">
                    <div className="flex">
                      <img 
                        src="https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80" 
                        alt="Profile" 
                        className="w-10 h-10 rounded-full object-cover mr-3"
                      />
                      <motion.div 
                        whileTap={{ scale: 0.98 }}
                        className="flex-1 bg-gray-100 rounded-full px-4 py-2 flex items-center text-gray-500 cursor-text"
                      >
                        <FiEdit className="mr-2" size={18} />
                        <span>Partager quelque chose...</span>
                      </motion.div>
                    </div>
                    
                    <div className="flex mt-4 justify-around">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center text-sm text-gray-600 focus:outline-none"
                      >
                        <FiImage className="mr-1 text-green-500" size={18} />
                        <span>Photo</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center text-sm text-gray-600 focus:outline-none"
                      >
                        <FiCamera className="mr-1 text-blue-500" size={18} />
                        <span>Vidéo</span>
                      </motion.button>
                    </div>
                  </div>
                )}

                {/* Contenu des onglets */}
                <div className="p-4">
                  {activeTab === 'feed' ? (
                    <div className="space-y-6">
                      {posts.map((post, index) => (
                        <AnimatedElement key={post.id} delay={0.1 * (index + 1)}>
                          <PostCard post={post} />
                        </AnimatedElement>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {notifications.map((notification, index) => (
                        <AnimatedElement key={notification.id} delay={0.1 * (index + 1)}>
                          <NotificationItem notification={notification} />
                        </AnimatedElement>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </AnimatedElement>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <AnimatedElement delay={0.4}>
              <SuggestedFriends />
            </AnimatedElement>
            
            <AnimatedElement delay={0.5}>
              <TrendingTopics />
            </AnimatedElement>
          </div>
        </div>

        {/* Floating Action Button (visible only on mobile) */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-6 right-6 h-14 w-14 bg-blue-600 text-white rounded-full shadow-lg flex items-center justify-center lg:hidden focus:outline-none"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
        >
          <FiPlus size={24} />
        </motion.button>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
