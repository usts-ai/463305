import React from 'react';
import { motion } from 'framer-motion';
import { Message } from '../../types';
import { currentUser } from '../../data/mockData';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const isOwnMessage = message.sender.id === currentUser.id;
  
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
        hour: '2-digit',
        minute: '2-digit',
      }).format(date);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} mb-3`}
    >
      {!isOwnMessage && (
        <img 
          src={message.sender.avatar}
          alt={message.sender.name}
          className="w-8 h-8 rounded-full object-cover mr-2 self-end"
        />
      )}
      
      <div className={`max-w-[80%] ${isOwnMessage ? 'order-1' : 'order-2'}`}>
        <div
          className={`rounded-2xl px-4 py-2 ${
            isOwnMessage
              ? 'bg-blue-600 text-white rounded-br-none'
              : 'bg-gray-200 text-gray-800 rounded-bl-none'
          }`}
        >
          <p className="text-sm">{message.content}</p>
        </div>
        <p className={`text-xs mt-1 ${isOwnMessage ? 'text-right' : 'text-left'} text-gray-500`}>
          {formatDate(message.createdAt)}
          {!message.isRead && !isOwnMessage && (
            <span className="ml-1 text-blue-600">• Non lu</span>
          )}
        </p>
      </div>
      
      {isOwnMessage && (
        <img 
          src={currentUser.avatar}
          alt={currentUser.name}
          className="w-8 h-8 rounded-full object-cover ml-2 self-end"
        />
      )}
    </motion.div>
  );
};

export default MessageItem;
