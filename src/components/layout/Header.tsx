import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiSearch, FiBell, FiMessageSquare, FiUser, FiMenu, FiX } from 'react-icons/fi';
import { currentUser } from '../../data/mockData';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { icon: <FiHome size={24} />, label: 'Accueil' },
    { icon: <FiSearch size={24} />, label: 'Rechercher' },
    { icon: <FiBell size={24} />, label: 'Notifications' },
    { icon: <FiMessageSquare size={24} />, label: 'Messages' },
    { icon: <FiUser size={24} />, label: 'Profil' },
  ];

  const menuVariants = {
    closed: {
      opacity: 0,
      x: '100%',
      transition: {
        duration: 0.3,
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.3,
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-blue-600 to-indigo-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <h1 className="text-xl md:text-2xl font-bold mr-2">SocialDev</h1>
            <span className="bg-blue-500 text-xs px-2 py-1 rounded-full">BETA</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex flex-col items-center text-xs focus:outline-none hover:text-blue-200 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.icon}
                <span className="mt-1">{item.label}</span>
              </motion.button>
            ))}
          </div>

          {/* User Profile */}
          <div className="hidden md:flex items-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-3"
            >
              <div className="text-right hidden lg:block">
                <p className="font-semibold">{currentUser.name}</p>
                <p className="text-xs text-blue-100">@{currentUser.username}</p>
              </div>
              <motion.img 
                src={currentUser.avatar} 
                alt={currentUser.name}
                className="h-10 w-10 rounded-full object-cover border-2 border-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              />
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="focus:outline-none"
              aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <motion.div 
        className="fixed top-0 right-0 h-full w-3/4 bg-indigo-900 shadow-lg z-50 p-6 md:hidden"
        variants={menuVariants}
        initial="closed"
        animate={isMenuOpen ? "open" : "closed"}
      >
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl font-bold">Menu</h2>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMenuOpen(false)}
            aria-label="Fermer le menu"
          >
            <FiX size={24} />
          </motion.button>
        </div>

        <div className="flex items-center space-x-4 mb-8">
          <img src={currentUser.avatar} alt={currentUser.name} className="h-12 w-12 rounded-full object-cover border-2 border-white" />
          <div>
            <p className="font-semibold">{currentUser.name}</p>
            <p className="text-xs text-blue-200">@{currentUser.username}</p>
          </div>
        </div>

        <div className="space-y-6">
          {navItems.map((item, index) => (
            <motion.button
              key={index}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="flex items-center space-x-4 w-full py-2 focus:outline-none hover:text-blue-300 transition-colors"
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMenuOpen(false)}
            >
              {item.icon}
              <span>{item.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black z-40 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;
