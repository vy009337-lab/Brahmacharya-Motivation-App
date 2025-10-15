import React from 'react';
import { User } from '../types';

interface StoryBubbleProps {
  user: User;
}

const StoryBubble: React.FC<StoryBubbleProps> = ({ user }) => {
  return (
    <div className="flex flex-col items-center flex-shrink-0 w-20">
      <div className="relative p-1 rounded-full bg-gradient-to-tr from-amber-500 to-sky-400">
        <div className="p-0.5 bg-white rounded-full">
          <img src={user.profilePic} alt={user.username} className="w-16 h-16 rounded-full object-cover" />
        </div>
      </div>
      <p className="text-xs mt-1 truncate w-full text-center text-gray-700">{user.username}</p>
    </div>
  );
};

export default StoryBubble;
