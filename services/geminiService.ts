import { GoogleGenAI, Modality } from "@google/genai";
import { Post, Reel } from '../types';
import { MOCK_USERS, THEMES, ELEMENTS, STYLES, COLOR_PALETTES, VIDEO_ACTIONS } from '../constants';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("Gemini API key is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getRandomElement = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
const getMultipleRandomElements = <T>(arr: T[], count: number): T[] => {
    const shuffled = [...arr].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
};

/**
 * Generates a highly dynamic and random prompt for AI content creation,
 * optionally focusing on a specific theme.
 */
const generateDynamicPrompt = (theme?: string): string => {
    const numThemes = Math.random() > 0.6 ? 2 : 1;
    const numElements = Math.random() > 0.5 ? 2 : 1;

    const selectedThemes = theme ? [theme] : getMultipleRandomElements(THEMES, numThemes);
    const selectedElements = getMultipleRandomElements(ELEMENTS, numElements);
    const selectedStyle = getRandomElement(STYLES);
    const selectedColors = getRandomElement(COLOR_PALETTES);

    const promptCore = `${selectedElements.join(' and ')} representing ${selectedThemes.join(' and ')}`;

    return `Generate a motivational vertical 9:16 image. The scene is ${promptCore}. The style is ${selectedStyle}, with a ${selectedColors} color palette. Ultra-detailed, cinematic lighting.`;
};


export const generateMotivationalImageAndQuote = async (theme?: string): Promise<{ imageUrl: string; quote: string }> => {
  try {
    const imagePrompt = generateDynamicPrompt(theme);
    
    // 1. Generate an image
    const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [{ text: imagePrompt }],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    let imageUrl = '';
    for (const part of imageResponse.candidates[0].content.parts) {
        if (part.inlineData) {
            const base64ImageBytes: string = part.inlineData.data;
            imageUrl = `data:image/png;base64,${base64ImageBytes}`;
        }
    }
    
    if (!imageUrl) {
      throw new Error("Image generation failed or returned no data.");
    }

    const themeForQuote = theme || getRandomElement(THEMES);
    const quotePrompt = `Generate a short, powerful motivational quote about ${themeForQuote} and self-discipline. It should be one sentence and suitable as a caption for a serene image. Do not include quotation marks.`;

    // 2. Generate a quote
    const quoteResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: quotePrompt,
    });

    const quote = quoteResponse.text.trim();

    return { imageUrl, quote };
  } catch (error) {
    console.error("Error generating content with Gemini:", error);
    throw new Error("Failed to generate motivational content. Please check your API key and network connection.");
  }
};

export const generateAIPost = async (theme?: string): Promise<Post> => {
    const { imageUrl, quote } = await generateMotivationalImageAndQuote(theme);
    const newPost: Post = {
        id: `ai-post-${Date.now()}`,
        user: MOCK_USERS.ai_inspiration,
        image: imageUrl,
        caption: quote,
        likes: Math.floor(Math.random() * 1000),
        comments: [],
        timestamp: 'Just now',
        isAI: true,
    };
    return newPost;
};

export const generateAIReel = async (theme?: string): Promise<Reel> => {
    try {
        const action = getRandomElement(VIDEO_ACTIONS);
        const videoPrompt = `${action} ${generateDynamicPrompt(theme)}`;

        // 1. Generate a video
        let operation = await ai.models.generateVideos({
            model: 'veo-2.0-generate-001',
            prompt: videoPrompt,
            config: {
                numberOfVideos: 1,
            }
        });

        while (!operation.done) {
            await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
            operation = await ai.operations.getVideosOperation({ operation: operation });
        }

        const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
        if (!downloadLink) {
            throw new Error("Video generation failed to return a download link.");
        }
        
        const videoResponse = await fetch(`${downloadLink}&key=${API_KEY}`);
        const videoBlob = await videoResponse.blob();
        const videoUrl = URL.createObjectURL(videoBlob);
        
        const themeForCaption = theme || getRandomElement(THEMES);
        const captionPrompt = `Generate a short, inspiring caption for a motivational video about ${themeForCaption}. It should be one sentence. Do not include quotation marks.`;
        // 2. Generate a caption
        const captionResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: captionPrompt,
        });
        const caption = captionResponse.text.trim();
        
        const themeForMusic = theme || getRandomElement(THEMES);
        const musicPrompt = `Generate a fictional, calming, instrumental music track title suitable for a video about ${themeForMusic}. For example: 'sunrise chill - study beats'.`;
        // 3. Generate a music title
        const musicResponse = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: musicPrompt,
        });
        const music = musicResponse.text.trim();

        const newReel: Reel = {
            id: `ai-reel-${Date.now()}`,
            videoUrl: videoUrl,
            user: MOCK_USERS.ai_inspiration,
            caption: caption,
            music: music,
            isAI: true,
        };

        return newReel;

    } catch (error) {
        console.error("Error generating AI reel:", error);
        throw new Error("Failed to generate AI reel. Please try again later.");
    }
};
