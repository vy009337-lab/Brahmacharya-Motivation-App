import React from 'react';
import { View } from '../types';
import { HomeIcon, SearchIcon, ReelsIcon, HeartIcon, ProfileIcon } from './Icons';

interface BottomNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, isActive, onClick }) => {
  const activeClass = isActive ? 'text-amber-500' : 'text-gray-500';
  return (
    <button onClick={onClick} className={`flex-1 flex justify-center items-center p-2 ${activeClass} hover:text-amber-400 transition-colors duration-200`}>
      {icon}
    </button>
  );
};

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto h-16 bg-white border-t border-gray-200 flex items-center shadow-t-lg">
      <NavItem icon={<HomeIcon className="w-7 h-7" />} isActive={currentView === View.Feed} onClick={() => setCurrentView(View.Feed)} />
      <NavItem icon={<SearchIcon className="w-7 h-7" />} isActive={currentView === View.Search} onClick={() => setCurrentView(View.Search)} />
      <NavItem icon={<ReelsIcon className="w-7 h-7" />} isActive={currentView === View.Reels} onClick={() => setCurrentView(View.Reels)} />
      <NavItem icon={<HeartIcon className="w-7 h-7" />} isActive={currentView === View.Notifications} onClick={() => setCurrentView(View.Notifications)} />
      <NavItem icon={<ProfileIcon className="w-7 h-7" />} isActive={currentView === View.Profile} onClick={() => setCurrentView(View.Profile)} />
    </div>
  );
};

export default BottomNav;
