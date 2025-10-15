import React, { useState, useEffect, useRef, useCallback } from 'react';
import PostComponent from './Post';
import StoryBubble from './StoryBubble';
import { MOCK_POSTS, MOCK_STORIES } from '../constants';
import { Post } from '../types';
import { generateAIPost } from '../services/geminiService';

interface FeedScreenProps {
  activeTheme: string;
}

const FeedScreen: React.FC<FeedScreenProps> = ({ activeTheme }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const mainContentRef = useRef<HTMLElement | null>(null);
  const isMounted = useRef(true);

  const fetchInitialPosts = useCallback(async () => {
    if (!isMounted.current) return;
    setIsInitialLoading(true);
    try {
      const themeToFetch = activeTheme || undefined;
      const newAiPosts = await Promise.all([
        generateAIPost(themeToFetch),
        generateAIPost(themeToFetch),
      ]);
      if (isMounted.current) {
        // Show only human posts if no theme is selected (default view)
        // Otherwise, show a mix for the themed view
        const initialPosts = activeTheme 
          ? [newAiPosts[0], ...MOCK_POSTS.slice(0,1), newAiPosts[1]]
          : MOCK_POSTS;
        setPosts(initialPosts);
      }
    } catch (error) {
      console.error("Failed to load initial posts:", error);
      if (isMounted.current) {
        setPosts(MOCK_POSTS); // Fallback to mock posts on error
      }
    } finally {
      if (isMounted.current) {
        setIsInitialLoading(false);
      }
    }
  }, [activeTheme]);

  useEffect(() => {
    isMounted.current = true;
    setPosts([]); // Clear posts when theme changes
    fetchInitialPosts();
    return () => {
      isMounted.current = false;
    };
  }, [fetchInitialPosts]);

  const loadMorePosts = useCallback(async () => {
    if (isLoadingMore) return;
    setIsLoadingMore(true);
    try {
      const themeToFetch = activeTheme || undefined;
      const newPost = await generateAIPost(themeToFetch);
      if(isMounted.current) {
        setPosts(prevPosts => [...prevPosts, newPost]);
      }
    } catch (error) {
      console.error("Failed to load new post:", error);
    } finally {
      if(isMounted.current) {
        setIsLoadingMore(false);
      }
    }
  }, [isLoadingMore, activeTheme]);

  useEffect(() => {
    mainContentRef.current = document.querySelector('main');
    const mainContent = mainContentRef.current;

    const handleScroll = () => {
      if (!mainContent || isLoadingMore || isInitialLoading) return;
      const { scrollTop, scrollHeight, clientHeight } = mainContent;
      if (scrollHeight - scrollTop <= clientHeight + 200) {
        loadMorePosts();
      }
    };

    if (mainContent) {
      mainContent.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (mainContent) {
        mainContent.removeEventListener('scroll', handleScroll);
      }
    };
  }, [isLoadingMore, isInitialLoading, loadMorePosts]);

  if (isInitialLoading) {
    return (
      <div className="flex justify-center items-center h-full pt-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="p-2 border-b border-gray-200">
        <div className="flex space-x-4 overflow-x-auto py-2 scrollbar-hide">
          {MOCK_STORIES.map(story => (
            <StoryBubble key={story.username} user={story} />
          ))}
        </div>
      </div>
      
      <div>
        {posts.map(post => (
          <PostComponent key={post.id} post={post} />
        ))}
      </div>

      {isLoadingMore && (
        <div className="flex justify-center items-center p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
        </div>
      )}
    </div>
  );
};

export default FeedScreen;
