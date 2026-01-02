
import React, { useState, useEffect, useRef } from 'react';
import { Search, ChevronDown, BookOpen, Share2, Heart, Sparkles, ChevronLeft, ChevronRight, Settings, WifiOff } from 'lucide-react';
import { geminiService } from '../services/gemini';
import { bibleReaderService, BIBLE_BOOKS } from '../services/bibleService';
import { BibleContent, BibleBook } from '../types';

const Bible: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);
  
  // Bible Content State
  const [currentBook, setCurrentBook] = useState<BibleBook>(BIBLE_BOOKS.find(b => b.abbrev === 'jo') || BIBLE_BOOKS[0]);
  const [currentChapter, setCurrentChapter] = useState(1);
  const [content, setContent] = useState<BibleContent | null>(null);
  const [loadingBible, setLoadingBible] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  
  // UI Selectors State
  const [showBookSelector, setShowBookSelector] = useState(false);
  const [showChapterSelector, setShowChapterSelector] = useState(false);
  const [fontSize, setFontSize] = useState(18);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadChapter = async () => {
      setLoadingBible(true);
      setError(null);
      try {
        const data = await bibleReaderService.getChapter(currentBook.apiKey, currentChapter);
        setContent(data);
      } catch (err) {
        setError("Não foi possível carregar o texto. Verifique sua conexão.");
      } finally {
        setLoadingBible(false);
        if (scrollRef.current) scrollRef.current.scrollTop = 0;
      }
    };
    loadChapter();

    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, [currentBook, currentChapter]);

  const handleAskAI = async () => {
    if (!searchTerm) return;
    setLoadingAI(true);
    const result = await geminiService.askBiblicalQuestion(`Explique o significado de: ${searchTerm} dentro do contexto de ${currentBook.name} capítulo ${currentChapter}. Seja breve e pastoral.`);
    setInsight(result);
    setLoadingAI(false);
  };

  const nextChapter = () => {
    if (currentChapter < currentBook.chapters) {
      setCurrentChapter(prev => prev + 1);
    } else {
      const bookIdx = BIBLE_BOOKS.indexOf(currentBook);
      if (bookIdx < BIBLE_BOOKS.length - 1) {
        setCurrentBook(BIBLE_BOOKS[bookIdx + 1]);
        setCurrentChapter(1);
      }
    }
  };

  const prevChapter = () => {
    if (currentChapter > 1) {
      setCurrentChapter(prev => prev - 1);
    } else {
      const bookIdx = BIBLE_BOOKS.indexOf(currentBook);
      if (bookIdx > 0) {
        const prevBook = BIBLE_BOOKS[bookIdx - 1];
        setCurrentBook(prevBook);
        setCurrentChapter(prevBook.chapters);
      }
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <header className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold text-[#632483]">Bíblia Sagrada</h2>
          {isOffline && <WifiOff size={16} className="text-orange-500 animate-pulse" title="Modo Offline" />}
        </div>
        <div className="flex items-center gap-2">
           <button onClick={() => setFontSize(prev => Math.min(prev + 2, 30))} className="p-2 text-gray-400 hover:text-[#632483] transition-colors"><Settings size={18} /></button>
           <div className="bg-[#632483] text-white px-3 py-1.5 rounded-xl text-xs font-bold shadow-md">ALMEIDA</div>
        </div>
      </header>

      {/* Reader Selector */}
      <div className="flex gap-2 relative">
        <button 
          onClick={() => { setShowBookSelector(!showBookSelector); setShowChapterSelector(false); }}
          className="flex-1 bg-white border border-gray-100 py-3.5 px-5 rounded-2xl font-bold text-gray-700 flex items-center justify-between shadow-sm active:scale-95 transition-all border-b-4 border-b-[#91C13E]/20"
        >
          {currentBook.name} <ChevronDown size={16} className="text-[#91C13E]" />
        </button>
        <button 
          onClick={() => { setShowChapterSelector(!showChapterSelector); setShowBookSelector(false); }}
          className="w-28 bg-white border border-gray-100 py-3.5 px-5 rounded-2xl font-bold text-gray-700 flex items-center justify-between shadow-sm active:scale-95 transition-all border-b-4 border-b-[#632483]/20"
        >
          Cap. {currentChapter} <ChevronDown size={16} className="text-[#632483]" />
        </button>

        {/* Book Selection Dropdown */}
        {showBookSelector && (
          <div className="absolute top-16 left-0 right-0 z-[100] bg-white border border-gray-100 rounded-3xl shadow-2xl max-h-[450px] overflow-y-auto p-4 grid grid-cols-2 gap-2 animate-in slide-in-from-top-4 duration-300">
            <div className="col-span-2 text-[10px] font-black text-[#632483] uppercase tracking-[0.2em] mb-2 px-2 pb-1 border-b border-gray-50">Antigo Testamento</div>
            {BIBLE_BOOKS.filter(b => b.group === 'AT').map(book => (
              <button 
                key={book.abbrev}
                onClick={() => { setCurrentBook(book); setCurrentChapter(1); setShowBookSelector(false); }}
                className={`text-left p-3 rounded-xl text-sm font-medium transition-colors ${currentBook.abbrev === book.abbrev ? 'bg-[#632483] text-white font-bold' : 'hover:bg-[#91C13E]/10 text-gray-600'}`}
              >
                {book.name}
              </button>
            ))}
            <div className="col-span-2 text-[10px] font-black text-[#91C13E] uppercase tracking-[0.2em] mt-6 mb-2 px-2 pb-1 border-b border-gray-50">Novo Testamento</div>
            {BIBLE_BOOKS.filter(b => b.group === 'NT').map(book => (
              <button 
                key={book.abbrev}
                onClick={() => { setCurrentBook(book); setCurrentChapter(1); setShowBookSelector(false); }}
                className={`text-left p-3 rounded-xl text-sm font-medium transition-colors ${currentBook.abbrev === book.abbrev ? 'bg-[#632483] text-white font-bold' : 'hover:bg-[#91C13E]/10 text-gray-600'}`}
              >
                {book.name}
              </button>
            ))}
          </div>
        )}

        {/* Chapter Selection Dropdown */}
        {showChapterSelector && (
          <div className="absolute top-16 right-0 w-64 z-[100] bg-white border border-gray-100 rounded-3xl shadow-2xl max-h-[350px] overflow-y-auto p-5 grid grid-cols-4 gap-2 animate-in slide-in-from-top-4 duration-300">
            {Array.from({ length: currentBook.chapters }, (_, i) => i + 1).map(chap => (
              <button 
                key={chap}
                onClick={() => { setCurrentChapter(chap); setShowChapterSelector(false); }}
                className={`h-11 rounded-xl flex items-center justify-center text-sm font-bold transition-all ${currentChapter === chap ? 'bg-gradient-to-br from-[#632483] to-[#7B3A99] text-white shadow-lg scale-105' : 'bg-gray-50 text-gray-600 hover:bg-[#91C13E]/10'}`}
              >
                {chap}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* AI Assistant Search */}
      <div className="bg-gradient-to-br from-[#632483]/5 to-[#91C13E]/5 p-5 rounded-[2.5rem] border border-[#632483]/10 shadow-inner">
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Dúvida sobre o texto?"
            className="flex-1 bg-white border-none rounded-2xl px-5 py-3 text-sm focus:ring-2 focus:ring-[#632483] shadow-sm placeholder-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button 
            onClick={handleAskAI}
            className="bg-gradient-to-r from-[#632483] to-[#91C13E] text-white p-3 rounded-2xl active:scale-90 transition-transform shadow-md disabled:opacity-50"
            disabled={loadingAI}
          >
            {loadingAI ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Sparkles size={20} />}
          </button>
        </div>
        {insight && (
          <div className="mt-4 bg-white p-5 rounded-[2rem] text-sm text-gray-700 leading-relaxed animate-in fade-in slide-in-from-top-2 border border-purple-50 shadow-sm">
            <h5 className="font-black text-[#632483] mb-2 flex items-center gap-2 uppercase text-[10px] tracking-widest">
               <BookOpen size={14} className="text-[#91C13E]" /> Insight Pastoral
            </h5>
            <p className="italic text-gray-600">{insight}</p>
            <button onClick={() => setInsight(null)} className="mt-3 text-[9px] font-black text-gray-300 uppercase tracking-widest hover:text-red-400 transition-colors">Fechar Insight</button>
          </div>
        )}
      </div>

      {/* Scripture Area */}
      <div className="bg-white rounded-[3rem] shadow-xl border border-gray-50 p-8 md:p-12 space-y-8 min-h-[600px] flex flex-col transition-all">
        <div className="flex justify-between items-center">
           <button onClick={prevChapter} className="p-3 hover:bg-gray-50 rounded-2xl text-gray-300 hover:text-[#632483] transition-all active:scale-90"><ChevronLeft size={28} /></button>
           <div className="text-center">
             <h3 className="font-black text-lg tracking-[0.2em] uppercase text-[#632483]">{currentBook.name}</h3>
             <span className="text-[10px] font-bold text-[#91C13E] uppercase tracking-widest">Capítulo {currentChapter}</span>
           </div>
           <button onClick={nextChapter} className="p-3 hover:bg-gray-50 rounded-2xl text-gray-300 hover:text-[#632483] transition-all active:scale-90"><ChevronRight size={28} /></button>
        </div>

        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto space-y-7 text-gray-800 leading-[1.8] py-4 scroll-smooth pr-2"
          style={{ fontSize: `${fontSize}px` }}
        >
          {loadingBible ? (
            <div className="space-y-6 animate-pulse pt-10">
              <div className="h-4 bg-gray-50 rounded-full w-3/4"></div>
              <div className="h-4 bg-gray-50 rounded-full w-full"></div>
              <div className="h-4 bg-gray-50 rounded-full w-5/6"></div>
              <div className="h-4 bg-gray-50 rounded-full w-4/6"></div>
              <div className="h-4 bg-gray-50 rounded-full w-full"></div>
            </div>
          ) : error ? (
            <div className="text-center py-20 flex flex-col items-center gap-4">
               <WifiOff size={48} className="text-gray-200" />
               <p className="text-sm text-gray-400 font-medium">{error}</p>
               <button onClick={() => window.location.reload()} className="px-6 py-2 bg-[#632483] text-white rounded-full text-xs font-bold uppercase">Tentar Novamente</button>
            </div>
          ) : content?.verses.map((v) => (
            <p key={v.verse} className="relative group hover:bg-gray-50/50 p-2 rounded-xl transition-colors">
              <sup className="text-[#632483] font-black mr-3 text-xs opacity-50 select-none">
                {v.verse}
              </sup>
              {v.text.trim()}
              <span className="absolute -left-6 opacity-0 group-hover:opacity-100 transition-opacity hidden md:block">
                <Heart size={14} className="text-red-100 hover:text-red-500 cursor-pointer" />
              </span>
            </p>
          ))}
        </div>

        <div className="pt-8 flex justify-center gap-6 border-t border-gray-50">
          <button className="w-16 h-16 rounded-[2rem] border border-gray-100 flex items-center justify-center text-gray-300 hover:text-red-500 hover:bg-red-50 hover:border-red-100 transition-all active:scale-95 shadow-sm">
            <Heart size={28} />
          </button>
          <button className="w-16 h-16 rounded-[2rem] border border-gray-100 flex items-center justify-center text-gray-300 hover:text-[#632483] hover:bg-purple-50 hover:border-purple-100 transition-all active:scale-95 shadow-sm">
            <Share2 size={28} />
          </button>
        </div>
      </div>
      
      <div className="text-center pb-8">
        <p className="text-[10px] text-gray-300 font-black uppercase tracking-[0.3em]">VINHA — Bíblia Sagrada Online & Offline</p>
      </div>
    </div>
  );
};

export default Bible;
