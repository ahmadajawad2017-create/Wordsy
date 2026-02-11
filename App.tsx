
import React, { useState } from 'react';
import { SearchBar } from './components/SearchBar';
import { WordCard } from './components/WordCard';
import { AppState, WordData } from './types';
import { lookupWord, generateIllustration } from './services/geminiService';

const Logo: React.FC = () => (
  <div className="relative inline-block mb-10 select-none group">
    {/* Globe Background - subtle teal circle with faint map suggestion */}
    <div className="absolute inset-0 -m-12 md:-m-16 flex items-center justify-center opacity-10">
      <svg className="w-64 h-64 md:w-80 md:h-80 text-primary" viewBox="0 0 100 100" fill="currentColor">
        <circle cx="50" cy="50" r="48" />
        <path d="M50 2 C 70 20, 80 40, 50 98" fill="none" stroke="white" strokeWidth="0.5" />
        <path d="M2 50 C 20 70, 40 80, 98 50" fill="none" stroke="white" strokeWidth="0.5" />
      </svg>
    </div>
    
    <div className="relative flex flex-col items-center">
      {/* Dictionary and Feather Section */}
      <div className="relative mb-4">
        {/* The Book */}
        <svg className="w-28 h-28 md:w-32 md:h-32 drop-shadow-2xl transition-transform group-hover:scale-105 duration-500" viewBox="0 0 100 100">
          {/* Main Book Body */}
          <path d="M25 15 L75 15 L75 85 L25 85 Z" fill="#8B5A2B" stroke="#1e3a5f" strokeWidth="2.5" />
          {/* Pages Edge */}
          <path d="M75 18 L82 18 L82 82 L75 82 Z" fill="#F3E5AB" stroke="#1e3a5f" strokeWidth="1.5" />
          {/* Decorative Gold Lines */}
          <rect x="25" y="25" width="50" height="3" fill="#D4AF37" />
          <rect x="25" y="72" width="50" height="3" fill="#D4AF37" />
          {/* Text on Book */}
          <text x="50" y="48" fontSize="6.5" fontWeight="900" textAnchor="middle" fill="#F3E5AB" className="font-heading tracking-tighter">ENGLISH</text>
          <text x="50" y="56" fontSize="6.5" fontWeight="900" textAnchor="middle" fill="#F3E5AB" className="font-heading tracking-tighter">DICTIONARY</text>
        </svg>
        
        {/* Feather Speech Bubble */}
        <div className="absolute -top-6 -right-6 w-12 h-12 bg-white border-[3px] border-primary rounded-full flex items-center justify-center shadow-lg transform rotate-12">
           <svg className="w-6 h-6 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
             <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
             <line x1="16" y1="8" x2="2" y2="22" />
             <line x1="17.5" y1="15" x2="9" y2="15" />
           </svg>
        </div>
      </div>

      {/* WORDSY Main Typography */}
      <div className="relative flex items-center justify-center -mt-2">
        <h1 className="text-7xl md:text-8xl font-black flex items-center gap-0 tracking-tighter leading-none" style={{ 
          WebkitTextStroke: '4px #1e3a5f',
          color: 'white',
          filter: 'drop-shadow(0 6px 0 rgba(30,58,95,0.3))'
        }}>
          <span>W</span>
          <span className="relative inline-block w-14 h-14 bg-[#f97316] border-[4px] border-[#1e3a5f] rounded-full mx-1 shadow-inner"></span>
          <span>RDSY</span>
        </h1>
      </div>

      {/* Banner Component */}
      <div className="relative -mt-4 z-10">
        <div className="bg-[#fff9e6] border-[3px] border-primary px-8 py-1.5 rounded-sm shadow-md transform -rotate-1 skew-x-1">
          <p className="text-primary font-heading font-black text-sm md:text-base tracking-[0.2em] uppercase whitespace-nowrap">
            English Vocabulary Assistant
          </p>
        </div>
        {/* Banner Fold Effects */}
        <div className="absolute top-1/2 -left-6 -translate-y-1/2 w-8 h-8 bg-primary/20 -z-10 skew-y-12"></div>
        <div className="absolute top-1/2 -right-6 -translate-y-1/2 w-8 h-8 bg-primary/20 -z-10 -skew-y-12"></div>
      </div>
    </div>
  </div>
);

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    searchQuery: '',
    loading: false,
    result: null,
    imageUrl: null,
    error: null,
  });

  const handleSearch = async (query: string) => {
    setState(prev => ({ ...prev, loading: true, error: null, searchQuery: query }));
    
    try {
      const [wordData, imageUrl] = await Promise.all([
        lookupWord(query),
        generateIllustration(query)
      ]);
      
      setState(prev => ({
        ...prev,
        loading: false,
        result: wordData,
        imageUrl: imageUrl,
      }));
    } catch (err) {
      console.error("Search Error:", err);
      setState(prev => ({
        ...prev,
        loading: false,
        error: "Could not find information for this word. Please try another term.",
      }));
    }
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 md:py-16">
      {/* Header with Custom Logo */}
      <header className="max-w-4xl mx-auto text-center mb-16 pt-8">
        <Logo />
        <p className="text-primary/40 font-body text-xs uppercase tracking-widest mt-10">
          Academic Research Tool • Dr. Ahmed Abdeljawad
        </p>
      </header>

      {/* Main Content Area */}
      <main className="max-w-6xl mx-auto">
        <SearchBar onSearch={handleSearch} isLoading={state.loading} />

        {state.error && (
          <div className="max-w-2xl mx-auto p-4 bg-red-50 border border-red-100 rounded-xl text-red-600 text-center font-body animate-shake mb-8">
            {state.error}
          </div>
        )}

        {state.result ? (
          <WordCard data={state.result} imageUrl={state.imageUrl} />
        ) : !state.loading && (
          <div className="text-center py-20 opacity-30 select-none">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <p className="text-2xl font-heading">Ready for Exploration.</p>
            <p className="font-body">Type any academic term or phrase above to begin.</p>
          </div>
        )}

        {/* Improved Loading Experience */}
        {state.loading && !state.result && (
           <div className="w-full max-w-4xl mx-auto bg-white/60 backdrop-blur-sm rounded-2xl p-8 space-y-8 animate-pulse border border-primary/5">
              <div className="flex gap-4">
                <div className="h-40 bg-gray-200 rounded-lg w-1/3"></div>
                <div className="flex-1 space-y-4">
                  <div className="h-10 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
              <div className="h-24 bg-gray-200 rounded w-full"></div>
              <div className="h-8 bg-gray-200 rounded w-3/4"></div>
           </div>
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="max-w-4xl mx-auto text-center mt-24 pb-12 border-t border-primary/10 pt-10">
        <p className="text-primary/40 text-sm font-body tracking-tight">
          WORDSY: English Vocabulary Assistant &copy; {new Date().getFullYear()}
          <br />
          Dr. Ahmed Abdeljawad | University English Education
        </p>
      </footer>
    </div>
  );
};

export default App;
