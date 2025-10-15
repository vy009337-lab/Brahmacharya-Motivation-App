export interface User {
  username: string;
  profilePic: string;
}

export interface Comment {
  user: User;
  text: string;
  timestamp: string;
}

export interface Post {
  id: string;
  user: User;
  image?: string;
  video?: string;
  caption: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
  isAI: boolean;
}

export interface Reel {
  id: string;
  videoUrl: string;
  user: User;
  caption: string;
  music: string;
  isAI?: boolean;
}

export enum View {
  Feed,
  Search,
  Reels,
  Notifications,
  Profile
}