import { User, Post, Reel } from './types';

export const MOCK_USERS: { [key: string]: User } = {
  zen_master: { username: 'zen_master', profilePic: 'https://picsum.photos/seed/zen/100/100' },
  yogi_flow: { username: 'yogi_flow', profilePic: 'https://picsum.photos/seed/yogi/100/100' },
  mindful_soul: { username: 'mindful_soul', profilePic: 'https://picsum.photos/seed/soul/100/100' },
  brahm_seeker: { username: 'brahm_seeker', profilePic: 'https://picsum.photos/seed/brahm/100/100' },
  serene_spirit: { username: 'serene_spirit', profilePic: 'https://picsum.photos/seed/spirit/100/100' },
  ai_inspiration: { username: 'ai_inspiration', profilePic: 'https://picsum.photos/seed/ai/100/100' },
};

export const MOCK_STORIES: User[] = [
  MOCK_USERS.zen_master,
  MOCK_USERS.yogi_flow,
  MOCK_USERS.mindful_soul,
  MOCK_USERS.brahm_seeker,
  MOCK_USERS.serene_spirit,
  { username: 'inner_peace', profilePic: 'https://picsum.photos/seed/peace/100/100' },
  { username: 'discipline_path', profilePic: 'https://picsum.photos/seed/path/100/100' },
];

export const MOCK_POSTS: Post[] = [
  {
    id: '2',
    user: MOCK_USERS.zen_master,
    image: 'https://picsum.photos/seed/meditate/500/600',
    caption: 'Stillness is not the absence of motion, but the calming of the mind. Find your center today.',
    likes: 832,
    comments: [
      { user: MOCK_USERS.yogi_flow, text: 'Beautifully said!', timestamp: '1h ago' },
    ],
    timestamp: '5h ago',
    isAI: false,
  },
  {
    id: '3',
    user: MOCK_USERS.yogi_flow,
    video: 'https://videos.pexels.com/video-files/853870/853870-hd.mp4',
    caption: 'Embracing the flow of life, one breath at a time. Join me in today\'s morning meditation.',
    likes: 670,
    comments: [],
    timestamp: '1d ago',
    isAI: false,
  },
];

export const MOCK_REELS: Reel[] = [
    {
        id: 'mock-reel-1',
        videoUrl: '://videos.phttpsexels.com/video-files/854255/854255-hd.mp4',
        user: MOCK_USERS.serene_spirit,
        caption: 'Find your anchor in the storm of thoughts.',
        music: 'Ethereal Dreams - Ambient Mix',
        isAI: false,
    },
    {
        id: 'mock-reel-2',
        videoUrl: 'https://videos.pexels.com/video-files/3209828/3209828-hd.mp4',
        user: MOCK_USERS.zen_master,
        caption: 'The path forward is found one step at a time.',
        music: 'Forest Whispers - Nature Sounds',
        isAI: false,
    },
    {
        id: 'mock-reel-3',
        videoUrl: 'https://videos.pexels.com/video-files/2099392/2099392-hd.mp4',
        user: MOCK_USERS.mindful_soul,
        caption: 'Let the rhythm of the waves calm your soul.',
        music: 'Oceanic Calm - Deep Focus',
        isAI: false,
    }
];


// --- AI Prompt Generation Constants ---
export const THEMES = ['meditation', 'mindfulness', 'self-discipline', 'inner peace', 'spiritual growth', 'stoicism', 'clarity', 'purpose', 'resilience', 'focus'];
export const ELEMENTS = ['a lotus flower blooming', 'sunrise over mountains', 'a serene forest path', 'a calm ocean at dawn', 'a single resilient tree in a storm', 'a minimalist zen garden', 'glowing ethereal energy lines', 'a majestic eagle soaring', 'ancient temple ruins', 'a tranquil waterfall'];
export const STYLES = ['cinematic and photorealistic', 'ethereal and dreamlike', 'digital painting with soft focus', 'abstract and flowing', 'symbolic and powerful', 'surreal', 'vibrant and colorful'];
export const COLOR_PALETTES = ['saffron, white, and sky-blue', 'soft pastel gradients', 'monochromatic with high contrast', 'warm earth tones', 'cool and calming blues and greens', 'neon cyberpunk colors', 'warm golden hour tones'];
export const VIDEO_ACTIONS = ['A short, looping video of', 'A slowly panning shot of', 'A gentle time-lapse of', 'Serenely floating through'];