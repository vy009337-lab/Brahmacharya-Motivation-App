import React, { useState, useRef, useCallback, useEffect } from 'react';
import { HeartIcon, CommentIcon, ShareIcon, ReelsIcon } from './Icons';
import { Reel } from '../types';
import { generateAIReel } from '../services/geminiService';
import { MOCK_REELS } from '../constants';

interface ReelsScreenProps {
  activeTheme: string;
}

const ReelItem: React.FC<{reel: Reel}> = ({ reel }) => (
    <div className="h-full w-full relative snap-start flex-shrink-0 bg-black">
        <video
            src={reel.videoUrl}
            loop
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
        ></video>
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent">
            <div className="flex items-center mb-2">
                <img src={reel.user.profilePic} alt={reel.user.username} className="w-8 h-8 rounded-full border-2 border-white" />
                <p className="ml-2 text-white font-bold text-sm">{reel.user.username}</p>
            </div>
            <p className="text-white text-sm mb-2">{reel.caption}</p>
            <p className="text-white text-xs opacity-80">🎵 {reel.music}</p>
        </div>
        <div className="absolute bottom-4 right-2 flex flex-col items-center space-y-4 text-white">
            <div className="flex flex-col items-center">
                <HeartIcon className="w-8 h-8" />
                <span className="text-xs">1.2k</span>
            </div>
            <div className="flex flex-col items-center">
                <CommentIcon className="w-8 h-8" />
                <span className="text-xs">105</span>
            </div>
             <div className="flex flex-col items-center">
                <ShareIcon className="w-8 h-8" />
                <span className="text-xs">Share</span>
            </div>
        </div>
    </div>
);

const ReelsLoadingState: React.FC = () => (
    <div className="h-full w-full relative snap-start flex-shrink-0 bg-black flex flex-col justify-center items-center text-white p-8 text-center">
        <div className="relative w-24 h-24 mb-4">
            <div className="absolute inset-0 bg-amber-500 rounded-full animate-ping opacity-75"></div>
            <div className="relative w-full h-full flex justify-center items-center bg-white/10 rounded-full backdrop-blur-sm">
                <svg className="w-12 h-12 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            </div>
        </div>
        <h2 className="text-xl font-bold mb-2">Creating your reel...</h2>
        <p className="text-gray-300">Our AI is crafting a moment of inspiration for you. This can take a moment.</p>
    </div>
);


const ReelsScreen: React.FC<ReelsScreenProps> = ({ activeTheme }) => {
  const [reels, setReels] = useState<Reel[]>([]);
  const [isAppending, setIsAppending] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const observer = useRef<IntersectionObserver | null>(null);

  const fetchInitialContent = useCallback(async () => {
    setIsInitialLoading(true);
    setReels([]); // Clear reels on theme change or initial load

    // If a theme is selected, fetch a dynamic AI reel immediately
    if (activeTheme) {
      try {
        const initialReel = await generateAIReel(activeTheme);
        setReels([initialReel]);
      } catch (error) {
        console.error("Failed to generate initial themed AI reel:", error);
        setReels([]);
      } finally {
        setIsInitialLoading(false);
      }
    } else {
      // Otherwise, load the pre-defined mock reels instantly
      setReels(MOCK_REELS);
      setIsInitialLoading(false);
    }
  }, [activeTheme]);

  useEffect(() => {
    fetchInitialContent();
  }, [fetchInitialContent]);

  const loadMoreReels = useCallback(async () => {
      if (isAppending) return;
      setIsAppending(true);
      try {
        const themeToFetch = activeTheme || undefined;
        const newReel = await generateAIReel(themeToFetch);
        setReels(prev => [...prev, newReel]);
      } catch (error) {
        console.error("Failed to generate AI reel:", error);
      } finally {
        setIsAppending(false);
      }
  }, [isAppending, activeTheme]);

  const lastReelRef = useCallback(node => {
    if (isAppending || isInitialLoading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !isAppending) {
        loadMoreReels();
      }
    }, { threshold: 0.5 }); // Trigger when 50% of the item is visible
    if (node) observer.current.observe(node);
  }, [isAppending, isInitialLoading, loadMoreReels]);

  if (isInitialLoading && activeTheme) { // Only show full loading state for themed content generation
    return <ReelsLoadingState />;
  }

  if (reels.length === 0 && !isInitialLoading) {
    return (
      <div className="h-full w-full flex justify-center items-center text-center p-4 bg-gray-900 text-white">
        <div>
          <ReelsIcon className="w-16 h-16 mx-auto text-gray-500 mb-4" />
          <h2 className="text-xl font-bold">Could Not Load Reels</h2>
          <p className="text-gray-400">Please check your connection and try again.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory scrollbar-hide">
      {reels.map((reel, index) => (
        <div ref={index === reels.length - 1 ? lastReelRef : null} key={reel.id} className="h-full w-full relative snap-start flex-shrink-0">
            <ReelItem reel={reel} />
        </div>
      ))}
      {isAppending && <ReelsLoadingState />}
    </div>
  );
};

export default ReelsScreen;