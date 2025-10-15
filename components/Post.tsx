import React, { useState } from 'react';
import { Post } from '../types';
import { HeartIcon, CommentIcon, ShareIcon, SaveIcon } from './Icons';

interface PostProps {
  post: Post;
}

const PostComponent: React.FC<PostProps> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="flex items-center p-3">
        <img src={post.user.profilePic} alt={post.user.username} className="w-9 h-9 rounded-full object-cover" />
        <span className="font-semibold ml-3 text-sm text-gray-800">{post.user.username}</span>
      </div>
      
      <div>
        {post.image && <img src={post.image} alt="Post content" className="w-full h-auto" />}
        {post.video && <video src={post.video} controls className="w-full h-auto bg-black"></video>}
      </div>

      <div className="p-3">
        <div className="flex items-center space-x-4 mb-2">
          <HeartIcon 
            onClick={() => setIsLiked(!isLiked)} 
            className={`w-7 h-7 cursor-pointer transition-colors ${isLiked ? 'text-red-500 fill-current' : 'text-gray-700'}`} 
          />
          <CommentIcon className="w-7 h-7 cursor-pointer text-gray-700" />
          <ShareIcon className="w-7 h-7 cursor-pointer text-gray-700" />
          <div className="flex-grow"></div>
          <SaveIcon className="w-7 h-7 cursor-pointer text-gray-700" />
        </div>

        <p className="text-sm font-semibold text-gray-800">{post.likes + (isLiked ? 1 : 0)} likes</p>
        
        <p className="text-sm text-gray-800 mt-1">
          <span className="font-semibold mr-1">{post.user.username}</span>
          {post.caption}
        </p>

        <p className="text-xs text-gray-400 uppercase mt-2">{post.timestamp}</p>
      </div>
    </div>
  );
};

export default PostComponent;
