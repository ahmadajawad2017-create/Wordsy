
import React from 'react';
import { WordData } from '../types';

interface WordCardProps {
  data: WordData;
  imageUrl: string | null;
}

export const WordCard: React.FC<WordCardProps> = ({ data, imageUrl }) => {
  const speak = (text: string, lang: 'en-US' | 'en-GB') => {
    if (!window.speechSynthesis) return;
    
    // Cancel any current speaking
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    
    // Find matching voice
    const voice = voices.find(v => v.lang.startsWith(lang));
    if (voice) {
      utterance.voice = voice;
    }
    
    utterance.lang = lang;
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in border border-primary/10">
      <div className="md:flex">
        {/* Image Section */}
        <div className="md:w-1/3 bg-background flex items-center justify-center p-6 border-b md:border-b-0 md:border-r border-primary/5">
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt={data.word} 
              className="w-full h-auto rounded-lg shadow-inner object-cover"
            />
          ) : (
            <div className="w-full aspect-square bg-white/50 rounded-lg animate-pulse" />
          )}
        </div>

        {/* Content Section */}
        <div className="md:w-2/3 p-8 md:p-10 space-y-8">
          <header className="border-b border-primary/10 pb-4">
            <div className="flex flex-wrap items-baseline gap-4 mb-2">
              <h2 className="text-5xl font-heading font-black text-primary capitalize">{data.word}</h2>
              <span className="text-xl font-body italic text-primary/60">{data.partOfSpeech}</span>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-4">
              {/* US Pronunciation */}
              <div className="flex items-center gap-2 bg-background/50 px-3 py-2 rounded-lg border border-primary/5">
                <span className="text-xs font-bold text-primary/40 tracking-wider">US</span>
                <span className="text-sm font-mono text-primary/80">{data.pronunciationIPA_US}</span>
                <button 
                  onClick={() => speak(data.word, 'en-US')}
                  className="p-1 hover:bg-primary/10 rounded-full text-primary transition-colors"
                  title="American Accent"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>

              {/* UK Pronunciation */}
              <div className="flex items-center gap-2 bg-background/50 px-3 py-2 rounded-lg border border-primary/5">
                <span className="text-xs font-bold text-primary/40 tracking-wider">UK</span>
                <span className="text-sm font-mono text-primary/80">{data.pronunciationIPA_UK}</span>
                <button 
                  onClick={() => speak(data.word, 'en-GB')}
                  className="p-1 hover:bg-primary/10 rounded-full text-primary transition-colors"
                  title="British Accent"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217zM14.657 2.929a1 1 0 011.414 0A9.972 9.972 0 0119 10a9.972 9.972 0 01-2.929 7.071 1 1 0 01-1.414-1.414A7.971 7.971 0 0017 10c0-2.21-.894-4.208-2.343-5.657a1 1 0 010-1.414zm-2.829 2.828a1 1 0 011.415 0A5.983 5.983 0 0115 10a5.984 5.984 0 01-1.757 4.243 1 1 0 01-1.415-1.415A3.984 3.984 0 0013 10a3.983 3.983 0 00-1.172-2.828 1 1 0 010-1.415z" clipRule="evenodd" />
                  </svg>
                