import React from 'react';
import { motion } from 'framer-motion';
import { FiTwitter, FiInstagram, FiGithub, FiLinkedin, FiHeart } from 'react-icons/fi';

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: <FiTwitter size={20} />, label: 'Twitter', href: '#' },
    { icon: <FiInstagram size={20} />, label: 'Instagram', href: '#' },
    { icon: <FiGithub size={20} />, label: 'GitHub', href: '#' },
    { icon: <FiLinkedin size={20} />, label: 'LinkedIn', href: '#' },
  ];

  const footerLinks = [
    { label: 'À propos', href: '#' },
    { label: 'Conditions d\'utilisation', href: '#' },
    { label: 'Confidentialité', href: '#' },
    { label: 'Aide', href: '#' },
    { label: 'Carrières', href: '#' },
    { label: 'Contact', href: '#' },
  ];

  return (
    <footer className="bg-gradient-to-r from-gray-900 to-indigo-900 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-bold">SocialDev</h3>
            <p className="text-sm text-gray-300 max-w-xs">
              La communauté des développeurs React Native qui partagent leur passion et leur expertise.
            </p>
            
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  whileHover={{ scale: 1.2, color: '#60A5FA' }}
                  whileTap={{ scale: 0.95 }}
                  className="hover:text-blue-400 transition-colors"
                  aria-label={link.label}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold">Liens utiles</h3>
            <div className="grid grid-cols-2 gap-2">
              {footerLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  whileHover={{ x: 5, color: '#60A5FA' }}
                  className="text-sm text-gray-300 hover:text-blue-400 transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-lg font-semibold">Restez connecté</h3>
            <p className="text-sm text-gray-300">
              Inscrivez-vous à notre newsletter pour recevoir les dernières actualités et astuces React Native.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="px-4 py-2 rounded-l-md text-gray-900 focus:outline-none w-full"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-md focus:outline-none transition-colors"
              >
                S'inscrire
              </motion.button>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400"
        >
          <p className="flex justify-center items-center">
            Conçu avec <FiHeart className="mx-1 text-red-500" /> pour la communauté React Native © {new Date().getFullYear()}
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
