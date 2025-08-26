import React from 'react';
import { motion } from 'framer-motion';
import { Notification } from '../../types';
import { FiUserPlus, FiHeart, FiMessageSquare } from 'react-icons/fi';

interface NotificationItemProps {
  notification: Notification;
}

const NotificationItem: React.FC<NotificationItemProps> = ({ notification }) => {
  // Obtenir la bonne icône en fonction du type de notification
  const getIcon = () => {
    switch (notification.type) {
      case 'follow':
        return <FiUserPlus className="text-blue-500" size={20} />;
      case 'like':
        return <FiHeart className="text-red-500" size={20} />;
      case 'comment':
        return <FiMessageSquare className="text-green-500" size={20} />;
      default:
        return null;
    }
  };

  // Formater la date en français
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `Il y a ${diffInMinutes} min`;
    } else if (diffInMinutes < 24 * 60) {
      const hours = Math.floor(diffInMinutes / 60);
      return `Il y a ${hours} h`;
    } else {
      return new Intl.DateTimeFormat('fr-FR', {
        day: 'numeric',
        month: 'short',
      }).format(date);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex items-center p-3 rounded-lg hover:bg-gray-100 cursor-pointer ${
        !notification.isRead ? 'bg-blue-50' : ''
      }`}
    >
      <div className="mr-3 p-2 rounded-full bg-gray-100 flex items-center justify-center">
        {getIcon()}
      </div>
      
      <div className="flex-1">
        <div className="flex items-start">
          <img 
            src={notification.user.avatar} 
            alt={notification.user.name} 
            className="w-10 h-10 rounded-full object-cover mr-3"
          />
          <div className="flex-1">
            <p className="text-sm">
              <span className="font-semibold">{notification.user.name}</span>{' '}
              <span className="text-gray-600">{notification.content}</span>
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {formatDate(notification.createdAt)}
            </p>
          </div>
        </div>
      </div>
      
      {!notification.isRead && (
        <div className="h-2 w-2 rounded-full bg-blue-600" />
      )}
    </motion.div>
  );
};

export default NotificationItem;
