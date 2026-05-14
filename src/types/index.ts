export type Category = 'math' | 'coding' | 'science' | 'art' | 'language';

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  isExpert?: boolean;
  stats?: {
    questionsAsked: number;
    answersProvided: number;
    points: number;
  };
  bio?: string;
  age?: number;
  occupation?: string;
  specialty?: string;
}

export type NotificationType = 'like' | 'bookmark' | 'reply';

export interface AppNotification {
  id: string;
  type: NotificationType;
  fromUser: User;
  targetId: string; // ID of the question or answer
  targetTitle: string;
  timestamp: string;
  isRead: boolean;
}

export interface Question {
  id: string;
  title: string;
  description: string;
  author: User;
  category: Category;
  timestamp: string;
  votes: number;
  comments: number;
  views?: number;
  imageUrl?: string;
  aiAnalysis?: string;
  answers?: Answer[];
}

export interface Answer {
  id: string;
  author: User;
  content: string;
  votes: number;
  timestamp: string;
}
