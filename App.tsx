import React, { useState } from 'react';
import { View } from './types';
import LoginScreen from './components/LoginScreen';
import FeedScreen from './components/FeedScreen';
import SearchScreen from './components/SearchScreen';
import ReelsScreen from './components/ReelsScreen';
import ProfileScreen from './components/ProfileScreen';
import BottomNav from './components/BottomNav';
import { HeartIcon } from './components/Icons';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<View>(View.Feed);
  const [activeTheme, setActiveTheme] = useState<string>('');

  const renderView = () => {
    switch (currentView) {
      case View.Feed:
        return <FeedScreen activeTheme={activeTheme} />;
      case View.Search:
        return <SearchScreen activeTheme={activeTheme} setActiveTheme={setActiveTheme} />;
      case View.Reels:
        return <ReelsScreen activeTheme={activeTheme} />;
      case View.Notifications:
        return <div className="p-4 text-center">
                 <HeartIcon className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                 <h2 className="text-xl font-bold">Notifications</h2>
                 <p className="text-gray-500">No new notifications.</p>
               </div>;
      case View.Profile:
        return <ProfileScreen />;
      default:
        return <FeedScreen activeTheme={activeTheme} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginScreen onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center">
      <div className="w-full max-w-md bg-white flex flex-col h-screen relative">
        <main className="flex-1 overflow-y-auto pb-16">
          {renderView()}
        </main>
        <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
      </div>
    </div>
  );
};

export default App;
