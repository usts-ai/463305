export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
}

export interface Post {
  id: string;
  user: User;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  createdAt: string;
}

export interface Story {
  id: string;
  user: User;
  image: string;
  viewed: boolean;
}

export interface Notification {
  id: string;
  user: User;
  type: 'follow' | 'like' | 'comment';
  content: string;
  isRead: boolean;
  createdAt: string;
}

export interface Message {
  id: string;
  sender: User;
  receiver: User;
  content: string;
  createdAt: string;
  isRead: boolean;
}
