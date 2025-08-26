import { User, Post, Story, Notification, Message } from '../types';

export const currentUser: User = {
  id: '1',
  name: 'Thomas Martin',
  username: 'thomasdev',
  avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
  bio: 'Développeur React Native passionné | UI/UX Designer | Créateur d\'expériences mobiles innovantes',
  followers: 1248,
  following: 420,
};

export const users: User[] = [
  currentUser,
  {
    id: '2',
    name: 'Marie Dupont',
    username: 'mariedev',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    bio: 'Développeuse Full Stack | React Native & Node.js',
    followers: 2103,
    following: 567,
  },
  {
    id: '3',
    name: 'Lucas Bernard',
    username: 'lucasdev',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    bio: 'Expert en UI/UX & Mobile | Passionné par l\'innovation',
    followers: 1879,
    following: 315,
  },
  {
    id: '4',
    name: 'Sophie Legrand',
    username: 'sophietech',
    avatar: 'https://images.unsplash.com/photo-1614283233556-f35b0c801ef1?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    bio: 'Développeuse Full Stack | Fan de React Native et TypeScript',
    followers: 1547,
    following: 482,
  },
  {
    id: '5',
    name: 'Pierre Dubois',
    username: 'pierredev',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=634&q=80',
    bio: 'Lead Developer | Architecture mobile | Mentor',
    followers: 3201,
    following: 274,
  },
];

export const posts: Post[] = [
  {
    id: '1',
    user: users[1],
    content: 'Je viens de terminer un projet React Native avec animation Lottie, c\'est incroyable ce qu\'on peut faire maintenant !',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    likes: 134,
    comments: 23,
    createdAt: '2025-08-26T07:30:00Z',
  },
  {
    id: '2',
    user: users[2],
    content: 'Quelqu\'un a déjà utilisé Expo SDK 49+ avec React Navigation v6 ? J\'ai quelques questions sur les performances.',
    likes: 87,
    comments: 42,
    createdAt: '2025-08-26T06:15:00Z',
  },
  {
    id: '3',
    user: users[3],
    content: 'Je partage mon dernier projet - une app de fitness avec des animations fluides et un système de navigation personnalisé.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    likes: 201,
    comments: 56,
    createdAt: '2025-08-25T23:45:00Z',
  },
  {
    id: '4',
    user: users[4],
    content: 'Astuces pour optimiser les performances React Native sur Android : utiliser FastImage, limiter les rerendus avec memo et callback, éviter les animations JS complexes...',
    likes: 312,
    comments: 78,
    createdAt: '2025-08-25T21:20:00Z',
  },
  {
    id: '5',
    user: users[0],
    content: 'Je recherche un développeur React Native expert pour une mission de 3 mois. Stack : React Native, TypeScript, Redux, Firebase. DM si intéressé !',
    likes: 94,
    comments: 31,
    createdAt: '2025-08-25T18:10:00Z',
  },
];

export const stories: Story[] = [
  {
    id: '1',
    user: users[1],
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1352&q=80',
    viewed: false,
  },
  {
    id: '2',
    user: users[2],
    image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    viewed: false,
  },
  {
    id: '3',
    user: users[3],
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    viewed: true,
  },
  {
    id: '4',
    user: users[4],
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80',
    viewed: false,
  },
];

export const notifications: Notification[] = [
  {
    id: '1',
    user: users[1],
    type: 'follow',
    content: 'a commencé à vous suivre',
    isRead: false,
    createdAt: '2025-08-26T08:14:00Z',
  },
  {
    id: '2',
    user: users[3],
    type: 'like',
    content: 'a aimé votre publication',
    isRead: false,
    createdAt: '2025-08-26T07:32:00Z',
  },
  {
    id: '3',
    user: users[2],
    type: 'comment',
    content: 'a commenté votre publication: "Super projet, j\'adore l\'UI !"',
    isRead: true,
    createdAt: '2025-08-25T22:47:00Z',
  },
  {
    id: '4',
    user: users[4],
    type: 'like',
    content: 'a aimé votre commentaire',
    isRead: true,
    createdAt: '2025-08-25T20:12:00Z',
  },
];

export const messages: Message[] = [
  {
    id: '1',
    sender: users[1],
    receiver: currentUser,
    content: 'Salut ! J\'ai vu ton profil, tes projets sont impressionnants. Je me lance dans un projet React Native, aurais-tu quelques conseils à me donner ?',
    createdAt: '2025-08-26T08:30:00Z',
    isRead: false,
  },
  {
    id: '2',
    sender: users[2],
    receiver: currentUser,
    content: 'Hey Thomas, je souhaite organiser un meetup sur React Native le mois prochain. Serais-tu intéressé pour faire une présentation ?',
    createdAt: '2025-08-25T15:42:00Z',
    isRead: true,
  },
  {
    id: '3',
    sender: currentUser,
    receiver: users[3],
    content: 'Bonjour Sophie, j\'ai adoré ton article sur les performances React Native. Pourrions-nous échanger sur quelques techniques d\'optimisation ?',
    createdAt: '2025-08-24T19:23:00Z',
    isRead: true,
  },
  {
    id: '4',
    sender: users[4],
    receiver: currentUser,
    content: 'Salut, je t\'ai envoyé une invitation pour rejoindre notre groupe de dev React Native sur Discord. N\'hésite pas à nous rejoindre !',
    createdAt: '2025-08-23T10:17:00Z',
    isRead: true,
  },
];
