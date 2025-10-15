import React, { useState, useCallback, useEffect } from 'react';
import { SearchIcon } from './Icons';
import { generateMotivationalImageAndQuote } from '../services/geminiService';
import { THEMES } from '../constants';

interface SearchScreenProps {
    activeTheme: string;
    setActiveTheme: (theme: string) => void;
}

const SearchScreen: React.FC<SearchScreenProps> = ({ activeTheme, setActiveTheme }) => {
    const [aiContent, setAiContent] = useState<{ imageUrl: string; quote: string } | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateContent = useCallback(async () => {
        setIsLoading(true);
        setError(null);
        setAiContent(null);
        try {
            // Use the active theme for generation, pass undefined if 'All' is selected
            const themeToGenerate = activeTheme || undefined;
            const content = await generateMotivationalImageAndQuote(themeToGenerate);
            setAiContent(content);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [activeTheme]);
    
    // Clear generated content when theme changes
    useEffect(() => {
        setAiContent(null);
    }, [activeTheme]);

    return (
        <div className="p-2 pb-4">
            <div className="relative mb-4">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input type="text" placeholder="Search for inspiration..." className="w-full bg-gray-100 rounded-lg pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-400" />
            </div>

            <div className="mb-4">
                 <h2 className="text-lg font-bold text-gray-800 mb-2 px-2">Filter by Theme</h2>
                 <div className="flex flex-wrap gap-2">
                    <button 
                        onClick={() => setActiveTheme('')} 
                        className={`px-4 py-2 text-sm font-semibold rounded-full capitalize transition-colors duration-200 ${!activeTheme ? 'bg-amber-500 text-white shadow' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                        All
                    </button>
                    {THEMES.map(theme => (
                        <button 
                            key={theme} 
                            onClick={() => setActiveTheme(theme)} 
                            className={`px-4 py-2 text-sm font-semibold rounded-full capitalize transition-colors duration-200 ${activeTheme === theme ? 'bg-amber-500 text-white shadow' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                            {theme}
                        </button>
                    ))}
                 </div>
            </div>

            <div className="bg-gradient-to-br from-sky-200 to-amber-200 p-4 rounded-xl mb-4 text-center shadow-md">
                <h2 className="text-lg font-bold text-gray-800">
                    Daily Inspiration{activeTheme && `: ${activeTheme}`}
                </h2>
                <p className="text-sm text-gray-600 mb-4">Tap to generate a unique motivational image and quote.</p>
                <button
                    onClick={handleGenerateContent}
                    disabled={isLoading}
                    className="bg-white text-amber-600 font-bold py-2 px-6 rounded-full shadow-lg hover:bg-amber-50 transition-transform transform hover:scale-105 disabled:opacity-50 disabled:scale-100"
                >
                    {isLoading ? 'Generating...' : '✨ Generate'}
                </button>
            </div>
            
            {isLoading && <div className="text-center p-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500 mx-auto"></div>
                <p className="mt-2 text-gray-600">AI is crafting your inspiration...</p>
            </div>}
            {error && <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg" role="alert">
                <strong className="font-bold">Error: </strong>
                <span className="block sm:inline">{error}</span>
            </div>}
            {aiContent && (
                <div className="relative rounded-xl overflow-hidden shadow-lg mt-4">
                    <img src={aiContent.imageUrl} alt="AI Generated Motivation" className="w-full h-auto aspect-[9/16] object-cover" />
                    <div className="absolute inset-0 bg-black/30 flex items-end p-4">
                        <p className="text-white text-lg font-semibold leading-tight shadow-text">{aiContent.quote}</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchScreen;
