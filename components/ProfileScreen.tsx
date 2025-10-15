import React, { useState } from 'react';
import { MOCK_POSTS, MOCK_USERS } from '../constants';

const ProfileScreen: React.FC = () => {
    const [activeTab, setActiveTab] = useState('posts');
    const user = MOCK_USERS.brahm_seeker;

    return (
        <div className="w-full">
            <div className="p-4">
                <div className="flex items-center">
                    <img src={user.profilePic} alt={user.username} className="w-20 h-20 rounded-full object-cover" />
                    <div className="flex-1 ml-4 flex justify-around items-center">
                        <div className="text-center">
                            <p className="font-bold text-lg">12</p>
                            <p className="text-sm text-gray-500">Posts</p>
                        </div>
                        <div className="text-center">
                            <p className="font-bold text-lg">1.2k</p>
                            <p className="text-sm text-gray-500">Followers</p>
                        </div>
                        <div className="text-center">
                            <p className="font-bold text-lg">340</p>
                            <p className="text-sm text-gray-500">Following</p>
                        </div>
                    </div>
                </div>
                <div className="mt-4">
                    <p className="font-bold text-sm">{user.username}</p>
                    <p className="text-sm text-gray-700">On a journey of self-discipline and mindfulness. Embracing Brahmacharya for clarity and purpose.</p>
                </div>
                <button className="w-full mt-4 bg-gray-200 text-gray-800 font-semibold py-2 rounded-lg text-sm hover:bg-gray-300">
                    Edit Profile
                </button>
            </div>
            
            <div className="border-t border-gray-200">
                <div className="flex justify-around">
                    <button onClick={() => setActiveTab('posts')} className={`flex-1 py-3 text-sm font-semibold ${activeTab === 'posts' ? 'border-b-2 border-black text-black' : 'text-gray-500'}`}>Posts</button>
                    <button onClick={() => setActiveTab('reels')} className={`flex-1 py-3 text-sm font-semibold ${activeTab === 'reels' ? 'border-b-2 border-black text-black' : 'text-gray-500'}`}>Reels</button>
                    <button onClick={() => setActiveTab('saved')} className={`flex-1 py-3 text-sm font-semibold ${activeTab === 'saved' ? 'border-b-2 border-black text-black' : 'text-gray-500'}`}>Saved</button>
                </div>
            </div>

            <div className="grid grid-cols-3 gap-0.5">
                {activeTab === 'posts' && MOCK_POSTS.slice(0, 4).map(post => (
                    post.image && <img key={`post-${post.id}`} src={post.image} alt="User post" className="w-full h-full object-cover aspect-square" />
                ))}
                {activeTab === 'reels' && MOCK_POSTS.filter(p => p.video).map(post => (
                    post.video && <video key={`reel-${post.id}`} src={post.video} className="w-full h-full object-cover aspect-square bg-black" />
                ))}
                {activeTab === 'saved' && MOCK_POSTS.filter(p => p.isAI).map(post => (
                    post.image && <img key={`saved-${post.id}`} src={post.image} alt="Saved post" className="w-full h-full object-cover aspect-square" />
                ))}
            </div>
        </div>
    );
};

export default ProfileScreen;
